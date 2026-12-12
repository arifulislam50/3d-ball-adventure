// Optional Google sign-in + cloud save (Firebase Auth + Firestore, native plugins).
// Playing never needs an account. Signed-in players get their progress saved online,
// so it comes back on a new phone or after reinstalling.
import { Capacitor } from '@capacitor/core';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import { FirebaseFirestore } from '@capacitor-firebase/firestore';
import { save, persist, replaceSave, resetSave } from './storage.js';
import { isOnline } from './net.js';
import { GAME } from './config.js';

export const cloudAvailable = Capacitor.isNativePlatform();
export const cloud = { user: null, busy: false, lastSync: 0, lastHash: '' };
const LOGIN_GIFT = 300;
const ref = (uid) => `marblo_players/${uid}`;
const listeners = new Set();
export const onCloudChange = (fn) => listeners.add(fn);
const changed = () => listeners.forEach((fn) => { try { fn(); } catch (e) {} });

// how far a save got: used to pick the better one when both phone and cloud have progress
const progressOf = (s) => (s?.stats?.levels || 0) * 1000 + Math.floor((s?.stats?.time || 0) / 60) + Object.keys(s?.progress || {}).length
  + (s?.coins || 0) / 100000 + Object.values(s?.owned || {}).reduce((n, a) => n + (a?.length || 0), 0) / 1000;
const snapshot = () => JSON.stringify({ ...save, settings: undefined });

export async function initCloud() {
  if (!cloudAvailable) return;
  try { cloud.user = (await FirebaseAuthentication.getCurrentUser()).user || null; } catch (e) { cloud.user = null; }
  changed();
  if (cloud.user && isOnline()) { pull().catch(() => {}); registerCode().catch(() => {}); }
  setInterval(() => { if (cloud.user && isOnline() && snapshot() !== cloud.lastHash) push().catch(() => {}); }, 60000);
}

async function readDoc(uid) {
  const r = await FirebaseFirestore.getDocument({ reference: ref(uid) });
  return r?.snapshot?.data || null;
}

export async function push() {
  if (!cloud.user) return;
  const data = snapshot();
  await FirebaseFirestore.setDocument({
    reference: ref(cloud.user.uid),
    data: { save: data, updated: Date.now(), name: cloud.user.displayName || '', version: GAME.version, giftGiven: true },
    merge: true,
  });
  cloud.lastHash = data; cloud.lastSync = Date.now(); changed();
  publishBoard().catch(() => {});
}

// After sign-in (or app start): take the cloud save if it is further along, otherwise upload this phone's save.
// Returns 'restored' | 'uploaded'
async function pull() {
  const uid = cloud.user.uid;
  const doc = await readDoc(uid);
  let result = 'uploaded';
  // A save that belongs to another Google account never goes into this one.
  const foreign = !!save.owner && save.owner !== uid;
  let remote = null;
  if (doc?.save) { try { remote = JSON.parse(doc.save); } catch (e) {} }
  if (remote && (foreign || progressOf(remote) >= progressOf(save))) { replaceSave(remote); result = 'restored'; }
  else if (foreign) { resetSave(); result = 'restored'; }
  save.owner = uid;
  // New account: starts with the Google name. Existing accounts keep their own name.
  const gName = (cloud.user.displayName || '').trim().slice(0, 16);
  if (!doc || !save.profile.name) { if (gName) save.profile.name = gName; }
  if (!doc?.giftGiven) { save.coins += LOGIN_GIFT; result = result === 'restored' ? 'restored' : 'gift'; }
  persist();
  await push();
  return result;
}

export async function signIn() {
  if (!cloudAvailable || cloud.busy) return null;
  cloud.busy = true; changed();
  try {
    const r = await FirebaseAuthentication.signInWithGoogle({ useCredentialManager: false });
    cloud.user = r.user || null; changed();
    if (cloud.user) registerCode().catch(() => {});
    return cloud.user ? await pull() : null;
  } finally { cloud.busy = false; changed(); }
}

// Sign out: save everything online first, then clear this phone (coins, items, levels, name, photo).
// Settings stay. Signing in again with the same Google account brings everything back.
// Returns false (and stays signed in) if the online save failed, so nothing is lost.
export async function signOut() {
  if (!cloudAvailable || !cloud.user) return false;
  try { await push(); } catch (e) { return false; }
  await FirebaseAuthentication.signOut();
  cloud.user = null; cloud.lastHash = ''; cloud.lastSync = 0;
  resetSave();
  changed();
  return true;
}

// Deletes the online save and the account (Google Play requires this option).
export async function deleteAccount() {
  if (!cloud.user) return;
  const uid = cloud.user.uid, code = myCode();
  await FirebaseFirestore.deleteDocument({ reference: ref(uid) });
  for (const r of [`marblo_board/${uid}`, `marblo_codes/${code}`, `marblo_week_${weekId()}/${uid}`]) await FirebaseFirestore.deleteDocument({ reference: r }).catch(() => {});
  try { await FirebaseAuthentication.deleteUser(); }
  catch (e) { // needs a fresh sign-in, then try again
    await FirebaseAuthentication.signInWithGoogle({ useCredentialManager: false });
    await FirebaseAuthentication.deleteUser();
  }
  cloud.user = null; changed();
}

export const syncNow = () => (cloud.user && isOnline() ? push() : Promise.resolve());
export const LOGIN_GIFT_COINS = LOGIN_GIFT;

