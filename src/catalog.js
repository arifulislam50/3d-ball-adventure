// Everything that can be bought in the shop.
import { save } from './storage.js';
import { WORLDS } from './config.js';
const WORLD_IDS = WORLDS.map((w) => w.id);

// recipe ids are painted in skins.js. trail = colour for the "Classic" trail. legendary = glowing aura.
export const BALLS = [
  { id: 'classic', name: 'Classic', price: 0, trail: 0xffb52e },
  { id: 'ocean', name: 'Ocean', price: 60, trail: 0x3fb7ff },
  { id: 'tennis', name: 'Tennis', price: 90, trail: 0xd8ff4a },
  { id: 'cricket', name: 'Cricket', price: 100, trail: 0xff4a4a },
  { id: 'melon', name: 'Melon', price: 120, trail: 0x6bdc5a },
  { id: 'beachball', name: 'Beach Ball', price: 140, trail: 0xff8a3a },
  { id: 'soccer', name: 'Soccer', price: 180, trail: 0xffffff },
  { id: 'smiley', name: 'Smiley', price: 190, trail: 0xffe14a },
  { id: 'basket', name: 'Basketball', price: 200, trail: 0xff8a3a },
  { id: 'volley', name: 'Volleyball', price: 210, trail: 0x3a8aff },
  { id: 'bowling', name: 'Bowling', price: 220, trail: 0x4a6aff },
  { id: 'eightball', name: '8-Ball', price: 240, trail: 0xffffff },
  { id: 'candy', name: 'Candy Swirl', price: 250, trail: 0xff7ac8 },
  { id: 'lava', name: 'Lava', price: 260, trail: 0xff5a1f },
  { id: 'polka', name: 'Polka Dots', price: 270, trail: 0xff5a8a },
  { id: 'donut', name: 'Donut', price: 280, trail: 0xff9ad5 },
  { id: 'ladybug', name: 'Ladybug', price: 290, trail: 0xff3a3a },
  { id: 'icy', name: 'Ice', price: 300, trail: 0xbff4ff },
  { id: 'cookie', name: 'Cookie', price: 310, trail: 0xd8a05a },
  { id: 'zebra', name: 'Zebra', price: 320, trail: 0xffffff },
  { id: 'checker', name: 'Checker', price: 330, trail: 0xffffff },
  { id: 'galaxy', name: 'Galaxy', price: 340, trail: 0xb57bff },
  { id: 'camo', name: 'Camo', price: 350, trail: 0x7a9a4a },
  { id: 'jelly', name: 'Jelly', price: 360, trail: 0x6aff8a },
  { id: 'moon', name: 'Moon', price: 380, trail: 0xdfe4ee },
  { id: 'earth', name: 'Earth', price: 400, trail: 0x4ab3ff },
  { id: 'pumpkin', name: 'Pumpkin', price: 400, trail: 0xff8a1a },
  { id: 'bubble', name: 'Bubble', price: 420, trail: 0xc8f0ff },
  { id: 'marble', name: 'Glass Marble', price: 440, trail: 0x5ad1ff },
  { id: 'gold', name: 'Gold', price: 450, trail: 0xffe066 },
  { id: 'disco', name: 'Disco', price: 450, trail: 0xff4fd8 },
  { id: 'copper', name: 'Copper', price: 480, trail: 0xff9a5a },
  { id: 'bd', name: 'Bangladesh', price: 500, trail: 0x00a651 },
  { id: 'rainbow', name: 'Rainbow', price: 500, trail: 0xff4f4f },
  { id: 'sunball', name: 'Sun', price: 550, trail: 0xffc83a },
  { id: 'neon', name: 'Neon', price: 600, trail: 0x2ff7ff },
  { id: 'diamond', name: 'Diamond', price: 1000, trail: 0xc8f6ff },
  { id: 'crystal', name: 'Crystal', price: 1100, trail: 0xc07bff },
  { id: 'fire', name: 'Fire', price: 1200, trail: 0xff6a00 },
  { id: 'cyber', name: 'Cyber', price: 1300, trail: 0x2fff9a },
  { id: 'robot', name: 'Robot', price: 1500, trail: 0x9ab0c8 },
  { id: 'plasma', name: 'Plasma', price: 2000, trail: 0xff4fd8 },
  { id: 'mint', name: 'Mint', price: 150, trail: 0x6ad8b0 },
  { id: 'orange', name: 'Orange', price: 170, trail: 0xff9a1a },
  { id: 'grape', name: 'Grape', price: 230, trail: 0x9a5ad8 },
  { id: 'strawberry', name: 'Strawberry', price: 260, trail: 0xff3a4a },
  { id: 'peach', name: 'Peach', price: 290, trail: 0xff9a7a },
  { id: 'sky', name: 'Cloudy Sky', price: 320, trail: 0x6ac8ff },
  { id: 'leaf', name: 'Leafy', price: 340, trail: 0x6bdc5a },
  { id: 'coral', name: 'Coral', price: 360, trail: 0xff7a6a },
  { id: 'sand', name: 'Sand', price: 380, trail: 0xe8c88a },
  { id: 'tiger', name: 'Tiger', price: 520, trail: 0xff9a1a },
  { id: 'panda', name: 'Panda', price: 540, trail: 0xffffff },
  { id: 'steel', name: 'Steel', price: 900, trail: 0xb8c4d4 },
  { id: 'rose', name: 'Rose Gold', price: 1150, trail: 0xff8ab0 },
  { id: 'emerald', name: 'Emerald', price: 1400, trail: 0x1ad87a },
  { id: 'ruby', name: 'Ruby', price: 1600, trail: 0xe8142a },
  { id: 'sapphire', name: 'Sapphire', price: 1800, trail: 0x2a5aff },
  // Legendary: expensive, glowing aura
  { id: 'dragonscale', name: 'Dragon Scale', price: 3000, trail: 0x3aff8a, legendary: true },
  { id: 'aurora', name: 'Aurora', price: 3500, trail: 0x5affc8, legendary: true },
  { id: 'royal', name: 'Royal Purple', price: 4000, trail: 0xb05aff, legendary: true },
  { id: 'kingdiamond', name: 'Diamond King', price: 5000, trail: 0xc8f6ff, legendary: true },
  { id: 'blackhole', name: 'Black Hole', price: 6000, trail: 0x9a5aff, legendary: true },
  { id: 'phoenixfire', name: 'Phoenix Flame', price: 7000, trail: 0xff5a1a, legendary: true },
  { id: 'thunder', name: 'Thunder God', price: 7500, trail: 0x7ad8ff, legendary: true },
  { id: 'goldcrown', name: 'Golden Crown', price: 8000, trail: 0xffd23a, legendary: true },
  { id: 'nebula', name: 'Nebula', price: 9000, trail: 0xff7ad8, legendary: true },
  { id: 'rainbowstar', name: 'Rainbow Star', price: 10000, trail: 0xffffff, legendary: true },
  { id: 'lavaking', name: 'Lava King', price: 6500, trail: 0xff5a00, legendary: true },
  { id: 'frostqueen', name: 'Frost Queen', price: 7200, trail: 0xbff4ff, legendary: true },
  { id: 'candyking', name: 'Candy King', price: 8200, trail: 0xff3a8a, legendary: true },
  { id: 'oceanlord', name: 'Ocean Lord', price: 8800, trail: 0x3ad1ff, legendary: true },
  { id: 'starlord', name: 'Star Lord', price: 9500, trail: 0xffe14a, legendary: true },
  // Master: the most expensive in the game, a long-term goal
  { id: 'cosmic', name: 'Cosmic', master: 400000, trail: 0xb07aff, legendary: true },
  { id: 'infinity', name: 'Infinity', master: 550000, trail: 0xffffff, legendary: true },
  { id: 'godball', name: 'Golden God', master: 750000, trail: 0xffd23a, legendary: true },
  // Rare: earned, not bought
  { id: 'champion', name: 'Champion', price: 0, rare: 'boss1', trail: 0xffd23a },
  { id: 'phoenix', name: 'Phoenix', price: 0, rare: 'boss5', trail: 0xff3a1a },
  { id: 'streak', name: 'Lucky Seven', price: 0, rare: 'streak7', trail: 0x4ade80 },
  { id: 'starball', name: 'Superstar', price: 0, rare: 'star', trail: 0xfff27a },
  { id: 'comet', name: 'Comet', price: 0, rare: 'endless', trail: 0x8ad8ff },
  { id: 'treasure', name: 'Treasure', price: 0, rare: 'chests', trail: 0xffd23a },
  { id: 'veteran', name: 'Veteran', price: 0, rare: 'level20', trail: 0x5ad1ff },
  { id: 'combo', name: 'Combo Master', price: 0, rare: 'combo', trail: 0xff8a1a },
  { id: 'halfway', name: 'Halfway Hero', price: 0, rare: 'level75', trail: 0xb05aff },
  { id: 'allstar', name: 'All-Star', price: 0, rare: 'stars100', trail: 0xffe14a },
  { id: 'legend150', name: 'Legend 150', price: 0, rare: 'level150', trail: 0xffd23a },
];

