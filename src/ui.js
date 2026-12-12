// All menus and HUD. The game calls these functions; buttons call back into the game API.
import { GAME, WORLDS, LEVELS_PER_WORLD, worldById, todayStr, globalLevel } from './config.js';
import { save, persist, prog, resetSave } from './storage.js';
import { t, tName, lang, applyI18n } from './i18n.js';
import { BALLS, TRAILS, STYLE, PETS, UPGRADES, SPECIAL, DAILY_REWARDS, SPIN_PRIZES, ballById, rareUnlocked, LEGEND_PACK } from './catalog.js';
import { ensureMissions, ACHIEVEMENTS, claimableCount, giftAvailable, giftDay, claimGift, freeSpin, spinWheel, givePrize, openMysteryBox, dailyOffer, ownsWorld, xpNeeded, TITLES, FRAMES, legendPackOwned, buyLegendPack, affordableNew, markSeen } from './progress.js';
import { THEMES } from './world.js';
import { shareText, openUrl } from './native.js';
import * as Ads from './ads.js';
import { isOnline, onNetChange } from './net.js';
import * as Cloud from './cloud.js';
import { ADS } from './config.js';
import { makeScoreImage, shareImage } from './shareimg.js';
import { initNotify } from './notify.js';

const G_LOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const esc = (x) => String(x ?? '').replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));

const $ = (id) => document.getElementById(id);
let api = null;
const PANELS = ['menu', 'levelsPanel', 'shopPanel', 'endlessPanel', 'missionsPanel', 'settingsPanel', 'howtoPanel', 'pausePanel', 'completePanel', 'gameoverPanel', 'profilePanel'];
let current = 'menu', settingsReturn = 'menu';
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
// big prices are shortened so they fit the buttons: 12500 -> 12.5K, 750000 -> 750K
const fmtCoins = (n) => (n >= 10000 ? `${Math.round(n / 100) / 10}K`.replace('.0K', 'K') : `${n}`);
const coinSpan = (n) => `<span class="coin-ico"></span>${fmtCoins(n)}`;

export function showPanel(id) { if (id) Ads.preload(id === 'gameoverPanel' ? 'continue' : 'coins'); PANELS.forEach((p) => $(p).classList.toggle('hidden', p !== id)); current = id; if (id !== 'shopPanel') api?.previewActive(false); }
const click = (el, fn) => (typeof el === 'string' ? $(el) : el).addEventListener('click', () => { api.initAudio(); api.sfx.click(); fn(); });

// ---------------- HUD ----------------
let msgTimer = null;
export function message(text, ms = 1300) {
  const m = $('message'); m.textContent = text; m.classList.remove('hidden');
  const inGame = !current && !$('hud').classList.contains('hidden'); // during play: floating text, no box
  m.classList.toggle('float', inGame);
  m.style.animation = 'none'; void m.offsetWidth; m.style.animation = '';
  m.style.animationDuration = inGame ? ms + 'ms' : '';
  clearTimeout(msgTimer); msgTimer = setTimeout(() => m.classList.add('hidden'), ms);
}
export function hudStart(o) {
  showPanel(null); $('hud').classList.remove('hidden');
  $('hudLevel').textContent = o.endless ? '♾️' : o.challenge ? '🎯 DAILY' : `${t('lv')} ${o.lvl}`;
  $('progress').classList.toggle('hidden', !!o.endless); $('hudDist').classList.toggle('hidden', !o.endless);
  if (!o.keep) { $('score').textContent = 0; $('progressFill').style.width = '0%'; $('hudDist').textContent = t('distance', { n: 0 }); }
  hudLives(o.lives, o.max); $('powers').innerHTML = '';
  $('controls').classList.toggle('hidden', save.settings.control !== 'joystick');
  $('jumpBtn2').classList.toggle('hidden', !(save.settings.control === 'drag' && save.settings.jump === 'button'));
}
export function hudHide() { $('hud').classList.add('hidden'); $('controls').classList.add('hidden'); $('jumpBtn2').classList.add('hidden'); }
export function hudLives(l, max) { $('lives').textContent = '❤️'.repeat(Math.max(0, l)) + '🤍'.repeat(Math.max(0, max - l)); }
export function hudCoins(n) { $('score').textContent = n; }
export function hudProgress(f) { $('progressFill').style.width = `${f * 100}%`; }
export function hudDistance(m) { $('hudDist').textContent = t('distance', { n: m }); }
export function hudPowers(p, combo = 0) {
  $('powers').innerHTML = Object.keys(p).filter((k) => p[k] > 0.05).map((k) => `<span class="power">${t('p_' + k)} ${Math.ceil(p[k])}s</span>`).join('');
  const c = $('comboPill'); c.classList.toggle('hidden', !combo); if (combo) c.textContent = `🔥 ×${combo}`;
}
export function fps(n) { const f = $('fps'); f.classList.toggle('hidden', !save.settings.showFps); f.textContent = `${n} FPS`; }
export function showTutorial(on) { $('tutorial').classList.toggle('hidden', !on); }
export function showPause(on) { if (on) { showPanel('pausePanel'); $('controls').classList.add('hidden'); } else { showPanel(null); $('controls').classList.toggle('hidden', save.settings.control !== 'joystick'); } }

// ---------------- Popups ----------------
let popupCb = null, popupAltCb = null;
// opts: { ok: 'label', alt: 'label', onAlt: fn }
export function popup(icon, title, text, cb, opts = {}) {
  $('popupIcon').innerHTML = icon; $('popupTitle').textContent = title; $('popupText').innerHTML = text || '';
  $('popupOk').textContent = opts.ok || t('ok');
  const alt = $('popupAlt'); alt.classList.toggle('hidden', !opts.alt); alt.textContent = opts.alt || '';
  $('popup').classList.remove('hidden'); popupCb = cb || null; popupAltCb = opts.onAlt || null;
}
function closePopup() { $('popup').classList.add('hidden'); const cb = popupCb; popupCb = null; popupAltCb = null; cb && cb(); }
function closePopupAlt() { $('popup').classList.add('hidden'); const cb = popupAltCb; popupCb = null; popupAltCb = null; cb && cb(); }
function rewardPopup(got) {
  if (!got) return;
  if (got.cat === 'coins') return popup('🪙', t('youWon'), coinSpan(got.n));
  const icon = got.cat === 'ball' ? `<img src="${api.ballThumb(got.item.id)}" width="90">` : (got.item.icon || got.item.emoji || '✨');
  popup(icon, t('youWon'), got.item.name);
}
function rarePopups(rares) { if (rares?.length) setTimeout(() => popup(`<img src="${api.ballThumb(rares[0].id)}" width="90">`, `${t('rare')}!`, rares[0].name), 900); }

// ---------------- Menu ----------------
function updateWallets() { document.querySelectorAll('.walletAmt').forEach((e) => (e.textContent = save.coins)); }
// Red dots only for something new inside (newly affordable item / claimable mission).
// Once the player opens that panel the dot stays off until something new appears. Hidden while offline.
const shopSig = () => (affordableNew() ? 'new' : ''); // only when a new item can be bought (cleared when the shop is opened)
const missionSig = () => { const c = claimableCount(); return c > 0 ? `${todayStr()}|${c}` : ''; };
function seenDots() { save.dots = save.dots || {}; return save.dots; }
function updateDots() {
  const on = isOnline(), d = seenDots(), ss = shopSig(), ms = missionSig();
  $('shopDot').classList.toggle('hidden', !on || !ss);
  $('missionDot').classList.toggle('hidden', !on || !ms || d.mission === ms);
  $('shopNew').classList.add('hidden');
}
function markDot(k) { seenDots()[k] = k === 'shop' ? shopSig() : missionSig(); persist(); }
export function goMenu() {
  hudHide(); showTutorial(false); updateWallets(); updateDots(); showPanel('menu'); api.showMenuScene();
}

