// Ads: Google AdMob only.
// On the phone both use native SDKs. In a desktop browser (development) a short demo overlay is shown instead.
import { Capacitor } from '@capacitor/core';
import { AdMob, AdmobConsentStatus, InterstitialAdPluginEvents, RewardAdPluginEvents } from '@capacitor-community/admob';
import { ADS, ADMOB, todayStr } from './config.js';
import { save, persist } from './storage.js';
import { maxGlobalLevel } from './catalog.js';
import { suspendAudio, resumeAudio } from './audio.js';

const native = Capacitor.isNativePlatform();

const status = { admob: native ? 'starting…' : 'demo (browser)', last: '' };
const gm = { ready: false, inter: false, rewardFor: '', rewardLoading: '', interLoading: false, privacy: false };
// After a failed load, wait before asking again (30s, 1m, 2m … up to 5m). Asking too often makes Google refuse
// requests for a while ("Too many recently failed requests"), which is what broke the ×2 video before.
const wait = { video: 0, videoFails: 0, full: 0, fullFails: 0 };
const backoff = (n) => Math.min(300000, 30000 * 2 ** Math.max(0, n - 1));
const readyListeners = new Set();
export function onAdReady(fn) { readyListeners.add(fn); }
const readyChanged = () => readyListeners.forEach((f) => { try { f(); } catch (e) {} });
// true when a video is loaded and can play right now (buttons look active only then)
export const videoReady = () => !native || (gm.ready && !!gm.rewardFor);
let dismissWaiter = null;

export function initAds() {
  if (!save.ads) save.ads = { levels: 0, runs: 0, coinsDay: '', coinsCount: 0 };
  if (!save.ads.spinDay) save.ads.spinDay = ''; if (!save.ads.giftDay) save.ads.giftDay = '';
  if (!native) return;
  startAdMob().catch((e) => { status.admob = 'FAIL ' + (e?.message || ''); });
}

async function startAdMob() {
  await AdMob.initialize({ initializeForTesting: false });
  // Google consent message (EU/UK players). Elsewhere this returns NOT_REQUIRED at once.
  try {
    const info = await AdMob.requestConsentInfo();
    if (info.isConsentFormAvailable && info.status === AdmobConsentStatus.REQUIRED) await AdMob.showConsentForm();
    const again = await AdMob.requestConsentInfo().catch(() => info);
    gm.privacy = again.privacyOptionsRequirementStatus === 'REQUIRED';
  } catch (e) { /* consent not available: continue */ }
  const done = () => { if (dismissWaiter) { const f = dismissWaiter; dismissWaiter = null; f(); } };
  AdMob.addListener(InterstitialAdPluginEvents.Loaded, () => { gm.inter = true; gm.interLoading = false; wait.fullFails = 0; });
  AdMob.addListener(InterstitialAdPluginEvents.FailedToLoad, (e) => { gm.inter = false; gm.interLoading = false; wait.fullFails++; wait.full = Date.now() + backoff(wait.fullFails); status.last = 'full: ' + (e?.message || e?.code || 'no fill'); });
  AdMob.addListener(InterstitialAdPluginEvents.Dismissed, done);
  AdMob.addListener(InterstitialAdPluginEvents.FailedToShow, done);
  AdMob.addListener(RewardAdPluginEvents.Loaded, () => { gm.rewardFor = gm.rewardLoading || ADMOB.coins; gm.rewardLoading = ''; wait.videoFails = 0; readyChanged(); });
  AdMob.addListener(RewardAdPluginEvents.FailedToLoad, (e) => { gm.rewardLoading = ''; wait.videoFails++; wait.video = Date.now() + backoff(wait.videoFails); status.last = 'video: ' + (e?.message || e?.code || 'no fill'); readyChanged(); setTimeout(() => preload('coins'), backoff(wait.videoFails) + 500); });
  AdMob.addListener(RewardAdPluginEvents.Dismissed, done);
  AdMob.addListener(RewardAdPluginEvents.FailedToShow, done);
  gm.ready = true; status.admob = 'OK';
  preload('continue');
}

// Settings → "Ad privacy" (only shown when Google says the player must be able to change consent)
export const privacyOptionsNeeded = () => gm.privacy;
export function showPrivacyOptions() { if (native && gm.ready) AdMob.showPrivacyOptionsForm().catch(() => {}); }

