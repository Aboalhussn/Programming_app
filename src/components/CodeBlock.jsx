import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useApp } from '../store.jsx';

const KW = /\b(const|let|var|function|return|if|else|for|while|import|from|export|default|async|await|new|class|extends|true|false|null|undefined|typeof|use client|use server)\b/g;

function highlight(src) {
  // tiny, safe tokenizer -> array of spans (no HTML injection)
  const out = [];
  const re = /(\/\/.*$|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'])*'|"(?:\\.|[^"])*"|`(?:\\.|[^`])*`)|(<\/?[A-Za-z][\w.]*)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/gm;
  let last = 0;
  let m;
  let i = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    const [tok] = m;
    let cls = null;
    if (m[1]) cls = 'tk-c';
    else if (m[2]) cls = 'tk-s';
    else if (m[3]) cls = 'tk-t';
    else if (m[4]) cls = 'tk-n';
    else if (m[5]) {
      KW.lastIndex = 0;
      if (KW.test(tok)) cls = 'tk-k';
      else if (/^use[A-Z]/.test(tok)) cls = 'tk-h';
      else if (/^[A-Z]/.test(tok)) cls = 'tk-t';
    }
    out.push(cls ? <span key={i++} className={cls}>{tok}</span> : tok);
    last = m.index + tok.length;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}

export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall back */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export default function CodeBlock({ code, lang = 'jsx', copyable = true }) {
  const { t } = useApp();
  const [done, setDone] = useState(false);
  const onCopy = async () => {
    await copyText(code);
    setDone(true);
    setTimeout(() => setDone(false), 1500);
  };
  return (
    <div className="code" dir="ltr">
      <div className="code-head">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-lang">{lang}</span>
        {copyable && (
          <button className="code-copy" onClick={onCopy} aria-label={done ? t('copied') : t('copy')}>
            {done ? <Check size={15} /> : <Copy size={15} />}
            <span>{done ? t('copied') : t('copy')}</span>
          </button>
        )}
      </div>
      <pre>
        <code>{lang === 'text' ? code : highlight(code)}</code>
      </pre>
    </div>
  );
}