// ---------------- Level select ----------------
let selWorld = 'meadow';
function worldBg(id) { const T = THEMES[id]; return `linear-gradient(180deg, ${hex(T.skyTop)}, ${hex(T.top)})`; }
function buildLevels() {
  const tabs = $('worldTabs'); tabs.innerHTML = '';
  WORLDS.forEach((w) => {
    const b = document.createElement('button'), owned = ownsWorld(w.id);
    b.className = `wtab${w.id === selWorld ? ' on' : ''}${owned ? '' : ' locked'}`; b.style.background = worldBg(w.id);
    b.innerHTML = `<b>${owned ? w.icon : '🔒'}</b>${tName(w.name)}`;
    click(b, () => { selWorld = w.id; buildLevels(); }); tabs.appendChild(b);
  });
  const w = worldById(selWorld); $('worldTitle').textContent = `${w.icon} ${tName(w.name)}`;
  const grid = $('levelGrid'), lockBox = $('worldLocked');
  grid.innerHTML = '';
  if (!ownsWorld(selWorld)) {
    grid.classList.add('hidden'); lockBox.classList.remove('hidden');
    const prevW = WORLDS[WORLDS.findIndex((x) => x.id === w.id) - 1];
    lockBox.innerHTML = `<div class="big-emoji">${w.icon}</div><b>${t('buyWorld', { w: tName(w.name) })}</b>` + (prevW ? `<p class="small">${t('orFinish', { w: globalLevel(WORLDS.indexOf(prevW), LEVELS_PER_WORLD) })}</p>` : '');
    const btn = document.createElement('button'); btn.className = 'main-btn small-btn'; btn.innerHTML = coinSpan(w.price); btn.disabled = save.coins < w.price;
    click(btn, () => buy(w.price, () => { save.worlds.push(w.id); }, () => buildLevels())); lockBox.appendChild(btn);
    return;
  }
  grid.classList.remove('hidden'); lockBox.classList.add('hidden');
  const p = prog(selWorld);
  for (let i = 1; i <= LEVELS_PER_WORLD; i++) {
    const b = document.createElement('button'), locked = i > p.unlocked, st = p.stars[i] || 0;
    b.className = `lvl${locked ? ' locked' : ''}`; b.style.background = worldBg(selWorld);
    const gl = globalLevel(WORLDS.findIndex((w) => w.id === selWorld), i);
    b.innerHTML = locked ? '🔒' : `${gl}<small>${'★'.repeat(st)}${'☆'.repeat(3 - st)}</small>`;
    if (!locked) click(b, () => api.startLevel(selWorld, i));
    grid.appendChild(b);
  }
  setTimeout(() => tabs.querySelector('.on')?.scrollIntoView({ inline: 'center', block: 'nearest' }), 0);
}

