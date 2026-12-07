// Online / offline state. Playing works offline; buying, gifts, the lucky spin and
// video ads need the internet (so players connect, and ads can be shown).
const listeners = new Set();
let online = typeof navigator === 'undefined' ? true : navigator.onLine !== false;
export const isOnline = () => online;
export function onNetChange(fn) { listeners.add(fn); }
function set(v) {
  if (v === online) return;
  online = v; document.body.classList.toggle('offline', !online);
  listeners.forEach((fn) => { try { fn(online); } catch (e) {} });
}
export function initNet() {
  document.body.classList.toggle('offline', !online);
  window.addEventListener('online', () => set(true));
  window.addEventListener('offline', () => set(false));
  // navigator.onLine can say "online" while there is no real internet: double-check now and then
  const check = () => {
    if (!navigator.onLine) return set(false);
    const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 4000);
    fetch('https://www.gstatic.com/generate_204', { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal })
      .then(() => set(true)).catch(() => set(false)).finally(() => clearTimeout(timer));
  };
  check(); setInterval(check, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
}
