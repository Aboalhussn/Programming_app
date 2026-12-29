import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { sound } from '../lib/sound.js';

// Card that stays closed until it is tapped
export default function Fold({ icon, title, count, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <section className={'card fold' + (open ? ' open' : '')}>
      <button className="fold-head" aria-expanded={open} aria-controls={id} onClick={() => (sound.tap(), setOpen((o) => !o))}>
        <span className="fold-ic">{icon}</span>
        <h2>{title}</h2>
        {count != null && <span className="fold-count">{count}</span>}
        <ChevronDown size={20} className="fold-chev" />
      </button>
      {open && (
        <div className="fold-body" id={id}>
          {children}
        </div>
      )}
    </section>
  );
}