// ---------------- Shop ----------------
let shopTab = 'balls';
// Shop, gifts and the lucky spin need the internet
// Offline: online-only features show a "No internet connection" popup
function adFail() { message(isOnline() ? t('adNotReady') : t('noNetTitle'), 2500); }
function needNet() { if (isOnline()) return false; api.sfx.error(); popup('📶', t('noNetTitle'), esc(t('noNetText'))); return true; }
export function worldOpened(id) { const nw = worldById(id); if (nw) { api.sfx.gift(); popup(nw.icon, t('worldOpened'), tName(nw.name)); } }
function buy(price, give, after) {
  if (needNet()) return false;
  if (save.coins < price) { api.sfx.error(); message(t('notEnough')); return false; }
  save.coins -= price; give(); persist(); api.sfx.buy(); api.vibrate('light'); updateWallets(); after && after();
  return true;
}
function preview(cfg = {}) { api.previewSet({ ball: save.equip.ball, eyes: save.equip.eyes, hat: save.equip.hat, face: save.equip.face, back: save.equip.back, ...cfg }); }
function trailSwatch(tr) {
  if (tr.emoji) return `<div class="ico" style="background:rgba(255,255,255,.15)">${tr.emoji}</div>`;
  const g = { ball: '#ffb52e,#ffe28a', rainbow: '#ff4f4f,#ffe14a,#5ad65a,#3fb7ff,#b05aff', fire: '#fff27a,#ff7a1a,#c81a00', ice: '#ffffff,#8ad8ff', gold: '#fff6c0,#ffd23a,#c89400', neon: '#2ff7ff,#ff4fd8', ocean: '#1a99ff,#1acfb3,#1ab8e0', toxic: '#80ff1a,#33ff1a,#1aff1a', sunset: '#ff8c4d,#ff6a80,#ff4db3', candy: '#ff4d99 0 25%,#ffffff 25% 50%,#ff4d99 50% 75%,#ffffff 75%', bd: '#e01e34 0 33%,#ffffff 33% 66%,#1e4fd8 66%', galaxy: '#7a3aff,#b05aff,#3a1a8a', aurora: '#3affb0,#5ad1ff,#b07aff', lava: '#ffe14a,#ff5a1f,#8a0a00', mint: '#b8ffe0,#3ad8a0', sakura: '#ffd6e8,#ff8fbf', ocean2: '#003a8a,#1ab8ff', royal: '#2a1a8a,#ffd23a' }[tr.look] || (tr.color ? `#${tr.color.toString(16).padStart(6, '0')},#ffffff` : '#7ad8ff,#ffffff');
  return `<div class="ico" style="background:linear-gradient(135deg,${g})">${tr.mode === 'spark' ? '⚡' : ''}</div>`;
}
function itemCard({ thumb, name, owned, equipped, price, rare, rareHow, onBuy, onEquip, onPreview, removable, legend }) {
  const d = document.createElement('div'); d.className = `item${equipped ? ' equipped' : ''}${legend ? ' legend' : ''}`;
  // owned items: tap anywhere on the card to equip (or take off a removable one). Buying stays on the coin button.
  if (owned && onEquip && (!equipped || removable)) d.addEventListener('click', (e) => { if (e.target.closest('button')) return; api.initAudio(); api.sfx.click(); onEquip(); });
  d.innerHTML = `${rare ? `<span class="rare">${t('rare')}</span>` : ''}${legend ? `<span class="leg">${t('legendary')}</span>` : ''}${thumb}<b>${name}</b>`;
  const b = document.createElement('button');
  if (equipped) { b.textContent = removable ? t('remove') : t('equipped'); b.className = removable ? 'equip' : 'on'; if (removable) click(b, onEquip); }
  else if (owned) { b.textContent = t('equip'); b.className = 'equip'; click(b, onEquip); }
  else if (rare) { b.textContent = '🔒'; b.disabled = true; const how = document.createElement('span'); how.className = 'how'; how.textContent = rareHow; d.appendChild(how); }
  else { b.innerHTML = coinSpan(price); if (save.coins < price) b.disabled = true; click(b, onBuy); }
  d.appendChild(b);
  if (onPreview) d.addEventListener('click', (e) => { if (e.target !== b) onPreview(); });
  return d;
}
function buildOffer() {
  const o = dailyOffer(), box = $('offer');
  if (!o) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
  const left = Math.max(0, end - now), h = Math.floor(left / 3600000), m = Math.floor(left / 60000) % 60;
  const img = o.cat === 'ball' ? `<img src="${api.ballThumb(o.item.id)}">` : `<div class="oi">${o.item.emoji || '✨'}</div>`;
  box.innerHTML = `${img}<div class="ot">${t('offer')}: ${o.item.name} <s style="opacity:.7">${o.item.price}</s><small>⏱ ${t('offerEnds', { t: `${h}h ${m}m` })}</small></div>`;
  const b = document.createElement('button'); b.innerHTML = coinSpan(o.price); box.appendChild(b);
  click(b, () => buy(o.price, () => { save.owned[o.cat].push(o.item.id); save.equip[o.cat] = o.item.id; }, () => { api.applyLook(); buildShop(); }));
}
function updateShopAd() {
  const b = $('shopAdCoins'); if (!b) return;
  const left = Ads.freeCoinsLeft();
  b.innerHTML = left > 0 ? `📺 +${Ads.adCoinAmount()} <small>(${left})</small>` : '📺 ✔'; b.disabled = left <= 0;
}
async function shopAdCoins() {
  if (Ads.freeCoinsLeft() <= 0) return;
  const b = $('shopAdCoins'); b.disabled = true;
  if (await Ads.rewarded()) { Ads.useFreeCoins(); save.coins += Ads.adCoinAmount(); persist(); api.sfx.gift(); updateWallets(); message(`+${Ads.adCoinAmount()} 🪙`); buildShop(); }
  else { adFail(); }
  updateShopAd();
}
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
// fill ball pictures that are not ready yet, a few per frame, so the shop opens at once
function fillThumbs(grid) {
  const imgs = [...grid.querySelectorAll('img[data-ball]')].filter((i) => i.src === BLANK);
  const step = () => { for (let k = 0; k < 6 && imgs.length; k++) { const i = imgs.shift(); i.src = api.ballThumb(i.dataset.ball); } if (imgs.length) requestAnimationFrame(step); };
  if (imgs.length) requestAnimationFrame(step);
}
function buildShop() {
  updateShopAd();
  updateWallets(); buildOffer(); preview();
  const tabs = $('shopTabs'); tabs.innerHTML = '';
  ['balls', 'worlds', 'trails', 'style', 'upgrades', 'special'].forEach((k) => {
    const b = document.createElement('button'); b.className = `tab${shopTab === k ? ' on' : ''}`;
    b.textContent = t('t_' + k) + (k === 'special' && (giftAvailable() || freeSpin()) ? ' 🔴' : '');
    click(b, () => { shopTab = k; buildShop(); }); tabs.appendChild(b);
  });
  const grid = $('shopGrid'); grid.innerHTML = ''; grid.classList.toggle('wide', shopTab === 'upgrades' || shopTab === 'special');
  const re = () => { api.applyLook(); buildShop(); };
  if (shopTab === 'balls') {
    for (const b of BALLS) {
      const owned = save.owned.ball.includes(b.id);
      grid.appendChild(itemCard({ thumb: `<img src="${api.ballThumbCached(b.id) || BLANK}" data-ball="${b.id}">`, name: b.name, owned, equipped: save.equip.ball === b.id, price: b.price, legend: b.legendary,
        rare: !!b.rare && !owned, rareHow: b.rare ? t('rare_' + b.rare) : '',
        onBuy: () => buy(b.price, () => { save.owned.ball.push(b.id); save.equip.ball = b.id; }, re),
        onEquip: () => { save.equip.ball = b.id; persist(); re(); }, onPreview: () => preview({ ball: b.id }) }));
    }
    fillThumbs(grid);
  } else if (shopTab === 'worlds') {
    for (const w of WORLDS) {
      const owned = ownsWorld(w.id);
      grid.appendChild(itemCard({ thumb: `<div class="ico" style="background:${worldBg(w.id)}">${w.icon}</div>`, name: tName(w.name), owned, equipped: false, price: w.price,
        onBuy: () => buy(w.price, () => save.worlds.push(w.id), () => { buildShop(); message(`${w.icon} ${t('bought')}`); }),
        onEquip: () => { selWorld = w.id; buildLevels(); showPanel('levelsPanel'); } }));
      if (owned) grid.lastChild.querySelector('button').textContent = '▶';
    }
  } else if (shopTab === 'trails') {
    for (const tr of TRAILS) {
      const owned = save.owned.trail.includes(tr.id);
      grid.appendChild(itemCard({ thumb: trailSwatch(tr), name: tr.name, owned, equipped: save.equip.trail === tr.id, price: tr.price,
        onBuy: () => buy(tr.price, () => { save.owned.trail.push(tr.id); save.equip.trail = tr.id; }, re),
        onEquip: () => { save.equip.trail = tr.id; persist(); re(); }, legend: tr.price >= 40000 }));
    }
  } else if (shopTab === 'style') {
    const groups = [['eyes', t('eyes')], ['hat', t('hats')], ['face', t('face')], ['back', t('backSlot')]];
    for (const [slot, label] of groups) {
      const h = document.createElement('div'); h.className = 'subhead'; h.textContent = label; grid.appendChild(h);
      for (const s of STYLE.filter((x) => x.slot === slot)) {
        const owned = save.owned.style.includes(s.id), eq = save.equip[slot] === s.id;
        grid.appendChild(itemCard({ thumb: `<div class="ico" style="background:rgba(255,255,255,.15)">${s.icon}</div>`, name: s.name, owned, equipped: eq, price: s.price, removable: true, legend: s.price >= 40000,
          onBuy: () => buy(s.price, () => { save.owned.style.push(s.id); save.equip[slot] = s.id; }, re),
          onEquip: () => { save.equip[slot] = eq ? null : s.id; persist(); re(); }, onPreview: () => preview({ [slot]: s.id }) }));
      }
    }
    const h = document.createElement('div'); h.className = 'subhead'; h.textContent = t('pets'); grid.appendChild(h);
    for (const p of PETS) {
      const owned = save.owned.pet.includes(p.id), eq = save.equip.pet === p.id;
      grid.appendChild(itemCard({ thumb: `<div class="ico" style="background:rgba(255,255,255,.15)">${p.icon}</div>`, name: p.name, owned, equipped: eq, price: p.price, removable: true, legend: p.price >= 40000,
        onBuy: () => buy(p.price, () => { save.owned.pet.push(p.id); save.equip.pet = p.id; }, re),
        onEquip: () => { save.equip.pet = eq ? null : p.id; persist(); re(); } }));
    }
  } else if (shopTab === 'upgrades') {
    for (const u of UPGRADES) {
      const lvl = save.upgrades[u.id] || 0, max = u.costs.length, row = document.createElement('div'); row.className = 'row';
      row.innerHTML = `<div class="rt">${t('u_' + u.id)}<div class="pips">${u.costs.map((_, i) => `<i class="${i < lvl ? 'on' : ''}"></i>`).join('')}</div></div>`;
      const b = document.createElement('button');
      if (lvl >= max) { b.textContent = t('max'); b.className = 'done'; }
      else { const c = u.costs[lvl]; b.innerHTML = coinSpan(c); b.disabled = save.coins < c; click(b, () => buy(c, () => { save.upgrades[u.id] = lvl + 1; }, buildShop)); }
      row.appendChild(b); grid.appendChild(row);
    }
  } else if (shopTab === 'special') {
    const addRow = (icon, title, sub, btnHtml, onClick, cls = '', disabled = false) => {
      const row = document.createElement('div'); row.className = 'row';
      row.innerHTML = `<div class="ri">${icon}</div><div class="rt">${title}<small>${sub}</small></div>`;
      const b = document.createElement('button'); b.innerHTML = btnHtml; if (cls) b.className = cls; b.disabled = disabled;
      if (onClick && !disabled) click(b, onClick);
      row.appendChild(b); grid.appendChild(row);
    };
    const gday = giftDay();
    addRow('🎁', t('dailyGift'), `${t('dayN', { n: gday })} · ${coinSpan(DAILY_REWARDS[gday - 1])}${gday === 7 ? ' + 📦' : ''}`, giftAvailable() ? t('claim') : t('claimed'),
      () => { if (needNet()) return; const r = claimGift(); if (r) { api.sfx.gift(); popup('🎁', t('dailyGift'), `${t('dayN', { n: r.day })}: ${coinSpan(r.coins)}`, () => r.box && rewardPopup(r.box)); buildShop(); updateDots(); } }, giftAvailable() ? 'green' : 'done', !giftAvailable());
    const left = Ads.freeCoinsLeft();
    if (isOnline()) addRow('📺', t('adCoins'), t('adCoinsSub', { n: left }), left > 0 ? `${t('adWatch')} +${Ads.adCoinAmount()}` : '✔',
      async () => { if (await Ads.rewarded()) { Ads.useFreeCoins(); save.coins += Ads.adCoinAmount(); persist(); api.sfx.gift(); updateWallets(); message(`+${Ads.adCoinAmount()} 🪙`); buildShop(); } else adFail(); },
      left > 0 ? 'green' : 'done', left <= 0);
    if (isOnline() && !giftAvailable() && save.ads.giftDay !== todayStr()) {
      const g = DAILY_REWARDS[(((save.daily.streak || 1) - 1) % 7)];
      addRow('🎁', t('adGift'), t('adGiftSub', { n: g }), t('adWatch'),
        async () => { if (await Ads.rewarded()) { save.ads.giftDay = todayStr(); save.coins += g; persist(); api.sfx.gift(); updateWallets(); message(`+${g} 🪙`); buildShop(); } else adFail(); }, 'green');
    }
    addRow('🎡', t('spin'), '', freeSpin() ? t('spinFree') : t('spinCost', { n: SPECIAL.spin }), openSpin, freeSpin() ? 'green' : '');
    addRow('🏆', t('legendPack'), `${t('legendPackSub')}`, legendPackOwned() ? '✔' : coinSpan(SPECIAL.legendPack),
      () => { if (needNet()) return; if (buyLegendPack()) { api.sfx.buy(); api.applyLook(); updateWallets(); popup(`<img src="${api.ballThumb(LEGEND_PACK.ball)}" width="90">`, t('legendPack'), t('legendPackSub')); buildShop(); } else { api.sfx.error(); message(t('notEnough')); } },
      legendPackOwned() ? 'done' : '', legendPackOwned());
    addRow('📦', t('mystery'), '', coinSpan(SPECIAL.mystery), () => buy(SPECIAL.mystery, () => {}, () => { const got = openMysteryBox(); rewardPopup(got); api.applyLook(); buildShop(); }));
    addRow('🛡️', t('startShield'), t('youHave', { n: save.items.startShield }), coinSpan(SPECIAL.startShield), () => buy(SPECIAL.startShield, () => { save.items.startShield += 3; }, buildShop));
    addRow('⏭️', t('skipTicket'), t('youHave', { n: save.items.skip }), coinSpan(SPECIAL.skip), () => buy(SPECIAL.skip, () => { save.items.skip += 1; }, buildShop));
  }
}

