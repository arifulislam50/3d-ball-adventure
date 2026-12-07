// All sound is synthesized with Web Audio: no audio files, no licensing issues.
import { save } from './storage.js';

let ctx = null, master, sfxGain, musicGain, noiseBuf;
let musicTimer = null, nextNoteTime = 0, step = 0, song = null;

const sfxLevel = () => (save.settings.sfx ? 0.65 * (save.settings.sfxVol ?? 0.8) : 0);
const musicLevel = () => (save.settings.music ? 0.24 * (save.settings.musicVol ?? 0.7) : 0);

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
  sfxGain = ctx.createGain(); sfxGain.gain.value = sfxLevel(); sfxGain.connect(master);
  musicGain = ctx.createGain(); musicGain.gain.value = musicLevel(); musicGain.connect(master);
  if (song) startScheduler();
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}

export function applyAudioSettings() {
  if (!ctx) return;
  sfxGain.gain.setTargetAtTime(sfxLevel(), ctx.currentTime, 0.05);
  musicGain.gain.setTargetAtTime(musicLevel(), ctx.currentTime, 0.05);
}

export function suspendAudio() { if (ctx && ctx.state === 'running') ctx.suspend(); }
export function resumeAudio() { if (ctx && ctx.state === 'suspended') ctx.resume(); }

function tone(freq, dur, { type = 'sine', vol = 0.4, slide = 0, delay = 0, out = sfxGain, attack = 0.005 } = {}) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.02);
}

function noise(dur, o = {}) { noiseOut(dur, { ...o, out: sfxGain }); }
function noiseOut(dur, { vol = 0.3, freq = 1200, delay = 0, out, hp = false } = {}) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const s = ctx.createBufferSource(); s.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = hp ? 'highpass' : 'lowpass'; f.frequency.value = freq;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(out || sfxGain); s.start(t); s.stop(t + dur);
}

export const sfx = {
  coin: () => { tone(988, 0.08, { type: 'square', vol: 0.18 }); tone(1319, 0.14, { type: 'square', vol: 0.18, delay: 0.06 }); },
  gem: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.16, { type: 'triangle', vol: 0.3, delay: i * 0.06 })),
  jump: () => tone(320, 0.18, { type: 'sine', vol: 0.35, slide: 420 }),
  land: () => noise(0.08, { vol: 0.25, freq: 500 }),
  hit: () => { noise(0.3, { vol: 0.5, freq: 900 }); tone(140, 0.35, { type: 'sawtooth', vol: 0.25, slide: -80 }); },
  fall: () => tone(600, 0.6, { type: 'triangle', vol: 0.3, slide: -480 }),
  power: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.12, { type: 'square', vol: 0.15, delay: i * 0.05 })),
  shieldBreak: () => { tone(1200, 0.2, { type: 'triangle', vol: 0.25, slide: -700 }); noise(0.15, { vol: 0.2, freq: 3000 }); },
  checkpoint: () => { tone(660, 0.12, { type: 'triangle', vol: 0.3 }); tone(990, 0.2, { type: 'triangle', vol: 0.3, delay: 0.1 }); },
  win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i > 3 ? 0.35 : 0.15, { type: 'square', vol: 0.18, delay: i * 0.11 })),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.25, { type: 'triangle', vol: 0.3, delay: i * 0.16 })),
  click: () => tone(1500, 0.04, { type: 'square', vol: 0.08 }),
  buy: () => [880, 1109, 1319].forEach((f, i) => tone(f, 0.12, { type: 'triangle', vol: 0.3, delay: i * 0.07 })),
  star: (i) => tone(880 + i * 220, 0.2, { type: 'triangle', vol: 0.3 }),
  boost: () => { tone(400, 0.25, { type: 'sawtooth', vol: 0.15, slide: 900 }); noise(0.2, { vol: 0.15, freq: 4000 }); },
  pad: () => { tone(200, 0.35, { type: 'square', vol: 0.18, slide: 900 }); tone(500, 0.3, { type: 'sine', vol: 0.2, slide: 1200, delay: 0.05 }); },
  crumble: () => noise(0.35, { vol: 0.3, freq: 700 }),
  meteor: () => { noise(0.5, { vol: 0.5, freq: 500 }); tone(90, 0.5, { type: 'sawtooth', vol: 0.3, slide: -50 }); },
  double: () => tone(520, 0.15, { type: 'triangle', vol: 0.3, slide: 600 }),
  tick: () => tone(1800, 0.025, { type: 'square', vol: 0.06 }),
  gift: () => [659, 784, 988, 1319, 1568].forEach((f, i) => tone(f, 0.18, { type: 'triangle', vol: 0.25, delay: i * 0.08 })),
  error: () => tone(180, 0.18, { type: 'square', vol: 0.15 }),
  combo: (n) => { const b = 660 * Math.pow(2, Math.min(12, n) / 12); tone(b, 0.1, { type: 'square', vol: 0.12 }); tone(b * 1.5, 0.14, { type: 'triangle', vol: 0.14, delay: 0.05 }); },
  cheer: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.12, { type: 'triangle', vol: 0.2, delay: i * 0.045 })); noise(0.5, { vol: 0.12, freq: 5000, delay: 0.05 }); },
  portal: () => { tone(300, 0.45, { type: 'sine', vol: 0.3, slide: 1400 }); tone(1600, 0.35, { type: 'triangle', vol: 0.12, slide: -1200, delay: 0.1 }); },
  reverse: () => { tone(900, 0.2, { type: 'square', vol: 0.12, slide: -500 }); tone(400, 0.2, { type: 'square', vol: 0.12, slide: 500, delay: 0.15 }); },
  grow: () => tone(180, 0.4, { type: 'sawtooth', vol: 0.18, slide: -90 }),
  shrink: () => tone(900, 0.3, { type: 'triangle', vol: 0.2, slide: 1100 }),
  roar: () => { noise(0.9, { vol: 0.45, freq: 400 }); tone(70, 0.9, { type: 'sawtooth', vol: 0.3, slide: 40 }); tone(95, 0.8, { type: 'square', vol: 0.12, slide: -40, delay: 0.1 }); },
  smash: () => { noise(0.25, { vol: 0.45, freq: 1500 }); tone(220, 0.2, { type: 'square', vol: 0.15, slide: -150 }); },
  slip: () => tone(1200, 0.25, { type: 'sine', vol: 0.12, slide: -700 }),
  levelUp: () => [523, 784, 1047, 1568].forEach((f, i) => tone(f, 0.2, { type: 'triangle', vol: 0.22, delay: i * 0.09 })),
};

