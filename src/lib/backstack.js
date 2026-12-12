// Tiny registry so open dialogs / bottom sheets can intercept the hardware/browser back button.
// The most recently registered handler runs first.
const handlers = [];

export function pushBackHandler(fn) {
  handlers.push(fn);
  return () => {
    const i = handlers.lastIndexOf(fn);
    if (i !== -1) handlers.splice(i, 1);
  };
}

// Runs the top handler if any. Returns true when the back press was consumed.
export function runTopBackHandler() {
  const h = handlers[handlers.length - 1];
  if (!h) return false;
  try {
    h();
  } catch {
    /* ignore */
  }
  return true;
}