// ---------------- Lucky spin ----------------
let spinning = false, wheelAngle = 0;
function buildWheel() {
  const n = SPIN_PRIZES.length, cols = ['#ff5a8a', '#ffb52e', '#5ad1ff', '#7ee37a', '#b05aff', '#ff7a3a', '#3fb7ff', '#ffd23a'];
  const w = $('wheel');
  w.style.background = `conic-gradient(${SPIN_PRIZES.map((p, i) => `${cols[i % cols.length]} ${i * 360 / n}deg ${(i + 1) * 360 / n}deg`).join(',')})`;
  w.innerHTML = SPIN_PRIZES.map((p, i) => { const a = (i + 0.5) * 360 / n; return `<span style="transform:translate(-50%,-50%) rotate(${a}deg) translateY(-84px) rotate(${-a}deg)">${p.type === 'coins' ? '🪙' + p.label : p.label}</span>`; }).join('');
}
function openSpin() { if (needNet()) return; buildWheel(); updateSpinBtn(); $('spinPop').classList.remove('hidden'); }
function updateSpinBtn() {
  $('spinGo').innerHTML = freeSpin() ? t('spinFree') : t('spinCost', { n: SPECIAL.spin });
  const sa = $('spinAd'); sa.textContent = t('adSpin'); sa.classList.toggle('hidden', freeSpin() || save.ads.spinDay === todayStr());
}
function doSpin(paidByAd) {
  if (spinning || needNet()) return;
  let mode = 'free';
  if (paidByAd === true) mode = 'ad';
  else if (!freeSpin()) { if (save.coins < SPECIAL.spin) { api.sfx.error(); message(t('notEnough')); return; } save.coins -= SPECIAL.spin; mode = 'coins'; }
  else save.spin.last = todayStr();
  persist(); updateWallets();
  spinning = true;
  const idx = spinWheel(mode), n = SPIN_PRIZES.length, seg = 360 / n;
  const target = 360 - (idx + 0.5) * seg;
  wheelAngle += 360 * 5 + ((target - (wheelAngle % 360)) + 360) % 360;
  $('wheel').style.transform = `rotate(${wheelAngle}deg)`;
  let ticks = 0; const tk = setInterval(() => { api.sfx.tick(); if (++ticks > 24) clearInterval(tk); }, 120);
  setTimeout(() => {
    spinning = false; const p = SPIN_PRIZES[idx], got = givePrize(p); persist(); updateWallets(); updateSpinBtn(); api.sfx.gift();
    if (got) rewardPopup(got);
    else popup(p.type === 'coins' ? '🪙' : p.label, t('youWon'), p.type === 'coins' ? coinSpan(p.n) : p.type === 'ticket' ? t('tickets').replace('×3', '×1') : t('startShield').replace('×3', '×1'));
    if (current === 'shopPanel') buildShop(); updateDots();
  }, 3300);
}

// ---------------- Endless ----------------
let endlessWorld = null;
function buildTour() {
  const box = $('tourBox'); box.innerHTML = '';
  const w = api.tourWorld(), left = Math.max(0, Cloud.weekEnds() - Date.now());
  const d = Math.floor(left / 86400000), h = Math.floor(left / 3600000) % 24;
  if (save.tour?.week !== Cloud.weekId()) save.tour = { ...(save.tour || {}), week: Cloud.weekId(), best: 0 };
  const row = document.createElement('div'); row.className = 'row';
  row.innerHTML = `<div class="ri">📅</div><div class="rt">${esc(t('tournament'))}<small>${esc(t('tourSub', { w: `${w.icon} ${tName(w.name)}`, t: d ? `${d}d ${h}h` : `${h}h` }))}</small><small>${esc(t('tourBest', { n: save.tour.best || 0 }))}</small><small>${esc(t('tourPrize'))}</small></div>`;
  const rk = document.createElement('button'); rk.textContent = '🏆'; click(rk, () => openBoard('tour')); row.appendChild(rk);
  box.appendChild(row);
  const play = document.createElement('button'); play.className = 'main-btn small-btn'; play.textContent = t('tourPlay');
  click(play, () => {
    if (needNet()) return;
    if (!Cloud.cloud.user) return openBoard('tour');
    api.startTour();
  });
  box.appendChild(play);
}
function buildEndless() {
  $('endlessBest').textContent = t('bestDist', { n: save.stats.endlessBest });
  buildTour();
  if (!endlessWorld || !ownsWorld(endlessWorld)) endlessWorld = ownsWorld(save.lastWorld) ? save.lastWorld : 'meadow';
  const box = $('endlessWorlds'); box.innerHTML = '';
  WORLDS.filter((w) => ownsWorld(w.id)).forEach((w) => {
    const b = document.createElement('button'); b.className = `chip${w.id === endlessWorld ? ' on' : ''}`; b.style.background = worldBg(w.id);
    b.innerHTML = `${w.icon} ${tName(w.name)}`; click(b, () => { endlessWorld = w.id; buildEndless(); }); box.appendChild(b);
  });
}

// ---------------- Missions ----------------
let mTab = 'daily';
function buildMissions() {
  ensureMissions();
  document.querySelectorAll('[data-mtab]').forEach((b) => b.classList.toggle('on', b.dataset.mtab === mTab));
  const list = $('missionList'); list.innerHTML = '';
  const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0); const left = end - now;
  $('missionReset').textContent = mTab === 'daily' ? t('resetIn', { t: `${Math.floor(left / 3600000)}h ${Math.floor(left / 60000) % 60}m` }) : '';
  const row = (text, prog, target, reward, claimed, onClaim) => {
    const r = document.createElement('div'); r.className = 'row'; const f = Math.min(1, prog / target);
    r.innerHTML = `<div class="rt">${text}<small>${Math.min(prog, target)} / ${target}</small><div class="bar"><i style="width:${f * 100}%"></i></div></div>`;
    const b = document.createElement('button');
    if (claimed) { b.textContent = '✔'; b.className = 'done'; }
    else if (prog >= target) { b.innerHTML = `${t('claim')} ${coinSpan(reward)}`; b.className = 'green'; click(b, () => { if (!needNet()) onClaim(); }); }
    else { b.innerHTML = coinSpan(reward); b.className = 'done'; }
    r.appendChild(b); list.appendChild(r);
  };
  const rewardCoins = (n) => { save.coins += n; persist(); api.sfx.gift(); api.vibrate('light'); updateWallets(); updateDots(); buildMissions(); message(`+${n} 🪙`); };
  if (mTab === 'daily') {
    const done = save.challenge?.day === todayStr(), c = api.challengeLevel(), w = worldById(c.worldId);
    const r = document.createElement('div'); r.className = 'row';
    r.innerHTML = `<div class="ri">🎯</div><div class="rt">${esc(t('challenge'))}<small>${w.icon} ${esc(tName(w.name))} · ${esc(done ? t('challengeDone') : t('challengeSub', { n: api.CHALLENGE_COINS }))}</small></div>`;
    const b = document.createElement('button'); b.className = done ? 'done' : 'green'; b.textContent = done ? '✔ ▶' : '▶';
    click(b, () => { if (!needNet()) api.startChallenge(); }); r.appendChild(b); list.appendChild(r);
  }
  if (mTab === 'daily') save.missions.list.forEach((m) => row(t('m_' + m.id, { n: m.target }), m.progress, m.target, m.reward, m.claimed, () => { m.claimed = true; rewardCoins(m.reward); }));
  else ACHIEVEMENTS.forEach((a) => row(t(a.key, { n: a.n }), a.stat(), a.n, a.reward, !!save.achievements[a.id], () => { save.achievements[a.id] = true; rewardCoins(a.reward); }));
}

