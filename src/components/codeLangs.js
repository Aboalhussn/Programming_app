// Extra highlighting rules for Python, SQL and shell-like snippets (used by CodeBlock.jsx)
export const PY_KW =
  'False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|case|nonlocal|not|or|pass|raise|return|try|while|with|yield|self|cls|print|len|range|int|str|float|bool|list|dict|set|tuple|type';

export const SQL_KW =
  'SELECT|FROM|WHERE|AND|OR|NOT|IN|IS|NULL|AS|ON|JOIN|INNER|LEFT|RIGHT|FULL|OUTER|CROSS|UNION|ALL|DISTINCT|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|ASC|DESC|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|ALTER|DROP|ADD|COLUMN|PRIMARY|FOREIGN|KEY|REFERENCES|UNIQUE|CHECK|DEFAULT|CONSTRAINT|INDEX|VIEW|MATERIALIZED|WITH|RECURSIVE|CASE|WHEN|THEN|ELSE|END|BETWEEN|LIKE|ILIKE|EXISTS|COUNT|SUM|AVG|MIN|MAX|COALESCE|OVER|PARTITION|ROW_NUMBER|RANK|DENSE_RANK|LAG|LEAD|BEGIN|COMMIT|ROLLBACK|TRANSACTION|CASCADE|CONFLICT|DO|NOTHING|RETURNING|EXPLAIN|ANALYZE|INT|INTEGER|BIGINT|SERIAL|TEXT|VARCHAR|CHAR|NUMERIC|DECIMAL|BOOLEAN|DATE|TIMESTAMP|TRUE|FALSE|TOP|IDENTITY|AUTO_INCREMENT|GENERATED|ALWAYS|USING|MERGE|MATCHED|CAST|EXTRACT|ROUND|UPPER|LOWER|NULLIF|EXCLUDED|NOW|INTERVAL|FILTER|WINDOW|GRANT|REVOKE|ROLE';

const TQ = '"""';
const SQ3 = "'''";
// Python: triple-quoted and prefixed (f/r/b/u) strings
export const STR_PY =
  '(?:[rRbBfFuU]{1,2})?(?:' +
  TQ + '[\\s\\S]*?' + TQ + '|' +
  SQ3 + '[\\s\\S]*?' + SQ3 + '|' +
  "'(?:\\\\.|[^'\\\\\\n])*'|" +
  '"(?:\\\\.|[^"\\\\\\n])*")';
// SQL: '' escapes a quote; "quoted identifiers"
export const STR_SQL = "'(?:''|[^'])*'|\"(?:\"\"|[^\"])*\"";
// shell / Dockerfile / TOML
export const STR_SH = "'[^'\\n]*'|\"(?:\\\\.|[^\"\\\\\\n])*\"";

export const COMMENT_HASH = '#.*$';
export const COMMENT_SQL = '--.*$|\\/\\*[\\s\\S]*?\\*\\/';

export const DART_KW =
  'abstract|as|assert|async|await|base|break|case|catch|class|const|continue|covariant|default|deferred|do|dynamic|else|enum|export|extends|extension|external|factory|false|final|finally|for|Function|get|hide|if|implements|import|in|interface|is|late|library|mixin|new|null|of|on|operator|part|required|rethrow|return|sealed|set|show|static|super|switch|sync|this|throw|true|try|typedef|var|void|when|while|with|yield|int|double|num|String|bool|List|Map|Set|Future|Stream|Object|Never';
// Dart strings: triple-quoted, raw r'...', normal single/double; ${...} may contain quotes ('${name ?? 'Guest'}')
export const STR_DART =
  "r?(?:'''[\\s\\S]*?'''|" + '"""[\\s\\S]*?"""|' + "'(?:\\\\.|\\$\\{[^}\\n]*\\}|[^'\\\\\\n])*'|" + '"(?:\\\\.|\\$\\{[^}\\n]*\\}|[^"\\\\\\n])*")';