export const TRAILS = [
  { id: 'basic', name: 'Classic', price: 0, mode: 'ribbon', look: 'ball' },
  { id: 'rainbow', name: 'Rainbow', price: 150, mode: 'ribbon', look: 'rainbow' },
  { id: 'firetrail', name: 'Fire', price: 200, mode: 'ribbon', look: 'fire', spark: 0xff7a1a },
  { id: 'frost', name: 'Frost', price: 200, mode: 'ribbon', look: 'ice', spark: 0xbff4ff },
  { id: 'oceantrail', name: 'Ocean', price: 220, mode: 'ribbon', look: 'ocean' },
  { id: 'toxic', name: 'Toxic', price: 240, mode: 'ribbon', look: 'toxic', spark: 0x7aff3a },
  { id: 'goldtrail', name: 'Gold', price: 250, mode: 'ribbon', look: 'gold', spark: 0xffd23a },
  { id: 'sunset', name: 'Sunset', price: 260, mode: 'ribbon', look: 'sunset' },
  { id: 'candytrail', name: 'Candy', price: 280, mode: 'ribbon', look: 'candy' },
  { id: 'bdtrail', name: 'Bangladesh', price: 300, mode: 'ribbon', look: 'bd' },
  { id: 'neontrail', name: 'Neon', price: 300, mode: 'ribbon', look: 'neon' },
  { id: 'galaxytrail', name: 'Galaxy', price: 320, mode: 'ribbon', look: 'galaxy', spark: 0xb07aff },
  { id: 'stars', name: 'Stars', price: 300, mode: 'emoji', emoji: '⭐' },
  { id: 'hearts', name: 'Hearts', price: 300, mode: 'emoji', emoji: '❤️' },
  { id: 'bubbles', name: 'Bubbles', price: 350, mode: 'emoji', emoji: '🫧' },
  { id: 'notes', name: 'Music', price: 400, mode: 'emoji', emoji: '🎵' },
  { id: 'snowflakes', name: 'Snowflakes', price: 420, mode: 'emoji', emoji: '❄️' },
  { id: 'petals', name: 'Petals', price: 450, mode: 'emoji', emoji: '🌸' },
  { id: 'coinsTrail', name: 'Coins', price: 600, mode: 'emoji', emoji: '🪙' },
  { id: 'lightning', name: 'Lightning', price: 800, mode: 'spark', spark: 0x7ad8ff },
  { id: 'diamonds', name: 'Diamonds', price: 1500, mode: 'emoji', emoji: '💎' },
  { id: 'butterflies', name: 'Butterflies', price: 2000, mode: 'emoji', emoji: '🦋' },
  { id: 'money', name: 'Money Rain', price: 3000, mode: 'emoji', emoji: '💸' },
  { id: 'cometTrail', name: 'Comet', price: 4000, mode: 'emoji', emoji: '🌠', spark: 0x8ad8ff },
  { id: 'dragonfire', name: 'Dragon Fire', price: 5000, mode: 'emoji', emoji: '🔥', spark: 0xff5a1a },
  { id: 'clover', name: 'Lucky Clover', price: 330, mode: 'emoji', emoji: '🍀' },
  { id: 'balloons', name: 'Balloons', price: 380, mode: 'emoji', emoji: '🎈' },
  { id: 'sweets', name: 'Sweets', price: 420, mode: 'emoji', emoji: '🍬' },
  { id: 'moons', name: 'Moons', price: 500, mode: 'emoji', emoji: '🌙' },
  { id: 'ghosts', name: 'Ghosts', price: 650, mode: 'emoji', emoji: '👻' },
  { id: 'fireworks', name: 'Fireworks', price: 1200, mode: 'emoji', emoji: '🎆', spark: 0xffd23a },
  { id: 'crowns', name: 'Crowns', price: 2500, mode: 'emoji', emoji: '👑', spark: 0xffd23a },
  { id: 'rockets', name: 'Rockets', price: 3500, mode: 'emoji', emoji: '🚀', spark: 0xff8a1a },
  { id: 'planets', name: 'Planets', price: 4500, mode: 'emoji', emoji: '🪐', spark: 0xb07aff },
  { id: 'unicorns', name: 'Unicorn Magic', master: 400000, mode: 'emoji', emoji: '🦄', spark: 0xff7ad8 },
];