// ---------------- Settings ----------------
let showMore = false, resetArmed = 0;
let deleteArmed = 0;
function buildSettings() {
  const body = $('settingsBody'), s = save.settings; body.innerHTML = '';
  const sec = (k) => { const d = document.createElement('div'); d.className = 'sec'; d.textContent = t(k); body.appendChild(d); };
  const row = (label, el) => { const d = document.createElement('div'); d.className = 'setting'; d.innerHTML = `<span>${label}</span>`; d.appendChild(el); body.appendChild(d); };
  const after = (k) => {
    persist();
    if (['music', 'sfx', 'musicVol', 'sfxVol'].includes(k)) api.applyAudioSettings();
    if (['quality', 'shadows', 'particles', 'trailFx', 'battery'].includes(k)) { api.applyGraphics(); if (k === 'quality' || k === 'battery') api.reloadScene(); }
    if (k === 'vibe' && s.vibe) api.vibrate('medium');
    if (k === 'lang') { applyI18n(); goMenuTexts(); initNotify(); }
    if (k === 'reminders') initNotify(s.reminders);
    if (k === 'bigText') document.body.classList.toggle('big', s.bigText);
    if (k === 'showFps') $('fps').classList.toggle('hidden', !s.showFps);
  };
  const toggle = (k, label) => { const b = document.createElement('button'); b.className = `toggle${s[k] ? ' on' : ''}`; b.textContent = s[k] ? t('on') : t('off'); click(b, () => { s[k] = !s[k]; after(k); buildSettings(); }); row(label, b); };
  const choice = (k, label, opts, labels) => { const b = document.createElement('button'); b.className = 'choice'; b.textContent = labels ? labels[opts.indexOf(s[k])] ?? s[k] : t(String(s[k])); click(b, () => { s[k] = opts[(opts.indexOf(s[k]) + 1) % opts.length]; after(k); buildSettings(); }); row(label, b); };
  const slider = (k, label, min, max, step) => { const i = document.createElement('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = s[k]; i.addEventListener('input', () => { s[k] = Number(i.value); after(k); }); row(label, i); };
  const link = (label, fn, cls = '') => { const b = document.createElement('button'); b.className = `linkbtn ${cls}`; b.textContent = label; click(b, fn); body.appendChild(b); return b; };

  sec('s_sound'); toggle('music', t('music')); slider('musicVol', t('musicVol'), 0, 1, 0.05); toggle('sfx', t('sfx')); slider('sfxVol', t('sfxVol'), 0, 1, 0.05); toggle('vibe', t('vibe'));
  sec('s_controls'); choice('control', t('controls'), ['drag', 'joystick']); slider('sens', t('sens'), 5, 14, 0.5); choice('jump', t('jumpBy'), ['tap', 'swipe', 'button']); choice('difficulty', t('difficultyLbl'), ['easy', 'normal', 'hard']); choice('ballSpeed', t('ballSpeed'), ['slow', 'normal', 'fast']); toggle('ghost', t('ghost')); toggle('reminders', t('reminders'));
  sec('s_graphics'); choice('quality', t('quality'), ['auto', 'low', 'medium', 'high']); toggle('battery', t('battery'));
  const more = link(showMore ? t('s_less') : t('s_more'), () => { showMore = !showMore; buildSettings(); }); more.style.textAlign = 'center';
  if (showMore) {
    choice('vibeStrength', t('vibeStrength'), ['light', 'normal', 'strong']);
    choice('fps', t('fps'), [60, 30], ['60', '30']); choice('camera', t('camera'), ['near', 'normal', 'far']);
    toggle('shadows', t('shadows')); toggle('trailFx', t('trailFx')); toggle('particles', t('particles')); toggle('shake', t('shake')); toggle('showFps', t('showFps')); toggle('bigText', t('bigText'));
    sec('stats');
    const st = save.stats, g = document.createElement('div'); g.className = 'statgrid';
    const hrs = Math.floor(st.time / 3600), mins = Math.floor(st.time / 60) % 60;
    [[t('st_time'), `${hrs}h ${mins}m`], [t('st_coins'), st.coins], [t('st_jumps'), st.jumps], [t('st_falls'), st.falls], [t('st_levels'), st.levels], [t('st_bosses'), st.bosses], [t('st_endless'), `${st.endlessBest} m`]]
      .forEach(([a, b]) => { g.innerHTML += `<span>${a}</span><b>${b}</b>`; });
    body.appendChild(g);
    link(t('howTo'), () => showPanel('howtoPanel'));
    link(t('tutorialAgain'), () => { save.tutorialDone = false; persist(); message('✔'); });
    link(t('rate'), () => { save.rate.done = true; persist(); openUrl(GAME.rateUrl); });
    link(t('shareGame'), () => doShare(save.stats.levels));
    link(t('contact'), () => openUrl(GAME.contactUrl));
    link(t('privacy'), () => openUrl(GAME.privacyUrl));
    if (Ads.privacyOptionsNeeded()) link(t('adPrivacy'), () => Ads.showPrivacyOptions());
    link(resetArmed && Date.now() - resetArmed < 3000 ? t('resetConfirm') : t('resetProgress'), () => {
      if (resetArmed && Date.now() - resetArmed < 3000) { resetSave(); resetArmed = 0; message(t('resetDone')); api.applyLook(); updateWallets(); updateDots(); }
      else resetArmed = Date.now();
      buildSettings();
    }, 'danger');
    if (Cloud.cloud.user) link(deleteArmed && Date.now() - deleteArmed < 4000 ? t('deleteConfirm') : t('deleteAccount'), async () => {
      if (deleteArmed && Date.now() - deleteArmed < 4000) {
        deleteArmed = 0; if (needNet()) return;
        try { await Cloud.deleteAccount(); message(t('accountDeleted'), 2500); } catch (e) { message(t('signInFail'), 2500); }
      } else deleteArmed = Date.now();
      buildSettings();
    }, 'danger');
    const c = document.createElement('p'); c.className = 'credits'; c.textContent = t('credits', { v: GAME.version }); body.appendChild(c);
    const as = document.createElement('p'); as.className = 'credits'; as.style.fontSize = '11px'; as.style.opacity = '.75'; as.textContent = Ads.adStatus(); body.appendChild(as);
  }
}

async function doShareText(text) { const r = await shareText(GAME.name, text, GAME.storeUrl); if (r === 'copied') message('📋 ✔'); }

// ---- Sign in with Google (inside Profile) ----
async function signInFlow(after) {
  if (needNet()) return;
  try {
    const r = await Cloud.signIn();
    if (r === 'restored') { popup('☁️', t('cloudRestored'), '', () => location.reload()); }
    else if (r === 'gift') { api.sfx.gift(); popup('🎁', t('loginGift', { n: Cloud.LOGIN_GIFT_COINS }), t('cloudOn')); updateWallets(); }
    else if (r) message('☁️ ' + t('cloudOn'), 2200);
    else message(t('signInFail') + (Cloud.cloud.user ? '' : ' (no user)'), 6000);
    if (r) onlineRewards();
  } catch (e) { message(t('signInFail') + ' (' + String(e?.code || e?.message || e || '?').slice(0, 90) + ')', 8000); }
  after && after();
}
function buildAccount() {
  const box = $('profAccount'); box.innerHTML = '';
  const u = Cloud.cloud.user;
  if (!u) {
    const b = document.createElement('button'); b.className = 'gbtn';
    b.innerHTML = `${G_LOGO}<span>${Cloud.cloud.busy ? '…' : esc(t('signInGoogle'))}</span><em class="gbadge"><i class="coin-ico"></i>+${Cloud.LOGIN_GIFT_COINS}</em>`;
    click(b, () => signInFlow(buildProfile)); box.appendChild(b);
    const note = document.createElement('div'); note.className = 'gnote'; note.textContent = t('saveOnline'); box.appendChild(note);
    return;
  }
  const line = document.createElement('div'); line.className = 'acct-line';
  line.innerHTML = `${G_LOGO}<span>${esc(t('signedInAs', { n: u.email || u.displayName || '' }))}${Cloud.cloud.lastSync ? ' · ☁️' : ''}</span>`;
  const sync = document.createElement('button'); sync.textContent = '☁️';
  click(sync, async () => { if (needNet()) return; try { await Cloud.syncNow(); message('☁️ ' + t('cloudSaved')); } catch (e) { message(t('signInFail')); } buildAccount(); });
  const out = document.createElement('button'); out.textContent = t('signOut');
  click(out, async () => { if (needNet()) return; if (await Cloud.signOut()) location.reload(); else message(t('needNet')); });
  line.append(sync, out); box.appendChild(line);
}
function avatarHtml() {
  const ph = save.profile.photo || Cloud.cloud.user?.photoUrl;
  return ph ? `<img class="photo" src="${esc(ph)}" referrerpolicy="no-referrer">` : `<img src="${api.ballThumb(save.equip.ball)}">`;
}
// Picture from the phone gallery: cut to a square and made small (about 5 KB), so it fits the cloud save
function usePhoto(file) {
  if (!file) return;
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    const S = 128, c = document.createElement('canvas'); c.width = S; c.height = S;
    const m = Math.min(img.naturalWidth, img.naturalHeight);
    c.getContext('2d').drawImage(img, (img.naturalWidth - m) / 2, (img.naturalHeight - m) / 2, m, m, 0, 0, S, S);
    save.profile.photo = c.toDataURL('image/jpeg', 0.8); persist(); URL.revokeObjectURL(url);
    message('📷 ' + t('photoSaved')); buildProfile(); if (Cloud.cloud.user && isOnline()) Cloud.push().catch(() => {});
  };
  img.onerror = () => { URL.revokeObjectURL(url); message(t('photoFail')); };
  img.src = url;
}
// Leaderboard rows. Other players: only Google profile photos (https) are shown, and each row has a report button.
// Reported players are hidden on this phone at once.
const blocked = () => (save.blocked = save.blocked || {});
function lbRows(list, val) {
  const me = Cloud.cloud.user?.uid;
  list = list.filter((d) => d.id === me || !blocked()[d.id]);
  if (!list.length) return `<p>${esc(t('lbEmpty'))}</p>`;
  const pic = (d) => {
    const ok = d.id === me ? (save.profile.photo || d.photo) : (/^https:\/\//.test(d.photo || '') ? d.photo : '');
    return ok ? `<img src="${esc(ok)}" referrerpolicy="no-referrer">` : '<div class="ph">🟠</div>';
  };
  return `<div class="lb-list">${list.map((d, i) => `<div class="lb-row${d.id === me ? ' me' : ''}"><i>${['🥇', '🥈', '🥉'][i] || i + 1}</i>${pic(d)}<span>${esc(d.name || 'Player')}${d.id === me ? ` (${esc(t('lbYou'))})` : ''}</span><b>${val(d)}</b>${d.id === me ? '' : `<button class="lb-rep" data-rep="${esc(d.id)}" aria-label="${esc(t('reportTitle'))}">⚠️</button>`}</div>`).join('')}</div>`;
}
function bindReports(list, reopen) {
  $('popupText').querySelectorAll('[data-rep]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const p = list.find((d) => d.id === b.dataset.rep); if (!p) return;
    popup('⚠️', t('reportTitle'), esc(t('reportText', { n: p.name || 'Player' })), async () => {
      blocked()[p.id] = 1; persist();
      const sent = await Cloud.reportPlayer(p);
      if (!sent) openUrl(`mailto:${GAME.supportEmail}?subject=${encodeURIComponent('Marblo report')}&body=${encodeURIComponent(`Player: ${p.name || ''}\nID: ${p.id}`)}`);
      message(t('reportDone'), 2500); reopen();
    }, { ok: t('reportOk'), alt: t('back'), onAlt: reopen });
  }));
}
async function openBoard(kind) {
  if (needNet()) return;
  const title = kind === 'tour' ? t('tourRanks') : t('lbTitle');
  if (!Cloud.cloud.user) { popup('🌍', title, esc(t('lbNeedLogin')), () => signInFlow(() => { if (current === 'profilePanel') buildProfile(); if (current === 'endlessPanel') buildEndless(); }), { ok: t('signInGoogle'), alt: t('back'), onAlt: () => {} }); return; }
  popup(kind === 'tour' ? '📅' : '🌍', title, esc(t('lbLoading')));
  try {
    const list = kind === 'tour' ? await Cloud.getTour() : await Cloud.getBoard();
    $('popupText').innerHTML = lbRows(list, (d) => `${kind === 'tour' ? d.best || 0 : d.endless || 0} m`);
    bindReports(list, () => openBoard(kind));
  } catch (e) { $('popupText').textContent = t('lbFail'); }
}
// tournament prize + friend invite coins, checked when online and signed in
let rewardsChecked = false;
async function onlineRewards() {
  if (rewardsChecked || !Cloud.cloud.user || !isOnline()) return;
  rewardsChecked = true;
  try {
    const prize = await Cloud.checkTourPrize();
    if (prize) { api.sfx.gift(); updateWallets(); popup('🏆', t('tourWon', { r: prize.rank }), coinSpan(prize.coins)); }
    const n = await Cloud.claimInvites();
    if (n) { api.sfx.gift(); updateWallets(); setTimeout(() => popup('🤝', t('invite'), t('inviteGot', { f: n, n: n * Cloud.INVITE_COINS })), prize ? 2500 : 0); }
  } catch (e) { rewardsChecked = false; }
}
function buildInvite(body) {
  const sec = document.createElement('div'); sec.className = 'sec'; sec.textContent = t('invite'); body.appendChild(sec);
  const sub = document.createElement('p'); sub.className = 'small'; sub.style.margin = '0'; body.appendChild(sub);
  if (!Cloud.cloud.user) { sub.textContent = t('inviteNeedLogin'); return; }
  sub.textContent = t('inviteSub', { n: Cloud.INVITE_COINS });
  const code = Cloud.myCode();
  const mine = document.createElement('div'); mine.className = 'code-box';
  mine.innerHTML = `<span class="small">${esc(t('yourCode'))}</span><b>${code}</b>`;
  const sh = document.createElement('button'); sh.className = 'name-edit'; sh.textContent = '📤';
  click(sh, () => doShareText(t('inviteShare', { code, n: Cloud.INVITE_COINS }))); mine.appendChild(sh); body.appendChild(mine);
  if (save.invite?.used) return;
  const use = document.createElement('div'); use.className = 'code-box';
  const inp = document.createElement('input'); inp.maxLength = 10; inp.placeholder = t('enterCode'); inp.autocomplete = 'off';
  inp.addEventListener('pointerdown', (e) => e.stopPropagation());
  const ok = document.createElement('button'); ok.className = 'main-btn small-btn'; ok.style.minWidth = '70px'; ok.textContent = t('redeem');
  click(ok, async () => {
    if (needNet() || !inp.value.trim()) return;
    ok.disabled = true;
    try {
      const r = await Cloud.redeemCode(inp.value);
      if (r === 'ok') { api.sfx.gift(); updateWallets(); popup('🤝', t('invite'), t('inviteDone', { n: Cloud.INVITE_COINS })); buildProfile(); return; }
      message(t({ bad: 'codeBad', own: 'codeOwn', used: 'codeUsed' }[r] || 'codeBad'), 2200);
    } catch (e) { message(t('lbFail'), 2200); }
    ok.disabled = false;
  });
  use.append(inp, ok); body.appendChild(use);
}

