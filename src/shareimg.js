// Score picture for sharing: a square image with the ball, the score and the game name.
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { GAME } from './config.js';

const native = Capacitor.isNativePlatform();
const loadImg = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });

// big: main line (e.g. "2450 m"), sub: small line, ballSrc: data URL of the ball picture
export async function makeScoreImage({ big, sub, ballSrc, name, round }) {
  const W = 1080, c = document.createElement('canvas'); c.width = W; c.height = W;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, W); bg.addColorStop(0, '#3a8cff'); bg.addColorStop(1, '#1b3b8f');
  g.fillStyle = bg; g.fillRect(0, 0, W, W);
  // soft circles
  g.globalAlpha = 0.12; g.fillStyle = '#fff';
  [[160, 180, 120], [930, 260, 90], [880, 900, 160], [120, 880, 70]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); });
  g.globalAlpha = 1;
  g.textAlign = 'center'; g.fillStyle = '#fff';
  g.font = '900 96px system-ui, sans-serif'; g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowOffsetY = 8;
  g.fillText(GAME.name.toUpperCase(), W / 2, 170);
  g.font = '800 40px system-ui, sans-serif'; g.fillStyle = '#ffd23a'; g.fillText(GAME.subtitle.toUpperCase(), W / 2, 225);
  const img = ballSrc ? await loadImg(ballSrc) : null;
  if (img && round) { // profile photo: round, with a white ring
    g.save(); g.shadowOffsetY = 14; g.fillStyle = '#fff'; g.beginPath(); g.arc(W / 2, 470, 200, 0, Math.PI * 2); g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(W / 2, 470, 184, 0, Math.PI * 2); g.clip(); g.drawImage(img, W / 2 - 184, 286, 368, 368); g.restore();
  } else if (img) { g.shadowOffsetY = 14; g.drawImage(img, W / 2 - 190, 280, 380, 380); }
  g.shadowOffsetY = 8; g.fillStyle = '#fff'; g.font = '900 130px system-ui, sans-serif'; g.fillText(big, W / 2, 800);
  g.font = '800 46px system-ui, sans-serif'; g.fillStyle = '#e8f1ff'; g.fillText(sub, W / 2, 875);
  if (name) { g.font = '700 38px system-ui, sans-serif'; g.fillStyle = '#ffd23a'; g.fillText('— ' + name + ' —', W / 2, 940); }
  g.shadowOffsetY = 0; g.font = '700 30px system-ui, sans-serif'; g.fillStyle = 'rgba(255,255,255,.8)';
  if (GAME.storeUrl) g.fillText(GAME.storeUrl.replace(/^https?:\/\//, ''), W / 2, 1030);
  return c.toDataURL('image/png');
}

// Share the picture with a text. Returns true, 'copied' or false.
export async function shareImage(dataUrl, text) {
  try {
    if (native) {
      const path = `marblo-score-${Date.now()}.png`;
      const r = await Filesystem.writeFile({ path, data: dataUrl.split(',')[1], directory: Directory.Cache });
      await Share.share({ title: GAME.name, text: `${text} ${GAME.storeUrl}`.trim(), files: [r.uri], dialogTitle: GAME.name });
      return true;
    }
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], 'marblo-score.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: `${text} ${GAME.storeUrl}`.trim() }); return true; }
    await navigator.clipboard?.writeText(`${text} ${GAME.storeUrl}`.trim());
    return 'copied';
  } catch (e) { return false; }
}
