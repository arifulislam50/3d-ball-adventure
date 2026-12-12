// 2027 Edition: 150 kinds of obstacles. The 24 original ones live in levels.js / world.js / main.js;
// the 126 new ones are built here from a few shared families (swing, spin, slide, roll, drop, floor, gate ...).
// A new kind shows up about every 4 levels (easy first, hard last) and then keeps coming back in rotation.
import * as THREE from 'three';

const lerp = (a, b, t) => a + (b - a) * t;
const segAt = (s, z) => { const t = (s.z0 - z) / (s.z0 - s.z1); return { t, x: lerp(s.cx0, s.cx1, t), y: lerp(s.y0, s.y1, t) }; };

// ---------------- Order of introduction (easy -> hard). 'o:' = original piece handled in levels.js ----------------
export const ORDER = [
  'o:basic', 'o:gap', 'bounceball', 'o:bridge', 'spring', 'o:zigzag', 'jelly', 'mushroom', 'o:jumppad', 'barrel', 'o:saw', 'turbo', 'o:ramp', 'toycar',
  'o:sweeper', 'sticky', 'axe', 'o:laser', 'cactus', 'o:wall', 'trampoline', 'o:belt', 'box', 'crab', 'o:hammer', 'log', 'o:popspikes', 'mud', 'steps',
  'o:crumble', 'coconut', 'o:ice', 'football', 'turnstile', 'o:crusher', 'frog', 'waves', 'oil', 'o:portal', 'wreck', 'mine', 'o:moving', 'tire', 'rgate',
  'o:cannon', 'snowroll', 'stones', 'penguin', 'o:boulder', 'sack', 'icicle', 'doors', 'o:reverse', 'bowling', 'geyser', 'rope', 'o:wind', 'pistons', 'bell',
  'chest', 'robot', 'vanish', 'steam', 'firejet', 'magnet', 'arrows', 'psaw', 'boxwall', 'rotplat', 'plane', 'mole', 'lowgrav', 'sweep2', 'meteor', 'sink',
  'quicksand', 'shutter', 'axe2', 'melons', 'lift', 'elec', 'hook', 'rain', 'gears', 'bees', 'seesaw', 'anchor', 'spikeline', 'fog', 'mwall', 'discs', 'swingplat',
  'lava', 'chainball', 'ghost', 'logpath', 'revarrow', 'anvil', 'barrier', 'spikewalls', 'tentacle', 'halfpipe', 'heavy', 'wballoon', 'windmill', 'coals',
  'croc', 'tiltroad', 'boomerang', 'cage', 'maze', 'spikewheel', 'pipe', 'bubble', 'poptile', 'snowman', 'rlaser', 'lanes', 'fstar', 'jaw', 'pendlog', 'tornado',
  'spikeroller', 'bull', 'downhill', 'lasernet', 'chandelier', 'fan', 'spikeceil', 'pillars', 'star', 'rocket', 'floes', 'hwheel', 'dark', 'tunnel', 'gapwall',
  'spinfloor', 'checker', 'blizzard', 'firebar', 'spiral', 'trapdoor', 'revdoor', 'portal2', 'rocks', 'mirror', 'dragon',
];
export const INTRO = {}; // id -> first level (1-600)
ORDER.forEach((id, i) => { INTRO[id] = i < 2 ? 1 : Math.round(1 + (i - 1) * (594 / (ORDER.length - 2))); });
export const typeIndex = (id) => ORDER.indexOf(id);

