// Central place for name/branding and world list.
export const GAME = {
  name: 'Marblo',
  subtitle: 'Island Roll',
  version: '3.7.0',
  appId: 'com.smartplaystudio.marblo',
  privacyUrl: 'https://arifulislam50.github.io/marblo-privacy/privacy-policy.html',
  storeUrl: '',  // Play Store link goes here once the game is published (empty = no link in shares)
  // where the ⭐ rating button goes: change to the Play Store page once the game is published there
  rateUrl: 'https://play.google.com/store/apps/details?id=com.smartplaystudio.marblo',
  supportEmail: 'mmdarifulislam781@gmail.com',
  contactUrl: 'mailto:mmdarifulislam781@gmail.com?subject=Marblo',
};

export const LEVELS_PER_WORLD = 6; // a new world (scenery) every 6 levels; difficulty only depends on the level number

// 50 worlds by day (levels 1-300), then the same 50 worlds at night in a shuffled order (levels 301-600).
const DAY = [
  ['meadow', '🌿', 'Green Meadow', 'সবুজ মাঠ'], ['desert', '🏜️', 'Sunset Desert', 'মরুভূমি'], ['village', '🌾', 'Bangla Village', 'বাংলার গ্রাম'],
  ['ice', '❄️', 'Frozen Peaks', 'বরফের পাহাড়'], ['beach', '🏖️', "Cox's Bazar Beach", 'কক্সবাজার সৈকত'], ['city', '🌃', 'Neon City', 'নিয়ন শহর'],
  ['candy', '🍬', 'Candy Land', 'ক্যান্ডি ল্যান্ড'], ['sundarbans', '🐅', 'Sundarbans', 'সুন্দরবন'], ['ocean', '🌊', 'Under the Sea', 'সমুদ্রের নিচে'],
  ['autumn', '🍁', 'Autumn Hills', 'শরতের পাহাড়'], ['volcano', '🌋', 'Volcano', 'আগ্নেয়গিরি'], ['pirate', '🏴‍☠️', 'Pirate Island', 'জলদস্যুর দ্বীপ'],
  ['cherry', '🌸', 'Cherry Garden', 'চেরি বাগান'], ['jungle', '🌴', 'Deep Jungle', 'গভীর জঙ্গল'], ['forest', '🍄', 'Magic Forest', 'জাদুর বন'],
  ['dino', '🦖', 'Dino Valley', 'ডাইনোসর উপত্যকা'], ['halloween', '🎃', 'Spooky Night', 'ভূতুড়ে রাত'], ['crystal', '💎', 'Crystal Caves', 'ক্রিস্টাল গুহা'],
  ['festive', '🎄', 'Winter Festival', 'শীতের উৎসব'], ['sky', '☁️', 'Sky Kingdom', 'মেঘের রাজ্য'], ['factory', '🤖', 'Robot Factory', 'রোবট কারখানা'],
  ['arctic', '🌌', 'Aurora Arctic', 'মেরুজ্যোতি'], ['rainbow', '🌈', 'Rainbow Land', 'রংধনুর দেশ'], ['moon', '🌕', 'Moon Base', 'চাঁদের ঘাঁটি'],
  ['space', '🚀', 'Outer Space', 'মহাকাশ'],
  ['canyon', '🏞️', 'Grand Canyon', 'গ্র্যান্ড ক্যানিয়ন'], ['wildwest', '🤠', 'Wild West', 'ওয়াইল্ড ওয়েস্ট'], ['bigcity', '🗽', 'Big City Lights', 'বড় শহরের আলো'],
  ['vegas', '🎰', 'Casino Strip', 'ঝলমলে রাস্তা'], ['hawaii', '🌺', 'Hawaii', 'হাওয়াই'], ['route66', '🛣️', 'Route 66', 'রুট ৬৬'],
  ['yellowstone', '🦬', 'Yellowstone', 'ইয়েলোস্টোন'], ['studio', '🎬', 'Movie Studio', 'সিনেমার স্টুডিও'], ['rocket', '🛰️', 'Rocket Launch', 'রকেট উৎক্ষেপণ'],
  ['goldenbay', '🌉', 'Golden Bay', 'গোল্ডেন বে'], ['countryside', '🚜', 'Countryside', 'গ্রামের মাঠ'], ['suburb', '🏡', 'Sunny Suburb', 'রোদেলা পাড়া'],
  ['farm', '🌽', 'Corn Farm', 'ভুট্টার খামার'], ['flowervalley', '🌷', 'Flower Valley', 'ফুলের উপত্যকা'], ['lakeside', '🛶', 'Lakeside', 'লেকের ধার'],
  ['boardwalk', '🎡', 'Beach Boardwalk', 'সৈকতের বোর্ডওয়াক'], ['mountaintown', '🏔️', 'Mountain Town', 'পাহাড়ি শহর'], ['orchard', '🍎', 'Apple Orchard', 'আপেল বাগান'],
  ['bayou', '🐊', 'Bayou Swamp', 'বেয়ু জলাভূমি'], ['redwood', '🌲', 'Redwood Forest', 'রেডউড বন'], ['snowcabin', '🛷', 'Snowy Cabins', 'বরফের কেবিন'],
  ['downtown', '🏙️', 'Downtown', 'শহরের কেন্দ্র'], ['harbor', '⚓', 'Fishing Harbor', 'মাছ ধরার বন্দর'], ['prairie', '🐎', 'Prairie', 'তৃণভূমি'],
  ['fairground', '🎠', 'County Fair', 'গ্রামের মেলা'],
];
// Night order: shuffled, and every world's night version comes at least 150 levels after its day version.
// Play order of all 100 worlds (50 by day, 50 at night), mixed so players can't see a pattern.
// n >= 0: DAY[n] by day, n < 0: DAY[-n-1] at night. Day and night of the same world are always
// at least 12 worlds (72 levels) apart; never more than 3 days or 2 nights in a row.
// The first 25 worlds keep their old order among themselves (older saves stay in step).
const ORDER = [0,1,-11,2,3,-19,-42,42,27,-20,4,5,-41,6,-2,7,8,-32,9,10,-36,11,12,13,-25,-31,14,-40,-9,15,16,37,-35,-18,45,-5,-47,41,-1,-26,48,35,-24,36,-34,-27,44,-12,17,-16,-7,18,19,-29,-39,47,29,20,-15,39,32,-6,21,22,23,-13,24,-28,25,-49,-45,49,-14,-46,26,-21,40,-30,-37,34,-17,-33,38,-4,43,28,-23,-50,33,-3,-22,31,-43,-38,30,-48,-44,46,-10,-8];
const worldPrice = (i) => (i < 2 ? 0 : i < 20 ? Math.round((3000 + Math.pow(i, 1.35) * 900) / 100) * 100 : Math.round((3000 + Math.pow(i, 1.35) * 900) / 1000) * 1000);
export const WORLDS = ORDER.map((k) => {
  const [id, icon, en, bn] = DAY[k >= 0 ? k : -k - 1];
  return k >= 0 ? { id, base: id, icon, name: { en, bn } } : { id: id + '_n', base: id, night: true, icon, name: { en: en + ' · Night', bn: bn + ' · রাত' } };
}).map((w, i) => ({ ...w, price: worldPrice(i) }));
export const baseWorld = (id) => (id && id.endsWith('_n') ? id.slice(0, -2) : id);
export const worldIndex = (id) => Math.max(0, WORLDS.findIndex((w) => w.id === id));
export const worldById = (id) => WORLDS[worldIndex(id)];

