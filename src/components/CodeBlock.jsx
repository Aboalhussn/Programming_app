import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useApp } from '../store.jsx';
import { PY_KW, SQL_KW, STR_PY, STR_SQL, STR_SH, COMMENT_HASH, COMMENT_SQL, DART_KW, STR_DART } from './codeLangs.js';

const JS_KW =
  'const|let|var|function|return|if|else|for|while|do|of|in|instanceof|import|from|export|default|async|await|new|class|extends|super|this|static|get|set|try|catch|finally|throw|switch|case|break|continue|yield|void|delete|true|false|null|undefined|typeof';
const TS_KW =
  JS_KW +
  '|interface|type|enum|implements|readonly|declare|namespace|module|global|keyof|infer|as|satisfies|is|asserts|abstract|private|public|protected|never|unknown|any|string|number|boolean|bigint|symbol|object';
const CS_KW =
  'abstract|as|async|await|base|bool|break|byte|case|catch|char|checked|class|const|continue|decimal|default|delegate|do|double|else|enum|event|explicit|extern|false|finally|fixed|float|for|foreach|goto|if|implicit|in|int|interface|internal|is|lock|long|namespace|new|null|object|operator|out|override|params|private|protected|public|readonly|ref|return|sbyte|sealed|short|sizeof|stackalloc|static|string|struct|switch|this|throw|true|try|typeof|uint|ulong|unchecked|unsafe|ushort|using|virtual|void|volatile|while|var|record|init|required|get|set|value|when|where|yield|and|or|not|with|field|extension|nameof|dynamic|partial|notnull|unmanaged|file|scoped';

const kwSet = (list) => new Set(list.split('|'));
const KW = { js: kwSet(JS_KW), ts: kwSet(TS_KW), cs: kwSet(CS_KW), py: kwSet(PY_KW), sql: kwSet(SQL_KW), sh: new Set(), dart: kwSet(DART_KW) };

// language family for highlighting rules
function family(lang) {
  const l = String(lang || '').toLowerCase();
  if (l === 'csharp' || l === 'cs' || l === 'c#') return 'cs';
  if (l === 'ts' || l === 'tsx' || l === 'typescript') return 'ts';
  if (l === 'html' || l === 'xml') return 'html';
  if (l === 'python' || l === 'py') return 'py';
  if (l === 'dart' || l === 'flutter') return 'dart';
  if (l === 'yaml' || l === 'yml') return 'sh';
  if (l === 'sql' || l === 'postgresql' || l === 'mysql' || l === 'sqlite' || l === 'tsql') return 'sql';
  if (l === 'bash' || l === 'sh' || l === 'shell' || l === 'dockerfile' || l === 'toml' || l === 'ini') return 'sh';
  return 'js'; // js, jsx, json and anything else
}
// JSX/TSX/HTML can contain tags; in plain TS and C#, `<` starts generics (List<int>, Array<T>) — never a tag
const hasTags = (lang) => /^(jsx|tsx|html|xml|vue)$/i.test(String(lang || ''));

const isVue = (lang) => /^vue$/i.test(String(lang || ''));

const STR_JS = String.raw`'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|` + '`(?:\\\\.|[^`\\\\])*`';
// C#: raw """...""" (optionally $-prefixed), verbatim @"..." / $@"..." / @$"..." ("" escapes a quote), regular/interpolated "...", char literals
const STR_CS = String.raw`\$*"""[\s\S]*?"""|(?:\$@|@\$|@)"(?:""|[^"])*"|\$?"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])+'`;
const NUM = String.raw`\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?[A-Za-z]{0,2}\b`;
const RE_CACHE = {};
function tokenRe(lang) {
  const fam = family(lang);
  const tags = hasTags(lang);
  const key = fam + (tags ? '+t' : '') + (isVue(lang) ? '+v' : '');
  if (!RE_CACHE[key]) {
    // HTML and Vue SFCs (template blocks) also use <!-- ... --> comments
    const comment = fam === 'html' || isVue(lang) ? String.raw`<!--[\s\S]*?-->|\/\/.*$|\/\*[\s\S]*?\*\/` : String.raw`\/\/.*$|\/\*[\s\S]*?\*\/`;
    const str = { cs: STR_CS, py: STR_PY, sql: STR_SQL, sh: STR_SH, dart: STR_DART }[fam] || STR_JS;
    const cmt = fam === 'py' || fam === 'sh' ? COMMENT_HASH : fam === 'sql' ? COMMENT_SQL : comment;
    const tag = tags ? String.raw`<\/?[A-Za-z][\w.:-]*` : '(?!)';
    RE_CACHE[key] = `(${cmt})|(${str})|(${tag})|(${NUM})|(\\b[A-Za-z_]\\w*\\b)`;
  }
  return new RegExp(RE_CACHE[key], 'gm');
}

function highlight(src, lang) {
  // tiny, safe tokenizer -> array of spans (no HTML injection)
  const out = [];
  const fam = family(lang);
  const kws = KW[fam === 'html' ? 'js' : fam];
  const re = tokenRe(lang);
  const isYaml = /^ya?ml$/i.test(String(lang || ''));
  let last = 0;
  let m;
  let i = 0;
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(src.slice(last, m.index));
    const [tok] = m;
    if (!tok) {
      re.lastIndex++;
      continue;
    }
    let cls = null;
    if (m[1]) cls = 'tk-c';
    else if (m[2]) cls = 'tk-s';
    else if (m[3]) cls = 'tk-t';
    else if (m[4]) cls = 'tk-n';
    else if (m[5]) {
      if (kws.has(fam === 'sql' ? tok.toUpperCase() : tok)) cls = 'tk-k';
      else if ((fam === 'js' || fam === 'ts') && /^use[A-Z]/.test(tok)) cls = 'tk-h';
      else if (fam === 'sql') cls = null;
      else if (/^[A-Z]/.test(tok) && !isYaml) cls = 'tk-t'; // YAML values are prose (description: Intercity …), not types
    }
    out.push(cls ? <span key={i++} className={cls}>{tok}</span> : tok);
    last = m.index + tok.length;
  }
  if (last < src.length) out.push(src.slice(last));
  return out;
}

const LANG_LABEL = { js: 'JavaScript', jsx: 'JSX', ts: 'TypeScript', tsx: 'TSX', csharp: 'C#', cs: 'C#', python: 'Python', py: 'Python', dart: 'Dart', vue: 'Vue', yaml: 'YAML', yml: 'YAML', sql: 'SQL', dockerfile: 'Dockerfile', toml: 'TOML', html: 'HTML', json: 'JSON', text: 'Terminal', bash: 'Terminal', css: 'CSS' };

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
        <span className="code-lang">{LANG_LABEL[lang] || lang}</span>
        {copyable && (
          <button className="code-copy" onClick={onCopy} aria-label={done ? t('copied') : t('copy')}>
            {done ? <Check size={15} /> : <Copy size={15} />}
            <span>{done ? t('copied') : t('copy')}</span>
          </button>
        )}
      </div>
      <pre>
        <code>{lang === 'text' ? code : highlight(code, lang)}</code>
      </pre>
    </div>
  );
}
