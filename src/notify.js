// Daily reminders as local notifications (no server needed).
// Every time the app opens, the next 7 evenings are (re)scheduled, so players who come back daily
// are not bothered, and players who stop playing get a friendly reminder.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { save } from './storage.js';
import { t } from './i18n.js';
import { GAME } from './config.js';

const native = Capacitor.isNativePlatform();
const IDS = [101, 102, 103, 104, 105, 106, 107];

export async function initNotify(ask = false) {
  if (!native) return;
  try {
    await LocalNotifications.cancel({ notifications: IDS.map((id) => ({ id })) }).catch(() => {});
    if (!save.settings.reminders) return;
    let perm = await LocalNotifications.checkPermissions();
    // ask only after the player has played a bit (or when they switch reminders on)
    if (perm.display !== 'granted' && (ask || (save.stats.levels >= 2 && !save.seen?.notifAsked))) {
      save.seen = save.seen || {}; save.seen.notifAsked = true;
      perm = await LocalNotifications.requestPermissions();
    }
    if (perm.display !== 'granted') return;
    const texts = ['n_gift', 'n_spin', 'n_tour', 'n_miss', 'n_gift', 'n_spin', 'n_miss'];
    const now = new Date();
    const list = IDS.map((id, i) => {
      const at = new Date(now); at.setDate(now.getDate() + i + 1); at.setHours(19, 0, 0, 0);
      return { id, title: GAME.name, body: t(texts[i]), schedule: { at, allowWhileIdle: true }, isExactNotification: false };  // no "Alarms & reminders" screen
    });
    await LocalNotifications.schedule({ notifications: list });
  } catch (e) { /* notifications not available */ }
}