// ---------- Background music: a small arranger with lead, arpeggio, chords, bass and drums ----------
// Every world gets its own song: a style (genre), a scale, a tempo and two melody sections (A/B).
const STYLES = {
  pop:     { bpm: [112, 124], lead: 'triangle', arp: 'square',   pad: 'triangle', drums: 'pop',   swing: 0 },
  chill:   { bpm: [84, 96],   lead: 'sine',     arp: 'triangle', pad: 'sine',     drums: 'soft',  swing: 0.08 },
  rock:    { bpm: [128, 140], lead: 'sawtooth', arp: 'square',   pad: 'sawtooth', drums: 'rock',  swing: 0 },
  space:   { bpm: [100, 110], lead: 'sine',     arp: 'sine',     pad: 'triangle', drums: 'soft',  swing: 0 },
  spooky:  { bpm: [96, 106],  lead: 'square',   arp: 'triangle', pad: 'sawtooth', drums: 'pop',   swing: 0.1 },
  festive: { bpm: [120, 132], lead: 'square',   arp: 'triangle', pad: 'triangle', drums: 'pop',   swing: 0.12 },
  tribal:  { bpm: [104, 116], lead: 'triangle', arp: 'sine',     pad: 'sine',     drums: 'tribal', swing: 0.06 },
  folk:    { bpm: [100, 112], lead: 'triangle', arp: 'triangle', pad: 'sine',     drums: 'soft',  swing: 0.1 },
};
const WORLD_STYLE = {
  meadow: ['pop', [0, 2, 4, 7, 9], 60], desert: ['tribal', [0, 1, 4, 5, 7, 8, 10], 57], village: ['folk', [0, 2, 4, 7, 9], 62],
  ice: ['chill', [0, 2, 3, 7, 9], 64], beach: ['festive', [0, 2, 4, 5, 7, 9, 11], 65], city: ['rock', [0, 3, 5, 7, 10], 55],
  candy: ['pop', [0, 2, 4, 5, 7, 9, 11], 67], sundarbans: ['tribal', [0, 2, 3, 7, 8], 58], ocean: ['chill', [0, 2, 3, 5, 7, 9, 10], 62],
  autumn: ['folk', [0, 2, 3, 5, 7, 8, 10], 60], volcano: ['rock', [0, 1, 3, 5, 7, 8, 10], 52], pirate: ['festive', [0, 2, 3, 5, 7, 8, 10], 57],
  cherry: ['chill', [0, 2, 3, 7, 8], 69], jungle: ['tribal', [0, 3, 5, 7, 10], 55], forest: ['folk', [0, 2, 3, 5, 7, 8, 11], 57],
  dino: ['rock', [0, 3, 5, 6, 7, 10], 50], halloween: ['spooky', [0, 1, 3, 6, 7, 8, 11], 57], crystal: ['space', [0, 2, 4, 6, 7, 9, 11], 64],
  festive: ['festive', [0, 2, 4, 5, 7, 9, 11], 62], sky: ['chill', [0, 2, 4, 7, 9], 67], factory: ['rock', [0, 2, 3, 5, 7, 8, 10], 53],
  arctic: ['space', [0, 2, 3, 7, 9], 62], rainbow: ['pop', [0, 2, 4, 7, 9], 64], moon: ['space', [0, 2, 4, 6, 9], 60], space: ['space', [0, 2, 4, 6, 7, 9, 11], 57],
  menu: ['pop', [0, 2, 4, 7, 9], 62],
};
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
const noteOf = (s, deg, oct = 0) => {
  const len = s.scale.length;
  const o = Math.floor(deg / len), i = ((deg % len) + len) % len;
  return midi(s.root + s.scale[i] + 12 * (o + oct));
};