function buildProfile() {
  const p = save.profile, st = save.stats;
  $('profName').value = p.name || ''; $('profName').placeholder = t('namePh');
  const fr = FRAMES.find((f) => f.id === p.frame) || FRAMES[0];
  $('profAvatar').style.background = fr.css;
  $('profAvatar').innerHTML = avatarHtml();
  buildAccount();
  $('profTitle').textContent = '🏷️ ' + t(TITLES.find((x) => x.id === p.title)?.key || 'ti_rookie');
  $('profLv').textContent = `${t('lv')} ${p.level}`;
  $('profXpTxt').textContent = t('xp', { a: p.xp, b: xpNeeded(p.level) });
  $('profXp').style.width = `${Math.min(100, p.xp / xpNeeded(p.level) * 100)}%`;
  const body = $('profBody'); body.innerHTML = '';
  const sec = (k) => { const d = document.createElement('div'); d.className = 'sec'; d.textContent = t(k); body.appendChild(d); };
  // titles
  sec('title'); let box = document.createElement('div'); box.className = 'opts'; body.appendChild(box);
  TITLES.forEach((ti) => { const b = document.createElement('button'), ok = ti.ok(); b.className = `opt${p.title === ti.id ? ' on' : ''}`; b.textContent = (ok ? '' : '🔒 ') + t(ti.key); b.disabled = !ok; click(b, () => { p.title = ti.id; persist(); buildProfile(); }); box.appendChild(b); });
  // frames
  sec('frame'); box = document.createElement('div'); box.className = 'opts'; body.appendChild(box);
  FRAMES.forEach((f) => { const b = document.createElement('button'), ok = p.level >= f.lvl; b.className = `opt fr${p.frame === f.id ? ' on' : ''}`; b.style.background = f.css; b.title = ok ? '' : t('unlockAt', { n: f.lvl }); b.disabled = !ok; if (!ok) b.textContent = '🔒'; click(b, () => { p.frame = f.id; persist(); buildProfile(); }); box.appendChild(b); });
  // records
  sec('records');
  const fav = Object.entries(save.worldPlays || {}).sort((a, b) => b[1] - a[1])[0];
  const favW = fav ? worldById(fav[0]) : null;
  const g = document.createElement('div'); g.className = 'statgrid';
  [[t('r_levels'), st.levels], [t('r_combo'), st.bestCombo || 0], [t('r_endless'), `${st.endlessBest} m`], [t('r_streak'), `🔥 ${save.daily.best || 0}`], [t('r_chests'), `🧰 ${st.chests || 0}`], [t('r_plays'), favW ? `${favW.icon} ${tName(favW.name)}` : '—']]
    .forEach(([a, b]) => { g.innerHTML += `<span>${a}</span><b>${b}</b>`; });
  body.appendChild(g);
  // collection
  sec('collection');
  const c = document.createElement('div'); c.className = 'statgrid';
  [[t('c_balls'), `${save.owned.ball.length} / ${BALLS.length}`], [t('c_trails'), `${save.owned.trail.length} / ${TRAILS.length}`], [t('c_style'), `${save.owned.style.length} / ${STYLE.length}`], [t('c_pets'), `${save.owned.pet.length} / ${PETS.length}`], [t('c_worlds'), `${WORLDS.filter((w) => ownsWorld(w.id)).length} / ${WORLDS.length}`]]
    .forEach(([a, b]) => { c.innerHTML += `<span>${a}</span><b>${b}</b>`; });
  body.appendChild(c);
  // world leaderboard
  const lb = document.createElement('div'); lb.className = 'row';
  lb.innerHTML = `<div class="ri">🌍</div><div class="rt">${esc(t('lbTitle'))}<small>${esc(t('lbEndless'))}: ${st.endlessBest} m</small></div>`;
  const lbb = document.createElement('button'); lbb.className = 'green'; lbb.textContent = '🏆 50'; click(lbb, () => openBoard('board')); lb.appendChild(lbb); body.appendChild(lb);
  buildInvite(body);
}

