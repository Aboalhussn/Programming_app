import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
let enabled = true;
export function setHapticsEnabled(on) {
  enabled = !!on;
}
const native = () => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};
function vib(p) {
  try {
    if (navigator.vibrate) navigator.vibrate(p);
  } catch {
    /* ignore */
  }
}
export const haptic = {
  light() {
    if (!enabled) return;
    if (native()) Haptics.impact({ style: ImpactStyle.Light }).catch(() => {});
    else vib(8);
  },
  success() {
    if (!enabled) return;
    if (native()) Haptics.notification({ type: NotificationType.Success }).catch(() => {});
    else vib([12, 40, 18]);
  },
  error() {
    if (!enabled) return;
    if (native()) Haptics.notification({ type: NotificationType.Warning }).catch(() => {});
    else vib([30]);
  },
};