// Short text for the Settings screen, so we can see why a video is not showing
export function adStatus() {
  return `AdMob: ${status.admob}${gm.inter ? ' · full ✔' : ''}${gm.rewardFor ? ' · video ✔' : ''}${status.last ? ' · ' + status.last.slice(0, 60) : ''}`;
}

// Load ads only while on menus / result screens, never during a run, so the game stays smooth.
// kind = which video will probably be needed next: 'continue' (game over) or 'coins' (shop & other coin rewards)
export function preload(kind = 'coins') {
  if (!native) return;
  const unit = ADMOB[kind] || ADMOB.coins;
  if (gm.ready) {
    const now = Date.now();
    if (!gm.inter && !gm.interLoading && now >= wait.full) { gm.interLoading = true; AdMob.prepareInterstitial({ adId: ADMOB.interstitial }).catch(() => { gm.interLoading = false; }); }
    if (!gm.rewardFor && !gm.rewardLoading && now >= wait.video) { gm.rewardLoading = unit; AdMob.prepareRewardVideoAd({ adId: unit }).catch(() => { gm.rewardLoading = ''; }); }
  }
}

const waitDismiss = () => new Promise((res) => { dismissWaiter = res; setTimeout(() => { if (dismissWaiter === res) { dismissWaiter = null; res(); } }, 120000); });

let busy = false;
async function showFull() {
  if (gm.ready && gm.inter) {
    gm.inter = false;
    const closed = waitDismiss();
    try { await AdMob.showInterstitial(); await closed; preload(); return true; } catch (e) { dismissWaiter = null; }
  }
  preload();
  return false;
}
async function showVideo(kind) {
  const unit = ADMOB[kind] || ADMOB.coins;
  // AdMob: use a loaded video (the one for this place, or any loaded one)
  if (gm.ready && gm.rewardFor) {
    gm.rewardFor = ''; readyChanged();
    const closed = waitDismiss();
    let earned = false;
    try { await AdMob.showRewardVideoAd(); earned = true; } catch (e) { earned = false; }
    await closed;
    preload(kind);
    return earned;
  }
  preload(kind);
  return false;
}
async function guarded(fn) {
  if (busy) return false;
  busy = true; suspendAudio();
  try { return await fn(); } catch (e) { return false; } finally { busy = false; resumeAudio(); }
}

// Rewarded video. Resolves true only if the player watched it to the end.
// kind: 'continue' | 'coins'
export async function rewarded(kind = 'coins') {
  if (!native) return guarded(() => demoAd(true));
  return guarded(() => showVideo(kind));
}

// Full-screen ad after every N finished levels / endless runs.
async function full() { if (!native) return guarded(() => demoAd(false)); return guarded(showFull); }
export async function afterLevel() {
  save.ads.levels = (save.ads.levels || 0) + 1; persist();
  if (save.ads.levels % ADS.everyLevels === 0) await full();
}
export function countLevel() { save.ads.levels = (save.ads.levels || 0) + 1; persist(); }
export async function afterRun() {
  save.ads.runs = (save.ads.runs || 0) + 1; persist();
  if (save.ads.runs % ADS.everyRuns === 0) await full();
}

// Shop: free coins for a video, limited per day
export function freeCoinsLeft() {
  if (save.ads.coinsDay !== todayStr()) { save.ads.coinsDay = todayStr(); save.ads.coinsCount = 0; }
  return ADS.freeCoinsPerDay - save.ads.coinsCount;
}
// coins for one shop video: grows with how far the player got (200 at the start, up to 600)
export function adCoinAmount() { return Math.min(100, ADS.freeCoins + Math.floor(maxGlobalLevel() / 3)); }
export function useFreeCoins() { freeCoinsLeft(); save.ads.coinsCount++; persist(); }

// Browser-only stand-in so every ad button can be tried on a computer.
function demoAd(isRewarded) {
  return new Promise((res) => {
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#000d;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 22px sans-serif;gap:14px';
    let n = 3; d.innerHTML = `<div>📺 AD (demo)</div><div id="adN">${n}</div>`;
    document.body.appendChild(d);
    const it = setInterval(() => { n--; d.querySelector('#adN').textContent = n; if (n <= 0) { clearInterval(it); d.remove(); res(true); } }, 700);
    if (!isRewarded) d.addEventListener('click', () => { clearInterval(it); d.remove(); res(false); });
  });
}