// emojiHat = drawn with the emoji; others are drawn by code in main.js
export const STYLE = [
  { id: 'eyes_cute', slot: 'eyes', name: 'Cute eyes', price: 80, icon: '🥺' },
  { id: 'eyes_angry', slot: 'eyes', name: 'Angry eyes', price: 120, icon: '😠' },
  { id: 'eyes_sleepy', slot: 'eyes', name: 'Sleepy eyes', price: 120, icon: '😴' },
  { id: 'eyes_wink', slot: 'eyes', name: 'Wink', price: 150, icon: '😉' },
  { id: 'eyes_cool', slot: 'eyes', name: 'Cool eyes', price: 180, icon: '😏' },
  { id: 'eyes_star', slot: 'eyes', name: 'Star eyes', price: 200, icon: '🤩' },
  { id: 'eyes_heart', slot: 'eyes', name: 'Heart eyes', price: 250, icon: '😍' },
  { id: 'eyes_robot', slot: 'eyes', name: 'Robot visor', price: 600, icon: '🤖' },
  { id: 'hat_cap', slot: 'hat', name: 'Cap', price: 180, icon: '🧢', emojiHat: true },
  { id: 'hat_bow', slot: 'hat', name: 'Bow', price: 200, icon: '🎀', emojiHat: true },
  { id: 'hat_flower', slot: 'hat', name: 'Flower', price: 220, icon: '🌼', emojiHat: true },
  { id: 'hat_top', slot: 'hat', name: 'Top hat', price: 250, icon: '🎩', emojiHat: true },
  { id: 'hat_sun', slot: 'hat', name: 'Sun hat', price: 280, icon: '👒', emojiHat: true },
  { id: 'hat_grad', slot: 'hat', name: 'Graduate', price: 300, icon: '🎓', emojiHat: true },
  { id: 'hat_helmet', slot: 'hat', name: 'Helmet', price: 320, icon: '🪖', emojiHat: true },
  { id: 'hat_phones', slot: 'hat', name: 'Headphones', price: 350, icon: '🎧', emojiHat: true },
  { id: 'hat_horns', slot: 'hat', name: 'Devil horns', price: 400, icon: '😈' },
  { id: 'hat_crown', slot: 'hat', name: 'Crown', price: 600, icon: '👑', emojiHat: true },
  { id: 'hat_halo', slot: 'hat', name: 'Halo', price: 1500, icon: '😇' },
  { id: 'hat_diamond', slot: 'hat', name: 'Diamond crown', price: 4000, icon: '💎' },
  { id: 'face_blush', slot: 'face', name: 'Blush', price: 100, icon: '☺️' },
  { id: 'face_stache', slot: 'face', name: 'Mustache', price: 140, icon: '🥸' },
  { id: 'face_nerd', slot: 'face', name: 'Glasses', price: 160, icon: '🤓' },
  { id: 'face_shades', slot: 'face', name: 'Sunglasses', price: 220, icon: '😎' },
  { id: 'face_beard', slot: 'face', name: 'Beard', price: 260, icon: '🧔' },
  { id: 'face_monocle', slot: 'face', name: 'Monocle', price: 500, icon: '🧐' },
  { id: 'back_cape', slot: 'back', name: 'Hero cape', price: 1200, icon: '🦸' },
  { id: 'back_jet', slot: 'back', name: 'Jetpack', price: 2500, icon: '🚀' },
  { id: 'back_wings', slot: 'back', name: 'Angel wings', price: 3500, icon: '🪽' },
  { id: 'eyes_laser', slot: 'eyes', name: 'Laser eyes', price: 900, icon: '🔴' },
  { id: 'hat_party', slot: 'hat', name: 'Party', price: 260, icon: '🎉', emojiHat: true },
  { id: 'hat_sunflower', slot: 'hat', name: 'Sunflower', price: 280, icon: '🌻', emojiHat: true },
  { id: 'hat_cherry', slot: 'hat', name: 'Cherries', price: 300, icon: '🍒', emojiHat: true },
  { id: 'hat_cupcake', slot: 'hat', name: 'Cupcake', price: 340, icon: '🧁', emojiHat: true },
  { id: 'hat_rescue', slot: 'hat', name: 'Rescue helmet', price: 380, icon: '⛑️', emojiHat: true },
  { id: 'hat_star', slot: 'hat', name: 'Star', price: 450, icon: '⭐', emojiHat: true },
  { id: 'hat_rainbow', slot: 'hat', name: 'Rainbow', price: 700, icon: '🌈', emojiHat: true },
  { id: 'hat_fire', slot: 'hat', name: 'Flame', price: 1100, icon: '🔥', emojiHat: true },
  { id: 'hat_planet', slot: 'hat', name: 'Planet', price: 1800, icon: '🪐', emojiHat: true },
  { id: 'hat_trophy', slot: 'hat', name: 'Trophy', price: 3000, icon: '🏆', emojiHat: true },
  { id: 'back_balloon', slot: 'back', name: 'Balloon', price: 900, icon: '🎈', emojiHat: true },
  { id: 'back_kite', slot: 'back', name: 'Kite', price: 1300, icon: '🪁', emojiHat: true },
  { id: 'back_rainbow', slot: 'back', name: 'Rainbow arc', price: 4500, icon: '🌈', emojiHat: true },
  { id: 'hat_gem', slot: 'hat', name: 'Gem crown', master: 500000, icon: '💠', emojiHat: true },
];

