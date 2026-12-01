// Simple, privacy-friendly usage counter (GoatCounter). No personal data, no cookies.
// Dashboard: https://marblogame.goatcounter.com
import { Capacitor } from '@capacitor/core';
import { GAME } from './config.js';

const GC = 'https://marblogame.goatcounter.com/count';

function hit(path, title, event) {
  try {
    const q = new URLSearchParams({ p: path, t: title || path, e: event ? 'true' : 'false', s: `${screen.width},${screen.height},${devicePixelRatio || 1}`, rnd: Math.random().toString(36).slice(2) });
    const img = new Image(); img.src = `${GC}?${q}`;
  } catch (e) { /* offline or blocked: ignore */ }
}

// Called once when the app starts (only inside the installed app)
export function countAppOpen() {
  if (!Capacitor.isNativePlatform()) return;
  try {
    if (!localStorage.getItem('marblo-installed')) { localStorage.setItem('marblo-installed', '1'); hit('/app/install', 'New install', true); }
  } catch (e) {}
  hit('/app/open', `Marblo app ${GAME.version}`);
}
export function countEvent(name) { if (Capacitor.isNativePlatform()) hit(`/app/${name}`, name, true); }
