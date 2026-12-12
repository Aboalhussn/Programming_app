import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { pushBackHandler } from '../lib/backstack.js';

const UICtx = createContext(null);
export const useUI = () => useContext(UICtx);

export function UIProvider({ children }) {
  const [dialog, setDialog] = useState(null);
  const [toasts, setToasts] = useState([]);
  const resolver = useRef(null);

  const confirm = useCallback(
    (opts) =>
      new Promise((resolve) => {
        resolver.current = resolve;
        setDialog(opts);
      }),
    [],
  );
  const close = (v) => {
    setDialog(null);
    resolver.current?.(v);
    resolver.current = null;
  };
  const toast = useCallback((msg, kind = 'success') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t.slice(-2), { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2600);
  }, []);

  return (
    <UICtx.Provider value={{ confirm, toast }}>
      {children}
      <Dialog dialog={dialog} onClose={close} />
      <div className="toasts" role="status" aria-live="polite">
        <AnimatePresence>
          {toasts.map((x) => (
            <motion.div
              key={x.id}
              className={'toast toast-' + x.kind}
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
            >
              {x.kind === 'error' ? <AlertTriangle size={18} /> : x.kind === 'info' ? <Info size={18} /> : <CheckCircle2 size={18} />}
              <span>{x.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </UICtx.Provider>
  );
}

function Dialog({ dialog, onClose }) {
  const btn = useRef(null);
  useEffect(() => {
    if (!dialog) return undefined;
    const prev = document.activeElement;
    setTimeout(() => btn.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose(false);
    };
    window.addEventListener('keydown', onKey);
    const unBack = pushBackHandler(() => onClose(false));
    return () => {
      unBack();
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [dialog, onClose]);
  return (
    <AnimatePresence>
      {dialog && (
        <motion.div className="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => onClose(false)}>
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="dlg-title"
            aria-describedby="dlg-msg"
            className="dialog"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={'dialog-icon' + (dialog.danger ? ' danger' : '')}>
              <AlertTriangle size={24} />
            </div>
            <h2 id="dlg-title">{dialog.title}</h2>
            {dialog.message && <p id="dlg-msg">{dialog.message}</p>}
            <div className="dialog-actions">
              <button className="btn btn-ghost" onClick={() => onClose(false)}>
                {dialog.cancelLabel}
              </button>
              <button ref={btn} className={'btn ' + (dialog.danger ? 'btn-danger' : 'btn-primary')} onClick={() => onClose(true)}>
                {dialog.confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