// Kinds for one level: the newest kind is featured, the rest rotate through everything already introduced,
// so each kind keeps coming back and two levels in a row never share the same mix.
const PERM = (() => { const a = ORDER.map((_, i) => i); let s = 2027; const r = () => ((s = (s * 1103515245 + 12345) >>> 0) / 4294967296); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
export function levelMix(g) {
  const avail = PERM.filter((i) => INTRO[ORDER[i]] <= g).map((i) => ORDER[i]);
  const k = Math.min(avail.length, 6 + Math.floor(g / 60));
  const start = (g * k) % avail.length, mix = [];
  for (let j = 0; j < k; j++) mix.push(avail[(start + j) % avail.length]);
  let newest = null; for (const id of ORDER) if (INTRO[id] <= g && (!newest || INTRO[id] >= INTRO[newest])) newest = id;
  const fresh = newest && g - INTRO[newest] < 4 ? newest : null; // shown more in the level it arrives (and the next few)
  if (fresh && !mix.includes(fresh)) mix[0] = fresh;
  return { mix, fresh };
}
// harder kinds get a helper power-up before them now and then
export const isHard = (id) => typeIndex(id) > 70;
// visual zones that must not get extra hazards packed next to them
const ZONES = new Set(['fog', 'dark', 'blizzard', 'mirror', 'portal2']);

// ---------------- Generation ----------------
const POW = { shield: 1, slow: 1, fly: 1 };
export const helperPower = () => Object.keys(POW);

export function genPiece(g, id) {
  const d = g.d, R = () => g.r(), O = g.out.obstacles, ti = typeIndex(id);
  const spd = 8.3 + d * 7.85, L = Math.max(13, spd * 1.15); // enough road before each hazard to react (~1 s)
  const W = 4.6, sp = 1 + d * 0.7;
  const at = (s, f = 0.55) => { const zz = lerp(s.z0, s.z1, f), p = segAt(s, zz); return { zz, p }; };
  const put = (s, fam, k, extra = {}, f = 0.55) => { const { zz, p } = at(s, f); O.push({ type: 'nx', fam, k, ti, seg: s, x: p.x, y: p.y, z: zz, w: s.w, ph: R() * 6, ...extra }); };
  const lane = (w = W) => g.pick([-1, 0, 1]) * (w / 3);
  const road = (len = L, o = {}) => g.add(len, { w: W, ...o });
  const coins = (s, n = 4, off = 0) => g.coinLine(s, n, off);
  const pad = (s, look, gap = 0) => { const { zz, p } = at(s, 0.5); g.out.pads.push({ type: 'jump', look, x: p.x + lane() * 0.6, y: p.y, z: zz, gap: gap || 3 }); };
  let s;
  switch (id) {
    // swinging (time it)
    case 'axe': case 'psaw': case 'sack': case 'bell': case 'anchor': case 'wreck':
      s = road(); coins(s, 4); put(s, 'pend', id, { len: id === 'wreck' ? 3.2 : 3, sp: (1.4 + R() * 0.4) * sp, hr: id === 'wreck' ? 0.85 : 0.6 }); break;
    case 'axe2': s = road(); coins(s, 4); put(s, 'pend', 'axe', { len: 3, sp: 1.5 * sp, hr: 0.6, twin: 1 }); break;
    case 'pendlog': s = road(); coins(s, 4); put(s, 'pendz', id, { len: 3, sp: 1.5 * sp }); break;
    // spinning around a post (jump the low ones, time the tall ones)
    case 'turnstile': s = road(); coins(s, 4); put(s, 'spin', id, { arms: 4, len: 2.1, h: 0.42, sp: 1.2 * sp }); break;
    case 'rlaser': s = road(); coins(s, 4); put(s, 'spin', id, { arms: 2, len: 2.2, h: 0.45, sp: 1.3 * sp, laser: 1 }); break;
    case 'sweep2': s = road(L + 4); coins(s, 4); put(s, 'spin', 'sweep2', { arms: 1, len: 1.5, h: 0.42, sp: 1.6 * sp, dx: -1.2 }, 0.4); put(s, 'spin', 'sweep2', { arms: 1, len: 1.5, h: 0.42, sp: -1.6 * sp, dx: 1.2 }, 0.7); O.pop(); break;
    case 'fan': s = road(); coins(s, 4); put(s, 'spin', id, { arms: 4, len: 2.0, h: 0.3, sp: 1.6 * sp }); break;
    case 'spinfloor': s = road(); coins(s, 4); put(s, 'spin', id, { arms: 3, len: 1.9, h: 0.35, sp: 1.3 * sp, spikes: 1 }); break;
    case 'revdoor': s = road(); coins(s, 4); put(s, 'spin', id, { arms: 4, len: 2.1, h: 2.2, sp: 0.9 * sp, tall: 1 }); break;
    case 'chainball': s = road(); coins(s, 4); put(s, 'spin', id, { arms: 1, len: 1.9, h: 0.55, sp: 2 * sp, ball: 1 }); break;
    case 'bees': s = road(); coins(s, 4); put(s, 'spin', id, { arms: 3, len: 1.7, h: 0.6, sp: 1.8 * sp, ball: 1, emoji: '🐝' }); break;
    // wheels in the air (blades sweep down across the road)
    case 'windmill': case 'hwheel': case 'firebar': s = road(); coins(s, 4); put(s, 'wheel', id, { arms: id === 'firebar' ? 1 : id === 'hwheel' ? 3 : 4, len: 2.3, sp: 1.1 * sp }); break;
    // side to side
    case 'toycar': case 'crab': case 'robot': case 'ghost': case 'star': case 'hook': s = road(); coins(s, 4); put(s, 'slide', id, { range: W / 2 - 0.7, sp: (1.2 + R() * 0.4) * sp }); break;
    case 'mwall': s = road(); coins(s, 4); put(s, 'slide', id, { range: 1.3, sp: 1.1 * sp, half: 0.8 }); break;
    case 'gapwall': s = road(); coins(s, 4); put(s, 'slide', id, { range: 1.3, sp: 0.9 * sp }); break;
    // things flying across
    case 'arrows': case 'football': case 'discs': case 'boomerang': case 'snowman': case 'plane': case 'dragon':
      s = road(L + 2); coins(s, 4); put(s, 'cross', id, { side: R() < 0.5 ? -1 : 1, period: (2.6 - d * 0.5) }); break;
    // rolling towards you
    case 'barrel': case 'tire': case 'bowling': case 'spikewheel': case 'penguin': case 'bull': case 'rocket': case 'snowroll':
      s = road(L + 14); coins(s, 5, 0); put(s, 'roll', id, { lx: lane(), speed: (5 + d * 4) * (id === 'rocket' ? 1.4 : 1) }, 0.75); break;
    case 'log': s = road(L + 14); coins(s, 5); put(s, 'roll', id, { lx: 0, speed: 4.5 + d * 3, full: 1 }, 0.75); break;
    case 'melons': s = road(L + 14); coins(s, 5); put(s, 'roll', id, { lx: -W / 3, speed: 5 + d * 3, many: 1 }, 0.75); break;
    // bouncing
    case 'bounceball': case 'jelly': case 'frog': s = road(); coins(s, 4, 0); put(s, 'bounce', id, { lx: lane(), sp: 1.6 * sp }); break;
    // falling from the sky (watch the shadow)
    case 'box': case 'icicle': case 'meteor': case 'chest': case 'coconut': case 'anvil': case 'wballoon': case 'fstar': case 'cage': case 'chandelier': case 'rocks':
      s = road(); coins(s, 4); put(s, 'drop', id, { lx: lane(), period: 2.4 - d * 0.4, many: id === 'rocks' || id === 'icicle' ? 1 : 0 }); break;
    case 'spikeceil': s = road(); coins(s, 4); put(s, 'ceil', id, { period: 2.6 - d * 0.4 }); break;
    case 'tunnel': s = road(L + 2); coins(s, 5); put(s, 'ceil', id, { fixed: 1 }); break;
    // floor traps
    case 'elec': case 'lava': case 'spikeline': case 'coals': s = road(); coins(s, 4); put(s, 'floor', id, { period: 2.4 - d * 0.4, full: id !== 'coals' }); break;
    case 'firejet': case 'poptile': case 'mole': case 'tentacle': case 'croc': s = road(); coins(s, 4); put(s, 'floor', id, { period: 2.2 - d * 0.3, lanes: 1 }); break;
    case 'mine': case 'jaw': s = road(); coins(s, 4, 0); put(s, 'floor', id, { fixed: 1, lx: lane() }, 0.45); put(s, 'floor', id, { fixed: 1, lx: lane() }, 0.75); O.pop(); break;
    case 'geyser': s = road(); coins(s, 4); put(s, 'floor', id, { period: 2.2, launch: 1, lanes: 1 }); break;
    case 'gears': s = road(); coins(s, 4, 0); put(s, 'floor', id, { fixed: 1, gears: 1 }); break;
    case 'spikeroller': s = road(); coins(s, 4); put(s, 'floor', id, { fixed: 1, roller: 1 }); break;
    // pads
    case 'spring': case 'trampoline': case 'mushroom': s = road(); coins(s, 3); pad(s, id); O.push({ type: 'nx', fam: 'mark', k: id, ti, seg: s, z: s.z1, x: s.cx1, y: s.y1, w: s.w }); break;
    // gates
    case 'doors': case 'rgate': case 'shutter': case 'barrier': case 'pistons': s = road(); coins(s, 4, 0); put(s, 'gate', id, { period: 2.8 - d * 0.5 }); break;
    case 'lasernet': s = road(); coins(s, 4); put(s, 'gate', id, { period: 2.4 - d * 0.4 }); break;
    case 'boxwall': case 'cactus': { s = road(); const h = g.pick([-1, 0, 1]) * (W / 3); coins(s, 4, h); const { zz, p } = at(s); O.push({ type: 'wall', style: id, x: p.x, y: p.y, z: zz, w: W, hole: h }); break; }
    case 'maze': { s = road(L + 6); const h1 = g.pick([-1, 1]) * (W / 3); let { zz, p } = at(s, 0.35); O.push({ type: 'wall', style: 'maze', x: p.x, y: p.y, z: zz, w: W, hole: h1 }); ({ zz, p } = at(s, 0.75)); O.push({ type: 'wall', style: 'maze', x: p.x, y: p.y, z: zz, w: W, hole: -h1 }); coins(s, 4, 0); O.pop(); break; }
    case 'spikewalls': s = road(L, { w: 5 }); coins(s, 5, 0); put(s, 'floor', id, { fixed: 1, sides: 1 }); break;
    // zones on the road
    case 'turbo': s = road(15, { belt: 1 }); coins(s, 5); put(s, 'mark', id); break;
    case 'sticky': case 'mud': case 'quicksand': case 'revarrow': s = road(15, { belt: -1, look: id }); coins(s, 5); put(s, 'mark', id); break;
    case 'oil': case 'rain': s = road(15, { slick: true, look: id }); coins(s, 5, lane() * 0.5); put(s, 'mark', id); break;
    case 'steam': case 'bubble': s = road(15, { lift: id === 'steam' ? 9 : 0, grav: id === 'bubble' ? 0.45 : 0, look: id }); coins(s, 5); put(s, 'mark', id); break;
    case 'lowgrav': case 'heavy': s = road(16, { grav: id === 'lowgrav' ? 0.45 : 1.7, look: id }); coins(s, 5); put(s, 'mark', id); break;
    case 'magnet': s = road(16, { wind: (R() < 0.5 ? -1 : 1) * (2 + d * 1.5), look: id }); coins(s, 5); put(s, 'mark', id); break;
    case 'tornado': case 'tiltroad': case 'blizzard': s = road(17, { windOsc: 2.4 + d * 1.6, look: id }); coins(s, 5); put(s, 'mark', id); break;
    case 'fog': case 'dark': s = road(18, { look: id }); coins(s, 6); put(s, 'mark', id); break;
    // platforms
    case 'rotplat': case 'swingplat': { const amp = 0.9 + d * 0.7, fr = 1 + d * 0.6, ph = R() * 6; for (let i = 0; i < 3; i++) { g.z -= 0.5; const p = g.add(4.8, { w: 3.6, type: 'moving', amp, freq: fr, look: id }); p.phase = ph; coins(p, 2); } g.z -= 0.5; s = road(8); put(s, 'mark', id); break; }
    case 'seesaw': s = road(14, { w: 4.2, windOsc: 1.8 + d, look: 'seesaw' }); coins(s, 5); put(s, 'mark', id); break;
    case 'sink': case 'vanish': case 'checker': case 'trapdoor': {
      // the vanishing wave travels with the ball, so a well-timed run always finds solid tiles
      for (let i = 0; i < 4; i++) { const p = g.add(3.4, { w: id === 'checker' ? 2.6 : 3.8, type: id === 'checker' || id === 'trapdoor' ? 'vanish' : id, look: id }); p.cx0 += id === 'checker' ? (i % 2 ? 1 : -1) * 0.7 : 0; p.cx1 = p.cx0; p.phase = -i * 3.55 / spd; p.period = 2.8 - d * 0.4; coins(p, 1); g.z -= 0.15; }
      s = road(7); put(s, 'mark', id); break; }
    case 'lift': { for (let i = 0; i < 2; i++) { g.z -= 0.4; const p = g.add(5, { w: 3.8, type: 'lift', look: id }); p.phase = i * 0.8; p.amp = 0.3; coins(p, 2); } s = road(8); put(s, 'mark', id); break; }
    case 'steps': case 'pillars': { const dir = id === 'steps' ? 1 : -1; for (let i = 0; i < 4; i++) { const p = g.add(4, { w: 3.8, look: id }); coins(p, 1); g.y += dir * 0.4; } s = road(8); put(s, 'mark', id); break; }
    case 'waves': { for (let i = 0; i < 6; i++) { const p = g.add(4, { w: W, dy: (i % 2 ? -1 : 1) * 0.7, look: id }); coins(p, 1); } s = road(6); put(s, 'mark', id); break; }
    case 'spiral': { for (let i = 0; i < 5; i++) { const p = g.add(5, { w: 4.2, dy: 0.5, dx: (i % 2 ? -1 : 1) * 1.6, look: id }); coins(p, 1); } s = road(8); put(s, 'mark', id); break; }
    case 'downhill': { const a = g.add(12, { w: W, dy: -3, look: id }); coins(a, 3); const gp = 3 + d * 1.5; g.coinArc(gp); g.z -= gp; s = road(10); coins(s, 3); put(s, 'mark', id); break; }
    case 'stones': case 'floes': { for (let i = 0; i < 5; i++) { const p = g.add(2.6, { w: 1.9, type: id === 'floes' ? 'moving' : 'normal', amp: 0.6, freq: 1.2, look: id }); p.cx0 += lane(3.6) * 0.5; p.cx1 = p.cx0; p.phase = i; coins(p, 1); g.z -= 0.9; } s = road(8); put(s, 'mark', id); break; }
    case 'rope': s = road(16, { w: 2.2, type: 'moving', amp: 0.35, freq: 1.4, look: id }); coins(s, 5); put(s, 'mark', id); break;
    case 'logpath': s = road(16, { w: 1.9, slick: true, look: id }); coins(s, 5); put(s, 'mark', id); break;
    case 'halfpipe': s = road(16, { w: 6, look: id }); coins(s, 6, lane(6)); put(s, 'mark', id); break;
    case 'pipe': s = road(16, { w: 3.6, look: id }); coins(s, 6); put(s, 'mark', id); break;
    case 'lanes': { const z0 = g.z; for (const lx of [-1.5, 0, 1.5]) { g.z = z0; const p = g.add(14, { w: 1.3, type: 'lift', look: id }); p.cx0 += lx; p.cx1 = p.cx0; p.phase = lx * 2; p.amp = 0.45; } coins({ z0, z1: g.z, cx0: g.x, cx1: g.x, y0: g.y, y1: g.y, type: 'normal' }, 4); s = road(6); put(s, 'mark', id); break; }
    case 'mirror': { const z0 = g.z, real = g.pick([-1, 0, 1]); for (const lx of [-1, 0, 1]) { g.z = z0; const p = g.add(12, { w: 1.4, type: lx === real ? 'normal' : 'fake', look: 'mirror' }); p.cx0 += lx * 1.55; p.cx1 = p.cx0; p.real = lx === real; } s = road(6); put(s, 'mark', id); break; }
    case 'portal2': { const a = road(12); const good = g.pick([-1, 1]); const { zz, p } = at(a, 0.85); g.z -= 11; const b = road(11); coins(b, 3);
      O.push({ type: 'portal', x: p.x + good * 1.2, y: p.y, z: zz, ex: b.cx0, ey: b.y0, ez: b.z0 - 2.5 });
      O.push({ type: 'nx', fam: 'badportal', k: id, ti, x: p.x - good * 1.2, y: p.y, z: zz, w: W, back: a.z0 - 2, bx: a.cx0, by: a.y0 }); s = b; break; }
    default: s = road(); coins(s, 4); return false;
  }
  return true;
}

// ---------------- Colors: each kind gets a new color set from level to level ----------------
const PALS = [[0xff5a5a, 0xffffff, 0x8a93a6], [0x3a8aff, 0xffd23a, 0x5a6a8a], [0x9b5aff, 0xff8fd8, 0x6a5a8a], [0x2fbf4a, 0xff9a2a, 0x4a6a4a], [0x2a2a2a, 0xffd23a, 0x8a7a4a],
  [0x1affb0, 0x1a1a2a, 0x4a8a8a], [0xff7a1a, 0x2a4aff, 0x7a6a5a], [0xe8e8f0, 0xff3a6a, 0x9aa3b8], [0x8b5a2b, 0xd9a066, 0x6a4a2a], [0xffd23a, 0xd9431a, 0xa8823a], [0x3ad8ff, 0xffffff, 0x5a8aa8], [0xff3ad8, 0x3affe8, 0x5a4a6a]];
export const palette = (g, ti = 0) => PALS[(g * 5 + ti * 7) % PALS.length];

// ---------------- Meshes ----------------
const GEO = {
  box: new THREE.BoxGeometry(1, 1, 1), sph: new THREE.SphereGeometry(1, 16, 12), cyl: new THREE.CylinderGeometry(1, 1, 1, 14), cone: new THREE.ConeGeometry(1, 1, 10),
  pyr: new THREE.ConeGeometry(1, 1, 4), tor: new THREE.TorusGeometry(1, 0.25, 8, 20), dodec: new THREE.DodecahedronGeometry(1, 0), half: new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
};
export function buildObstacle(o, c) {
  const { mat, emoji, night } = c, P = palette(c.g, o.ti);
  const M = (hex, ex = {}) => mat(hex, { roughness: 0.45, ...(night ? { emissive: hex, emissiveIntensity: 0.22 } : {}), ...ex });
  const A = M(P[0]), B = M(P[1]), C = M(P[2], { metalness: 0.5, roughness: 0.35 }), DK = M(0x2a2f3a), FIRE = mat(0xff7a1a, { emissive: 0xff5a00, emissiveIntensity: 1 });
  const add = (parent, g, m, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { const k = new THREE.Mesh(GEO[g], m); k.position.set(x, y, z); k.scale.set(sx, sy, sz); k.rotation.set(rx, ry, rz); parent.add(k); return k; };
  const spr = (parent, e, s, x = 0, y = 0, z = 0) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: emoji(e, 128), depthWrite: false })); sp.scale.set(s, s, 1); sp.position.set(x, y, z); parent.add(sp); c.disposables.push(sp.material); return sp; };
  const spikes = (parent, n, r, y, m = C) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; add(parent, 'cone', m, Math.cos(a) * r, y + Math.sin(a) * r, 0, 0.12, 0.3, 0.12, 0, 0, a - Math.PI / 2); } };
  const root = new THREE.Group(); root.position.set(o.x, o.y, o.z); o.mesh = root;
  const post = (x, h) => add(root, 'box', DK, x, h / 2, 0, 0.2, h, 0.2);
  const head = (parent, k) => { // the swinging thing at the end of a rope/arm
    const h = new THREE.Group(); parent.add(h);
    if (k === 'axe') { add(h, 'box', C, 0, 0, 0, 1.1, 0.7, 0.12); add(h, 'cyl', A, 0, 0.3, 0, 0.09, 0.9, 0.09); }
    else if (k === 'wreck') { add(h, 'sph', DK, 0, 0, 0, 0.85, 0.85, 0.85); }
    else if (k === 'psaw') { add(h, 'cyl', C, 0, 0, 0, 0.6, 0.08, 0.6, Math.PI / 2); spikes(h, 10, 0.62, 0); }
    else if (k === 'sack') { add(h, 'sph', M(0xc8a46a), 0, 0, 0, 0.55, 0.7, 0.55); add(h, 'cyl', A, 0, 0.55, 0, 0.18, 0.2, 0.18); }
    else if (k === 'bell') { add(h, 'cone', M(0xe8b923, { metalness: 0.6 }), 0, 0, 0, 0.7, 0.9, 0.7); add(h, 'sph', DK, 0, -0.45, 0, 0.15, 0.15, 0.15); }
    else if (k === 'anchor') { add(h, 'box', DK, 0, 0, 0, 0.15, 1, 0.15); add(h, 'tor', DK, 0, -0.35, 0, 0.45, 0.45, 0.45, 0, 0, Math.PI); add(h, 'box', DK, 0, 0.35, 0, 0.7, 0.12, 0.12); }
    return h;
  };
  switch (o.fam) {
    case 'pend': {
      const top = o.len + 0.75; post(-o.w / 2 - 0.2, top); post(o.w / 2 + 0.2, top); add(root, 'box', DK, 0, top, 0, o.w + 0.6, 0.22, 0.22);
      o.pivots = [];
      for (let t = 0; t < (o.twin ? 2 : 1); t++) { const pv = new THREE.Group(); pv.position.set(o.twin ? (t ? 0.9 : -0.9) : 0, top, 0); add(pv, 'cyl', DK, 0, -o.len / 2, 0, 0.05, o.len, 0.05); const h = head(pv, o.k); h.position.y = -o.len; root.add(pv); o.pivots.push(pv); }
      o.top = top; break;
    }
    case 'pendz': { const top = o.len + 0.75; post(-o.w / 2 - 0.2, top); post(o.w / 2 + 0.2, top); add(root, 'box', DK, 0, top, 0, o.w + 0.6, 0.22, 0.22);
      o.pivots = [new THREE.Group()]; o.pivots[0].position.y = top; root.add(o.pivots[0]);
      for (const sx of [-1, 1]) add(o.pivots[0], 'cyl', DK, sx * (o.w / 2 - 0.3), -o.len / 2, 0, 0.04, o.len, 0.04);
      const logm = add(o.pivots[0], 'cyl', M(0x8b5a2b), 0, -o.len, 0, 0.32, o.w - 0.2, 0.32, 0, 0, Math.PI / 2); for (let i = 0; i < 6; i++) add(o.pivots[0], 'cone', C, -o.w / 2 + 0.5 + i * (o.w - 1) / 5, -o.len - 0.45, 0, 0.1, 0.3, 0.1, Math.PI); o.top = top; void logm; break; }
    case 'spin': {
      const cx = o.dx || 0; o.cx = cx; add(root, 'cyl', DK, cx, (o.tall ? 1.2 : 0.35), 0, 0.2, o.tall ? 2.4 : 0.7, 0.2);
      o.rot = new THREE.Group(); o.rot.position.set(cx, o.h, 0); root.add(o.rot);
      for (let i = 0; i < o.arms; i++) {
        const arm = new THREE.Group(); arm.rotation.y = i / o.arms * Math.PI * 2; o.rot.add(arm);
        if (o.ball) { add(arm, 'cyl', DK, o.len / 2, 0, 0, 0.03, o.len, 0.03, 0, 0, Math.PI / 2); if (o.emoji) spr(arm, o.emoji, 0.9, o.len, 0, 0); else { add(arm, 'sph', C, o.len, 0, 0, 0.42, 0.42, 0.42); const sb = new THREE.Group(); sb.position.x = o.len; arm.add(sb); spikes(sb, 8, 0.45, 0); } }
        else if (o.laser) add(arm, 'cyl', mat(0xff2a3a, { emissive: 0xff2a3a, emissiveIntensity: 1.3 }), o.len / 2, 0, 0, 0.06, o.len, 0.06, 0, 0, Math.PI / 2);
        else if (o.tall) add(arm, 'box', M(P[0], { transparent: true, opacity: 0.75 }), o.len / 2, 0, 0, o.len, 2.2, 0.1);
        else { add(arm, 'box', A, o.len / 2, 0, 0, o.len, 0.22, 0.22); add(arm, 'box', B, o.len / 2, 0.09, 0, o.len, 0.07, 0.24); if (o.spikes) for (let k = 1; k < 4; k++) add(arm, 'cone', C, k * o.len / 4, 0.25, 0, 0.1, 0.3, 0.1); }
      }
      if (o.k === 'spinfloor' || o.k === 'fan') add(root, 'cyl', M(P[2]), cx, 0.04, 0, o.len + 0.2, 0.06, o.len + 0.2);
      break;
    }
    case 'wheel': {
      const cy = o.len + 0.55; post(-o.w / 2 - 0.3, cy); add(root, 'box', DK, -o.w / 4, cy, -0.3, o.w / 2 + 0.6, 0.18, 0.18);
      o.rot = new THREE.Group(); o.rot.position.set(0, cy, 0); root.add(o.rot); o.cy = cy; add(o.rot, 'sph', DK, 0, 0, 0, 0.3, 0.3, 0.3);
      for (let i = 0; i < o.arms; i++) {
        const arm = new THREE.Group(); arm.rotation.z = i / o.arms * Math.PI * 2; o.rot.add(arm);
        if (o.k === 'firebar') { for (let k = 1; k <= 4; k++) add(arm, 'sph', FIRE, 0, -k * o.len / 4, 0, 0.28, 0.28, 0.28); }
        else if (o.k === 'hwheel') { add(arm, 'cyl', C, 0, -o.len / 2, 0, 0.06, o.len, 0.06); add(arm, 'cyl', A, 0, -o.len, 0, 0.35, 0.9, 0.35, Math.PI / 2); }
        else { add(arm, 'box', A, 0, -o.len / 2, 0, 0.45, o.len, 0.08); add(arm, 'box', B, 0, -o.len * 0.75, 0.01, 0.47, o.len * 0.2, 0.08); }
      }
      break;
    }
    case 'slide': {
      o.mover = new THREE.Group(); root.add(o.mover);
      const E = { crab: '🦀', robot: '🤖', ghost: '👻' }[o.k];
      if (E) spr(o.mover, E, 1.5, 0, 0.75, 0);
      else if (o.k === 'toycar') { add(o.mover, 'box', A, 0, 0.35, 0, 1.3, 0.45, 0.8); add(o.mover, 'box', B, 0, 0.72, 0, 0.8, 0.35, 0.7); for (const sx of [-0.45, 0.45]) for (const sz of [-0.38, 0.38]) add(o.mover, 'cyl', DK, sx, 0.15, sz, 0.17, 0.12, 0.17, Math.PI / 2); }
      else if (o.k === 'star') { const st = new THREE.Group(); st.position.y = 0.6; o.mover.add(st); o.spinner = st; for (let i = 0; i < 5; i++) add(st, 'cone', C, Math.cos(i * 1.2566) * 0.35, Math.sin(i * 1.2566) * 0.35, 0, 0.2, 0.55, 0.12, 0, 0, i * 1.2566 - Math.PI / 2); add(st, 'sph', A, 0, 0, 0, 0.25, 0.25, 0.12); }
      else if (o.k === 'hook') { add(root, 'box', M(0xffc21a), 0, 3.2, 0, o.w + 1, 0.25, 0.25); add(o.mover, 'cyl', DK, 0, 1.9, 0, 0.03, 2.4, 0.03); add(o.mover, 'tor', C, 0, 0.6, 0, 0.35, 0.35, 0.35); add(o.mover, 'box', A, 0, 0.95, 0, 0.3, 0.3, 0.3); }
      else if (o.k === 'mwall') { add(o.mover, 'box', A, 0, 0.75, 0, o.half * 2, 1.5, 0.45); add(o.mover, 'box', B, 0, 1.55, 0, o.half * 2 + 0.05, 0.12, 0.47); }
      else if (o.k === 'gapwall') { for (const sx of [-1, 1]) add(o.mover, 'box', A, sx * (0.8 + o.w / 2), 0.75, 0, o.w, 1.5, 0.4); add(o.mover, 'cone', B, 0, 1.9, 0, 0.25, 0.4, 0.25, Math.PI); add(root, 'box', DK, 0, 1.6, 0, o.w + 0.4, 0.1, 0.5); }
      break;
    }
    case 'cross': {
      const sx = o.side * (o.w / 2 + 0.7);
      if (o.k === 'snowman') spr(root, '⛄', 1.6, sx, 0.9, 0);
      else if (o.k === 'dragon') spr(root, '🐉', 1.8, sx, 1.1, 0);
      else { add(root, 'box', DK, sx, 0.5, 0, 0.6, 1, 0.6); add(root, 'box', A, sx, 1.05, 0, 0.7, 0.12, 0.7); }
      o.proj = new THREE.Group(); root.add(o.proj); o.proj.visible = false;
      const k = o.k;
      if (k === 'arrows') { for (const yy of [0.45]) { add(o.proj, 'cyl', M(0x7a4a2a), 0, yy, 0, 0.04, 0.9, 0.04, 0, 0, Math.PI / 2); add(o.proj, 'cone', C, -o.side * 0.5, yy, 0, 0.09, 0.22, 0.09, 0, 0, o.side * Math.PI / 2); } }
      else if (k === 'football') { add(o.proj, 'sph', M(0x8a4a1a), 0, 0.45, 0, 0.42, 0.28, 0.28); add(o.proj, 'box', M(0xffffff), 0, 0.72, 0, 0.3, 0.02, 0.04); }
      else if (k === 'discs') add(o.proj, 'cyl', C, 0, 0.45, 0, 0.45, 0.07, 0.45);
      else if (k === 'boomerang') { add(o.proj, 'box', A, 0.2, 0.5, 0, 0.6, 0.08, 0.15, 0, 0.6); add(o.proj, 'box', A, -0.2, 0.5, 0, 0.6, 0.08, 0.15, 0, -0.6); }
      else if (k === 'snowman') add(o.proj, 'sph', M(0xffffff), 0, 0.45, 0, 0.32, 0.32, 0.32);
      else if (k === 'plane') { add(o.proj, 'box', M(0xffffff), 0, 1.65, 0, 1.0, 0.05, 0.5); add(o.proj, 'box', M(0xffffff), 0, 1.7, 0, 0.2, 0.15, 0.6); }
      else if (k === 'dragon') { o.flame = add(o.proj, 'box', FIRE, 0, 0.55, 0, o.w + 0.4, 0.5, 0.55); o.proj.position.x = 0; }
      break;
    }
    case 'roll': {
      o.mover = new THREE.Group(); root.add(o.mover); o.mover.visible = false; o.home = o.z; o.cur = o.z; o.active = false;
      const k = o.k, body = new THREE.Group(); o.mover.add(body); o.body = body;
      if (k === 'barrel') { add(body, 'cyl', M(0xb5651d), 0, 0, 0, 0.55, 1, 0.55, 0, 0, Math.PI / 2); for (const xx of [-0.3, 0.3]) add(body, 'cyl', DK, xx, 0, 0, 0.57, 0.08, 0.57, 0, 0, Math.PI / 2); o.r = 0.55; }
      else if (k === 'log') { add(body, 'cyl', M(0x8b5a2b), 0, 0, 0, 0.38, o.w - 0.3, 0.38, 0, 0, Math.PI / 2); o.r = 0.38; }
      else if (k === 'tire') { add(body, 'tor', DK, 0, 0, 0, 0.55, 0.55, 0.55, 0, Math.PI / 2); o.r = 0.65; }
      else if (k === 'bowling') { add(body, 'sph', M(P[0], { roughness: 0.15 }), 0, 0, 0, 0.55, 0.55, 0.55); o.r = 0.55; }
      else if (k === 'spikewheel') { add(body, 'cyl', C, 0, 0, 0, 0.5, 0.3, 0.5, 0, 0, Math.PI / 2); const sw = new THREE.Group(); sw.rotation.y = Math.PI / 2; body.add(sw); spikes(sw, 10, 0.55, 0); o.r = 0.65; }
      else if (k === 'snowroll') { add(body, 'sph', M(0xf4f8ff), 0, 0, 0, 0.5, 0.5, 0.5); o.r = 0.5; o.grow = 1; }
      else if (k === 'melons') { for (const xx of [0, 1.55, 3.1]) add(body, 'sph', M(0x2e8b3a), xx, 0, 0, 0.42, 0.36, 0.36); o.r = 0.42; }
      else if (k === 'rocket') { add(body, 'cyl', M(0xe8e8f0), 0, 0, 0, 0.25, 1.2, 0.25, Math.PI / 2); add(body, 'cone', A, 0, 0, -0.75, 0.25, 0.35, 0.25, -Math.PI / 2); add(body, 'sph', FIRE, 0, 0, 0.7, 0.22, 0.22, 0.3); o.r = 0.35; o.fly = 0.55; }
      else { spr(o.mover, k === 'penguin' ? '🐧' : '🐂', 1.5, 0, 0.75, 0); o.r = 0.6; o.walk = 1; }
      break;
    }
    case 'bounce': { o.mover = new THREE.Group(); root.add(o.mover);
      if (o.k === 'frog') spr(o.mover, '🐸', 1.3, 0, 0.6, 0);
      else if (o.k === 'jelly') { add(o.mover, 'sph', M(P[0], { transparent: true, opacity: 0.85 }), 0, 0.5, 0, 0.6, 0.45, 0.6); }
      else { add(o.mover, 'sph', A, 0, 0.6, 0, 0.6, 0.6, 0.6); add(o.mover, 'tor', B, 0, 0.6, 0, 0.6, 0.6, 0.6, Math.PI / 2); }
      o.shadow = add(root, 'cyl', mat(0x000000, { transparent: true, opacity: 0.25 }), 0, 0.03, 0, 0.55, 0.01, 0.55); break; }
    case 'drop': { o.mover = new THREE.Group(); root.add(o.mover); const k = o.k;
      const E = { meteor: '☄️', fstar: '⭐', coconut: '🥥', wballoon: '💧' }[k];
      if (E) spr(o.mover, E, 1.2, 0, 0.5, 0);
      else if (k === 'icicle') { for (const xx of [-1, 0, 1]) add(o.mover, 'cone', M(0xbfeaff, { transparent: true, opacity: 0.9 }), xx * 0.5, 0.6, 0, 0.22, 1.1, 0.22, Math.PI); }
      else if (k === 'chest') { add(o.mover, 'box', M(0x8b5a2b), 0, 0.4, 0, 1, 0.7, 0.7); add(o.mover, 'box', M(0xe8b923), 0, 0.45, 0, 1.02, 0.12, 0.72); }
      else if (k === 'anvil') { add(o.mover, 'box', DK, 0, 0.25, 0, 0.6, 0.5, 0.5); add(o.mover, 'box', DK, 0, 0.6, 0, 1.2, 0.25, 0.55); }
      else if (k === 'cage') { add(o.mover, 'box', DK, 0, 1.6, 0, 1.6, 0.12, 1.6); for (const xx of [-0.75, -0.25, 0.25, 0.75]) for (const zz of [-0.75, 0.75]) add(o.mover, 'cyl', C, xx, 0.8, zz, 0.04, 1.6, 0.04); }
      else if (k === 'chandelier') { add(o.mover, 'cone', M(0xe8b923, { metalness: 0.6 }), 0, 0.6, 0, 0.8, 0.5, 0.8, Math.PI); for (let i = 0; i < 5; i++) add(o.mover, 'sph', mat(0xffe14a, { emissive: 0xffd23a, emissiveIntensity: 1.2 }), Math.cos(i * 1.256) * 0.6, 0.45, Math.sin(i * 1.256) * 0.6, 0.1, 0.1, 0.1); }
      else if (k === 'rocks') { for (const xx of [-0.5, 0.4]) add(o.mover, 'dodec', M(0x8c7b6b, { roughness: 1 }), xx, 0.45, 0, 0.45, 0.4, 0.45); }
      else { add(o.mover, 'box', A, 0, 0.5, 0, 1, 1, 1); add(o.mover, 'box', B, 0, 0.5, 0, 1.02, 0.15, 1.02); }
      o.shadow = add(root, 'cyl', mat(0x000000, { transparent: true, opacity: 0.3, name: 'sh' + Math.random() }), 0, 0.03, 0, 0.7, 0.01, 0.7); break; }
    case 'ceil': { for (const sx of [-1, 1]) post(sx * (o.w / 2 + 0.2), 3.4);
      o.mover = new THREE.Group(); root.add(o.mover);
      if (o.k === 'tunnel') { add(root, 'box', M(P[2]), 0, 1.45, 0, o.w + 0.6, 0.3, 4); for (const sx of [-1, 1]) add(root, 'box', M(P[2]), sx * (o.w / 2 + 0.2), 0.75, 0, 0.3, 1.5, 4); add(root, 'box', A, 0, 1.3, 2.05, o.w + 0.6, 0.1, 0.1); }
      else { add(o.mover, 'box', DK, 0, 0, 0, o.w, 0.25, 1.6); for (let i = 0; i < 7; i++) for (const zz of [-0.5, 0.5]) add(o.mover, 'cone', C, -o.w / 2 + 0.35 + i * (o.w - 0.7) / 6, -0.3, zz, 0.12, 0.35, 0.12, Math.PI); }
      break; }
    case 'floor': {
      const k = o.k; o.mover = new THREE.Group(); root.add(o.mover);
      if (k === 'elec') { add(root, 'box', DK, 0, 0.03, 0, o.w - 0.2, 0.05, 1.6); for (let i = 0; i < 5; i++) add(o.mover, 'box', mat(0xffe14a, { emissive: 0xffe14a, emissiveIntensity: 1.4 }), -o.w / 2 + 0.6 + i * (o.w - 1.2) / 4, 0.35, 0, 0.08, 0.6, 1.2, 0, 0, i % 2 ? 0.4 : -0.4); }
      else if (k === 'lava') { add(o.mover, 'box', FIRE, 0, 0.1, 0, o.w - 0.2, 0.2, 1.6); }
      else if (k === 'spikeline') { for (let i = 0; i < 8; i++) add(o.mover, 'cone', C, -o.w / 2 + 0.3 + i * (o.w - 0.6) / 7, 0.3, 0, 0.14, 0.6, 0.14); add(o.mover, 'box', DK, 0, 0.03, 0, o.w - 0.2, 0.06, 0.5); }
      else if (k === 'coals') { for (const lx of [-1, 1]) add(o.mover, 'box', mat(0xd9431a, { emissive: 0xff5a1a, emissiveIntensity: 1 }), lx * o.w / 3, 0.05, 0, o.w / 3 - 0.1, 0.1, 2); }
      else if (k === 'firejet' || k === 'poptile' || k === 'mole' || k === 'tentacle' || k === 'croc' || k === 'geyser') {
        o.cols = [];
        for (const lx of [-1, 0, 1]) { const col = new THREE.Group(); col.position.x = lx * o.w / 3; root.add(col); o.cols.push(col);
          add(root, 'cyl', DK, lx * o.w / 3, 0.02, 0, 0.45, 0.04, 0.45);
          const inner = new THREE.Group(); col.add(inner); col.userData.inner = inner;
          if (k === 'firejet') add(inner, 'cone', FIRE, 0, 0.8, 0, 0.35, 1.6, 0.35);
          else if (k === 'geyser') add(inner, 'cyl', mat(0x5ab8ff, { transparent: true, opacity: 0.75 }), 0, 0.8, 0, 0.3, 1.6, 0.3);
          else if (k === 'poptile') add(inner, 'box', A, 0, 0.45, 0, o.w / 3 - 0.2, 0.9, 1);
          else if (k === 'mole') spr(inner, '🦔', 1.1, 0, 0.45, 0);
          else if (k === 'tentacle') add(inner, 'cyl', M(0xb05aff), 0, 0.7, 0, 0.22, 1.4, 0.22);
          else if (k === 'croc') spr(inner, '🐊', 1.3, 0, 0.45, 0);
        } }
      else if (k === 'mine') { add(o.mover, 'sph', DK, o.lx, 0.3, 0, 0.35, 0.35, 0.35); spikes(o.mover, 6, 0.4, 0.3); o.mover.children.slice(1).forEach((m) => { m.position.x += o.lx; }); add(o.mover, 'sph', mat(0xff2a3a, { emissive: 0xff2a3a, emissiveIntensity: 1.5 }), o.lx, 0.62, 0, 0.08, 0.08, 0.08); }
      else if (k === 'jaw') { for (let i = 0; i < 4; i++) for (const zz of [-0.25, 0.25]) add(o.mover, 'cone', C, o.lx - 0.45 + i * 0.3, 0.2, zz, 0.1, 0.4, 0.1, zz * 1.5); add(o.mover, 'box', DK, o.lx, 0.03, 0, 1.2, 0.06, 0.8); }
      else if (k === 'spikeroller') { for (const sx of [-1, 1]) add(root, 'box', DK, sx * (o.w / 2 + 0.15), 0.35, 0, 0.2, 0.7, 0.3); const rl = new THREE.Group(); rl.position.y = 0.35; root.add(rl); o.roll2 = rl; add(rl, 'cyl', A, 0, 0, 0, 0.25, o.w, 0.25, 0, 0, Math.PI / 2); for (let i = 0; i < 9; i++) for (let a = 0; a < 4; a++) { const an = a * Math.PI / 2; add(rl, 'cone', C, -o.w / 2 + 0.3 + i * (o.w - 0.6) / 8, Math.cos(an) * 0.32, Math.sin(an) * 0.32, 0.08, 0.2, 0.08, an, 0, 0); } }
      else if (k === 'gears') { o.gears = []; for (const lx of [-1, 1]) { const gg = new THREE.Group(); gg.position.set(lx * o.w / 3, 0.65, 0); root.add(gg); add(gg, 'cyl', C, 0, 0, 0, 0.6, 0.3, 0.6, Math.PI / 2); for (let i = 0; i < 8; i++) add(gg, 'box', C, Math.cos(i * 0.785) * 0.65, Math.sin(i * 0.785) * 0.65, 0, 0.22, 0.22, 0.3, 0, 0, i * 0.785); o.gears.push(gg); } }
      else if (k === 'spikewalls') { for (const sx of [-1, 1]) { add(root, 'box', DK, sx * (o.w / 2 - 0.25), 0.6, 0, 0.3, 1.2, 4); for (let i = 0; i < 5; i++) add(root, 'cone', C, sx * (o.w / 2 - 0.55), 0.6, -1.6 + i * 0.8, 0.14, 0.5, 0.14, 0, 0, sx * Math.PI / 2); } }
      break;
    }
    case 'gate': { const k = o.k; for (const sx of [-1, 1]) post(sx * (o.w / 2 + 0.25), 2.4); add(root, 'box', DK, 0, 2.4, 0, o.w + 0.7, 0.2, 0.3);
      o.parts = [];
      if (k === 'doors') for (const sx of [-1, 1]) { const dd = add(root, 'box', A, sx * o.w / 4, 0.75, 0, o.w / 2, 1.5, 0.35); o.parts.push(dd); }
      else if (k === 'rgate' || k === 'shutter') { const gg = new THREE.Group(); root.add(gg); add(gg, 'box', k === 'shutter' ? M(0x9aa3ad) : A, 0, 0.75, 0, o.w, 1.5, 0.2); if (k === 'rgate') for (let i = 0; i < 4; i++) add(gg, 'box', B, -o.w / 2 + 0.6 + i * (o.w - 1.2) / 3, 0.75, 0.01, 0.25, 1.5, 0.22, 0, 0, 0.5); else for (let i = 0; i < 5; i++) add(gg, 'box', DK, 0, 0.15 + i * 0.3, 0.11, o.w, 0.03, 0.02); o.parts.push(gg); }
      else if (k === 'barrier') { const pv = new THREE.Group(); pv.position.set(-o.w / 2, 0.6, 0); root.add(pv); add(pv, 'box', A, o.w / 2, 0, 0, o.w, 0.2, 0.15); for (let i = 0; i < 4; i++) add(pv, 'box', B, 0.4 + i * o.w / 4, 0.001, 0, 0.3, 0.21, 0.16); o.parts.push(pv); }
      else if (k === 'pistons') for (const sx of [-1, 1]) { const pp = new THREE.Group(); pp.position.x = sx * (o.w / 2 + 1); root.add(pp); add(pp, 'box', C, -sx * 0.5, 0.5, 0, 1, 0.25, 0.25); add(pp, 'box', A, -sx * 1.0, 0.5, 0, 0.3, 0.9, 0.9); o.parts.push(pp); }
      else if (k === 'lasernet') for (const yy of [0.45, 1.35]) { const b = add(root, 'cyl', mat(0xff2a3a, { emissive: 0xff2a3a, emissiveIntensity: 1.3, transparent: true, opacity: 0.9 }), 0, yy, 0, 0.05, o.w, 0.05, 0, 0, Math.PI / 2); o.parts.push(b); }
      break; }
    case 'badportal': { const ring = add(root, 'tor', mat(0xff3a5a, { emissive: 0xff3a5a, emissiveIntensity: 0.9 }), 0, 1.05, 0, 0.95, 0.95, 0.95); c.anim.push((dt, t) => { ring.rotation.z = t * 2; }); break; }
    case 'mark': default: break;
  }
  root.traverse((m) => { if (m.isMesh) m.castShadow = c.shadows; });
  return root;
}