export const PETS = [
  { id: 'pet_chick', name: 'Chick', price: 800, icon: '🐤' },
  { id: 'pet_cat', name: 'Cat', price: 1000, icon: '🐱' },
  { id: 'pet_dog', name: 'Puppy', price: 1000, icon: '🐶' },
  { id: 'pet_penguin', name: 'Penguin', price: 1200, icon: '🐧' },
  { id: 'pet_fly', name: 'Butterfly', price: 1300, icon: '🦋' },
  { id: 'pet_panda', name: 'Panda', price: 1500, icon: '🐼' },
  { id: 'pet_fox', name: 'Fox', price: 1500, icon: '🦊' },
  { id: 'pet_dragon', name: 'Dragon', price: 2000, icon: '🐲' },
  { id: 'pet_unicorn', name: 'Unicorn', price: 3000, icon: '🦄' },
  { id: 'pet_robot', name: 'Robo Buddy', price: 3500, icon: '🤖' },
  { id: 'pet_owl', name: 'Magic Owl', price: 4000, icon: '🦉' },
  { id: 'pet_golddragon', name: 'Golden Dragon', price: 6000, icon: '🐉' },
  { id: 'pet_bunny', name: 'Bunny', price: 900, icon: '🐰' },
  { id: 'pet_frog', name: 'Frog', price: 950, icon: '🐸' },
  { id: 'pet_koala', name: 'Koala', price: 1400, icon: '🐨' },
  { id: 'pet_turtle', name: 'Turtle', price: 1600, icon: '🐢' },
  { id: 'pet_lion', name: 'Lion', price: 2500, icon: '🦁' },
  { id: 'pet_tiger', name: 'Tiger', price: 2800, icon: '🐯' },
  { id: 'pet_whale', name: 'Whale', price: 3800, icon: '🐳' },
  { id: 'pet_phoenix', name: 'Phoenix', master: 600000, icon: '🐦‍🔥' },
];

