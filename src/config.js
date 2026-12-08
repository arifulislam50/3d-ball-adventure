// Central place for name/branding and world list.
export const GAME = {
  name: 'Marblo',
  subtitle: 'Island Roll',
  version: '3.4.1',
  appId: 'com.arifulislam50.marblo',
  privacyUrl: 'https://arifulislam50.github.io/3d-ball-adventure/privacy-policy.html',
  storeUrl: 'https://arifulislam50.github.io/3d-ball-adventure/',
  // where the ⭐ rating button goes: change to the Play Store page once the game is published there
  rateUrl: 'https://arifulislam50.github.io/3d-ball-adventure/',
  contactUrl: 'https://github.com/arifulislam50/3d-ball-adventure/issues',
};

export const LEVELS_PER_WORLD = 6; // level 6 of every world is a BOSS level

// 25 worlds x 6 levels = 150 levels. A new world every 6 levels.
export const WORLDS = [
  { id: 'meadow', price: 0, icon: '🌿', name: { en: 'Green Meadow', bn: 'সবুজ মাঠ' } },
  { id: 'desert', price: 0, icon: '🏜️', name: { en: 'Sunset Desert', bn: 'মরুভূমি' } },
  { id: 'village', price: 2000, icon: '🌾', name: { en: 'Bangla Village', bn: 'বাংলার গ্রাম' } },
  { id: 'ice', price: 3200, icon: '❄️', name: { en: 'Frozen Peaks', bn: 'বরফের পাহাড়' } },
  { id: 'beach', price: 4400, icon: '🏖️', name: { en: "Cox's Bazar Beach", bn: 'কক্সবাজার সৈকত' } },
  { id: 'city', price: 5600, icon: '🌃', name: { en: 'Neon City', bn: 'নিয়ন শহর' } },
  { id: 'candy', price: 6800, icon: '🍬', name: { en: 'Candy Land', bn: 'ক্যান্ডি ল্যান্ড' } },
  { id: 'sundarbans', price: 8000, icon: '🐅', name: { en: 'Sundarbans', bn: 'সুন্দরবন' } },
  { id: 'ocean', price: 9600, icon: '🌊', name: { en: 'Under the Sea', bn: 'সমুদ্রের নিচে' } },
  { id: 'autumn', price: 11200, icon: '🍁', name: { en: 'Autumn Hills', bn: 'শরতের পাহাড়' } },
  { id: 'volcano', price: 12800, icon: '🌋', name: { en: 'Volcano', bn: 'আগ্নেয়গিরি' } },
  { id: 'pirate', price: 14400, icon: '🏴‍☠️', name: { en: 'Pirate Island', bn: 'জলদস্যুর দ্বীপ' } },
  { id: 'cherry', price: 16000, icon: '🌸', name: { en: 'Cherry Garden', bn: 'চেরি বাগান' } },
  { id: 'jungle', price: 18400, icon: '🌴', name: { en: 'Deep Jungle', bn: 'গভীর জঙ্গল' } },
  { id: 'forest', price: 20800, icon: '🍄', name: { en: 'Magic Forest', bn: 'জাদুর বন' } },
  { id: 'dino', price: 24000, icon: '🦖', name: { en: 'Dino Valley', bn: 'ডাইনোসর উপত্যকা' } },
  { id: 'halloween', price: 27200, icon: '🎃', name: { en: 'Spooky Night', bn: 'ভূতুড়ে রাত' } },
  { id: 'crystal', price: 30400, icon: '💎', name: { en: 'Crystal Caves', bn: 'ক্রিস্টাল গুহা' } },
  { id: 'festive', price: 34400, icon: '🎄', name: { en: 'Winter Festival', bn: 'শীতের উৎসব' } },
  { id: 'sky', price: 38400, icon: '☁️', name: { en: 'Sky Kingdom', bn: 'মেঘের রাজ্য' } },
  { id: 'factory', price: 43200, icon: '🤖', name: { en: 'Robot Factory', bn: 'রোবট কারখানা' } },
  { id: 'arctic', price: 48000, icon: '🌌', name: { en: 'Aurora Arctic', bn: 'মেরুজ্যোতি' } },
  { id: 'rainbow', price: 56000, icon: '🌈', name: { en: 'Rainbow Land', bn: 'রংধনুর দেশ' } },
  { id: 'moon', price: 68000, icon: '🌕', name: { en: 'Moon Base', bn: 'চাঁদের ঘাঁটি' } },
  { id: 'space', price: 80000, icon: '🚀', name: { en: 'Outer Space', bn: 'মহাকাশ' } },
];
export const worldIndex = (id) => Math.max(0, WORLDS.findIndex((w) => w.id === id));
export const worldById = (id) => WORLDS[worldIndex(id)];

// Difficulty 0..1: later worlds are harder, and it rises inside each world.
// Level numbers run straight through all worlds: world 1 = 1-6, world 2 = 7-12 ... world 25 = 145-150
export const TOTAL_LEVELS = () => WORLDS.length * LEVELS_PER_WORLD;
export const globalLevel = (wi, lvl) => wi * LEVELS_PER_WORLD + lvl;
// Difficulty climbs smoothly with the global level number (never drops when a new world starts).
// Boss levels get a small extra spike.
export const difficulty = (wi, lvl) => {
  const g = globalLevel(wi, lvl), n = WORLDS.length * LEVELS_PER_WORLD;
  const base = Math.pow((g - 1) / (n - 1), 0.9) * 0.96;
  return Math.min(1, base + (lvl === LEVELS_PER_WORLD ? 0.035 : 0));
};

export const todayStr = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const dateSeed = (s = todayStr()) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

// ---- Ads: Google AdMob first, Unity Ads as backup (both real, production) ----
export const ADMOB = {
  appId: 'ca-app-pub-2709515252282246~5678916555',
  interstitial: 'ca-app-pub-2709515252282246/2871296526', // level_end
  continue: 'ca-app-pub-2709515252282246/3812843106',     // continue after losing
  coins: 'ca-app-pub-2709515252282246/2374096362',        // shop_coins (and other coin rewards)
};
export const ADS = {
  gameId: '800460224',
  testMode: false,
  interstitial: 'BP_Interstitial_Android',
  rewarded: 'BP_Rewarded_Android',
  everyLevels: 3,       // one full-screen ad after every 3 finished levels
  everyRuns: 3,         // ...and after every 3 endless runs
  maxContinues: 3,      // out of lives: up to 3 continues, each by watching a video
  freeCoins: 200,       // shop: watch a video for coins
  freeCoinsPerDay: 5,
};