async function doShare(score) {
  const r = await shareText(GAME.name, t('shareText', { n: score }), GAME.storeUrl);
  if (r === 'copied') message('📋 ✔');
}

// ---------------- Complete / game over ----------------
let levelAdPending = false, skipInterstitial = false, runAdPending = false;
// Full-screen ad after every 3 finished levels (shown when leaving the result screen)
async function leaveComplete(go) {
  if (levelAdPending) { levelAdPending = false; await Ads.afterLevel(); }
  go();
}
async function leaveGameOver(go) {
  if (runAdPending) { runAdPending = false; await Ads.afterRun(); }
  go();
}
export function showComplete(o) {
  $('completeIcon').textContent = o.challenge ? '🎯' : o.boss ? '👑' : '🏆';
  $('completeTitle').textContent = o.challenge ? t('challengeTitle') : o.boss ? t('bossDefeated') : t('levelComplete');
  const spans = $('starRow').children; [...spans].forEach((s) => s.classList.remove('on'));
  for (let i = 0; i < o.stars; i++) setTimeout(() => { spans[i].classList.add('on'); api.sfx.star(i); }, 400 + i * 350);
  $('completeText').innerHTML = (o.boss ? t('allDone', { n: o.earned + o.bonus }) : t('coinsGained', { n: o.earned + o.bonus, c: o.earned, t: o.collected }))
    + (o.gateMult > 1 ? `<br>🚪 ${t('gateBonus', { n: o.gateMult })}` : '') + (o.combo >= 5 ? ` · 🔥 ${t('bestComboTxt', { n: o.combo })}` : '');
  $('completeTime').textContent = o.challenge ? t('time', { t: o.time }) : `${t('time', { t: o.time })} · ${o.record ? t('newRecord') : t('best', { t: o.best })}`;
  if (o.challenge) $('completeText').innerHTML = o.challengeFirst ? t('challengeWin', { n: o.earned + o.bonus }) : t('coinsGained', { n: o.earned, c: o.earned, t: o.collected });
  const lastInWorld = o.lvl >= LEVELS_PER_WORLD;
  const wi = WORLDS.findIndex((w) => w.id === o.worldId), nextW = WORLDS[wi + 1];
  $('nextBtn').textContent = lastInWorld && !nextW ? t('playAgain') : t('nextLevel');
  const ad = $('adDoubleBtn'); ad.textContent = t('adDouble'); ad.disabled = false; ad.classList.toggle('hidden', !(o.earned + o.bonus > 0));
  ad.onclick = async () => {
    ad.disabled = true;
    if (await Ads.rewarded()) { const n = o.earned + o.bonus; save.coins += n; persist(); updateWallets(); api.sfx.gift(); message(`+${n} 🪙 ${t('adThanks')}`, 1800); ad.classList.add('hidden'); skipInterstitial = true; }
    else { ad.disabled = false; adFail(); }
  };
  skipInterstitial = false; levelAdPending = true;
  if (o.offline) $('completeText').innerHTML = `📶 ${esc(t('offlineCoinsDone'))}`;
  if (o.worldWaiting) setTimeout(() => popup('📶', t('noNetTitle'), esc(t('worldWaiting'))), 1500);
  if (o.newWorld) { const nw = worldById(o.newWorld); setTimeout(() => popup(nw.icon, t('worldOpened'), tName(nw.name)), 1500); }
  $('nextBtn').classList.toggle('hidden', !!o.challenge);
  const gl = globalLevel(wi, o.lvl);
  $('nextBtn').onclick = () => leaveComplete(() => {
    api.sfx.click();
    if (o.challenge) { goMenu(); return; }
    // offline: only levels that are already open can be played
    if (!isOnline() && (lastInWorld ? !(nextW && ownsWorld(nextW.id)) : prog(o.worldId).unlocked < o.lvl + 1)) { api.sfx.error(); popup('📶', t('noNetTitle'), esc(t('worldWaiting'))); return; }
    if (!lastInWorld) return api.startLevel(o.worldId, o.lvl + 1);
    if (nextW && ownsWorld(nextW.id)) return api.startLevel(nextW.id, prog(nextW.id).unlocked);
    if (nextW) { goMenu(); selWorld = nextW.id; buildLevels(); showPanel('levelsPanel'); return; }
    api.startLevel(o.worldId, 1);
  });
  $('replayBtn').onclick = () => leaveComplete(() => { api.sfx.click(); if (o.challenge) api.startChallenge(); else api.startLevel(o.worldId, o.lvl); });
  $('shareBtn').onclick = async () => {
    api.sfx.click();
    const big = o.challenge ? '🎯' : `${t('lv')} ${gl}`;
    const img = await makeScoreImage({ big, sub: '★'.repeat(o.stars) + '☆'.repeat(3 - o.stars), ballSrc: api.ballThumb(save.equip.ball), name: save.profile.name });
    const r = await shareImage(img, o.challenge ? t('challengeWin', { n: o.earned + o.bonus }) : t('shareLevel', { n: gl })); if (r === 'copied') message('📋 ✔');
  };
  showPanel('completePanel'); rarePopups(o.rares); updateDots();
  maybeAskRating(!!o.rares?.length || !!o.newWorld);
}

// "Enjoying Marblo?" after 5 wins, then again later if the player chose "Later"
function maybeAskRating(busy) {
  const r = save.rate; if (!r || r.done || r.wins < r.next || !isOnline()) return;
  r.next = r.wins + 15; persist();
  setTimeout(() => popup('⭐', t('rateTitle'), esc(t('rateText')), () => { r.done = true; persist(); openUrl(GAME.rateUrl); }, { ok: t('rateYes'), alt: t('rateLater'), onAlt: () => {} }), busy ? 3200 : 1600);
}

export function showGameOver(o) {
  $('goIcon').textContent = o.endless ? (o.isBest ? '🏅' : '♾️') : '💥';
  $('goTitle').textContent = o.endless ? t('runOver') : t('outOfLives');
  $('gameoverText').innerHTML = o.endless
    ? `${t('distance', { n: o.dist })} ${o.isBest ? '· ' + t('newBest') : ''}<br>${t('bestDist', { n: o.best })} · +${o.coins} 🪙` + (o.offline ? `<br>📶 ${esc(t('offlineEndless'))}` : '') + (o.tour ? `<br>📅 ${t('tourBest', { n: o.tourBest })}` : '')
    : (o.coins ? t('keepCoins', { n: o.coins }) : t('dontGiveUp'));
  const tk = $('contTicket'), cc = $('contCoins'), sk = $('skipBtn');
  tk.classList.add('hidden'); cc.classList.add('hidden'); // continue is only by watching a video now
  sk.classList.toggle('hidden', o.endless || save.items.skip <= 0); sk.textContent = t('skipLevel', { n: save.items.skip });
  const used = api.state.adConts || 0, left = ADS.maxContinues - used;
  const ca = $('contAd'); ca.textContent = `${t('adContinue')} · ${left}/${ADS.maxContinues}`; ca.disabled = false; ca.classList.toggle('hidden', left <= 0);
  runAdPending = !!o.endless;
  const gs = $('goShare'); gs.classList.toggle('hidden', !o.endless);
  gs.onclick = async () => {
    api.sfx.click();
    const img = await makeScoreImage({ big: t('distance', { n: o.dist }), sub: o.tour ? t('tournament') : t('endlessTitle'), ballSrc: api.ballThumb(save.equip.ball), name: save.profile.name });
    const r = await shareImage(img, t('shareRun', { n: o.dist })); if (r === 'copied') message('📋 ✔');
  };
  const tips = t('tips'); $('goTip').textContent = tips[Math.floor(Math.random() * tips.length)];
  showPanel('gameoverPanel'); rarePopups(o.rares);
}