// ---------------- Online extras: leaderboard, weekly tournament, invite codes ----------------
const playerName = () => (save.profile.name || cloud.user?.displayName || 'Player').slice(0, 16);
// Only the Google account photo is shown to other players. A photo picked from the gallery stays on this phone (own profile only).
const playerPhoto = () => cloud.user?.photoUrl || '';
const docs = (r) => (r?.snapshots || []).map((s) => ({ id: s.id, ...(s.data || {}) }));

// World leaderboard: best endless run
async function publishBoard() {
  if (!cloud.user) return;
  await FirebaseFirestore.setDocument({
    reference: `marblo_board/${cloud.user.uid}`,
    data: { name: playerName(), photo: playerPhoto(), endless: save.stats.endlessBest || 0, levels: save.stats.levels || 0, updated: Date.now() },
    merge: true,
  });
}
export async function getBoard() {
  if (!cloud.user) return [];
  await publishBoard().catch(() => {});
  const r = await FirebaseFirestore.getCollection({ reference: 'marblo_board', queryConstraints: [{ type: 'orderBy', fieldPath: 'endless', directionStr: 'desc' }, { type: 'limit', limit: 50 }] });
  return docs(r);
}

// Report a player from the leaderboard / tournament (name or photo). Stored for the developer to review.
export async function reportPlayer(p) {
  if (!cloud.user || !isOnline()) return false;
  try {
    await FirebaseFirestore.setDocument({ reference: `marblo_reports/${cloud.user.uid}_${p.id}`, data: { target: p.id, name: String(p.name || '').slice(0, 40), photo: String(p.photo || '').slice(0, 300), by: cloud.user.uid, time: Date.now() } });
    return true;
  } catch (e) { return false; }
}

// Weekly tournament: one collection per week, best distance in that week's world
export const weekId = (ms = Date.now()) => Math.floor((ms / 86400000 + 3) / 7); // weeks start on Monday (UTC)
export const weekEnds = () => (weekId() + 1) * 7 * 86400000 - 3 * 86400000;
export async function submitTour(best) {
  if (!cloud.user || !isOnline()) return;
  await FirebaseFirestore.setDocument({ reference: `marblo_week_${weekId()}/${cloud.user.uid}`, data: { name: playerName(), photo: playerPhoto(), best, updated: Date.now() }, merge: true });
}
export async function getTour(id = weekId()) {
  if (!cloud.user) return [];
  const r = await FirebaseFirestore.getCollection({ reference: `marblo_week_${id}`, queryConstraints: [{ type: 'orderBy', fieldPath: 'best', directionStr: 'desc' }, { type: 'limit', limit: 50 }] });
  return docs(r);
}
// Last week's prize (top 3). Returns { rank, coins } once per week, or null.
export const TOUR_PRIZES = [500, 300, 200];
export async function checkTourPrize() {
  if (!cloud.user || !isOnline()) return null;
  const last = weekId() - 1;
  if (!save.tour) save.tour = { week: 0, best: 0, claimed: 0 };
  if (save.tour.claimed >= last) return null;
  const top = (await getTour(last)).slice(0, 3);
  save.tour.claimed = last; persist();
  const i = top.findIndex((d) => d.id === cloud.user.uid);
  if (i < 0 || !(top[i].best > 0)) return null;
  save.coins += TOUR_PRIZES[i]; persist();
  return { rank: i + 1, coins: TOUR_PRIZES[i] };
}

// Invite codes: every signed-in player gets a short code made from their account id
export const INVITE_COINS = 300;
export function myCode() {
  if (!cloud.user) return '';
  let h = 2166136261; for (const c of cloud.user.uid) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = '';
  for (let i = 0; i < 6; i++) { s += A[h % A.length]; h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; }
  return 'M' + s;
}
async function registerCode() {
  if (!cloud.user) return;
  await FirebaseFirestore.setDocument({ reference: `marblo_codes/${myCode()}`, data: { uid: cloud.user.uid }, merge: false });
}
// Use a friend's code. Returns 'ok' | 'bad' | 'own' | 'used'
export async function redeemCode(raw) {
  const code = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!save.invite) save.invite = { used: '' };
  if (save.invite.used) return 'used';
  if (code === myCode()) return 'own';
  const r = await FirebaseFirestore.getDocument({ reference: `marblo_codes/${code}` }).catch(() => null);
  const friend = r?.snapshot?.data?.uid;
  if (!friend) return 'bad';
  if (friend === cloud.user.uid) return 'own';
  await FirebaseFirestore.setDocument({ reference: `marblo_invites/${friend}_${cloud.user.uid}`, data: { to: friend, from: cloud.user.uid, claimed: false, t: Date.now() } });
  save.invite.used = code; save.coins += INVITE_COINS; persist();
  push().catch(() => {});
  return 'ok';
}
// Coins for friends who used my code. Returns how many friends were new.
export async function claimInvites() {
  if (!cloud.user || !isOnline()) return 0;
  const r = await FirebaseFirestore.getCollection({ reference: 'marblo_invites', compositeFilter: { type: 'and', queryConstraints: [{ type: 'where', fieldPath: 'to', opStr: '==', value: cloud.user.uid }, { type: 'where', fieldPath: 'claimed', opStr: '==', value: false }] } });
  let n = 0;
  for (const d of docs(r)) {
    try { await FirebaseFirestore.updateDocument({ reference: `marblo_invites/${d.id}`, data: { claimed: true } }); n++; } catch (e) {}
  }
  if (n) { save.coins += n * INVITE_COINS; persist(); push().catch(() => {}); }
  return n;
}
