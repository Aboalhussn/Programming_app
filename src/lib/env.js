import { Capacitor } from '@capacitor/core';
export const isNative = () => {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};
export const inIframe = () => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
};
export const prefersReducedMotion = () => {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
};