// Level numbers run straight through all worlds: world 1 = 1-6, world 2 = 7-12 ... world 100 = 595-600
export const TOTAL_LEVELS = () => WORLDS.length * LEVELS_PER_WORLD;
export const globalLevel = (wi, lvl) => wi * LEVELS_PER_WORLD + lvl;
// Difficulty climbs smoothly with the level number 1-600 and never drops (not at a new world, not after level 6).
// The early part rises a little faster so players feel it getting harder within the first levels.
export const difficultyAt = (g) => { const n = WORLDS.length * LEVELS_PER_WORLD; return Math.min(1, Math.pow((g - 1) / (n - 1), 0.8) * 0.98); };
export const difficulty = (wi, lvl) => difficultyAt(globalLevel(wi, lvl));

export const todayStr = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const dateSeed = (s = todayStr()) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

// ---- Ads: Google AdMob only (real, production) ----
export const ADMOB = {
  appId: 'ca-app-pub-2709515252282246~5678916555',
  interstitial: 'ca-app-pub-2709515252282246/2871296526', // level_end
  continue: 'ca-app-pub-2709515252282246/3812843106',     // continue after losing
  coins: 'ca-app-pub-2709515252282246/2374096362',        // shop_coins (and other coin rewards)
};
export const ADS = {
  everyLevels: 3,       // one full-screen ad after every 3 finished levels
  everyRuns: 3,         // ...and after every 3 endless runs
  maxContinues: 3,      // out of lives: up to 3 continues, each by watching a video
  freeCoins: 100,       // shop: watch a video for 100 coins
  freeCoinsPerDay: 5,
};
