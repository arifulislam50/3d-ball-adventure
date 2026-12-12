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
  ['meadow', '🌿', 'Green Meadow'], ['desert', '🏜️', 'Arizona Desert'], ['village', '🌾', 'Harvest Village'],
  ['ice', '❄️', 'Rocky Mountains'], ['beach', '🏖️', 'Sunshine Beach'], ['city', '🌃', 'Neon Boulevard'],
  ['candy', '🍬', 'Sweet Kingdom'], ['sundarbans', '🦩', 'Everglades'], ['ocean', '🌊', 'Coral Reef'],
  ['autumn', '🍁', 'Fall Foliage'], ['volcano', '🌋', 'Volcano Island'], ['pirate', '🏴‍☠️', 'Pirate Cove'],
  ['cherry', '🌸', 'Cherry Blossom Park'], ['jungle', '🌴', 'Jungle Safari'], ['forest', '🍄', 'Enchanted Forest'],
  ['dino', '🦖', 'Dino Valley'], ['halloween', '🎃', 'Halloween Night'], ['crystal', '💎', 'Crystal Caverns'],
  ['festive', '🎄', 'Holiday Village'], ['sky', '☁️', 'Cloud Kingdom'], ['factory', '🤖', 'Robot Lab'],
  ['arctic', '🌌', 'Alaska Lights'], ['rainbow', '🌈', 'Rainbow Land'], ['moon', '🌕', 'Moon Base'],
  ['space', '🚀', 'Outer Space'],
  ['canyon', '🏞️', 'Grand Canyon'], ['wildwest', '🤠', 'Wild West'], ['bigcity', '🗽', 'Big City Lights'],
  ['vegas', '🕹️', 'Neon Arcade'], ['hawaii', '🌺', 'Hawaii'], ['route66', '🛣️', 'Route 66'],
  ['yellowstone', '🦬', 'Yellowstone'], ['studio', '🎬', 'Movie Studio'], ['rocket', '🛰️', 'Rocket Launch'],
  ['goldenbay', '🌉', 'Golden Bay'], ['countryside', '🚜', 'Countryside'], ['suburb', '🏡', 'Sunny Suburb'],
  ['farm', '🌽', 'Corn Farm'], ['flowervalley', '🌷', 'Flower Valley'], ['lakeside', '🛶', 'Lakeside'],
  ['boardwalk', '🎡', 'Beach Boardwalk'], ['mountaintown', '🏔️', 'Mountain Town'], ['orchard', '🍎', 'Apple Orchard'],
  ['bayou', '🐊', 'Bayou Swamp'], ['redwood', '🌲', 'Redwood Forest'], ['snowcabin', '🛷', 'Snowy Cabins'],
  ['downtown', '🏙️', 'Downtown'], ['harbor', '⚓', 'Fishing Harbor'], ['prairie', '🐎', 'Prairie'],
  ['fairground', '🎠', 'County Fair'],
];
// Night order: shuffled, and every world's night version comes at least 150 levels after its day version.
// Play order of all 100 worlds (50 by day, 50 at night), mixed so players can't see a pattern.
// n >= 0: DAY[n] by day, n < 0: DAY[-n-1] at night. Day and night of the same world are always
// at least 12 worlds (72 levels) apart; never more than 3 days or 2 nights in a row.
// The first 25 worlds keep their old order among themselves (older saves stay in step).
const ORDER = [0,1,-11,2,3,25,-42,42,27,-20,4,5,-41,6,-2,7,8,-32,9,10,-36,11,12,13,-25,-31,14,-40,-9,15,16,37,-35,-18,45,-5,-47,41,-1,-26,48,35,-24,36,-34,-27,44,-12,17,-16,-7,18,19,-29,-39,47,29,20,-15,39,32,-6,21,22,23,-13,24,-28,-19,-49,-45,49,-14,-46,26,-21,40,-30,-37,34,-17,-33,38,-4,43,28,-23,-50,33,-3,-22,31,-43,-38,30,-48,-44,46,-10,-8];
const worldPrice = (i) => (i < 2 ? 0 : i < 20 ? Math.round((3000 + Math.pow(i, 1.35) * 900) / 100) * 100 : Math.round((3000 + Math.pow(i, 1.35) * 900) / 1000) * 1000);
export const WORLDS = ORDER.map((k) => {
  const [id, icon, en] = DAY[k >= 0 ? k : -k - 1];
  return k >= 0 ? { id, base: id, icon, name: { en } } : { id: id + '_n', base: id, night: true, icon, name: { en: en + ' · Night' } };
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
