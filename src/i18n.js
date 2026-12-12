// Game text (US English). t('key', {n: 5}) replaces {n}.
import { save } from './storage.js';

const S = {
  en: {
    play: 'PLAY', levels: 'LEVELS', shop: 'SHOP', settings: 'SETTINGS', endless: 'ENDLESS', missions: 'MISSIONS',
    back: '◀ BACK', offline: 'ROLL · JUMP · EXPLORE', paused: 'PAUSED', resume: 'RESUME', restart: 'RESTART LEVEL', mainMenu: 'MAIN MENU',
    levelComplete: 'LEVEL COMPLETE!', bossDefeated: 'BOSS DEFEATED!', nextLevel: 'NEXT LEVEL', playAgain: 'PLAY AGAIN', share: '📤 SHARE',
    outOfLives: 'OUT OF LIVES', tryAgain: 'TRY AGAIN', dontGiveUp: "Don't give up!", keepCoins: 'You keep {n} coins.',
    continueTicket: '🎟️ CONTINUE ({n} left)', continueCoins: 'CONTINUE · {n}', skipLevel: '⏭️ SKIP LEVEL ({n})',
    level: 'LEVEL {n}', bossLevel: '👑 BOSS LEVEL', lv: 'LV', checkpoint: '🚩 CHECKPOINT', livesLeft: '{n} LIVES LEFT', lastLife: 'LAST LIFE!',
    shieldSaved: '🛡️ SHIELD SAVED YOU!', newRecord: '🏅 NEW RECORD!', time: 'Time {t}s', best: 'Best {t}s',
    coinsGained: '+{n} coins ({c}/{t} collected)', allDone: 'World complete! +{n} coins',
    tapStart: 'Tap to start', tutSteer: '<b>Drag left / right</b> to steer', tutJump: '<b>Tap</b> to jump',
    p_speed: '⚡ SPEED', p_shield: '🛡️ SHIELD', p_magnet: '🧲 MAGNET', p_double: '🪽 DOUBLE JUMP', p_slow: '🐢 SLOW-MO', p_ghost: '👻 GHOST', p_x2: '✖️2 COINS',
    // levels
    world: 'WORLD', locked: 'LOCKED', buyWorld: 'Unlock {w}', boss: 'BOSS',
    orFinish: 'Beat level {w} to unlock it for free, or unlock it now:', worldOpened: 'New world unlocked!', s_account: '👤 Account', signOut: 'Sign out', syncNow: '☁️ Save to cloud now', cloudSaved: 'Saved', cloudOn: 'Your progress is now saved online', cloudRestored: 'Your saved progress was restored!', loginGift: '+{n} coins for signing in!', signInFail: "Couldn't sign in. Check your connection and try again.", deleteAccount: '🗑️ Delete my account', deleteConfirm: 'Tap again to delete your account and online save', accountDeleted: 'Account deleted', needNet: '📶 Connect to the internet to use this', offlineNote: '📶 Offline: play opened levels only. No coins or new levels.', adDouble: '▶ ×2 COINS (video)', adContinue: '▶ CONTINUE (video)', adCoins: '📺 Free coins', adCoinsSub: 'Watch a video · {n} left today', adGift: '📺 Double today\'s gift', adGiftSub: 'Watch a video for +{n}', adSpin: '▶ EXTRA SPIN (video)', adWatch: '▶ WATCH', adNotReady: 'Video not ready yet. Try again in a moment.', adThanks: 'Thanks for watching!',
    // shop
    t_balls: 'BALLS', t_worlds: 'WORLDS', t_trails: 'TRAILS', t_style: 'STYLE', t_upgrades: 'UPGRADES', t_special: 'SPECIAL',
    equip: 'EQUIP', equipped: 'EQUIPPED', remove: 'REMOVE', owned: 'OWNED', max: 'MAX', rare: 'RARE', offer: '🔥 TODAY\'S OFFER', offerEnds: 'ends in {t}', new: 'NEW',
    notEnough: 'Not enough coins', bought: 'Unlocked!', eyes: 'Eyes', hats: 'Hats', face: 'Face', pets: 'Pets',
    u_shield: '🛡️ Shield time', u_magnet: '🧲 Magnet power', u_speed: '⚡ Speed boost time', u_lives: '❤️ Extra life', u_coinValue: '🪙 Coin value',
    dailyGift: '🎁 DAILY GIFT', claim: 'CLAIM', claimed: 'CLAIMED', dayN: 'Day {n}', comeBack: 'Come back tomorrow!',
    spin: '🎡 LUCKY SPIN', spinFree: 'FREE SPIN', spinCost: 'SPIN · {n}', mystery: '📦 MYSTERY BOX', tickets: '🎟️ Continue tickets ×3', startShield: '🛡️ Start shield ×3', skipTicket: '⏭️ Level skip', youHave: 'You have {n}',
    youWon: 'YOU WON!', ok: 'OK', reward: 'REWARD', rareHow: 'How to get: {h}',
    rare_boss1: 'Finish any world', rare_boss5: 'Finish 5 worlds', rare_streak7: '7-day gift streak', rare_star: '3 stars on 30 levels', rare_endless: 'Endless 2000 m',
    // endless
    endlessTitle: 'ENDLESS RUN', bestDist: 'Best: {n} m', chooseWorld: 'Choose a world', start: 'START', distance: '{n} m', newBest: '🏅 NEW BEST!', runOver: 'RUN OVER',
    // missions
    t_daily: 'DAILY', t_achieve: 'ACHIEVEMENTS', resetIn: 'New missions in {t}',
    m_coins: 'Collect {n} coin{s}', m_levels: 'Beat {n} level{s}', m_jumps: 'Jump {n} time{s}', m_power: 'Grab {n} power-up{s}', m_nodeath: 'Beat {n} level{s} without losing a life', m_endless: 'Run {n} m in Endless', m_stars3: 'Get 3 stars {n} time{s}',
    a_coins: 'Collect {n} coin{s} in total', a_levels: 'Beat {n} level{s}', a_stars: 'Get 3 stars on {n} level{s}', a_bosses: 'Finish {n} world{s}', a_endless: 'Run {n} m in Endless', a_jumps: 'Jump {n} time{s}', a_worlds: 'Unlock {n} world{s}', a_balls: 'Collect {n} ball{s}', a_streak: 'Hit a {n}-day gift streak', a_nodeath: 'Beat {n} level{s} without losing a life',
    // settings
    s_sound: 'SOUND', s_controls: 'CONTROLS', s_graphics: 'GRAPHICS', s_language: 'LANGUAGE', s_more: 'MORE ▾', s_less: 'LESS ▴',
    music: '🎵 Music', sfx: '🔊 Sound effects', musicVol: 'Music volume', sfxVol: 'Effects volume', vibe: '📳 Vibration', vibeStrength: 'Vibration strength',
    controls: '🎮 Controls', sens: 'Drag sensitivity', jumpBy: 'Jump with', difficultyLbl: '🎯 Difficulty', quality: '✨ Graphics', fps: 'Frame rate', camera: '🎥 Camera', language: '🌐 Language',
    shadows: 'Shadows', trailFx: 'Ball trail', particles: 'Sparkles & particles', shake: 'Screen shake', showFps: 'Show FPS', battery: '🔋 Battery saver', bigText: 'Bigger text',
    stats: '📊 STATISTICS', st_time: 'Play time', st_coins: 'Coins collected', st_jumps: 'Jumps', st_falls: 'Falls', st_levels: 'Levels completed', st_bosses: 'Worlds finished', st_endless: 'Best endless run',
    howTo: '❓ How to play', tutorialAgain: '🔁 Show tutorial again', rate: '⭐ Rate the game', shareGame: '📤 Share with friends', contact: '✉️ Report a problem', privacy: '🔒 Privacy policy',
    resetProgress: '⚠️ Reset progress', resetConfirm: 'Tap again to ERASE everything', resetDone: 'Progress reset', credits: 'Made by Smart Play Studio · v{v}',
    on: 'ON', off: 'OFF', drag: 'DRAG', joystick: 'JOYSTICK', tap: 'TAP', swipe: 'SWIPE', button: 'BUTTON', easy: 'EASY', normal: 'NORMAL', hard: 'HARD',
    low: 'LOW', medium: 'MEDIUM', high: 'HIGH', auto: 'AUTO', near: 'NEAR', far: 'FAR', light: 'LIGHT', strong: 'STRONG',
    howToText: '<p>🟠 The ball rolls by itself. <b>Drag</b> left/right to steer, <b>tap</b> or swipe up to jump.</p><p>🪙 Collect coins and the 💎 gem at the end. More coins = more ⭐ stars.</p><p>🚩 Checkpoints save your place. You have ❤️ 3 lives.</p><p>⚡ Speed · 🛡️ Shield · 🧲 Magnet · 🪽 Double jump · 🐢 Slow-mo · 👻 Ghost · ✖️2 Coins · 🌟 Super star · 🎈 Fly · 🪙 Coin rain</p><p>🔥 Grab coins quickly for a COMBO. 🧰 Each level hides one treasure chest up high. 🚪 Roll through ×2 / ×3 / ×5 gates at the finish.</p><p>🟢 Jump pads launch you high. 🟡 Arrows give a speed boost.</p><p>⚠️ Watch out: bumpers, saws, spikes, sweepers, walls, crushers, cannons, hammers, boulders, lasers, crumbling tiles, wind and more.</p><p>🛒 Spend coins on balls, worlds, trails, hats, pets and upgrades.</p>',
    tips: ['Tip: a Shield blocks one hit, even a meteor!', 'Tip: tap with a second finger to jump while steering.', 'Tip: 3 stars need 80% of coins and no lives lost.', 'Tip: Lasers turn off and on, wait or jump over them.', 'Tip: Crumbling tiles fall soon after you touch them. Keep moving!', 'Tip: Upgrades make power-ups last longer.', 'Tip: The daily gift gets bigger every day in a row.', 'Tip: In space you can jump much higher.', 'Tip: Pets collect coins near them for you.'],
    helpShield: '🛡️ A free shield to help you!', levelUp: '⭐ PROFILE LEVEL {n}!', combo: '🔥 COMBO ×{n}', chestFound: '🧰 TREASURE! +{n}',
    hintJump: '👆 TAP TO JUMP!', hintDodge: '↔️ DRAG TO DODGE!', hintPower: '⭐ GRAB THE POWER-UP!',
    p_star: '🌟 SUPER STAR', p_giant: '💪 GIANT', reverseZone: '🔄 REVERSE!', bossComing: '👹 THE BOSS IS COMING!', p_fly: '🎈 FLY', p_coinrain: '🪙 COIN RAIN',
    u_double: '🪽 Double jump time', u_combo: '🔥 Combo window', u_freeShield: '🛡️ Free shield every level',
    a_trails: 'Collect {n} trail{s}', a_pets: 'Adopt {n} pet{s}', a_chests: 'Find {n} treasure chest{s}', a_combo: 'Reach a {n} coin combo', a_plevel: 'Reach profile level {n}', a_power: 'Grab {n} power-up{s}',
    m_combo: 'Reach a {n} coin combo', m_chest: 'Find {n} treasure chest{s}', m_boss: 'Finish {n} world{s}',
    rare_chests: 'Find 20 treasure chests', rare_level20: 'Reach profile level 20', rare_combo: 'Reach a 30 coin combo', rare_level75: 'Finish level 75', rare_level150: 'Finish level 150', rare_stars100: '3 stars on 100 levels',
    slow: 'SLOW', fast: 'FAST', ballSpeed: '⚡ Ball speed', backSlot: 'Back', legendary: 'LEGENDARY',
    legendPack: '🏆 LEGEND PACK', legendPackSub: 'Aurora ball + Comet trail + Golden Dragon pet',
    gateBonus: 'Bonus gate ×{n}!', bestComboTxt: 'Best combo: {n}',
    profile: 'PROFILE', yourName: 'Your name', namePh: 'Type your name', title: 'Title', frame: 'Frame', xp: 'XP {a} / {b}',
    records: '🏅 RECORDS', collection: '🎒 COLLECTION', r_combo: 'Best combo', r_endless: 'Best endless run', r_streak: 'Longest daily streak', r_chests: 'Chests found', r_levels: 'Levels completed', r_plays: 'Favorite world',
    c_balls: 'Balls', c_trails: 'Trails', c_style: 'Style items', c_pets: 'Pets', c_worlds: 'Worlds', shareProfile: '📤 SHARE PROFILE', locked: 'LOCKED', unlockAt: 'Level {n}',
    ti_rookie: 'New Roller', ti_roller: 'Island Roller', ti_coinking: 'Coin King', ti_jumper: 'Sky Jumper', ti_hunter: 'World Hunter', ti_runner: 'Endless Runner', ti_explorer: 'World Explorer', ti_collector: 'Collector', ti_treasure: 'Treasure Hunter', ti_legend: 'Legend',
    profileShare: '🟠 {name} · LV {lvl} · {title} — {lv} levels, {coins} coins, best run {run} m in Marblo: Island Roll!',
    loading: 'Loading…',
    noNetTitle: "No internet connection", noNetText: "Connect to the internet to use this.", offlineCoinsDone: "Offline: no coins, stars or new levels. Connect to the internet to save your progress.", worldWaiting: "Connect to the internet to unlock the next level.", offlineEndless: "Offline: no coins and no record. Connect to the internet to save your run.",
    signInGoogle: 'Sign in with Google', saveOnline: 'Save your progress online', signedInAs: 'Signed in · {n}', changePhoto: '📷 Photo', photoSaved: 'Photo saved', photoFail: 'Could not use this picture', editName: 'Edit name',
    leaderboard: '🌍 WORLD TOP 50', lbTitle: 'World leaderboard', lbEndless: 'Best endless run', lbEmpty: 'No scores yet. Be the first!', lbYou: 'YOU', lbNeedLogin: 'Sign in with Google to join the leaderboard', lbLoading: 'Loading…', lbFail: "Couldn't load. Check your connection.",
    reportTitle: 'Report player', reportText: 'Is the name or photo of "{n}" offensive or inappropriate? After reporting, this player is hidden for you.', reportOk: 'REPORT', reportDone: 'Report sent. Thank you!',
    invite: '🤝 INVITE FRIENDS', inviteSub: 'You both get {n} coins', yourCode: 'Your code', enterCode: "Friend's code", redeem: 'OK', codeBad: 'Code not found', codeOwn: "That's your own code", codeUsed: 'You already used a friend code', inviteDone: '+{n} coins! Your friend gets {n} too', inviteGot: '🤝 {f} friend(s) used your code! +{n} coins', inviteShare: 'Play Marblo with me! Use my code {code} and we both get {n} coins 🪙', inviteNeedLogin: 'Sign in with Google to get your invite code',
    tournament: '📅 WEEKLY TOURNAMENT', tourSub: 'This week: {w} · ends in {t}', tourBest: 'Your best this week: {n} m', tourPrize: 'Top 3 win 🥇500 🥈300 🥉200', tourWon: 'Tournament prize! You were #{r} last week', tourRanks: "This week's top 50", tourPlay: '▶ PLAY TOURNAMENT',
    reminders: '🔔 Reminders', n_gift: '🎁 Your daily gift is ready!', n_spin: '🎡 Your free lucky spin is waiting!', n_tour: '🏆 The weekly tournament is on. Can you reach the top 3?', n_miss: '🟠 Marblo misses you! New missions are ready.',
    shareRun: 'I rolled {n} m in Marblo! Can you beat me? 🟠', shareLevel: 'I beat level {n} in Marblo! 🟠',
    rateTitle: 'Enjoying Marblo?', rateText: 'A 5-star rating helps a lot! ⭐⭐⭐⭐⭐', rateYes: 'RATE ⭐', rateLater: 'Later',
    challenge: '🎯 DAILY CHALLENGE', challengeSub: 'A new level every day · +{n} coins', challengeDone: 'Done today ✔ Come back tomorrow', challengeWin: '🎯 Daily challenge complete! +{n}', challengeTitle: 'DAILY CHALLENGE',
    ghost: '👻 Race your best (ghost)', voice: '🗣️ Voice cheers', adPrivacy: '🔒 Ad privacy choices',
    cheers: ['Awesome!', 'Great!', 'Amazing!', 'Perfect!', 'Wow!'],
    shareText: 'I am playing Marblo: Island Roll! 🟠 Can you beat my score of {n}?',
  },
};

// The game is English only (2027 edition).
export const LANGS = [['en', 'English']];
export const lang = () => 'en';
export function t(key, vars = {}) {
  let s = S[lang()][key] ?? S.en[key] ?? key;
  if (typeof s === 'string') { for (const k in vars) s = s.split(`{${k}}`).join(vars[k]); s = s.split('{s}').join(vars.n === 1 ? '' : 's'); }
  return s;
}
export const tName = (obj) => (obj && typeof obj === 'object' ? obj[lang()] || obj.en : obj);
// Translate all elements marked data-i18n="key" (and data-i18n-html for HTML strings).
export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.documentElement.lang = lang();
  document.body.classList.toggle('rtl', lang() === 'ar');
}
