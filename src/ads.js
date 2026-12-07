// Unity Ads bridge. On the phone it uses the native UnityAdsBridge plugin.
// In a desktop browser (development) it shows a short demo overlay instead.
import { Capacitor, registerPlugin } from '@capacitor/core';
import { ADS, todayStr } from './config.js';
import { save, persist } from './storage.js';
import { maxGlobalLevel } from './catalog.js';
import { suspendAudio, resumeAudio } from './audio.js';

const native = Capacitor.isNativePlatform();
const Bridge = native ? registerPlugin('UnityAdsBridge') : null;

export function initAds() {
  if (!save.ads) save.ads = { levels: 0, runs: 0, coinsDay: '', coinsCount: 0 };
  if (!save.ads.spinDay) save.ads.spinDay = ''; if (!save.ads.giftDay) save.ads.giftDay = '';
  if (native && ADS.gameId) {
    Bridge.addListener('adsReady', (r) => { status.init = r.ok ? 'OK' : 'FAIL ' + (r.error || ''); });
    Bridge.addListener('adLoad', (r) => { status[r.placement] = r.ok ? 'ready' : (r.error || 'fail'); });
  }
  if (native && ADS.gameId) Bridge.init({ gameId: ADS.gameId, testMode: ADS.testMode, placements: [ADS.interstitial, ADS.rewarded] }).catch(() => {});
}

const status = { init: native ? 'starting…' : 'demo (browser)' };
// Short text for the Settings screen, so we can see why a video is not showing
export function adStatus() {
  const short = (v) => (v || 'waiting…').toString().slice(0, 70);
  return `Ads ${ADS.gameId} · init: ${short(status.init)} · video: ${short(status[ADS.rewarded])} · full: ${short(status[ADS.interstitial])}`;
}
// Load ads only while on menus / result screens, never during a run, so the game stays smooth
let lastPreload = 0;
export function preload() {
  if (!native || !ADS.gameId || Date.now() - lastPreload < 5000) return;
  lastPreload = Date.now();
  Bridge.preload({ placements: [ADS.interstitial, ADS.rewarded] }).catch(() => {});
}
let busy = false;
async function show(placement) {
  if (busy) return { shown: false, completed: false };
  busy = true; suspendAudio();
  try {
    if (native) return await Bridge.show({ placement });
    return await demoAd(placement === ADS.rewarded);
  } catch (e) { return { shown: false, completed: false }; }
  finally { busy = false; resumeAudio(); }
}

// Rewarded video. Resolves true only if the player watched it to the end.
export async function rewarded() {
  const r = await show(ADS.rewarded);
  return !!(r && r.completed);
}
export async function rewardReady() {
  if (!native) return true;
  try { return (await Bridge.isReady({ placement: ADS.rewarded })).ready; } catch (e) { return false; }
}

// Full-screen ad after every N finished levels / endless runs.
export async function afterLevel() {
  save.ads.levels = (save.ads.levels || 0) + 1; persist();
  if (save.ads.levels % ADS.everyLevels === 0) await show(ADS.interstitial);
}
export function countLevel() { save.ads.levels = (save.ads.levels || 0) + 1; persist(); }
export async function afterRun() {
  save.ads.runs = (save.ads.runs || 0) + 1; persist();
  if (save.ads.runs % ADS.everyRuns === 0) await show(ADS.interstitial);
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
    const it = setInterval(() => { n--; d.querySelector('#adN').textContent = n; if (n <= 0) { clearInterval(it); d.remove(); res({ shown: true, completed: true }); } }, 700);
    if (!isRewarded) d.addEventListener('click', () => { clearInterval(it); d.remove(); res({ shown: true, completed: false }); });
  });
}