// Marker look for the special road zones (built with the track segments).
export function zoneLook(s, c) {
  const L = s.z0 - s.z1, zm = (s.z0 + s.z1) / 2, p = segAt(s, zm), k = s.look;
  const add = (g, m, x, y, z, sx, sy, sz) => { const k2 = new THREE.Mesh(GEO[g], m); k2.position.set(x, y, z); k2.scale.set(sx, sy, sz); c.root.add(k2); return k2; };
  const col = { sticky: 0xff8fbf, mud: 0x7a5230, quicksand: 0xe0c080, oil: 0x1a1a2a, rain: 0x5ab8ff }[k];
  if (col) add('box', c.mat(col, { roughness: k === 'oil' ? 0.1 : 0.9, transparent: true, opacity: 0.85 }), p.x, p.y + 0.02, zm, s.w - 0.3, 0.03, L - 1);
  if (k === 'fog' || k === 'blizzard') for (let i = 0; i < 10; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: c.sprite, color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false })); sp.scale.set(5, 3, 1); sp.position.set(p.x + (i % 3 - 1) * 1.6, p.y + 1 + (i % 2), s.z0 - (i + 0.5) * L / 10); c.root.add(sp); c.disposables.push(sp.material); }
  if (k === 'dark') add('box', c.mat(0x05060a, { transparent: true, opacity: 0.88, side: THREE.BackSide }), p.x, p.y + 1.8, zm, s.w + 1, 3.6, L);
  if (k === 'pipe') add('cyl', c.mat(0x7a8496, { transparent: true, opacity: 0.45, side: THREE.DoubleSide }), p.x, p.y + 1.5, zm, 2.4, L, 2.4).rotation.x = Math.PI / 2;
  if (k === 'halfpipe') for (const sx of [-1, 1]) add('box', c.mat(0xc9cfd8), p.x + sx * (s.w / 2 + 0.2), p.y + 0.6, zm, 0.4, 1.2, L);
  if (k === 'magnet' || k === 'tornado' || k === 'lowgrav' || k === 'heavy' || k === 'steam' || k === 'bubble' || k === 'turbo' || k === 'revarrow' || k === 'seesaw' || k === 'tiltroad') {
    const e = { magnet: '🧲', tornado: '🌪️', lowgrav: '🌙', heavy: '🏋️', steam: '♨️', bubble: '🫧', turbo: '🚀', revarrow: '🐢', seesaw: '⚖️', tiltroad: '↔️' }[k];
    for (let i = 0; i < 3; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: c.emoji(e, 96), depthWrite: false })); sp.scale.set(1, 1, 1); sp.position.set(p.x + (i % 2 ? 1 : -1) * (s.w / 2 + 0.6), p.y + 1.2, s.z0 - (i + 0.5) * L / 3); c.root.add(sp); c.disposables.push(sp.material); }
  }
}