// ---------------- Back button ----------------
export function backPressed() {
  if (!$('popup').classList.contains('hidden')) return closePopup();
  if (!$('spinPop').classList.contains('hidden')) { if (!spinning) $('spinPop').classList.add('hidden'); return; }
  const S = api.state;
  if (S.mode === 'playing' || S.mode === 'intro') return api.pauseGame();
  if (current === 'settingsPanel' && settingsReturn === 'pausePanel') return showPanel('pausePanel');
  if (S.mode === 'paused') return api.resumeGame();
  if (S.mode === 'tutorial' || S.mode === 'complete' || S.mode === 'gameover') return goMenu();
  if (current === 'howtoPanel') return showPanel('settingsPanel');
  if (current && current !== 'menu') { updateWallets(); updateDots(); return showPanel('menu'); }
  api.exitApp();
}

function goMenuTexts() {
  $('gameName').textContent = GAME.name.toUpperCase(); $('gameSub').textContent = GAME.subtitle.toUpperCase();
  $('menuFoot').textContent = '600 LEVELS · 50 WORLDS · ENDLESS FUN';
}

// ---------------- Init ----------------
export function init(a) {
  api = a;
  applyI18n(); goMenuTexts();
  document.body.classList.toggle('big', !!save.settings.bigText);
  const tips = t('tips'); $('loadTip').textContent = tips[Math.floor(Math.random() * tips.length)];
  $('previewBox').appendChild(api.previewCanvas());

  click('playBtn', () => { const w = ownsWorld(save.lastWorld) ? save.lastWorld : 'meadow'; api.startLevel(w, prog(w).unlocked); });
  click('levelsBtn', () => { selWorld = ownsWorld(save.lastWorld) ? save.lastWorld : 'meadow'; buildLevels(); showPanel('levelsPanel'); });
  click('shopBtn', () => { buildShop(); showPanel('shopPanel'); api.previewActive(true); markDot('shop'); markSeen(); });
  click('profileBtn', () => { buildProfile(); showPanel('profilePanel'); });
  click('profShare', async () => {
    const p = save.profile, title = t(TITLES.find((x) => x.id === p.title)?.key || 'ti_rookie');
    const text = t('profileShare', { name: p.name || 'Player', lvl: p.level, title, lv: save.stats.levels, coins: save.stats.coins, run: save.stats.endlessBest });
    // profile card picture (own gallery photo, or the equipped ball) + the text as caption
    const img = await makeScoreImage({ big: `LV ${p.level}`, sub: `${title} · ${save.stats.levels} levels · ${save.stats.endlessBest || 0} m`, ballSrc: p.photo || api.ballThumb(save.equip.ball), name: p.name || 'Player', round: !!p.photo });
    const r = await shareImage(img, text); if (r === 'copied') message('📋 ✔');
  });
  $('profName').addEventListener('change', () => { save.profile.name = $('profName').value.trim().slice(0, 16); persist(); if (Cloud.cloud.user && isOnline()) Cloud.push().catch(() => {}); });
  click('profNameEdit', () => { const i = $('profName'); i.focus(); i.select(); });
  click('profAvatarWrap', () => $('photoInput').click());
  $('photoInput').addEventListener('change', (e) => { usePhoto(e.target.files?.[0]); e.target.value = ''; });
  $('profName').addEventListener('pointerdown', (e) => e.stopPropagation());
  click('endlessBtn', () => { buildEndless(); showPanel('endlessPanel'); });
  click('missionsBtn', () => { buildMissions(); showPanel('missionsPanel'); markDot('mission'); });
  click('settingsBtn', () => { settingsReturn = 'menu'; buildSettings(); showPanel('settingsPanel'); });
  click('pauseSettings', () => { settingsReturn = 'pausePanel'; buildSettings(); showPanel('settingsPanel'); });
  document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', () => {
    api.sfx.click(); updateWallets(); updateDots();
    if (current === 'settingsPanel' && settingsReturn === 'pausePanel') return showPanel('pausePanel');
    showPanel('menu');
  }));
  click('howtoBack', () => showPanel('settingsPanel'));
  document.querySelectorAll('[data-mtab]').forEach((b) => click(b, () => { mTab = b.dataset.mtab; buildMissions(); }));
  click('endlessStart', () => api.startEndless(endlessWorld || 'meadow'));
  click('pauseBtn', () => api.pauseGame());
  click('resumeBtn', () => api.resumeGame());
  click('restartBtn', () => (api.state.tour ? api.startTour() : api.state.endless ? api.startEndless(api.state.worldId) : api.state.challenge ? api.startChallenge() : api.startLevel(api.state.worldId, api.state.lvl)));
  click('homeBtn', goMenu);
  click('menuBtn', () => leaveComplete(goMenu));
  click('retryBtn', () => leaveGameOver(() => (api.state.tour ? api.startTour() : api.state.endless ? api.startEndless(api.state.worldId) : api.state.challenge ? api.startChallenge() : api.startLevel(api.state.worldId, api.state.lvl))));
  click('goMenuBtn', () => leaveGameOver(goMenu));
  click('shopAdCoins', shopAdCoins);
  const dimAds = () => ['adDoubleBtn', 'contAd', 'spinAd', 'shopAdCoins'].forEach((id) => { const e = $(id); if (e) e.classList.toggle('adWait', !Ads.videoReady()); });
  Ads.onAdReady(dimAds); setInterval(dimAds, 1500); dimAds();
  // One tap is enough: when a finger lifts on a button without moving, but the browser swallowed the click
  // (it started a tiny scroll), fire the click ourselves.
  let tStart = null, clicked = false;
  document.addEventListener('click', () => { clicked = true; }, true);
  document.addEventListener('touchstart', (e) => { const p = e.touches[0]; tStart = e.touches.length === 1 ? { x: p.clientX, y: p.clientY, el: e.target.closest?.('button, .item, #profAvatarWrap') } : null; }, { passive: true, capture: true });
  document.addEventListener('touchend', (e) => {
    const s = tStart; tStart = null; if (!s || !s.el) return;
    const p = e.changedTouches[0]; if (Math.hypot(p.clientX - s.x, p.clientY - s.y) > 14) return;
    clicked = false;
    setTimeout(() => { if (!clicked && !s.el.disabled && s.el.isConnected && s.el.offsetParent !== null) s.el.click(); }, 320);
  }, { passive: true, capture: true });
  Cloud.onCloudChange(() => {
    if (!$('settingsPanel').classList.contains('hidden')) buildSettings();
    if (!$('profilePanel').classList.contains('hidden')) buildProfile();
    if (Cloud.cloud.user) setTimeout(onlineRewards, 1500);
  });
  // when the connection changes, refresh the shop and the ad buttons
  onNetChange((on) => {
    if (on) onlineRewards();
    if (!$('shopPanel').classList.contains('hidden')) buildShop();
    updateDots();
    if (!on) message(t('offlineNote'), 2200);
  });
  click('contAd', async () => {
    const b = $('contAd'); b.disabled = true;
    if (await Ads.rewarded('continue')) { runAdPending = false; api.state.adConts = (api.state.adConts || 0) + 1; api.continueRun('ad'); }
    else { b.disabled = false; adFail(); }
  });
  click('spinAd', async () => {
    if (spinning) return; const b = $('spinAd'); b.disabled = true;
    if (await Ads.rewarded()) { save.ads.spinDay = todayStr(); persist(); doSpin(true); }
    else adFail();
    b.disabled = false; updateSpinBtn();
  });
  click('contTicket', () => { if (!api.continueRun(true)) message(t('notEnough')); });
  click('contCoins', () => { if (!api.continueRun(false)) message(t('notEnough')); });
  click('skipBtn', () => api.skipLevel());
  click('popupOk', closePopup);
  click('popupAlt', closePopupAlt);
  click('spinGo', doSpin);
  click('spinClose', () => { if (!spinning) $('spinPop').classList.add('hidden'); });
  $('tutorial').addEventListener('pointerdown', () => api.tutorialDone());
  $('jumpBtn2').addEventListener('pointerdown', (e) => { e.preventDefault(); api.jump(); });
}

export function bootDone() {
  updateWallets(); updateDots();
  setTimeout(() => {
    $('loading').classList.add('fade'); showPanel('menu');
    setTimeout(() => $('loading').classList.add('hidden'), 450);
    // Daily gift reminder on first open of the day
    if (giftAvailable() && save.stats.levels > 0) setTimeout(() => message(t('dailyGift') + ' 🎁', 2200), 800);
  }, Math.max(300, 4100 - performance.now())); // the loading screen shows for about 4 seconds (2027 badge, then the bar)
}
export { lang };
