// Optional Google sign-in + cloud save (Firebase Auth + Firestore, native plugins).
// Playing never needs an account. Signed-in players get their progress saved online,
// so it comes back on a new phone or after reinstalling.
import { Capacitor } from '@capacitor/core';
import { FirebaseAuthentication } from '@capacitor-firebase/authentication';
import { FirebaseFirestore } from '@capacitor-firebase/firestore';
import { save, persist, replaceSave } from './storage.js';
import { isOnline } from './net.js';
import { GAME } from './config.js';

export const cloudAvailable = Capacitor.isNativePlatform();
export const cloud = { user: null, busy: false, lastSync: 0, lastHash: '' };
const LOGIN_GIFT = 500;
const ref = (uid) => `marblo_players/${uid}`;
const listeners = new Set();
export const onCloudChange = (fn) => listeners.add(fn);
const changed = () => listeners.forEach((fn) => { try { fn(); } catch (e) {} });

// how far a save got: used to pick the better one when both phone and cloud have progress
const progressOf = (s) => (s?.stats?.levels || 0) * 1000 + Math.floor((s?.stats?.time || 0) / 60) + Object.keys(s?.progress || {}).length;
const snapshot = () => JSON.stringify({ ...save, settings: undefined });

export async function initCloud() {
  if (!cloudAvailable) return;
  try { cloud.user = (await FirebaseAuthentication.getCurrentUser()).user || null; } catch (e) { cloud.user = null; }
  changed();
  if (cloud.user && isOnline()) pull().catch(() => {});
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
}

// After sign-in (or app start): take the cloud save if it is further along, otherwise upload this phone's save.
// Returns 'restored' | 'uploaded'
async function pull() {
  const doc = await readDoc(cloud.user.uid);
  let result = 'uploaded';
  if (doc?.save) {
    let remote = null; try { remote = JSON.parse(doc.save); } catch (e) {}
    if (remote && progressOf(remote) > progressOf(save)) { replaceSave(remote); result = 'restored'; }
  }
  if (!doc?.giftGiven) { save.coins += LOGIN_GIFT; persist(); result = result === 'restored' ? 'restored' : 'gift'; }
  await push();
  return result;
}

export async function signIn() {
  if (!cloudAvailable || cloud.busy) return null;
  cloud.busy = true; changed();
  try {
    const r = await FirebaseAuthentication.signInWithGoogle();
    cloud.user = r.user || null; changed();
    return cloud.user ? await pull() : null;
  } finally { cloud.busy = false; changed(); }
}

export async function signOut() {
  if (!cloudAvailable) return;
  try { if (cloud.user && isOnline()) await push(); } catch (e) {}
  await FirebaseAuthentication.signOut();
  cloud.user = null; changed();
}

// Deletes the online save and the account (Google Play requires this option).
export async function deleteAccount() {
  if (!cloud.user) return;
  const uid = cloud.user.uid;
  await FirebaseFirestore.deleteDocument({ reference: ref(uid) });
  try { await FirebaseAuthentication.deleteUser(); }
  catch (e) { // needs a fresh sign-in, then try again
    await FirebaseAuthentication.signInWithGoogle();
    await FirebaseAuthentication.deleteUser();
  }
  cloud.user = null; changed();
}

export const syncNow = () => (cloud.user && isOnline() ? push() : Promise.resolve());
export const LOGIN_GIFT_COINS = LOGIN_GIFT;