function makeSong(theme) {
  const [styleName, scale, root] = WORLD_STYLE[theme] || ['pop', [0, 2, 4, 7, 9], 60];
  const st = STYLES[styleName];
  let h = 7; for (const c of theme) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const r = () => ((h = (h * 1103515245 + 12345) >>> 0) / 4294967296);
  const len = scale.length;
  // a short motif (8 steps) repeated with small changes makes melodies catchy
  const motif = Array.from({ length: 8 }, (_, i) => (i === 7 && r() < 0.6 ? -1 : Math.floor(r() * (len + 3))));
  const vary = (m, shift) => m.map((n, i) => (n < 0 || r() < 0.65 ? (n < 0 ? n : n + shift * (i % 2)) : Math.floor(r() * (len + 3))));
  const A = [...motif, ...vary(motif, 1)], B = [...vary(motif, 2), ...vary(motif, -1)];
  const prog = [[0, 3, 4, 0], [0, 5, 3, 4], [0, 4, 5, 3], [5, 3, 0, 4]][Math.floor(r() * 4)].map((d) => d % len);
  return { style: styleName, bpm: st.bpm[0] + Math.floor(r() * (st.bpm[1] - st.bpm[0])), root, scale, lead: st.lead, arp: st.arp, pad: st.pad, drums: st.drums, swing: st.swing, A, B, prog };
}
const SONGS = {};

let musicFade = 1;
export function playMusic(theme, boss = false) {
  const base = SONGS[theme] || (SONGS[theme] = makeSong(theme));
  const next = boss ? { ...base, bpm: Math.round(base.bpm * 1.15), lead: 'sawtooth', drums: 'rock', root: base.root - 2, boss: true } : base;
  if (song && song !== next && ctx) { musicGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12); setTimeout(() => { if (ctx) musicGain.gain.setTargetAtTime(musicLevel(), ctx.currentTime, 0.3); }, 350); }
  song = next; step = 0; musicFade = 1;
  if (ctx) startScheduler();
}
function startScheduler() {
  if (musicTimer) return;
  nextNoteTime = ctx.currentTime + 0.1; step = 0;
  musicTimer = setInterval(scheduler, 60);
}
export function stopMusic() { clearInterval(musicTimer); musicTimer = null; }