export const UPGRADES = [
  { id: 'shield', costs: [800, 2500, 6000, 15000, 35000] },
  { id: 'magnet', costs: [800, 2500, 6000, 15000, 35000] },
  { id: 'speed', costs: [800, 2500, 6000, 15000, 35000] },
  { id: 'double', costs: [1500, 5000, 14000] },
  { id: 'combo', costs: [3000, 9000, 25000] },
  { id: 'lives', costs: [8000, 25000, 70000] },
  { id: 'coinValue', costs: [12000, 40000, 120000] },
  { id: 'freeShield', costs: [80000] },
];
// ---- Prices: set by how long you need to play (about 4,000-6,000 coins per hour of play) ----
//   a level pays about 150-250, so the cheapest ball takes 2-3 levels
//   common 500-2,000 · good 2,500-6,000 · rare 7,000-15,000 · legendary 20,000-40,000 · master 60,000-100,000
const round = (n) => (n >= 20000 ? Math.round(n / 1000) * 1000 : Math.round(n / 100) * 100);
export function reprice(p, legendary = false) {
  if (!p) return 0;
  if (legendary) return round(20000 + Math.min(7000, Math.max(0, p - 3000)) / 7000 * 20000);
  if (p <= 600) return round(500 + Math.max(0, p - 60) / 540 * 1500);
  if (p <= 2000) return round(2500 + (p - 600) / 1400 * 3500);
  return round(7000 + Math.min(4000, p - 2000) / 4000 * 8000);
}
const masterPrice = (m) => round(60000 + Math.min(350000, m - 400000) / 350000 * 40000);
for (const list of [BALLS, TRAILS, STYLE, PETS]) for (const it of list) it.price = it.master ? masterPrice(it.master) : reprice(it.price, !!it.legendary);
// highest level number finished (1-150), used for rewards
export function maxGlobalLevel() {
  let best = 0;
  for (const [w, p] of Object.entries(save.progress || {})) {
    const wi = WORLD_IDS.indexOf(w); if (wi < 0) continue;
    const done = Object.keys(p.stars || {}).map(Number).filter((k) => p.stars[k] > 0);
    if (done.length) best = Math.max(best, wi * 6 + Math.max(...done));
  }
  return best;
}
export const upgradeLevel = (id) => save.upgrades[id] || 0;

