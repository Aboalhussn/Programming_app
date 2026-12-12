// Daily reminder: native = Capacitor LocalNotifications (daily repeat); web = setTimeout + in-app banner
import { LocalNotifications } from '@capacitor/local-notifications';
import { isNative, inIframe } from './env.js';

export async function requestNotifPermission() {
  try {
    if (isNative()) {
      const r = await LocalNotifications.requestPermissions();
      return r.display === 'granted';
    }
    if (!('Notification' in window) || inIframe()) return false;
    if (Notification.permission === 'granted') return true;
    if (Notification.permission === 'denied') return false;
    const p = await Notification.requestPermission();
    return p === 'granted';
  } catch {
    return false;
  }
}

export async function scheduleNative(enabled, time, title, body) {
  if (!isNative()) return;
  try {
    await LocalNotifications.cancel({ notifications: [{ id: 7001 }] });
    if (!enabled) return;
    const [hour, minute] = String(time || '19:00').split(':').map((n) => parseInt(n, 10) || 0);
    await LocalNotifications.schedule({
      notifications: [{ id: 7001, title, body, schedule: { on: { hour, minute }, repeats: true, allowWhileIdle: true } }],
    });
  } catch {
    /* ignore */
  }
}

export function msUntil(time) {
  const [h, m] = String(time || '19:00').split(':').map((n) => parseInt(n, 10) || 0);
  const now = new Date();
  const at = new Date(now);
  at.setHours(h, m, 0, 0);
  return at - now;
}

export function showWebNotification(title, body) {
  try {
    if (isNative() || inIframe()) return;
    if ('Notification' in window && Notification.permission === 'granted') new Notification(title, { body, icon: './icons/icon-192.png' });
  } catch {
    /* ignore */
  }
}