function drum(kind, delay) {
  const out = musicGain;
  if (kind === 'kick') tone(110, 0.16, { type: 'sine', vol: 0.42, delay, out, slide: -70 });
  else if (kind === 'snare') { noiseOut(0.12, { vol: 0.16, freq: 2600, delay, out }); tone(190, 0.08, { type: 'triangle', vol: 0.1, delay, out }); }
  else if (kind === 'hat') noiseOut(0.035, { vol: 0.06, freq: 9000, delay, out, hp: true });
  else if (kind === 'tom') tone(170, 0.18, { type: 'sine', vol: 0.25, delay, out, slide: -60 });
  else if (kind === 'shaker') noiseOut(0.05, { vol: 0.05, freq: 6000, delay, out, hp: true });
}
const DRUMS = {
  pop:    { kick: [0, 8, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14] },
  soft:   { kick: [0, 10], snare: [8], shaker: [2, 6, 10, 14] },
  rock:   { kick: [0, 3, 8, 11], snare: [4, 12], hat: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] },
  tribal: { kick: [0, 6, 8], tom: [3, 11, 14], shaker: [1, 5, 9, 13] },
};

function scheduler() {
  if (!ctx || !song) return;
  const s = song, sixteenth = 60 / s.bpm / 4;
  while (nextNoteTime < ctx.currentTime + 0.25) {
    const delay = Math.max(0, nextNoteTime - ctx.currentTime);
    const bar = Math.floor(step / 16), inBar = step % 16, section = Math.floor(bar / 4) % 2 ? s.B : s.A;
    const chord = s.prog[bar % 4];
    // lead melody on eighths
    if (inBar % 2 === 0) {
      const m = section[(bar % 2) * 8 + inBar / 2];
      if (m >= 0) tone(noteOf(s, m + chord, 1), sixteenth * 1.8, { type: s.lead, vol: 0.13, delay, out: musicGain, attack: 0.012 });
    }
    // arpeggio on sixteenths, quieter (not in the first bar so songs build up)
    if (bar % 8 !== 0) tone(noteOf(s, chord + [0, 2, 4, 2][inBar % 4], 0), sixteenth * 0.9, { type: s.arp, vol: 0.045, delay, out: musicGain });
    // chord pad at the start of each bar
    if (inBar === 0) [0, 2, 4].forEach((k) => tone(noteOf(s, chord + k, 0), sixteenth * 15, { type: s.pad, vol: 0.035, delay, out: musicGain, attack: 0.25 }));
    // bass
    if (inBar % 4 === 0 || (s.drums === 'rock' && inBar % 2 === 0)) tone(noteOf(s, chord + (inBar === 8 && s.drums !== 'soft' ? 4 : 0), -1), sixteenth * 3.2, { type: 'triangle', vol: 0.3, delay, out: musicGain, attack: 0.01 });
    // drums (a little fill every 8th bar)
    const d = DRUMS[s.drums] || DRUMS.pop;
    for (const k in d) if (d[k].includes(inBar)) drum(k, delay);
    if (bar % 8 === 7 && inBar >= 12) drum(s.drums === 'tribal' ? 'tom' : 'snare', delay);
    nextNoteTime += sixteenth * (inBar % 2 ? 1 - s.swing : 1 + s.swing); step++;
  }
}

// ---- Voice cheers (short recorded words in public/voice) ----
const VOICES = ['awesome', 'great', 'amazing', 'perfect', 'wow'];
const voiceBufs = {};
let voiceLoading = false, lastVoice = 0;
function loadVoices() {
  if (voiceLoading || !ctx) return; voiceLoading = true;
  const base = (import.meta.env.BASE_URL || './').replace(/\/?$/, '/');
  VOICES.forEach((v) => fetch(`${base}voice/${v}.mp3`).then((r) => r.arrayBuffer()).then((a) => ctx.decodeAudioData(a)).then((b) => { voiceBufs[v] = b; }).catch(() => {}));
}
// which: index into VOICES or a name; returns the index used (so the UI can show matching text)
export function cheerVoice(which) {
  if (!ctx || !save.settings.voice || !save.settings.sfx) return -1;
  loadVoices();
  if (ctx.currentTime - lastVoice < 1.2) return -1;
  const i = typeof which === 'number' ? which % VOICES.length : Math.max(0, VOICES.indexOf(which));
  const b = voiceBufs[VOICES[i]]; if (!b) return -1;
  lastVoice = ctx.currentTime;
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = b; g.gain.value = 1.1; s.connect(g); g.connect(sfxGain); s.start();
  return i;
}
export function preloadVoices() { if (save.settings.voice) loadVoices(); }