// ---------------- Moving parts + hits (called every frame) ----------------
const V = new THREE.Vector3();
export function updateObstacle(o, c) {
  const { bp, R, t, dt } = c, ph = o.ph || 0, low = bp.y - R - o.y;
  switch (o.fam) {
    case 'pend': {
      let hit = false;
      o.pivots.forEach((pv, i) => { const a = Math.sin(t * o.sp + ph + i * Math.PI) * 1.15; pv.rotation.z = a; V.set(o.x + pv.position.x + Math.sin(a) * o.len, o.y + o.top - Math.cos(a) * o.len, o.z); if (V.distanceTo(bp) < R + o.hr) hit = true; });
      return hit; }
    case 'pendz': { const a = Math.sin(t * o.sp + ph) * 1.1; o.pivots[0].rotation.x = a; const yz = o.z + Math.sin(a) * o.len, yy = o.y + o.top - Math.cos(a) * o.len;
      return Math.abs(bp.z - yz) < R + 0.4 && Math.abs(bp.y - yy) < R + 0.45 && Math.abs(bp.x - o.x) < o.w / 2; }
    case 'spin': {
      const a = t * o.sp + ph; o.rot.rotation.y = a;
      const rx = bp.x - (o.x + o.cx), rz = bp.z - o.z;
      if (o.ball) { for (let i = 0; i < o.arms; i++) { const b = a + i / o.arms * Math.PI * 2; if (Math.hypot(rx - Math.cos(b) * o.len, rz + Math.sin(b) * o.len) < R + 0.45 && low < o.h + 0.4) return true; } return false; }
      if (!o.tall && low > o.h + 0.12) return false;
      for (let i = 0; i < o.arms; i++) { const b = a + i / o.arms * Math.PI * 2, ux = Math.cos(b), uz = -Math.sin(b), pr = THREE.MathUtils.clamp(rx * ux + rz * uz, 0, o.len); if (Math.hypot(rx - pr * ux, rz - pr * uz) < R * 0.75 + 0.12) return true; }
      return false; }
    case 'wheel': {
      const a = t * o.sp + ph; o.rot.rotation.z = a; const rx = bp.x - o.x, ry = bp.y - (o.y + o.cy);
      if (Math.abs(bp.z - o.z) > R + 0.3) return false;
      for (let i = 0; i < o.arms; i++) { const b = a + i / o.arms * Math.PI * 2, ux = Math.sin(b), uy = -Math.cos(b), pr = THREE.MathUtils.clamp(rx * ux + ry * uy, 0, o.len + 0.3); if (Math.hypot(rx - pr * ux, ry - pr * uy) < R * 0.75 + 0.22) return true; }
      return false; }
    case 'slide': {
      const p = c.segAt(o.seg, o.z), off = Math.sin(t * o.sp + ph) * o.range; o.mesh.position.x = p.x; o.mover.position.x = off;
      if (o.spinner) o.spinner.rotation.z += dt * 8;
      if (o.k === 'ghost') o.mover.position.y = Math.sin(t * 3 + ph) * 0.2;
      if (Math.abs(bp.z - o.z) > R + 0.45) return false;
      const dx = bp.x - (p.x + off);
      if (o.k === 'gapwall') return low < 1.5 && Math.abs(dx) > 0.8 - R * 0.55;
      if (o.k === 'hook') return Math.abs(dx) < R + 0.4 && bp.y - o.y < 1.25 + R;
      const half = o.half || (o.k === 'toycar' ? 0.65 : 0.55);
      return Math.abs(dx) < R * 0.8 + half && low < 1.1; }
    case 'cross': {
      const k = ((t + ph) % o.period) / o.period; o.proj.visible = k < 0.5;
      if (!o.proj.visible) return false;
      if (o.k === 'dragon') { o.proj.visible = k < 0.4; return k > 0.08 && k < 0.4 && Math.abs(bp.z - o.z) < R + 0.3 && low < 0.8; }
      let f = k / 0.5; if (o.k === 'boomerang') f = f < 0.5 ? f * 2 : 2 - f * 2;
      const from = o.side * (o.w / 2 + 0.6), to = -o.side * (o.w / 2 + 1.2), x = from + (to - from) * f; o.proj.position.x = x;
      if (o.k === 'boomerang' || o.k === 'discs') o.proj.rotation.y += dt * 12;
      if (Math.abs(bp.z - o.z) > R + 0.4 || Math.abs(bp.x - (o.x + x)) > R * 0.8 + 0.4) return false;
      return o.k === 'plane' ? bp.y - o.y > 1.25 : low < 0.85; }
    case 'roll': {
      if (!o.active && bp.z > o.home && bp.z - o.home < 38) { o.active = true; o.cur = o.home; o.size = 1; }
      if (o.active) { o.cur += o.speed * dt * c.slow; if (o.cur > o.seg.z0 + 1) { o.active = false; o.cur = o.home; } }
      const p = c.segAt(o.seg, Math.min(o.cur, o.seg.z0)); if (o.grow && o.active) o.size = Math.min(1.8, (o.size || 1) + dt * 0.25);
      const sc = o.size || 1, r = o.r * sc, yy = p.y + (o.fly || r);
      o.mesh.position.set(p.x, 0, 0); o.mover.position.set(o.lx, yy, o.cur); o.mover.visible = o.active; o.mover.scale.setScalar(sc);
      if (!o.walk && !o.fly) o.body.rotation.x += o.speed * dt / r; if (o.walk) o.mover.position.y = p.y + Math.abs(Math.sin(t * 9)) * 0.15;
      if (!o.active || Math.abs(bp.z - o.cur) > R + r) return false;
      if (o.k === 'log') return low < r * 2;
      const xs = o.k === 'melons' ? [0, 1.55, 3.1] : [0];
      return xs.some((ox) => Math.abs(bp.x - (p.x + o.lx + ox)) < R * 0.8 + r) && bp.y - yy < R + r; }
    case 'bounce': {
      const k = Math.abs(Math.sin(t * o.sp + ph)), hy = k * 2.2; let lx = o.lx;
      if (o.k === 'frog') { const step = Math.floor((t * o.sp + ph) / Math.PI); lx = ((step % 3) - 1) * (o.w / 3); }
      o.mover.position.set(lx, hy, 0); o.shadow.position.x = lx; o.shadow.scale.set(0.6 - k * 0.25, 0.01, 0.6 - k * 0.25);
      if (o.k === 'jelly') o.mover.scale.set(1 + (1 - k) * 0.25, 1 - (1 - k) * 0.25, 1 + (1 - k) * 0.25);
      return Math.abs(bp.z - o.z) < R + 0.5 && Math.abs(bp.x - (o.x + lx)) < R * 0.8 + 0.5 && Math.abs(bp.y - (o.y + hy + 0.6)) < R + 0.55; }
    case 'drop': {
      const k = ((t + ph) % o.period) / o.period, y = k < 0.55 ? 8 : k < 0.7 ? 8 - (k - 0.55) / 0.15 * 8 : 0;
      o.mover.position.set(o.lx, y, 0); o.mover.visible = k > 0.25 && k < 0.95; o.shadow.position.x = o.lx; o.shadow.material.opacity = k > 0.25 && k < 0.95 ? 0.15 + (1 - y / 8) * 0.35 : 0;
      if (k >= 0.7 && k < 0.73 && !o.thud) { o.thud = 1; if (Math.abs(o.z - bp.z) < 10) c.sfx.crumble(); } if (k < 0.7) o.thud = 0;
      const half = o.k === 'cage' ? 0.85 : o.many ? 0.85 : 0.55;
      if (o.k === 'chest' && y < 1 && Math.abs(bp.z - o.z) < R + 0.5 && Math.abs(bp.x - (o.x + o.lx)) < half + R) return low < 0.9;
      return y < 1.4 && Math.abs(bp.z - o.z) < R + 0.5 && Math.abs(bp.x - (o.x + o.lx)) < half + R * 0.7 && low < y + 1; }
    case 'ceil': {
      if (o.k === 'tunnel') return Math.abs(bp.z - o.z) < 2 + R && bp.y + R > o.y + 1.3 && Math.abs(bp.x - o.x) < o.w / 2;
      const k = ((t + ph) % o.period) / o.period, y = k < 0.45 ? 3.1 : k < 0.55 ? 3.1 - (k - 0.45) / 0.1 * 2.2 : k < 0.75 ? 0.9 : 0.9 + (k - 0.75) / 0.25 * 2.2;
      o.mover.position.y = y; return Math.abs(bp.z - o.z) < 0.8 + R && bp.y + R > o.y + y - 0.35 && Math.abs(bp.x - o.x) < o.w / 2; }
    case 'floor': {
      const k = o.fixed ? 1 : ((t + ph) % o.period) / o.period, on = o.fixed || k < 0.5, near = Math.abs(bp.z - o.z) < (o.k === 'spikewalls' ? 2 : 0.8) + R * 0.6;
      if (o.k === 'spikewalls') return near && Math.abs(bp.x - o.x) > o.w / 2 - 0.85 - R * 0.4;
      if (o.roll2) { o.roll2.rotation.x += dt * 7; return near && Math.abs(bp.x - o.x) < o.w / 2 && low < 0.62; }
      if (o.gears) { o.gears.forEach((gg, i) => { gg.rotation.z += dt * (i ? 3 : -3); }); return near && Math.abs(bp.x - o.x) > o.w / 3 - 0.7 - R * 0.5 && low < 1.2; }
      if (o.cols) {
        const step = Math.floor((t + ph) / o.period) % 3; let hit = false;
        o.cols.forEach((col, i) => { const up = (o.k === 'mole' || o.k === 'tentacle' || o.k === 'croc' || o.k === 'poptile') ? (i === step && k < 0.6) : (i !== step && k < 0.55); col.userData.inner.scale.y = THREE.MathUtils.damp(col.userData.inner.scale.y || 0.01, up ? 1 : 0.01, 12, dt);
          if (up && near && Math.abs(bp.x - (o.x + col.position.x)) < o.w / 6 + R * 0.4 && low < 1.2) { if (o.launch) c.launch(13); else hit = true; } });
        return hit; }
      if (o.k === 'mine' || o.k === 'jaw') return near && Math.abs(bp.x - (o.x + o.lx)) < 0.5 + R * 0.6 && low < 0.6;
      if (o.k === 'spikeline') { const zz = Math.sin((t + ph) * 1.6) * 1.2; o.mover.position.z = zz; return Math.abs(bp.z - (o.z + zz)) < 0.4 + R * 0.6 && Math.abs(bp.x - o.x) < o.w / 2 && low < 0.55; }
      o.mover.visible = on; if (o.k === 'elec' && on) o.mover.children.forEach((m, i) => { m.visible = Math.sin(t * 30 + i) > -0.3; });
      if (o.k === 'coals') return on && near && Math.abs(bp.x - o.x) > o.w / 6 - R * 0.3 && low < 0.3;
      return on && near && Math.abs(bp.x - o.x) < o.w / 2 && low < 0.35; }
    case 'gate': {
      const k = ((t + ph) % o.period) / o.period, open = k < 0.5, f = open ? Math.min(1, k / 0.12, (0.5 - k) / 0.12) : 0; // 0 closed .. 1 open
      const near = Math.abs(bp.z - o.z) < R + 0.35;
      if (o.k === 'doors') { o.parts.forEach((dd, i) => { dd.position.x = (i ? 1 : -1) * (o.w / 4 + f * (o.w / 2 - 0.1)); }); return near && f < 0.55 && low < 1.5; }
      if (o.k === 'rgate' || o.k === 'shutter') { o.parts[0].position.y = f * 1.7; return near && low + 2 * R > f * 1.7 + 0.05 && low < f * 1.7 + 1.5; }
      if (o.k === 'barrier') { o.parts[0].rotation.z = f * 1.45; return near && f < 0.5 && low < 0.75; }
      if (o.k === 'pistons') { // one side pushes out at a time, the other side of the road stays free
        const ext = open ? 0 : Math.min(1, (k - 0.5) / 0.1, (1 - k) / 0.1), act = Math.floor((t + ph) / o.period) % 2; let hit = false;
        o.parts.forEach((pp, i) => { const sx = i ? 1 : -1, e = i === act ? ext : 0; pp.position.x = sx * (o.w / 2 + 1.0 - e * (o.w / 2 - 0.2)); const headX = pp.position.x - sx * 1.0; if (near && low < 1 && sx * (bp.x - o.x) > sx * headX - 0.15 - R * 0.6) hit = true; });
        return hit; }
      if (o.k === 'lasernet') { const top = k < 0.5; o.parts[0].visible = top; o.parts[1].visible = !top; return near && Math.abs(bp.x - o.x) < o.w / 2 && (top ? low < 0.55 : bp.y - o.y > 1.0 && bp.y - o.y < 1.8); }
      return false; }
    case 'badportal': {
      if (!o.used && Math.hypot(o.x - bp.x, o.z - bp.z) < 1.1 && Math.abs(bp.y - R - o.y) < 1.6) { o.used = true; c.teleport(o.bx, o.by, o.back); }
      if (o.used && bp.z > o.z + 3) o.used = false; return false; }
    default: return false;
  }
}
