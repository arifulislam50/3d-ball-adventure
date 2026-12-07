// Ads: Google AdMob first, Unity Ads as a backup when AdMob has no ad.
// On the phone both use native SDKs. In a desktop browser (development) a short demo overlay is shown instead.
import { Capacitor, registerPlugin } from '@capacitor/core';
import { AdMob, AdmobConsentStatus, InterstitialAdPluginEvents, RewardAdPluginEvents } from '@capacitor-community/admob';
import { ADS, ADMOB, todayStr } from './config.js';
import { save, persist } from './storage.js';
import { maxGlobalLevel } from './catalog.js';
import { suspendAudio, resumeAudio } from './audio.js';

const native = Capacitor.isNativePlatform();
const Unity = native ? registerPlugin('UnityAdsBridge') : null;

const status = { admob: native ? 'starting…' : 'demo (browser)', unity: native ? 'starting…' : '-', last: '' };
const gm = { ready: false, inter: false, rewardFor: '', rewardLoading: '', interLoading: false, privacy: false };
let dismissWaiter = null;

export function initAds() {
  if (!save.ads) save.ads = { levels: 0, runs: 0, coinsDay: '', coinsCount: 0 };
  if (!save.ads.spinDay) save.ads.spinDay = ''; if (!save.ads.giftDay) save.ads.giftDay = '';
  if (!native) return;
  // Unity (backup)
  if (ADS.gameId) {
    Unity.addListener('adsReady', (r) => { status.unity = r.ok ? 'OK' : 'FAIL'; });
    Unity.init({ gameId: ADS.gameId, testMode: ADS.testMode, placements: [ADS.interstitial, ADS.rewarded] }).catch(() => {});
  }
  // AdMob (first choice)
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
  AdMob.addListener(InterstitialAdPluginEvents.Loaded, () => { gm.inter = true; gm.interLoading = false; });
  AdMob.addListener(InterstitialAdPluginEvents.FailedToLoad, (e) => { gm.inter = false; gm.interLoading = false; status.last = 'full: ' + (e?.message || e?.code || 'no fill'); });
  AdMob.addListener(InterstitialAdPluginEvents.Dismissed, done);
  AdMob.addListener(InterstitialAdPluginEvents.FailedToShow, done);
  AdMob.addListener(RewardAdPluginEvents.Loaded, () => { gm.rewardFor = gm.rewardLoading; gm.rewardLoading = ''; });
  AdMob.addListener(RewardAdPluginEvents.FailedToLoad, (e) => { gm.rewardLoading = ''; status.last = 'video: ' + (e?.message || e?.code || 'no fill'); });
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
  return `AdMob: ${status.admob}${gm.inter ? ' · full ✔' : ''}${gm.rewardFor ? ' · video ✔' : ''} · Unity: ${status.unity}${status.last ? ' · ' + status.last.slice(0, 60) : ''}`;
}

// Load ads only while on menus / result screens, never during a run, so the game stays smooth.
// kind = which video will probably be needed next: 'continue' (game over) or 'coins' (shop & other coin rewards)
let lastPreload = 0;
export function preload(kind = 'coins') {
  if (!native) return;
  const unit = ADMOB[kind] || ADMOB.coins;
  if (gm.ready) {
    if (!gm.inter && !gm.interLoading) { gm.interLoading = true; AdMob.prepareInterstitial({ adId: ADMOB.interstitial }).catch(() => { gm.interLoading = false; }); }
    if (!gm.rewardFor && !gm.rewardLoading) { gm.rewardLoading = unit; AdMob.prepareRewardVideoAd({ adId: unit }).catch(() => { gm.rewardLoading = ''; }); }
  }
  if (ADS.gameId && Date.now() - lastPreload > 5000) { lastPreload = Date.now(); Unity.preload({ placements: [ADS.interstitial, ADS.rewarded] }).catch(() => {}); }
}

const waitDismiss = () => new Promise((res) => { dismissWaiter = res; setTimeout(() => { if (dismissWaiter === res) { dismissWaiter = null; res(); } }, 120000); });

let busy = false;
async function showFull() {
  if (gm.ready && gm.inter) {
    gm.inter = false;
    const closed = waitDismiss();
    try { await AdMob.showInterstitial(); await closed; return true; } catch (e) { dismissWaiter = null; }
  }
  if (ADS.gameId) { const r = await Unity.show({ placement: ADS.interstitial }).catch(() => null); return !!(r && r.shown); }
  return false;
}
async function showVideo(kind) {
  const unit = ADMOB[kind] || ADMOB.coins;
  // AdMob: use a loaded video (the one for this place, or any loaded one)
  if (gm.ready && gm.rewardFor) {
    gm.rewardFor = '';
    const closed = waitDismiss();
    let earned = false;
    try { await AdMob.showRewardVideoAd(); earned = true; } catch (e) { earned = false; }
    await closed;
    preload(kind);
    return earned;
  }
  if (gm.ready && !gm.rewardLoading) { gm.rewardLoading = unit; AdMob.prepareRewardVideoAd({ adId: unit }).catch(() => { gm.rewardLoading = ''; }); }
  // Unity backup
  if (ADS.gameId) { const r = await Unity.show({ placement: ADS.rewarded }).catch(() => null); return !!(r && r.completed); }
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
export function adCoinAmount() { return Math.min(600, ADS.freeCoins + 3 * maxGlobalLevel()); }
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