// Values used by the game
export const powerTime = (kind) => {
  const u = save.upgrades;
  return { speed: 4 + u.speed, shield: 10 + 3 * u.shield, magnet: 8 + 2 * u.magnet, double: 8 + 3 * (u.double || 0), slow: 5, ghost: 5, x2: 10, star: 6, fly: 4, coinrain: 0, giant: 5 }[kind];
};
export const magnetRadius = () => 6 + 0.6 * save.upgrades.magnet;
export const coinMult = () => [1, 1.2, 1.4, 1.7][save.upgrades.coinValue || 0];
export const comboWindow = () => 1.0 + 0.3 * (save.upgrades.combo || 0);

export const SPECIAL = { tickets: 900, startShield: 1000, skip: 2500, mystery: 3000, spin: 50, legendPack: 45000 };
export const LEGEND_PACK = { ball: 'aurora', trail: 'cometTrail', pet: 'pet_golddragon' };
export const DAILY_REWARDS = [30, 40, 50, 60, 70, 80, 100];
export const SPIN_PRIZES = [
  { type: 'coins', n: 20, w: 22, label: '20' }, { type: 'coins', n: 30, w: 20, label: '30' },
  { type: 'coins', n: 50, w: 14, label: '50' }, { type: 'shield', n: 1, w: 12, label: '🛡️' },
  { type: 'coins', n: 70, w: 8, label: '70' }, { type: 'box', n: 1, w: 8, label: '📦' },
  { type: 'shield', n: 1, w: 12, label: '🛡️' }, { type: 'coins', n: 100, w: 4, label: '100' },
];

export const rareUnlocked = (cond) => {
  const s = save.stats;
  return { boss1: s.bosses >= 1, boss5: s.bosses >= 5, streak7: save.daily.best >= 7, star: s.threeStars >= 30, endless: s.endlessBest >= 2000,
    chests: (s.chests || 0) >= 20, level20: (save.profile?.level || 1) >= 20, combo: (s.bestCombo || 0) >= 30,
    level75: maxGlobalLevel() >= 75, level150: maxGlobalLevel() >= 150, stars100: (s.threeStars || 0) >= 100 }[cond];
};

export function grantRares() {
  const got = [];
  for (const b of BALLS) if (b.rare && rareUnlocked(b.rare) && !save.owned.ball.includes(b.id)) { save.owned.ball.push(b.id); got.push(b); }
  return got;
}

export const ballById = (id) => BALLS.find((b) => b.id === id) || BALLS[0];
export const trailById = (id) => TRAILS.find((b) => b.id === id) || TRAILS[0];
export const styleById = (id) => STYLE.find((b) => b.id === id);
export const petById = (id) => PETS.find((b) => b.id === id);
