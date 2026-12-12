// SkillForge — JavaScript + TypeScript learning path (beginner → pro)
// Modern JavaScript (ES2015 → ES2025), the browser DOM, async code, then TypeScript (5.x → 7).
import { VIDEOS2 } from './videos2.js';

const t = (en, ar) => ({ en, ar });
const MDN = (path, label) => ({ label: `MDN — ${label}`, url: `https://developer.mozilla.org/en-US/docs/Web/JavaScript/${path}` });
const API = (path, label) => ({ label: `MDN — ${label}`, url: `https://developer.mozilla.org/en-US/docs/Web/API/${path}` });
const JI = (path, label) => ({ label: `javascript.info — ${label}`, url: `https://javascript.info/${path}` });
const TS = (path, label) => ({ label: `TypeScript Handbook — ${label}`, url: `https://www.typescriptlang.org/docs/handbook/${path}` });
const NODE = (path, label) => ({ label: `Node.js Learn — ${label}`, url: `https://nodejs.org/en/learn/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== js1 ============================== */
const js1 = {
  id: 'js1', level: 'beginner', icon: 'Braces',
  title: t('JavaScript Basics', 'أساسيات JavaScript'),
  desc: t('Where JavaScript runs, values and types, let/const, operators and strict equality, strings, numbers, Math, the console and strict mode.',
    'أين تعمل JavaScript، والقيم والأنواع، و let/const، والمعاملات والمساواة الصارمة، والنصوص والأرقام و Math ووحدة التحكم (console) والوضع الصارم.'),
  lessons: [
    {
      id: 'js1-1', minutes: 6, title: t('Where JavaScript runs', 'أين تعمل JavaScript'),
      points: {
        en: [
          'JavaScript is the programming language of the web: every modern browser has a JavaScript engine (V8 in Chrome/Edge, SpiderMonkey in Firefox, JavaScriptCore in Safari).',
          'In the browser, JavaScript is loaded with a <script> tag; adding type="module" enables ES modules and defers the script until the HTML is parsed.',
          'Node.js runs the same language outside the browser (servers, CLIs, build tools) on the V8 engine; run a file with: node app.js.',
          'The language itself (variables, functions, arrays) is standardized as ECMAScript; browser features like document and window, or Node features like fs, are host APIs added on top.',
          'console.log() prints values to the DevTools console (F12) or the terminal; console.error(), console.warn() and console.table() help you inspect data while learning and debugging.',
        ],
        ar: [
          'JavaScript هي لغة برمجة الويب: في كل متصفح حديث محرك JavaScript (مثل V8 في Chrome/Edge وSpiderMonkey في Firefox وJavaScriptCore في Safari).',
          'في المتصفح تُحمَّل JavaScript بوسم <script>، وإضافة type="module" تفعّل وحدات ES وتؤجل تنفيذ السكربت حتى يُحلَّل HTML.',
          'تشغّل Node.js اللغة نفسها خارج المتصفح (خوادم وأدوات سطر أوامر وأدوات بناء) على محرك V8؛ شغّل ملفًا بالأمر: node app.js.',
          'اللغة نفسها (المتغيرات والدوال والمصفوفات) موحّدة باسم ECMAScript، أما ميزات المتصفح مثل document وwindow أو ميزات Node مثل fs فهي واجهات بيئة التشغيل (host APIs) المضافة فوقها.',
          'تطبع console.log() القيم في وحدة تحكم أدوات المطور (F12) أو في الطرفية، وتساعدك console.error() وconsole.warn() وconsole.table() على فحص البيانات أثناء التعلم وتصحيح الأخطاء.',
        ],
      },
      example: t('The same function that formats a price in IQD can run in a shop page in Chrome and in a Node.js script that generates invoices.',
        'الدالة نفسها التي تنسّق سعرًا بالدينار يمكن أن تعمل في صفحة متجر داخل Chrome وفي سكربت Node.js يولّد الفواتير.'),
      code: { lang: 'html', src: `<!-- index.html -->
<!doctype html>
<html lang="en">
  <body>
    <h1>Hello</h1>
    <script type="module" src="./main.js"></script>
  </body>
</html>

<!-- main.js:
  console.log('Hello from the browser!');
  console.table([{ city: 'Baghdad', temp: 44 }, { city: 'Basra', temp: 47 }]);
  Run the same file in a terminal with:  node main.js -->` },
      sources: [JI('intro', 'An Introduction to JavaScript'), NODE('getting-started/introduction-to-nodejs', 'Introduction to Node.js')],
    },
    {
      id: 'js1-2', minutes: 7, title: t('Values and types', 'القيم والأنواع'),
      points: {
        en: [
          'JavaScript has 7 primitive types: string, number, bigint, boolean, undefined, null and symbol; everything else (arrays, functions, dates) is an object.',
          'JavaScript is dynamically typed: a variable can hold any type, and the type belongs to the value, not to the variable.',
          'typeof returns a string describing the type: typeof 42 is "number", typeof "hi" is "string", typeof undefined is "undefined".',
          'Two famous quirks: typeof null is "object" (a historic bug kept for compatibility) and typeof a function is "function"; use Array.isArray() to detect arrays.',
          'undefined means "no value was assigned yet"; null is an intentional "empty" value that you set yourself.',
          'Primitives are immutable and compared by value; objects are compared by reference (two different objects are never ===, even with the same content).',
        ],
        ar: [
          'في JavaScript سبعة أنواع أولية (primitive): string وnumber وbigint وboolean وundefined وnull وsymbol، وكل ما عداها (المصفوفات والدوال والتواريخ) كائنات (objects).',
          'JavaScript لغة ديناميكية الأنواع: يمكن للمتغير أن يحمل أي نوع، والنوع ملك للقيمة لا للمتغير.',
          'يُرجع typeof نصًا يصف النوع: typeof 42 يساوي "number" وtypeof "hi" يساوي "string" وtypeof undefined يساوي "undefined".',
          'غرابتان مشهورتان: typeof null يساوي "object" (خطأ تاريخي أُبقي عليه للتوافق)، وtypeof للدالة يساوي "function"؛ واستخدم Array.isArray() لاكتشاف المصفوفات.',
          'undefined تعني "لم تُسنَد قيمة بعد"، أما null فهي قيمة "فارغة" مقصودة تضعها أنت بنفسك.',
          'القيم الأولية غير قابلة للتغيير وتُقارَن بالقيمة، أما الكائنات فتُقارَن بالمرجع (reference)، فكائنان مختلفان لا يكونان === أبدًا حتى لو تطابق محتواهما.',
        ],
      },
      code: { lang: 'js', src: `console.log(typeof 42);          // "number"
console.log(typeof 10n);         // "bigint"
console.log(typeof 'Ali');       // "string"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object"  (historic quirk)
console.log(typeof [1, 2]);      // "object"
console.log(Array.isArray([1, 2])); // true
console.log({ a: 1 } === { a: 1 }); // false (different objects)` },
      sources: [JI('types', 'Data types'), MDN('Reference/Operators/typeof', 'typeof')],
    },
    {
      id: 'js1-3', minutes: 6, title: t('let and const', 'let و const'),
      points: {
        en: [
          'Declare variables with const by default, and use let only when the variable must be reassigned (counters, accumulators).',
          'let and const are block-scoped: a variable declared inside { } (an if, a loop) does not exist outside that block.',
          'const prevents reassignment of the variable, not mutation of the value: you can still push to a const array or change a property of a const object.',
          'Accessing a let/const variable before its declaration throws a ReferenceError (the "temporal dead zone"), which catches bugs early.',
          'Avoid the old var: it is function-scoped, can be redeclared silently and is hoisted as undefined, which causes confusing bugs.',
          'Use clear camelCase names (totalPrice, isLoggedIn); UPPER_SNAKE_CASE is a common convention for fixed constants such as MAX_SEATS.',
        ],
        ar: [
          'صرّح عن المتغيرات بـ const افتراضيًا، واستخدم let فقط عندما يجب إعادة إسناد المتغير (العدّادات والمجاميع).',
          'نطاق let وconst هو الكتلة (block-scoped): المتغير المصرّح عنه داخل { } (جملة if أو حلقة) لا يوجد خارجها.',
          'تمنع const إعادة إسناد المتغير لا تعديل القيمة: يمكنك إضافة عنصر إلى مصفوفة const أو تغيير خاصية في كائن const.',
          'الوصول إلى متغير let/const قبل سطر التصريح عنه يرمي ReferenceError (ما يسمى "المنطقة الميتة المؤقتة" temporal dead zone)، وهذا يكشف الأخطاء مبكرًا.',
          'تجنّب var القديمة: نطاقها الدالة، ويمكن إعادة التصريح عنها بصمت، وتُرفَع (hoisted) بقيمة undefined، مما يسبب أخطاء محيّرة.',
          'استخدم أسماء واضحة بصيغة camelCase (مثل totalPrice وisLoggedIn)، ويشيع استخدام UPPER_SNAKE_CASE للثوابت الثابتة مثل MAX_SEATS.',
        ],
      },
      code: { lang: 'js', src: `const seats = ['A1', 'A2'];
seats.push('A3');        // OK: mutating the array
// seats = [];           // TypeError: Assignment to constant variable.

let booked = 0;
for (const seat of seats) {
  booked += 1;           // let because it changes
}
console.log(booked);     // 3

if (true) {
  const msg = 'inside';
}
// console.log(msg);     // ReferenceError: msg is not defined` },
      sources: [JI('variables', 'Variables'), MDN('Reference/Statements/const', 'const')],
    },
    {
      id: 'js1-4', minutes: 8, title: t('Operators and === vs ==', 'المعاملات و === مقابل =='),
      points: {
        en: [
          'Arithmetic operators: + - * / % (remainder) and ** (power); ++ and -- add or subtract 1, and += -= *= update a variable in place.',
          'The + operator also concatenates strings: if either side is a string, the other is converted, so "5" + 3 is "53" while "5" - 3 is 2.',
          'Always compare with === and !== (strict equality): they compare type and value without conversion, so 0 === "0" is false.',
          '== (loose equality) converts types first, which gives surprising results such as 0 == "" and null == undefined both being true.',
          'NaN is not equal to anything, even itself; check it with Number.isNaN(x). Object.is() is like === but treats NaN as equal to NaN.',
          'Logical operators && (and), || (or) and ! (not) combine conditions; && and || return one of their operands, not necessarily true/false.',
        ],
        ar: [
          'المعاملات الحسابية: + - * / و% (باقي القسمة) و** (الأس)، ويضيف ++ ويطرح -- واحدًا، وتحدّث += -= *= المتغير في مكانه.',
          'يدمج المعامل + النصوص أيضًا: إذا كان أحد الطرفين نصًا يُحوَّل الآخر، لذا "5" + 3 يساوي "53" بينما "5" - 3 يساوي 2.',
          'قارن دائمًا بـ === و!== (المساواة الصارمة): فهما يقارنان النوع والقيمة دون تحويل، لذا 0 === "0" تعطي false.',
          'يحوّل == (المساواة المرنة) الأنواع أولًا، فيعطي نتائج مفاجئة مثل أن 0 == "" وnull == undefined كلاهما true.',
          'NaN لا تساوي أي شيء حتى نفسها؛ افحصها بـ Number.isNaN(x). ويشبه Object.is() المعامل === لكنه يعدّ NaN مساوية لـ NaN.',
          'تجمع المعاملات المنطقية && (و) و|| (أو) و! (نفي) الشروط، ويُرجع && و|| أحد طرفيهما لا بالضرورة true/false.',
        ],
      },
      code: { lang: 'js', src: `console.log('5' + 3);      // "53"
console.log('5' - 3);      // 2
console.log(7 % 3, 2 ** 10); // 1 1024

console.log(0 === '0');    // false  (different types)
console.log(0 == '0');     // true   (loose: converts)
console.log(null == undefined);  // true
console.log(null === undefined); // false

console.log(NaN === NaN);        // false
console.log(Number.isNaN(NaN));  // true
console.log('' || 'guest');      // "guest"` },
      sources: [JI('comparison', 'Comparisons'), MDN('Reference/Operators/Strict_equality', 'Strict equality (===)')],
    },
    {
      id: 'js1-5', minutes: 7, title: t('Strings and template literals', 'النصوص والقوالب النصية'),
      points: {
        en: [
          'Strings can use single quotes, double quotes or backticks; strings are immutable, so methods return new strings instead of changing the original.',
          'Template literals use backticks and ${expression} to embed values, and they can span multiple lines: `Total: ${price * qty} IQD`.',
          'Useful properties and methods: length, toUpperCase(), toLowerCase(), trim(), includes(), startsWith(), slice(start, end), split(sep), replaceAll().',
          'str.at(-1) reads the last character; padStart(3, "0") turns "7" into "007" — handy for invoice or seat numbers.',
          'Strings are sequences of UTF-16 code units, so Arabic text works fine, but some emoji count as 2 in .length; [...str] splits by code points.',
        ],
        ar: [
          'يمكن كتابة النصوص بعلامات اقتباس مفردة أو مزدوجة أو بعلامة backtick؛ والنصوص غير قابلة للتغيير، فتُرجع الدوال نصوصًا جديدة بدل تعديل الأصلي.',
          'تستخدم القوالب النصية (template literals) علامة backtick و${expression} لتضمين القيم، ويمكن أن تمتد على عدة أسطر: `Total: ${price * qty} IQD`.',
          'خصائص ودوال مفيدة: length وtoUpperCase() وtoLowerCase() وtrim() وincludes() وstartsWith() وslice(start, end) وsplit(sep) وreplaceAll().',
          'تقرأ str.at(-1) الحرف الأخير، وتحوّل padStart(3, "0") النص "7" إلى "007" — مفيدة لأرقام الفواتير أو المقاعد.',
          'النصوص سلاسل من وحدات UTF-16، لذا يعمل النص العربي بشكل سليم، لكن بعض الرموز التعبيرية (emoji) تُحسب 2 في ‎.length‎، ويقسّم [...str] النص حسب نقاط الترميز (code points).',
        ],
      },
      code: { lang: 'js', src: `const name = '  ali hassan ';
const clean = name.trim();
console.log(clean.toUpperCase());       // "ALI HASSAN"
console.log(clean.includes('hassan'));  // true
console.log(clean.slice(0, 3));         // "ali"
console.log('7'.padStart(3, '0'));      // "007"
console.log('Basra'.at(-1));            // "a"

const qty = 2, price = 1500;
console.log(\`Order for \${clean}:
\${qty} x tea = \${qty * price} IQD\`);` },
      sources: [JI('string', 'Strings'), MDN('Reference/Template_literals', 'Template literals')],
    },
    {
      id: 'js1-6', minutes: 7, title: t('Numbers, Math and strict mode', 'الأرقام و Math والوضع الصارم'),
      points: {
        en: [
          'All regular numbers are 64-bit floating point, so 0.1 + 0.2 is 0.30000000000000004; store money in the smallest unit (integers) or round for display.',
          'Convert text to numbers with Number("42") (strict: "42px" gives NaN) or parseInt("42px", 10) / parseFloat() (reads the leading digits).',
          'Math gives you Math.round, Math.floor, Math.ceil, Math.max, Math.min, Math.abs and Math.random() (a float from 0 up to, but not including, 1).',
          'num.toFixed(2) formats to 2 decimals as a string, and Intl.NumberFormat / toLocaleString() format numbers for a locale such as "ar-IQ".',
          'BigInt (10n) represents integers of any size; you cannot mix BigInt and number in arithmetic without converting.',
          'Strict mode ("use strict" at the top of a script) turns silent mistakes into errors, e.g. assigning to an undeclared variable; ES modules and classes are always strict.',
        ],
        ar: [
          'كل الأرقام العادية من نوع الفاصلة العائمة 64 بت، لذا 0.1 + 0.2 تساوي 0.30000000000000004؛ خزّن المبالغ بأصغر وحدة (أعداد صحيحة) أو قرّب عند العرض.',
          'حوّل النص إلى رقم بـ Number("42") (صارمة: "42px" تعطي NaN) أو parseInt("42px", 10) وparseFloat() (تقرأ الأرقام في البداية).',
          'يوفر Math الدوال Math.round وMath.floor وMath.ceil وMath.max وMath.min وMath.abs وMath.random() (عدد عشري من 0 حتى 1 دون أن يشمل 1).',
          'تنسّق num.toFixed(2) الرقم بمنزلتين عشريتين كنص، وتنسّق Intl.NumberFormat وtoLocaleString() الأرقام حسب لغة ومنطقة مثل "ar-IQ".',
          'يمثل BigInt (مثل 10n) أعدادًا صحيحة بأي حجم، ولا يمكن خلط BigInt مع number في العمليات الحسابية دون تحويل.',
          'الوضع الصارم ("use strict" في أعلى السكربت) يحوّل الأخطاء الصامتة إلى أخطاء ظاهرة، مثل الإسناد إلى متغير غير مصرّح عنه؛ ووحدات ES والأصناف (classes) صارمة دائمًا.',
        ],
      },
      code: { lang: 'js', src: `console.log(0.1 + 0.2);            // 0.30000000000000004
console.log((0.1 + 0.2).toFixed(2)); // "0.30"
console.log(Number('42px'));         // NaN
console.log(parseInt('42px', 10));   // 42

// random integer from 1 to 6 (a dice)
const dice = Math.floor(Math.random() * 6) + 1;

console.log((25000).toLocaleString('en-US')); // "25,000"

// Strict mode: put 'use strict'; as the FIRST line of a classic script.
// ES modules (type="module", import/export) are strict automatically.` },
      sources: [JI('number', 'Numbers'), MDN('Reference/Strict_mode', 'Strict mode')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What does typeof null return?', 'ماذا يُرجع typeof null؟'),
      options: ['"null"', '"undefined"', '"object"', '"none"'], answer: 2,
      why: t('It is a historic quirk: typeof null is "object", kept for backward compatibility.', 'إنها غرابة تاريخية: typeof null يساوي "object"، وأُبقي عليها للتوافق مع الشيفرات القديمة.') },
    { type: 'tf', q: t('You can push a new item into an array declared with const.', 'يمكنك إضافة عنصر جديد إلى مصفوفة مصرّح عنها بـ const.'), answer: true,
      why: t('const only blocks reassignment of the variable; the array itself can still be mutated.', 'تمنع const إعادة إسناد المتغير فقط، أما المصفوفة نفسها فيمكن تعديلها.') },
    { type: 'mcq', q: t('What is the result of "5" + 3?', 'ما نتيجة "5" + 3؟'),
      options: ['8', '"53"', 'NaN', 'TypeError'], answer: 1,
      why: t('When one side of + is a string, the other is converted and the strings are concatenated.', 'عندما يكون أحد طرفي + نصًا يُحوَّل الآخر ويُدمج النصان.') },
    { type: 'fill', q: t('Compare value AND type without conversion.', 'قارن القيمة والنوع معًا دون تحويل.'),
      template: 'if (input ___ 0) { console.log("zero"); }',
      options: ['===', '==', '=', '=>'], answer: 0,
      why: t('=== is strict equality; == converts types first and = is assignment.', 'المعامل === هو المساواة الصارمة، أما == فيحوّل الأنواع أولًا و= للإسناد.') },
    { type: 'bug', q: t('Which line throws an error?', 'أي سطر يرمي خطأ؟'),
      lines: ['const total = 0;', 'const prices = [1000, 2500];', 'for (const p of prices) {', '  total += p;', '}', 'console.log(total);'], answer: 3,
      why: t('total is const, so total += p tries to reassign it (TypeError). Declare it with let.', 'المتغير total من نوع const، لذا total += p تحاول إعادة إسناده (TypeError)؛ صرّح عنه بـ let.') },
    { type: 'order', q: t('Order the steps to run your first JavaScript file with Node.js.', 'رتّب خطوات تشغيل أول ملف JavaScript لك باستخدام Node.js.'),
      items: t(['Install Node.js (LTS)', 'Create app.js', 'Write console.log("Hi")', 'Run: node app.js', 'Read the output in the terminal'],
        ['ثبّت Node.js (نسخة LTS)', 'أنشئ الملف app.js', 'اكتب console.log("Hi")', 'شغّل: node app.js', 'اقرأ الناتج في الطرفية']),
      why: t('Install the runtime, write the file, run it, then read the printed output.', 'ثبّت بيئة التشغيل، واكتب الملف، وشغّله، ثم اقرأ الناتج المطبوع.') },
    { type: 'tf', q: t('0.1 + 0.2 === 0.3 is true in JavaScript.', 'العبارة 0.1 + 0.2 === 0.3 صحيحة (true) في JavaScript.'), answer: false,
      why: t('Floating point gives 0.30000000000000004, so the strict comparison is false.', 'الفاصلة العائمة تعطي 0.30000000000000004، لذا المقارنة الصارمة false.') },
    { type: 'mcq', q: t('Which expression checks for NaN correctly?', 'أي تعبير يفحص NaN بشكل صحيح؟'),
      options: ['x === NaN', 'x == NaN', 'typeof x === "NaN"', 'Number.isNaN(x)'], answer: 3,
      why: t('NaN is never equal to itself, and typeof NaN is "number"; use Number.isNaN().', 'NaN لا تساوي نفسها أبدًا، وtypeof NaN يساوي "number"؛ لذا استخدم Number.isNaN().') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write a Node.js script "receipt.js" for a Baghdad café: store 4 items (name, unit price in IQD, quantity), compute each line total and the grand total, apply a 10% discount if the total is above 20,000 IQD, and print a neat receipt with template literals and padStart/padEnd alignment.',
      'اكتب سكربت Node.js باسم "receipt.js" لمقهى في بغداد: خزّن 4 أصناف (الاسم، سعر الوحدة بالدينار، الكمية)، واحسب مجموع كل سطر والمجموع الكلي، وطبّق خصمًا 10% إذا تجاوز المجموع 20,000 دينار، واطبع فاتورة مرتبة باستخدام القوالب النصية ومحاذاة padStart/padEnd.'),
    checklist: t(['Uses const by default and let only where values change', 'No var and no == anywhere', 'Prices are integers (no floating point money errors)', 'Template literals build every printed line', 'Numbers are formatted with toLocaleString()', 'The script runs with node receipt.js without errors'],
      ['يستخدم const افتراضيًا وlet فقط حيث تتغير القيم', 'لا var ولا == في أي مكان', 'الأسعار أعداد صحيحة (لا أخطاء فاصلة عائمة في المبالغ)', 'تُبنى كل الأسطر المطبوعة بالقوالب النصية', 'تُنسّق الأرقام بـ toLocaleString()', 'يعمل السكربت بالأمر node receipt.js دون أخطاء']),
    xp: 50,
  },
};

/* ============================== js2 ============================== */
const js2 = {
  id: 'js2', level: 'beginner', icon: 'Workflow',
  title: t('Control Flow & Functions', 'التحكم بالتدفق والدوال'),
  desc: t('Make decisions with if/else, switch and the ternary operator, understand truthy/falsy, loop with for, while, for...of and for...in, then write functions, arrow functions and closures.',
    'اتخذ القرارات بـ if/else وswitch والمعامل الثلاثي، وافهم القيم الصادقة والكاذبة (truthy/falsy)، وكرّر بـ for وwhile وfor...of وfor...in، ثم اكتب الدوال والدوال السهمية والإغلاقات (closures).'),
  lessons: [
    {
      id: 'js2-1', minutes: 7, title: t('if/else, ternary and truthy/falsy', 'if/else والمعامل الثلاثي والقيم الصادقة والكاذبة'),
      points: {
        en: [
          'if (condition) { ... } else if (other) { ... } else { ... } runs the first block whose condition is truthy.',
          'Only 8 values are falsy: false, 0, -0, 0n, "" (empty string), null, undefined and NaN; everything else is truthy — including "0", "false", [] and {}.',
          'The ternary operator condition ? a : b is an expression, so it is ideal for choosing a value: const label = seats > 0 ? "Available" : "Full".',
          'Avoid nesting many ternaries; when logic has several branches, a plain if/else (or an early return) is easier to read.',
          'Guard clauses — returning early when input is invalid — keep the "happy path" un-indented and readable.',
        ],
        ar: [
          'تنفّذ if (condition) { ... } else if (other) { ... } else { ... } أول كتلة يكون شرطها صادقًا (truthy).',
          'ثماني قيم فقط كاذبة (falsy): false و0 و-0 و0n و"" (النص الفارغ) وnull وundefined وNaN؛ وكل ما عداها صادق، بما في ذلك "0" و"false" و[] و{}.',
          'المعامل الثلاثي condition ? a : b تعبير (expression)، لذا فهو مثالي لاختيار قيمة: const label = seats > 0 ? "Available" : "Full".',
          'تجنّب تداخل عدة معاملات ثلاثية؛ فعندما يكون للمنطق عدة فروع تكون if/else العادية (أو الإرجاع المبكر) أسهل قراءة.',
          'جمل الحماية (guard clauses) — أي الإرجاع المبكر عند إدخال غير صالح — تُبقي "المسار السعيد" دون إزاحة وسهل القراءة.',
        ],
      },
      code: { lang: 'js', src: `function seatLabel(seats) {
  if (typeof seats !== 'number') return 'Unknown'; // guard clause
  if (seats === 0) {
    return 'Full';
  } else if (seats < 3) {
    return 'Almost full';
  } else {
    return 'Available';
  }
}

const name = '';
const shown = name ? name : 'Guest';   // '' is falsy → "Guest"
console.log(Boolean([]), Boolean('0')); // true true` },
      sources: [JI('ifelse', 'Conditional branching: if, \'?\''), { label: 'MDN — Falsy', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Falsy' }],
    },
    {
      id: 'js2-2', minutes: 5, title: t('switch statements', 'جملة switch'),
      points: {
        en: [
          'switch (value) compares the value against each case using strict equality (===).',
          'Each case usually ends with break (or return); without it, execution "falls through" into the next case.',
          'Fall-through can be used on purpose to group cases that share the same code: case "sat": case "fri": ...',
          'The default branch runs when no case matches; put it last for readability.',
          'For simple value-to-value mappings, an object lookup ({ basra: 0, baghdad: 1 }[city]) is often cleaner than a long switch.',
        ],
        ar: [
          'تقارن switch (value) القيمة مع كل حالة (case) باستخدام المساواة الصارمة (===).',
          'تنتهي كل حالة عادةً بـ break (أو return)، وبدونها "يتسرّب" التنفيذ (fall through) إلى الحالة التالية.',
          'يمكن استخدام التسرّب عمدًا لتجميع حالات تشترك في الشيفرة نفسها: case "sat": case "fri": ...',
          'يُنفَّذ الفرع default عندما لا تطابق أي حالة، وضعه في النهاية لسهولة القراءة.',
          'لربط قيمة بقيمة بشكل بسيط، يكون البحث في كائن ({ basra: 0, baghdad: 1 }[city]) غالبًا أنظف من switch طويلة.',
        ],
      },
      code: { lang: 'js', src: `function dayType(day) {
  let type;
  switch (day) {
    case 'fri':
    case 'sat':
      type = 'weekend';      // grouped cases
      break;
    case 'thu':
      type = 'short day';
      break;                 // without break it would fall into default
    default:
      type = 'workday';
  }
  return type;
}
console.log(dayType('fri')); // "weekend"` },
      sources: [JI('switch', 'The "switch" statement'), MDN('Reference/Statements/switch', 'switch')],
    },
    {
      id: 'js2-3', minutes: 8, title: t('Loops: for, while, for...of, for...in', 'الحلقات: for وwhile وfor...of وfor...in'),
      points: {
        en: [
          'The classic for (let i = 0; i < n; i++) runs: initialize once, check the condition, run the body, update, then check again.',
          'while (condition) repeats while the condition is truthy; do...while runs the body at least once before checking.',
          'for...of loops over the VALUES of any iterable: arrays, strings, Maps, Sets — it is the best default for arrays.',
          'for...in loops over the enumerable property KEYS (as strings) of an object; avoid it for arrays and prefer Object.entries() for objects.',
          'break exits the loop immediately and continue skips to the next iteration.',
          'Make sure every loop can end: forgetting to update the counter in a while loop creates an infinite loop that freezes the page.',
        ],
        ar: [
          'تعمل for (let i = 0; i < n; i++) الكلاسيكية هكذا: تهيئة مرة واحدة، ثم فحص الشرط، ثم تنفيذ الجسم، ثم التحديث، ثم الفحص مجددًا.',
          'تكرر while (condition) ما دام الشرط صادقًا، وتنفّذ do...while الجسم مرة واحدة على الأقل قبل الفحص.',
          'تمر for...of على قيم (VALUES) أي كائن قابل للتكرار (iterable): المصفوفات والنصوص وMap وSet، وهي الخيار الافتراضي الأفضل للمصفوفات.',
          'تمر for...in على مفاتيح (KEYS) الخصائص القابلة للتعداد في كائن (كنصوص)؛ تجنّبها مع المصفوفات وفضّل Object.entries() مع الكائنات.',
          'تخرج break من الحلقة فورًا، وتتخطى continue إلى التكرار التالي.',
          'تأكد أن كل حلقة يمكن أن تنتهي: نسيان تحديث العدّاد في حلقة while يُنشئ حلقة لا نهائية تجمّد الصفحة.',
        ],
      },
      code: { lang: 'js', src: `const cities = ['Baghdad', 'Erbil', 'Basra'];

for (let i = 0; i < cities.length; i++) console.log(i, cities[i]);

for (const city of cities) {
  if (city === 'Erbil') continue;   // skip
  console.log(city);
}

const prices = { tea: 1000, coffee: 2500 };
for (const key in prices) console.log(key, prices[key]);

let tries = 0;
while (tries < 3) tries++;          // ends when tries is 3` },
      sources: [JI('while-for', 'Loops: while and for'), MDN('Reference/Statements/for...of', 'for...of')],
    },
    {
      id: 'js2-4', minutes: 8, title: t('Functions, parameters and arrow functions', 'الدوال والمعاملات والدوال السهمية'),
      points: {
        en: [
          'A function declaration — function total(a, b) { return a + b; } — packages reusable logic; return sends a value back (without it, the result is undefined).',
          'Parameters can have defaults: function greet(name = "Guest"); the default is used when the argument is missing or undefined.',
          'Arrow functions are a shorter syntax: const double = (n) => n * 2; with a single expression, the value is returned automatically.',
          'To return an object literal from a concise arrow, wrap it in parentheses: () => ({ ok: true }).',
          'Arrow functions do not have their own this or arguments, which makes them great for callbacks but not for object methods that rely on this.',
          'Functions are values: you can store them in variables, pass them as arguments (callbacks) and return them from other functions.',
        ],
        ar: [
          'التصريح عن دالة — function total(a, b) { return a + b; } — يجمع منطقًا قابلًا لإعادة الاستخدام، وتُعيد return قيمة (وبدونها تكون النتيجة undefined).',
          'يمكن أن تكون للمعاملات قيم افتراضية: function greet(name = "Guest")، وتُستخدم القيمة الافتراضية عند غياب الوسيط أو كونه undefined.',
          'الدوال السهمية (arrow functions) صياغة أقصر: const double = (n) => n * 2؛ ومع تعبير واحد تُرجَع القيمة تلقائيًا.',
          'لإرجاع كائن حرفي من دالة سهمية مختصرة غلّفه بأقواس: () => ({ ok: true }).',
          'لا تملك الدوال السهمية this أو arguments خاصة بها، مما يجعلها ممتازة للاستدعاءات الراجعة (callbacks) لكن غير مناسبة لدوال الكائن التي تعتمد على this.',
          'الدوال قيم: يمكنك تخزينها في متغيرات وتمريرها كوسائط (callbacks) وإرجاعها من دوال أخرى.',
        ],
      },
      code: { lang: 'js', src: `function fare(km, pricePerKm = 250) {
  return km * pricePerKm;
}
console.log(fare(10));       // 2500
console.log(fare(10, 300));  // 3000

const double = (n) => n * 2;
const makeTicket = (from, to) => ({ from, to, id: Date.now() });

function applyTwice(fn, value) {  // fn is a callback
  return fn(fn(value));
}
console.log(applyTwice(double, 5)); // 20` },
      sources: [JI('function-basics', 'Functions'), MDN('Reference/Functions/Arrow_functions', 'Arrow function expressions')],
    },
    {
      id: 'js2-5', minutes: 9, title: t('Scope, closures and hoisting', 'النطاق والإغلاقات والرفع'),
      points: {
        en: [
          'Scope decides where a variable is visible: global scope, function scope and block scope ({ } with let/const); inner code can read outer variables, not the reverse.',
          'A closure is a function together with the variables of the scope where it was created; it keeps access to them even after the outer function has returned.',
          'Closures power private state, counters, event handlers and factory functions such as makeCounter().',
          'Hoisting: function declarations are fully hoisted, so you can call them before the line where they are written.',
          'let/const (and function expressions or arrows stored in them) are hoisted but uninitialized; using them before their line throws a ReferenceError.',
        ],
        ar: [
          'يحدد النطاق (scope) أين يكون المتغير مرئيًا: النطاق العام ونطاق الدالة ونطاق الكتلة ({ } مع let/const)؛ ويمكن للشيفرة الداخلية قراءة متغيرات الخارج لا العكس.',
          'الإغلاق (closure) دالة مع متغيرات النطاق الذي أُنشئت فيه، وتحتفظ بالوصول إليها حتى بعد انتهاء الدالة الخارجية.',
          'تعتمد على الإغلاقات الحالةُ الخاصة والعدّادات ومعالجات الأحداث والدوال المصنِّعة (factory) مثل makeCounter().',
          'الرفع (hoisting): تُرفع تصريحات الدوال بالكامل، لذا يمكنك استدعاؤها قبل السطر الذي كُتبت فيه.',
          'تُرفع let/const (والدوال التعبيرية أو السهمية المخزنة فيها) لكن دون تهيئة؛ واستخدامها قبل سطرها يرمي ReferenceError.',
        ],
      },
      code: { lang: 'js', src: `function makeCounter() {
  let count = 0;               // private to this closure
  return () => ++count;
}
const next = makeCounter();
console.log(next(), next(), next()); // 1 2 3

console.log(add(2, 3));      // 5 — declarations are hoisted
function add(a, b) { return a + b; }

// console.log(mul(2, 3));   // ReferenceError: Cannot access 'mul' before initialization
const mul = (a, b) => a * b;` },
      sources: [JI('closure', 'Variable scope, closure'), { label: 'MDN — Hoisting', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Hoisting' }],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which value is truthy?', 'أي قيمة صادقة (truthy)؟'),
      options: ['0', '""', '"0"', 'null'], answer: 2,
      why: t('"0" is a non-empty string, so it is truthy. 0, "" and null are falsy.', '"0" نص غير فارغ لذا فهو صادق، أما 0 و"" وnull فقيم كاذبة.') },
    { type: 'tf', q: t('for...of over an array gives you the values, while for...in gives you the keys (indexes as strings).', 'تعطيك for...of على مصفوفة القيمَ، بينما تعطيك for...in المفاتيح (الفهارس كنصوص).'), answer: true,
      why: t('for...of iterates values of iterables; for...in iterates enumerable property names, which are strings.', 'تمر for...of على قيم الكائنات القابلة للتكرار، وتمر for...in على أسماء الخصائص القابلة للتعداد وهي نصوص.') },
    { type: 'fill', q: t('Complete the arrow function.', 'أكمل الدالة السهمية.'),
      template: 'const double = (n) ___ n * 2;',
      options: ['=>', '->', '>=', '=='], answer: 0,
      why: t('Arrow functions use =>; with one expression the value is returned implicitly.', 'تستخدم الدوال السهمية =>، ومع تعبير واحد تُرجَع القيمة ضمنيًا.') },
    { type: 'mcq', q: t('What does this print? const c = makeCounter(); c(); c(); console.log(c()); — where makeCounter returns () => ++count with count starting at 0.', 'ماذا يطبع هذا؟ const c = makeCounter(); c(); c(); console.log(c());‎ — حيث تُرجع makeCounter الدالة () => ++count ويبدأ count من 0.'),
      options: ['1', '0', '2', '3'], answer: 3,
      why: t('The closure keeps count between calls: 1, 2, then 3 is printed.', 'يحتفظ الإغلاق بقيمة count بين الاستدعاءات: 1 ثم 2 ثم يُطبع 3.') },
    { type: 'order', q: t('Order what happens in for (let i = 0; i < 3; i++) { body } during the first iteration.', 'رتّب ما يحدث في for (let i = 0; i < 3; i++) { body } خلال التكرار الأول.'),
      items: t(['Initialize: let i = 0', 'Check: i < 3', 'Run the body', 'Update: i++', 'Check i < 3 again'],
        ['التهيئة: let i = 0', 'الفحص: i < 3', 'تنفيذ الجسم', 'التحديث: i++', 'فحص i < 3 مجددًا']),
      why: t('Initialization happens once; then condition → body → update repeats.', 'تحدث التهيئة مرة واحدة، ثم يتكرر: الشرط ← الجسم ← التحديث.') },
    { type: 'bug', q: t('Which line throws a ReferenceError?', 'أي سطر يرمي ReferenceError؟'),
      lines: ['greet("Ali");', 'const greet = (name) => {', '  console.log(`Hi ${name}`);', '};'], answer: 0,
      why: t('greet is a const holding an arrow function; it is in the temporal dead zone until line 2 runs. Call it after the declaration or use a function declaration.', 'greet متغير const يحمل دالة سهمية، وهو في المنطقة الميتة المؤقتة حتى يُنفَّذ السطر الثاني. استدعه بعد التصريح أو استخدم تصريح دالة.') },
    { type: 'mcq', q: t('What does fare(10) return? function fare(km, price = 250) { return km * price; }', 'ماذا تُرجع fare(10)؟ function fare(km, price = 250) { return km * price; }'),
      options: ['2500', 'NaN', 'undefined', '10'], answer: 0,
      why: t('price is missing, so the default 250 is used: 10 × 250 = 2500.', 'غاب الوسيط price فاستُخدمت القيمة الافتراضية 250: ‏10 × 250 = 2500.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a "trip fare calculator" module: a function fare(km, night = false, seats = 1) that charges 250 IQD per km, multiplies by the number of seats and adds 20% at night; validate input with guard clauses, use a switch to map a vehicle type (car, van, bus) to a multiplier, and create makeDiscount(percent) that returns a closure applying the discount. Print results for 5 sample trips in a loop.',
      'ابنِ وحدة "حاسبة أجرة الرحلة": دالة fare(km, night = false, seats = 1) تحسب 250 دينارًا لكل كيلومتر وتضرب في عدد المقاعد وتضيف 20% ليلًا؛ تحقّق من المدخلات بجمل الحماية، واستخدم switch لربط نوع المركبة (car وvan وbus) بمُضاعِف، وأنشئ makeDiscount(percent) التي تُرجع إغلاقًا يطبّق الخصم. اطبع نتائج 5 رحلات تجريبية في حلقة.'),
    checklist: t(['Guard clauses reject negative or missing km', 'Default parameters are used instead of manual checks', 'switch has a default branch and no accidental fall-through', 'makeDiscount returns a closure that remembers percent', 'A for...of loop prints the sample trips', 'Arrow functions are used for small callbacks'],
      ['ترفض جمل الحماية قيم km السالبة أو المفقودة', 'تُستخدم المعاملات الافتراضية بدل الفحوص اليدوية', 'لجملة switch فرع default ولا يوجد تسرّب غير مقصود', 'تُرجع makeDiscount إغلاقًا يتذكر percent', 'تطبع حلقة for...of الرحلات التجريبية', 'تُستخدم الدوال السهمية للاستدعاءات الراجعة الصغيرة']),
    xp: 50,
  },
};

/* ============================== js3 ============================== */
const js3 = {
  id: 'js3', level: 'intermediate', icon: 'Brackets',
  title: t('Arrays & Objects', 'المصفوفات والكائنات'),
  desc: t('Store lists and records: core array methods, map/filter/reduce/find/some/every/sort and toSorted, objects and property access, Object.keys/entries, references vs copies, and JSON.',
    'خزّن القوائم والسجلات: دوال المصفوفات الأساسية، وmap/filter/reduce/find/some/every/sort وtoSorted، والكائنات والوصول إلى الخصائص، وObject.keys/entries، والمراجع مقابل النسخ، وJSON.'),
  lessons: [
    {
      id: 'js3-1', minutes: 7, title: t('Arrays and core methods', 'المصفوفات ودوالها الأساسية'),
      points: {
        en: [
          'Arrays are ordered lists with zero-based indexes: arr[0] is the first item, arr.length is the count and arr.at(-1) is the last item.',
          'push/pop add and remove at the end; unshift/shift add and remove at the start — all four MUTATE the original array.',
          'slice(start, end) returns a NEW array copy of a part (end not included) and never changes the original.',
          'splice(start, deleteCount, ...items) removes and/or inserts items IN PLACE and returns the removed items — easy to confuse with slice.',
          'includes(value) answers "is it there?", indexOf(value) returns the position or -1, and join(", ") turns an array into a string.',
          'Modern non-mutating versions exist: toSorted(), toReversed(), toSpliced() and with(index, value) return a new array (ES2023).',
        ],
        ar: [
          'المصفوفات قوائم مرتبة بفهارس تبدأ من الصفر: arr[0] هو العنصر الأول، وarr.length عدد العناصر، وarr.at(-1) العنصر الأخير.',
          'تضيف push وتحذف pop من النهاية، وتضيف unshift وتحذف shift من البداية — وكل هذه الأربع تعدّل (MUTATE) المصفوفة الأصلية.',
          'تُرجع slice(start, end) مصفوفة جديدة تنسخ جزءًا (دون شمول end) ولا تغيّر الأصل أبدًا.',
          'تحذف splice(start, deleteCount, ...items) و/أو تُدرج عناصر في المكان نفسه (IN PLACE) وتُرجع العناصر المحذوفة — ومن السهل الخلط بينها وبين slice.',
          'تجيب includes(value) عن "هل هو موجود؟"، وتُرجع indexOf(value) الموقع أو -1، وتحوّل join(", ") المصفوفة إلى نص.',
          'توجد نسخ حديثة غير معدِّلة: toSorted() وtoReversed() وtoSpliced() وwith(index, value) تُرجع مصفوفة جديدة (ES2023).',
        ],
      },
      code: { lang: 'js', src: `const queue = ['Ali', 'Sara', 'Omar'];
queue.push('Zainab');          // ['Ali','Sara','Omar','Zainab']
const first = queue.shift();   // 'Ali'

const firstTwo = queue.slice(0, 2);  // ['Sara','Omar'] (copy)
const removed = queue.splice(1, 1);  // ['Omar'], queue is now ['Sara','Zainab']

console.log(queue.includes('Sara'), queue.indexOf('Ali')); // true -1
console.log(queue.at(-1));     // 'Zainab'
console.log(queue.join(', ')); // "Sara, Zainab"` },
      sources: [JI('array', 'Arrays'), MDN('Reference/Global_Objects/Array', 'Array')],
    },
    {
      id: 'js3-2', minutes: 8, title: t('map, filter, find, some, every', 'map وfilter وfind وsome وevery'),
      points: {
        en: [
          'map(fn) transforms every item and returns a new array of the same length: prices.map(p => p * 1.1).',
          'filter(fn) keeps only the items for which fn returns truthy and returns a new (possibly shorter) array.',
          'find(fn) returns the FIRST matching item (or undefined); findIndex returns its index (or -1); findLast searches from the end.',
          'some(fn) is true if at least one item matches; every(fn) is true if all items match (every on an empty array is true).',
          'forEach(fn) just runs code for each item and returns undefined — use map when you need a result.',
          'These methods take a callback (item, index, array) and can be chained: orders.filter(o => o.paid).map(o => o.total).',
        ],
        ar: [
          'تحوّل map(fn) كل عنصر وتُرجع مصفوفة جديدة بالطول نفسه: prices.map(p => p * 1.1).',
          'تُبقي filter(fn) العناصر التي تُرجع لها fn قيمة صادقة فقط، وتُرجع مصفوفة جديدة (قد تكون أقصر).',
          'تُرجع find(fn) أول (FIRST) عنصر مطابق (أو undefined)، وتُرجع findIndex فهرسه (أو -1)، وتبحث findLast من النهاية.',
          'تكون some(fn) صادقة إذا طابق عنصر واحد على الأقل، وتكون every(fn) صادقة إذا طابقت كل العناصر (وevery على مصفوفة فارغة تعطي true).',
          'تنفّذ forEach(fn) شيفرة لكل عنصر فقط وتُرجع undefined — استخدم map عندما تحتاج نتيجة.',
          'تأخذ هذه الدوال استدعاءً راجعًا (item, index, array) ويمكن سلسلتها: orders.filter(o => o.paid).map(o => o.total).',
        ],
      },
      code: { lang: 'js', src: `const trips = [
  { id: 1, to: 'Erbil', price: 25000, full: false },
  { id: 2, to: 'Basra', price: 30000, full: true },
  { id: 3, to: 'Najaf', price: 15000, full: false },
];

const open = trips.filter(t => !t.full);          // ids 1 and 3
const names = open.map(t => t.to);                // ['Erbil', 'Najaf']
const basra = trips.find(t => t.to === 'Basra');  // { id: 2, ... }
const anyCheap = trips.some(t => t.price < 20000);   // true
const allOpen = trips.every(t => !t.full);           // false` },
      sources: [JI('array-methods', 'Array methods'), MDN('Reference/Global_Objects/Array/map', 'Array.prototype.map()')],
    },
    {
      id: 'js3-3', minutes: 9, title: t('reduce, sort and toSorted', 'reduce وsort وtoSorted'),
      points: {
        en: [
          'reduce((acc, item) => ..., initial) folds an array into one value — a sum, a max, an object; always pass an initial value.',
          'sort() MUTATES the array and, without a comparator, compares items as strings: [10, 1, 2].sort() gives [1, 10, 2].',
          'For numbers pass a comparator: (a, b) => a - b for ascending and (a, b) => b - a for descending.',
          'For text, use a.localeCompare(b) (optionally with a locale like "ar") to sort words correctly, including Arabic.',
          'toSorted(compareFn) returns a sorted COPY and leaves the original untouched — preferred in React state and shared data.',
          'Object.groupBy(items, fn) (ES2024) groups items into an object keyed by the callback result, e.g. trips grouped by city.',
        ],
        ar: [
          'تطوي reduce((acc, item) => ..., initial) المصفوفة إلى قيمة واحدة — مجموع أو أكبر قيمة أو كائن؛ ومرّر دائمًا قيمة ابتدائية.',
          'تعدّل sort() المصفوفة نفسها، وبدون دالة مقارنة تقارن العناصر كنصوص: [10, 1, 2].sort() تعطي [1, 10, 2].',
          'للأرقام مرّر دالة مقارنة: (a, b) => a - b للترتيب التصاعدي و(a, b) => b - a للتنازلي.',
          'للنصوص استخدم a.localeCompare(b) (مع لغة مثل "ar" اختياريًا) لترتيب الكلمات بشكل صحيح بما فيها العربية.',
          'تُرجع toSorted(compareFn) نسخة مرتبة وتترك الأصل دون تغيير — وهي المفضلة في حالة React والبيانات المشتركة.',
          'تجمّع Object.groupBy(items, fn) (ES2024) العناصر في كائن مفاتيحه نتيجة الاستدعاء الراجع، مثل تجميع الرحلات حسب المدينة.',
        ],
      },
      code: { lang: 'js', src: `const prices = [25000, 15000, 30000];

const total = prices.reduce((sum, p) => sum + p, 0);   // 70000
const cheapestFirst = prices.toSorted((a, b) => a - b); // [15000, 25000, 30000]
console.log(prices);                                    // unchanged

console.log([10, 1, 2].sort());          // [1, 10, 2]  (string order!)
console.log([10, 1, 2].sort((a, b) => a - b)); // [1, 2, 10]

const names = ['Zainab', 'Ali', 'Sara'].toSorted((a, b) => a.localeCompare(b));

const trips = [{ to: 'Erbil' }, { to: 'Basra' }, { to: 'Erbil' }];
const byCity = Object.groupBy(trips, t => t.to); // { Erbil: [..2], Basra: [..1] }` },
      sources: [MDN('Reference/Global_Objects/Array/reduce', 'Array.prototype.reduce()'), MDN('Reference/Global_Objects/Array/toSorted', 'Array.prototype.toSorted()')],
    },
    {
      id: 'js3-4', minutes: 8, title: t('Objects and property access', 'الكائنات والوصول إلى الخصائص'),
      points: {
        en: [
          'An object groups related data as key–value pairs: const user = { name: "Ali", age: 24 }.',
          'Read properties with dot notation (user.name) or bracket notation (user["full name"], user[key]) when the key is dynamic or not a valid identifier.',
          'Shorthand properties ({ name, age } when variables already exist) and methods (greet() { ... }) keep object literals short.',
          'Object.keys(obj), Object.values(obj) and Object.entries(obj) return arrays you can loop over or map; Object.fromEntries() turns entries back into an object.',
          'Check for a property with "key" in obj or Object.hasOwn(obj, "key"); remove it with delete obj.key.',
          'Reading a missing property returns undefined (no error), but reading a property of undefined throws a TypeError.',
        ],
        ar: [
          'يجمع الكائن بيانات مترابطة على شكل أزواج مفتاح–قيمة: const user = { name: "Ali", age: 24 }.',
          'اقرأ الخصائص بالنقطة (user.name) أو بالأقواس المربعة (user["full name"] وuser[key]) عندما يكون المفتاح ديناميكيًا أو ليس اسمًا صالحًا.',
          'تُبقي الخصائص المختصرة ({ name, age } عندما تكون المتغيرات موجودة) والدوال (greet() { ... }) الكائنات الحرفية قصيرة.',
          'تُرجع Object.keys(obj) وObject.values(obj) وObject.entries(obj) مصفوفات يمكنك المرور عليها أو تحويلها بـ map، وتعيد Object.fromEntries() الأزواج إلى كائن.',
          'افحص وجود خاصية بـ "key" in obj أو Object.hasOwn(obj, "key")، واحذفها بـ delete obj.key.',
          'قراءة خاصية غير موجودة تُرجع undefined (دون خطأ)، لكن قراءة خاصية من undefined ترمي TypeError.',
        ],
      },
      code: { lang: 'js', src: `const name = 'Ali';
const user = {
  name,                       // shorthand for name: name
  city: 'Baghdad',
  'phone number': '0770...',
  greet() { return \`Hi, I'm \${this.name}\`; },
};

const field = 'city';
console.log(user[field], user['phone number']);

for (const [key, value] of Object.entries(user)) console.log(key, value);

const prices = { tea: 1000, coffee: 2500 };
const doubled = Object.fromEntries(
  Object.entries(prices).map(([k, v]) => [k, v * 2])
); // { tea: 2000, coffee: 5000 }` },
      sources: [JI('object', 'Objects'), MDN('Reference/Global_Objects/Object/entries', 'Object.entries()')],
    },
    {
      id: 'js3-5', minutes: 7, title: t('References vs copies', 'المراجع مقابل النسخ'),
      points: {
        en: [
          'Variables hold objects and arrays by REFERENCE: const b = a does not copy anything — both names point to the same object.',
          'Changing the object through one variable is visible through the other, a common source of "why did my data change?" bugs.',
          'Make a shallow copy with spread: [...arr] or { ...obj }; nested objects inside are still shared.',
          'structuredClone(value) makes a deep copy of plain data (objects, arrays, Dates, Maps, Sets) — but not functions or DOM nodes.',
          'Prefer non-mutating updates — { ...user, city: "Erbil" }, arr.map(), arr.toSorted() — so the original data stays predictable.',
        ],
        ar: [
          'تحمل المتغيرات الكائنات والمصفوفات بالمرجع (REFERENCE): const b = a لا تنسخ شيئًا — فالاسمان يشيران إلى الكائن نفسه.',
          'تغيير الكائن عبر أحد المتغيرين يظهر عبر الآخر، وهذا مصدر شائع لأخطاء "لماذا تغيّرت بياناتي؟".',
          'أنشئ نسخة سطحية (shallow) بالنشر: [...arr] أو { ...obj }، لكن الكائنات المتداخلة داخلها تبقى مشتركة.',
          'تُنشئ structuredClone(value) نسخة عميقة (deep) من البيانات العادية (الكائنات والمصفوفات وDate وMap وSet) — لكن ليس الدوال أو عقد DOM.',
          'فضّل التحديثات غير المعدِّلة — ‎{ ...user, city: "Erbil" }‎ وarr.map() وarr.toSorted() — لتبقى البيانات الأصلية قابلة للتنبؤ.',
        ],
      },
      code: { lang: 'js', src: `const cart = ['tea', 'kahi'];
const sameCart = cart;          // same reference
sameCart.push('geymar');
console.log(cart.length);       // 3 — original changed!

const copy = [...cart];         // shallow copy
copy.push('samoon');
console.log(cart.length);       // still 3

const order = { id: 7, items: [{ name: 'tea' }] };
const shallow = { ...order };
shallow.items[0].name = 'coffee';
console.log(order.items[0].name);  // "coffee" — nested data is shared

const deep = structuredClone(order);
deep.items[0].name = 'juice';
console.log(order.items[0].name);  // still "coffee"` },
      sources: [JI('object-copy', 'Object references and copying'), { label: 'MDN — structuredClone()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone' }],
    },
    {
      id: 'js3-6', minutes: 6, title: t('JSON', 'JSON'),
      points: {
        en: [
          'JSON (JavaScript Object Notation) is a text format for data exchange used by almost every web API.',
          'JSON.stringify(value) turns data into a JSON string; JSON.stringify(value, null, 2) pretty-prints it with 2-space indentation.',
          'JSON.parse(text) turns a JSON string back into objects and arrays; invalid JSON throws a SyntaxError, so wrap untrusted input in try/catch.',
          'JSON keys and strings must use double quotes; trailing commas and comments are not allowed.',
          'Not everything survives: functions and undefined properties are dropped, and Dates become ISO strings that you must convert back with new Date().',
        ],
        ar: [
          'JSON (ترميز كائنات JavaScript) صيغة نصية لتبادل البيانات تستخدمها تقريبًا كل واجهات الويب البرمجية.',
          'تحوّل JSON.stringify(value) البيانات إلى نص JSON، وتطبع JSON.stringify(value, null, 2) النص بتنسيق مقروء بإزاحة مسافتين.',
          'تحوّل JSON.parse(text) نص JSON إلى كائنات ومصفوفات، وترمي SyntaxError عند JSON غير صالح، لذا غلّف المدخلات غير الموثوقة بـ try/catch.',
          'يجب أن تستخدم المفاتيح والنصوص في JSON علامات اقتباس مزدوجة، ولا يُسمح بالفواصل الزائدة في النهاية ولا بالتعليقات.',
          'لا ينجو كل شيء: تُحذف الدوال والخصائص ذات القيمة undefined، وتصبح التواريخ نصوص ISO يجب تحويلها مجددًا بـ new Date().',
        ],
      },
      code: { lang: 'js', src: `const booking = { id: 12, seats: ['A1', 'A2'], note: undefined, date: new Date('2026-12-01') };

const text = JSON.stringify(booking);
console.log(text); // {"id":12,"seats":["A1","A2"],"date":"2026-12-01T00:00:00.000Z"}

const back = JSON.parse(text);
console.log(typeof back.date);          // "string"
back.date = new Date(back.date);        // convert it back

try {
  JSON.parse("{ 'id': 1 }");            // single quotes → invalid JSON
} catch (err) {
  console.error('Bad JSON:', err.name); // SyntaxError
}` },
      sources: [JI('json', 'JSON methods, toJSON'), MDN('Reference/Global_Objects/JSON', 'JSON')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What does [10, 1, 2].sort() return?', 'ماذا تُرجع [10, 1, 2].sort()؟'),
      options: ['[1, 2, 10]', '[10, 2, 1]', '[1, 10, 2]', '[2, 1, 10]'], answer: 2,
      why: t('Without a comparator, sort compares items as strings: "1" < "10" < "2".', 'بدون دالة مقارنة تقارن sort العناصر كنصوص: "1" < "10" < "2".') },
    { type: 'tf', q: t('slice() changes the original array.', 'تغيّر slice() المصفوفة الأصلية.'), answer: false,
      why: t('slice returns a new array; splice is the one that mutates in place.', 'تُرجع slice مصفوفة جديدة، أما splice فهي التي تعدّل في المكان.') },
    { type: 'fill', q: t('Sum the prices safely, even for an empty array.', 'اجمع الأسعار بأمان حتى لمصفوفة فارغة.'),
      template: 'const total = prices.reduce((sum, p) => sum + p, ___);',
      options: ['0', '[]', 'sum', 'null'], answer: 0,
      why: t('The initial value 0 is the starting sum; without it, reduce on an empty array throws a TypeError.', 'القيمة الابتدائية 0 هي المجموع البدائي، وبدونها ترمي reduce على مصفوفة فارغة TypeError.') },
    { type: 'order', q: t('Build a pipeline that totals only the paid orders.', 'ابنِ سلسلة تحسب مجموع الطلبات المدفوعة فقط.'),
      items: ['orders', '.filter(o => o.paid)', '.map(o => o.total)', '.reduce((s, x) => s + x, 0)'],
      why: t('Filter first, then map each order to its total, then reduce the numbers to one sum.', 'صفِّ أولًا، ثم حوّل كل طلب إلى مجموعه، ثم اختزل الأرقام إلى مجموع واحد.') },
    { type: 'bug', q: t('The backup should keep 2 items, but it shows 3. Which line causes it?', 'يجب أن تحتفظ النسخة الاحتياطية بعنصرين لكنها تُظهر 3. أي سطر يسبب ذلك؟'),
      lines: ['const cart = ["tea", "kahi"];', 'const backup = cart;', 'cart.push("geymar");', 'console.log(backup.length);'], answer: 1,
      why: t('backup = cart copies the reference, not the array. Use [...cart] or structuredClone(cart).', 'السطر backup = cart ينسخ المرجع لا المصفوفة؛ استخدم [...cart] أو structuredClone(cart).') },
    { type: 'mcq', q: t('What does [5, 12, 8, 130].find(n => n > 6) return?', 'ماذا تُرجع [5, 12, 8, 130].find(n => n > 6)؟'),
      options: ['12', '[12, 8, 130]', '1', 'true'], answer: 0,
      why: t('find returns the first matching item; filter would return all matches.', 'تُرجع find أول عنصر مطابق، أما filter فتُرجع كل العناصر المطابقة.') },
    { type: 'mcq', q: t('What is JSON.stringify({ a: undefined, b: 1 })?', 'ما ناتج JSON.stringify({ a: undefined, b: 1 })؟'),
      options: ['\'{"a":undefined,"b":1}\'', '\'{"a":null,"b":1}\'', 'SyntaxError', '\'{"b":1}\''], answer: 3,
      why: t('Properties whose value is undefined are skipped by JSON.stringify.', 'تتخطى JSON.stringify الخصائص التي قيمتها undefined.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write "trips-report.js": start from an array of 10 trip objects (from, to, price, seatsLeft, date as ISO string). Produce: the list of available trips sorted by price (without mutating the source), the average price, trips grouped by destination with Object.groupBy, a lookup object id → trip, and save/restore the result with JSON.stringify/parse.',
      'اكتب "trips-report.js": ابدأ من مصفوفة فيها 10 كائنات رحلات (from وto وprice وseatsLeft وdate كنص ISO). أنتج: قائمة الرحلات المتاحة مرتبة حسب السعر (دون تعديل المصدر)، ومتوسط السعر، والرحلات مجمّعة حسب الوجهة بـ Object.groupBy، وكائن بحث id ← رحلة، واحفظ النتيجة واسترجعها بـ JSON.stringify/parse.'),
    checklist: t(['The source array is never mutated (toSorted, map, filter, spread)', 'reduce is used with an initial value', 'find / some / every are used where they fit', 'Object.entries or Object.fromEntries is used at least once', 'Dates are converted back after JSON.parse', 'JSON.parse is wrapped in try/catch'],
      ['لا تُعدَّل المصفوفة المصدر أبدًا (toSorted وmap وfilter والنشر)', 'تُستخدم reduce مع قيمة ابتدائية', 'تُستخدم find / some / every حيث تناسب', 'تُستخدم Object.entries أو Object.fromEntries مرة على الأقل', 'تُحوَّل التواريخ مجددًا بعد JSON.parse', 'تُغلَّف JSON.parse بـ try/catch']),
    xp: 50,
  },
};

/* ============================== js4 ============================== */
const js4 = {
  id: 'js4', level: 'intermediate', icon: 'MousePointerClick',
  title: t('DOM & Events', 'DOM والأحداث'),
  desc: t('Control web pages with JavaScript: the DOM tree, querySelector, creating and updating elements safely, classList, events, bubbling and delegation, forms and validation, and localStorage.',
    'تحكّم بصفحات الويب عبر JavaScript: شجرة DOM، وquerySelector، وإنشاء العناصر وتحديثها بأمان، وclassList، والأحداث، والفقاعات والتفويض، والنماذج والتحقق، وlocalStorage.'),
  lessons: [
    {
      id: 'js4-1', minutes: 7, title: t('The DOM tree and selecting elements', 'شجرة DOM واختيار العناصر'),
      points: {
        en: [
          'The DOM (Document Object Model) is the browser\'s live tree of objects built from your HTML; JavaScript reads and changes the page through it.',
          'document is the root: document.documentElement is <html>, document.body is <body>, and every tag becomes an element node with parent, children and siblings.',
          'document.querySelector(css) returns the FIRST element matching a CSS selector (or null); querySelectorAll(css) returns a static NodeList of all matches.',
          'A NodeList supports forEach and for...of; use Array.from() or spread when you need map/filter.',
          'element.closest(".card") walks UP to the nearest ancestor (or itself) that matches — very useful inside event handlers.',
          'Run DOM code after the HTML exists: use <script type="module"> or the defer attribute, or listen for DOMContentLoaded.',
        ],
        ar: [
          'DOM (نموذج كائن المستند) هو شجرة الكائنات الحية التي يبنيها المتصفح من HTML، وعبرها تقرأ JavaScript الصفحة وتغيّرها.',
          'document هو الجذر: document.documentElement هو <html> وdocument.body هو <body>، ويصبح كل وسم عقدة عنصر (element node) لها أب وأبناء وأشقاء.',
          'تُرجع document.querySelector(css) أول عنصر يطابق محدد CSS (أو null)، وتُرجع querySelectorAll(css) قائمة NodeList ثابتة بكل العناصر المطابقة.',
          'تدعم NodeList الدالة forEach والحلقة for...of، واستخدم Array.from() أو النشر عندما تحتاج map/filter.',
          'تصعد element.closest(".card") إلى أقرب سلف (أو العنصر نفسه) يطابق المحدد — وهي مفيدة جدًا داخل معالجات الأحداث.',
          'شغّل شيفرة DOM بعد وجود HTML: استخدم <script type="module"> أو السمة defer، أو استمع إلى الحدث DOMContentLoaded.',
        ],
      },
      code: { lang: 'js', src: `const title = document.querySelector('h1');
const firstCard = document.querySelector('.trip-card');
const allCards = document.querySelectorAll('.trip-card');   // NodeList
const byId = document.getElementById('search');

allCards.forEach((card) => console.log(card.dataset.city));
const cities = [...allCards].map((c) => c.dataset.city);

// <article class="trip-card" data-city="Erbil"><button>Book</button></article>
const btn = document.querySelector('.trip-card button');
console.log(btn.closest('.trip-card').dataset.city); // "Erbil"` },
      sources: [API('Document_Object_Model/Introduction', 'Introduction to the DOM'), API('Document/querySelector', 'Document.querySelector()')],
    },
    {
      id: 'js4-2', minutes: 9, title: t('Creating and updating elements safely', 'إنشاء العناصر وتحديثها بأمان'),
      points: {
        en: [
          'Create elements with document.createElement("li"), fill them, then insert them with append(), prepend(), before(), after() or replaceChildren(); remove them with el.remove().',
          'textContent sets plain text: any "<" or ">" is shown literally, so it is SAFE for user input.',
          'innerHTML parses a string as HTML; putting user-controlled data in it allows XSS (cross-site scripting), e.g. <img src=x onerror=...> running attacker code.',
          'Use innerHTML only with trusted, static markup; for user data build nodes with createElement + textContent.',
          'classList.add/remove/toggle/contains manage CSS classes — prefer toggling classes over setting many inline style properties.',
          'Attributes: el.setAttribute("aria-expanded", "true"), el.hidden = true, and data-* attributes through el.dataset.',
        ],
        ar: [
          'أنشئ العناصر بـ document.createElement("li")، واملأها، ثم أدرجها بـ append() أو prepend() أو before() أو after() أو replaceChildren()، واحذفها بـ el.remove().',
          'تضع textContent نصًا عاديًا: يظهر أي "<" أو ">" كما هو حرفيًا، لذا فهي آمنة (SAFE) لمدخلات المستخدم.',
          'تحلّل innerHTML النص كـ HTML، ووضع بيانات يتحكم بها المستخدم فيها يسمح بهجوم XSS (البرمجة عبر المواقع)، مثل <img src=x onerror=...> الذي يشغّل شيفرة المهاجم.',
          'استخدم innerHTML فقط مع ترميز ثابت موثوق، ولبيانات المستخدم ابنِ العقد بـ createElement + textContent.',
          'تدير classList.add/remove/toggle/contains أصناف CSS — وفضّل تبديل الأصناف على ضبط كثير من خصائص style المضمّنة.',
          'السمات: el.setAttribute("aria-expanded", "true") وel.hidden = true، وسمات data-* عبر el.dataset.',
        ],
      },
      example: t('A comment box that renders comments with innerHTML lets someone post a script that steals other users\' sessions; rendering with textContent shows the same text harmlessly.',
        'صندوق تعليقات يعرض التعليقات بـ innerHTML يتيح لشخص نشر سكربت يسرق جلسات المستخدمين الآخرين، بينما يعرض textContent النص نفسه دون أي ضرر.'),
      code: { lang: 'js', src: `const list = document.querySelector('#comments');

function addComment(author, text) {
  const li = document.createElement('li');
  li.className = 'comment';

  const strong = document.createElement('strong');
  strong.textContent = author;           // safe
  const p = document.createElement('p');
  p.textContent = text;                  // safe, even if text contains <script>

  li.append(strong, p);
  list.append(li);
}

// DON'T: list.innerHTML += \`<li>\${text}</li>\`;   // XSS risk

document.querySelector('#menu-btn').classList.toggle('open');` },
      sources: [API('Node/textContent', 'Node.textContent'), API('Element/innerHTML', 'Element.innerHTML')],
    },
    {
      id: 'js4-3', minutes: 8, title: t('Events, listeners and the event object', 'الأحداث والمستمعون وكائن الحدث'),
      points: {
        en: [
          'el.addEventListener("click", handler) runs handler every time the event happens; you can attach many listeners to the same element.',
          'Common events: click, input, change, submit, keydown, focus/blur, and DOMContentLoaded on document.',
          'The handler receives an event object: event.target is the element that was actually clicked, event.currentTarget is the element the listener is on.',
          'event.preventDefault() stops the browser\'s default action, such as following a link or submitting a form and reloading the page.',
          'Remove a listener with removeEventListener using the SAME function reference, or pass { once: true } to auto-remove it after the first call.',
          'Prefer addEventListener over inline onclick="..." attributes: it keeps JavaScript out of HTML and allows multiple handlers.',
        ],
        ar: [
          'تشغّل el.addEventListener("click", handler) المعالج في كل مرة يقع فيها الحدث، ويمكنك ربط عدة مستمعين بالعنصر نفسه.',
          'أحداث شائعة: click وinput وchange وsubmit وkeydown وfocus/blur، والحدث DOMContentLoaded على document.',
          'يستقبل المعالج كائن حدث: event.target هو العنصر الذي نُقر فعلًا، وevent.currentTarget هو العنصر المربوط به المستمع.',
          'يوقف event.preventDefault() السلوك الافتراضي للمتصفح، مثل اتباع رابط أو إرسال نموذج وإعادة تحميل الصفحة.',
          'أزل المستمع بـ removeEventListener باستخدام مرجع الدالة نفسه، أو مرّر { once: true } لإزالته تلقائيًا بعد أول استدعاء.',
          'فضّل addEventListener على سمات onclick="..." المضمّنة: فهي تُبقي JavaScript خارج HTML وتسمح بعدة معالجات.',
        ],
      },
      code: { lang: 'js', src: `const search = document.querySelector('#search');
const counter = document.querySelector('#count');

search.addEventListener('input', (event) => {
  counter.textContent = \`\${event.target.value.length} chars\`;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') search.value = '';
});

const link = document.querySelector('a.external');
link.addEventListener('click', (event) => {
  if (!confirm('Leave the site?')) event.preventDefault();
});

document.querySelector('#welcome').addEventListener('click', () => {
  console.log('Shown once');
}, { once: true });` },
      sources: [API('EventTarget/addEventListener', 'EventTarget.addEventListener()'), JI('introduction-browser-events', 'Introduction to browser events')],
    },
    {
      id: 'js4-4', minutes: 8, title: t('Bubbling and event delegation', 'الفقاعات وتفويض الأحداث'),
      points: {
        en: [
          'Most events BUBBLE: after firing on the target, they travel up through every ancestor to document and window.',
          'Before bubbling there is a capturing phase from the top down; you rarely need it ({ capture: true }).',
          'event.stopPropagation() stops the event from bubbling further — use it sparingly because other code (analytics, menus) may rely on bubbling.',
          'Event delegation: put ONE listener on a parent and use event.target.closest(selector) to find which child was clicked.',
          'Delegation works for elements added later (dynamic lists) and uses less memory than one listener per item.',
        ],
        ar: [
          'معظم الأحداث تنتشر كفقاعات (BUBBLE): بعد وقوعها على الهدف تصعد عبر كل الأسلاف حتى document وwindow.',
          'قبل الفقاعات توجد مرحلة التقاط (capturing) من الأعلى إلى الأسفل، ونادرًا ما تحتاجها ({ capture: true }).',
          'يوقف event.stopPropagation() صعود الحدث — استخدمه بحذر لأن شيفرة أخرى (التحليلات والقوائم) قد تعتمد على الفقاعات.',
          'تفويض الأحداث (delegation): ضع مستمعًا واحدًا على الأب واستخدم event.target.closest(selector) لمعرفة الابن الذي نُقر.',
          'يعمل التفويض مع العناصر المضافة لاحقًا (القوائم الديناميكية) ويستهلك ذاكرة أقل من مستمع لكل عنصر.',
        ],
      },
      code: { lang: 'js', src: `// <ul id="todos"> <li data-id="1">Buy tea <button class="del">×</button></li> ... </ul>
const todos = document.querySelector('#todos');

todos.addEventListener('click', (event) => {
  const delBtn = event.target.closest('button.del');
  if (!delBtn || !todos.contains(delBtn)) return;   // click was elsewhere

  const item = delBtn.closest('li');
  console.log('Deleting', item.dataset.id);
  item.remove();
});
// New <li> items added later work automatically — no extra listeners.` },
      sources: [JI('bubbling-and-capturing', 'Bubbling and capturing'), JI('event-delegation', 'Event delegation')],
    },
    {
      id: 'js4-5', minutes: 8, title: t('Forms and validation', 'النماذج والتحقق'),
      points: {
        en: [
          'Listen to the form\'s submit event (not the button\'s click) so pressing Enter also works, and call event.preventDefault() to handle it in JavaScript.',
          'new FormData(form) reads all named fields; Object.fromEntries(new FormData(form)) gives a plain object.',
          'Use built-in HTML validation first: required, type="email", minlength, pattern, min/max — the browser blocks invalid submits and supports form.checkValidity().',
          'For custom rules use input.setCustomValidity("message") (empty string = valid) and form.reportValidity() to show messages.',
          'Show errors next to the field in text (not only red color), link them with aria-describedby, and always validate again on the server — client checks can be bypassed.',
        ],
        ar: [
          'استمع إلى الحدث submit للنموذج (لا click للزر) حتى يعمل الضغط على Enter أيضًا، واستدعِ event.preventDefault() لمعالجته في JavaScript.',
          'تقرأ new FormData(form) كل الحقول المسمّاة، وتعطي Object.fromEntries(new FormData(form)) كائنًا عاديًا.',
          'استخدم تحقق HTML المدمج أولًا: required وtype="email" وminlength وpattern وmin/max — فيمنع المتصفح الإرسال غير الصالح ويدعم form.checkValidity().',
          'للقواعد المخصصة استخدم input.setCustomValidity("message") (النص الفارغ = صالح) وform.reportValidity() لإظهار الرسائل.',
          'اعرض الأخطاء بجانب الحقل كنص (لا باللون الأحمر فقط)، واربطها بـ aria-describedby، وتحقق دائمًا مرة أخرى على الخادم — فتحقق العميل يمكن تجاوزه.',
        ],
      },
      code: { lang: 'html', src: `<form id="booking" novalidate>
  <label>Phone <input name="phone" required pattern="07[0-9]{9}" aria-describedby="phone-err"></label>
  <p id="phone-err" class="error" aria-live="polite"></p>
  <label>Seats <input name="seats" type="number" min="1" max="4" value="1"></label>
  <button>Book</button>
</form>
<script type="module">
  const form = document.querySelector('#booking');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const phone = form.elements.phone;
    document.querySelector('#phone-err').textContent =
      phone.validity.valid ? '' : 'Enter an Iraqi mobile number like 07701234567';
    if (!form.checkValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    console.log(data); // { phone: "077...", seats: "1" }  (values are strings)
  });
</script>` },
      sources: [API('HTMLFormElement/checkValidity', 'HTMLFormElement.checkValidity()'), API('FormData', 'FormData')],
    },
    {
      id: 'js4-6', minutes: 6, title: t('Saving data with localStorage', 'حفظ البيانات بـ localStorage'),
      points: {
        en: [
          'localStorage keeps key–value data in the browser per origin and survives page reloads and restarts; sessionStorage is cleared when the tab closes.',
          'API: setItem(key, value), getItem(key) (null if missing), removeItem(key) and clear().',
          'Values are always stored as STRINGS: save objects with JSON.stringify and read them with JSON.parse, using a fallback when nothing is saved.',
          'It is synchronous and small (roughly a few MB per origin), so use it for settings, drafts and small lists — use IndexedDB for large data.',
          'Never store secrets such as passwords or auth tokens you cannot afford to leak: any script running on the page (including injected XSS) can read localStorage.',
        ],
        ar: [
          'يحفظ localStorage بيانات مفتاح–قيمة في المتصفح لكل أصل (origin) وتبقى بعد إعادة التحميل وإعادة التشغيل، أما sessionStorage فيُمسح عند إغلاق التبويب.',
          'الواجهة: setItem(key, value) وgetItem(key) (تُرجع null إذا لم يوجد) وremoveItem(key) وclear().',
          'تُخزَّن القيم دائمًا كنصوص (STRINGS): احفظ الكائنات بـ JSON.stringify واقرأها بـ JSON.parse مع قيمة احتياطية عندما لا يوجد شيء محفوظ.',
          'إنه متزامن وصغير (عدة ميغابايت تقريبًا لكل أصل)، فاستخدمه للإعدادات والمسودات والقوائم الصغيرة، واستخدم IndexedDB للبيانات الكبيرة.',
          'لا تخزّن أبدًا أسرارًا مثل كلمات المرور أو رموز المصادقة التي لا تحتمل تسريبها: فأي سكربت يعمل في الصفحة (بما فيها XSS المحقونة) يستطيع قراءة localStorage.',
        ],
      },
      code: { lang: 'js', src: `const KEY = 'favorites';

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];                       // corrupted data → start fresh
  }
}

function saveFavorites(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

const favs = loadFavorites();
saveFavorites([...favs, 'Erbil']);
localStorage.setItem('theme', 'dark');
console.log(localStorage.getItem('theme')); // "dark"` },
      sources: [API('Window/localStorage', 'Window.localStorage'), JI('localstorage', 'LocalStorage, sessionStorage')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which is the SAFE way to display a username typed by a user?', 'ما الطريقة الآمنة لعرض اسم مستخدم كتبه المستخدم؟'),
      options: ['el.innerHTML = name', 'el.textContent = name', 'el.outerHTML = name', 'document.write(name)'], answer: 1,
      why: t('textContent inserts plain text and never parses HTML, which prevents XSS.', 'تُدرج textContent نصًا عاديًا ولا تحلّل HTML أبدًا، وهذا يمنع XSS.') },
    { type: 'tf', q: t('In a delegated click handler on a <ul>, event.currentTarget is the <ul> while event.target can be a child element that was clicked.', 'في معالج نقر مفوَّض على <ul>، يكون event.currentTarget هو <ul> بينما قد يكون event.target عنصرًا ابنًا نُقر عليه.'), answer: true,
      why: t('currentTarget is where the listener is attached; target is where the event started.', 'currentTarget هو مكان ربط المستمع، وtarget هو مكان بدء الحدث.') },
    { type: 'fill', q: t('Attach a click handler.', 'اربط معالج نقر.'),
      template: 'button.___("click", onClick);',
      options: ['addEventListener', 'onEvent', 'listen', 'attachEvent'], answer: 0,
      why: t('addEventListener(type, handler) is the standard way to listen for events.', 'addEventListener(type, handler) هي الطريقة القياسية للاستماع إلى الأحداث.') },
    { type: 'order', q: t('Order the steps to add a new item to a list safely.', 'رتّب خطوات إضافة عنصر جديد إلى قائمة بأمان.'),
      items: ['const li = document.createElement("li")', 'li.textContent = userText', 'li.classList.add("item")', 'list.append(li)'],
      why: t('Create the node, fill it safely, style it, then insert it into the page.', 'أنشئ العقدة، واملأها بأمان، ونسّقها، ثم أدرجها في الصفحة.') },
    { type: 'bug', q: t('Which line creates an XSS vulnerability?', 'أي سطر يُحدث ثغرة XSS؟'),
      lines: ['const q = new URLSearchParams(location.search).get("q");', 'const box = document.querySelector("#results");', 'box.innerHTML = `<h2>Results for ${q}</h2>`;', 'box.classList.add("visible");'], answer: 2,
      why: t('q comes from the URL (attacker-controlled) and is parsed as HTML. Build the heading with createElement and textContent.', 'تأتي q من الرابط (يتحكم بها المهاجم) وتُحلَّل كـ HTML؛ ابنِ العنوان بـ createElement وtextContent.') },
    { type: 'mcq', q: t('localStorage.setItem("cart", ["tea"]) then getItem("cart") returns…', 'بعد localStorage.setItem("cart", ["tea"]) تُرجع getItem("cart")…'),
      options: t(['the array ["tea"]', 'null', 'the string "tea"', 'an error'], ['المصفوفة ["tea"]', 'null', 'النص "tea"', 'خطأ']), answer: 2,
      why: t('Values are converted to strings; ["tea"] becomes "tea". Use JSON.stringify/parse to keep arrays.', 'تُحوَّل القيم إلى نصوص فيصبح ["tea"] النص "tea"؛ استخدم JSON.stringify/parse للحفاظ على المصفوفات.') },
    { type: 'mcq', q: t('Your form reloads the page on submit. What fixes it in the submit handler?', 'يعيد النموذج تحميل الصفحة عند الإرسال. ما الذي يصلح ذلك في معالج submit؟'),
      options: ['event.stopPropagation()', 'return true', 'form.reset()', 'event.preventDefault()'], answer: 3,
      why: t('preventDefault cancels the browser\'s default submit navigation.', 'يلغي preventDefault الإرسال الافتراضي للمتصفح والانتقال.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a plain HTML/CSS/JS "Shopping list" page: a form with item name (required, 2–40 chars) and quantity (1–20), a list that renders items safely, delete and "bought" toggle buttons handled with ONE delegated listener, a filter input (all / remaining), and persistence in localStorage so the list survives reloads.',
      'ابنِ صفحة "قائمة تسوّق" بـ HTML/CSS/JS عادية: نموذج فيه اسم الصنف (مطلوب، 2–40 حرفًا) والكمية (1–20)، وقائمة تعرض العناصر بأمان، وأزرار حذف وتبديل "تم الشراء" تُعالج بمستمع مفوَّض واحد، وحقل تصفية (الكل / المتبقي)، وحفظ في localStorage لتبقى القائمة بعد إعادة التحميل.'),
    checklist: t(['No innerHTML with user data (createElement + textContent only)', 'The form uses the submit event with preventDefault and HTML validation attributes', 'One delegated click listener handles delete and toggle', 'classList.toggle marks bought items', 'Data is saved with JSON.stringify and loaded with a safe JSON.parse fallback', 'Errors are shown as text near the field'],
      ['لا innerHTML مع بيانات المستخدم (createElement + textContent فقط)', 'يستخدم النموذج الحدث submit مع preventDefault وسمات تحقق HTML', 'مستمع نقر مفوَّض واحد يعالج الحذف والتبديل', 'تُعلّم classList.toggle العناصر المشتراة', 'تُحفظ البيانات بـ JSON.stringify وتُحمَّل بـ JSON.parse مع قيمة احتياطية آمنة', 'تظهر الأخطاء كنص قرب الحقل']),
    xp: 50,
  },
};

/* ============================== js5 ============================== */
const js5 = {
  id: 'js5', level: 'advanced', icon: 'Sparkles',
  title: t('Modern JavaScript', 'JavaScript الحديثة'),
  desc: t('Write clean modern code: destructuring, spread/rest, optional chaining and nullish coalescing, ES modules, classes with private fields, getters/setters, Map/Set and iterators.',
    'اكتب شيفرة حديثة نظيفة: التفكيك (destructuring)، والنشر/البقية (spread/rest)، والتسلسل الاختياري ودمج القيم الفارغة، ووحدات ES، والأصناف مع الحقول الخاصة، والجالبات/الضابطات، وMap/Set والمكررات.'),
  lessons: [
    {
      id: 'js5-1', minutes: 7, title: t('Destructuring', 'التفكيك (Destructuring)'),
      points: {
        en: [
          'Object destructuring pulls properties into variables by name: const { name, city } = user.',
          'Rename and set defaults in one go: const { city: from = "Baghdad" } = trip creates a variable from with a fallback.',
          'Array destructuring works by position: const [first, second] = list; skip items with commas: const [, , third] = list.',
          'Destructure directly in parameters — function card({ title, price = 0 }) — to make function inputs self-documenting.',
          'Nested patterns are possible (const { address: { city } } = user) but throw a TypeError if the middle value is undefined, so keep them shallow.',
          'Swap two variables without a temp: [a, b] = [b, a].',
        ],
        ar: [
          'يسحب تفكيك الكائن الخصائص إلى متغيرات بأسمائها: const { name, city } = user.',
          'أعد التسمية وضع قيمًا افتراضية دفعة واحدة: const { city: from = "Baghdad" } = trip تُنشئ متغيرًا اسمه from مع قيمة احتياطية.',
          'يعمل تفكيك المصفوفة حسب الموقع: const [first, second] = list، وتخطَّ عناصر بالفواصل: const [, , third] = list.',
          'فكّك مباشرة في المعاملات — function card({ title, price = 0 }) — لتصبح مدخلات الدالة موثّقة بذاتها.',
          'الأنماط المتداخلة ممكنة (const { address: { city } } = user) لكنها ترمي TypeError إذا كانت القيمة الوسطى undefined، لذا اجعلها سطحية.',
          'بدّل متغيرين دون متغير مؤقت: [a, b] = [b, a].',
        ],
      },
      code: { lang: 'js', src: `const trip = { id: 4, to: 'Erbil', price: 25000 };

const { to, price, from = 'Baghdad' } = trip;
const { to: destination } = trip;          // rename
console.log(from, to, destination);        // Baghdad Erbil Erbil

const [winner, , third] = ['Sara', 'Ali', 'Omar'];
console.log(winner, third);                // Sara Omar

function ticket({ to, seats = 1 }) {
  return \`\${seats} seat(s) to \${to}\`;
}
console.log(ticket(trip));                 // "1 seat(s) to Erbil"

let a = 1, b = 2;
[a, b] = [b, a];                           // a = 2, b = 1` },
      sources: [JI('destructuring-assignment', 'Destructuring assignment'), MDN('Reference/Operators/Destructuring', 'Destructuring')],
    },
    {
      id: 'js5-2', minutes: 7, title: t('Spread and rest', 'النشر والبقية (Spread / Rest)'),
      points: {
        en: [
          'The same ... syntax means SPREAD when it expands values and REST when it collects them.',
          'Spread copies arrays and objects: [...a, ...b] merges arrays and { ...defaults, ...options } merges objects (later keys win).',
          'Spread passes array items as separate arguments: Math.max(...prices).',
          'Rest parameters collect remaining arguments into a real array: function sum(...nums) — prefer it to the old arguments object.',
          'Rest in destructuring takes "everything else": const { password, ...safeUser } = user removes a field without mutating user.',
        ],
        ar: [
          'تعني الصياغة نفسها ... النشر (SPREAD) عندما توسّع القيم، والبقية (REST) عندما تجمعها.',
          'ينسخ النشر المصفوفات والكائنات: [...a, ...b] يدمج المصفوفات و{ ...defaults, ...options } يدمج الكائنات (المفاتيح اللاحقة تفوز).',
          'يمرر النشر عناصر المصفوفة كوسائط منفصلة: Math.max(...prices).',
          'تجمع معاملات البقية الوسائط المتبقية في مصفوفة حقيقية: function sum(...nums) — وفضّلها على كائن arguments القديم.',
          'تأخذ البقية في التفكيك "كل ما تبقى": const { password, ...safeUser } = user تزيل حقلًا دون تعديل user.',
        ],
      },
      code: { lang: 'js', src: `const defaults = { theme: 'light', lang: 'ar', fontSize: 16 };
const saved = { theme: 'dark' };
const settings = { ...defaults, ...saved };  // theme: 'dark'

const north = ['Erbil', 'Duhok'];
const south = ['Basra'];
const all = [...north, 'Baghdad', ...south];

const prices = [25000, 15000, 30000];
console.log(Math.max(...prices));            // 30000

function sum(...nums) {
  return nums.reduce((s, n) => s + n, 0);
}
console.log(sum(1, 2, 3));                   // 6

const user = { id: 1, name: 'Ali', password: 'secret' };
const { password, ...safeUser } = user;      // { id: 1, name: 'Ali' }` },
      sources: [JI('rest-parameters-spread', 'Rest parameters and spread syntax'), MDN('Reference/Operators/Spread_syntax', 'Spread syntax (...)')],
    },
    {
      id: 'js5-3', minutes: 7, title: t('Optional chaining and nullish coalescing', 'التسلسل الاختياري ودمج القيم الفارغة'),
      points: {
        en: [
          'Optional chaining ?. stops and returns undefined if the value on its left is null or undefined: user?.address?.city.',
          'It also works for calls and brackets: callback?.() and list?.[0].',
          'Nullish coalescing ?? returns the right side only when the left is null or undefined: count ?? 10.',
          'Unlike ||, the ?? operator keeps valid falsy values such as 0, "" and false — 0 || 10 is 10, but 0 ?? 10 is 0.',
          'Logical assignment shortcuts: a ??= b assigns only if a is nullish, a ||= b if a is falsy, a &&= b if a is truthy.',
          'You cannot assign through optional chaining (user?.name = "x" is a SyntaxError), and overusing ?. can hide real bugs.',
        ],
        ar: [
          'يتوقف التسلسل الاختياري ?. ويُرجع undefined إذا كانت القيمة على يساره null أو undefined: user?.address?.city.',
          'يعمل أيضًا مع الاستدعاءات والأقواس المربعة: callback?.() وlist?.[0].',
          'يُرجع دمج القيم الفارغة ?? الطرف الأيمن فقط عندما يكون الأيسر null أو undefined: count ?? 10.',
          'بخلاف ||، يحافظ المعامل ?? على القيم الكاذبة الصالحة مثل 0 و"" وfalse — فـ 0 || 10 يساوي 10 بينما 0 ?? 10 يساوي 0.',
          'اختصارات الإسناد المنطقي: a ??= b تُسند فقط إذا كانت a فارغة (nullish)، وa ||= b إذا كانت كاذبة، وa &&= b إذا كانت صادقة.',
          'لا يمكنك الإسناد عبر التسلسل الاختياري (user?.name = "x" خطأ صياغة SyntaxError)، والإفراط في ?. قد يخفي أخطاء حقيقية.',
        ],
      },
      code: { lang: 'js', src: `const user = { name: 'Sara', settings: { volume: 0 } };

console.log(user.address?.city);            // undefined (no crash)
console.log(user.settings?.volume ?? 50);   // 0  — 0 is kept
console.log(user.settings?.volume || 50);   // 50 — 0 is lost!

user.onLogin?.();                           // only calls if it exists

const options = {};
options.retries ??= 3;                      // { retries: 3 }` },
      sources: [JI('optional-chaining', 'Optional chaining \'?.\''), JI('nullish-coalescing-operator', 'Nullish coalescing operator \'??\'')],
    },
    {
      id: 'js5-4', minutes: 8, title: t('ES modules: import and export', 'وحدات ES: الاستيراد والتصدير'),
      points: {
        en: [
          'Each module file has its own scope; only what you export is visible to other files.',
          'Named exports (export function fare() {}) are imported with braces: import { fare } from "./fare.js"; rename with as.',
          'A module can have one default export (export default Cart), imported without braces under any name: import Cart from "./Cart.js".',
          'import * as utils from "./utils.js" imports everything as a namespace object; dynamic import("./chart.js") loads a module on demand and returns a promise.',
          'In browsers, use <script type="module"> and full relative paths with extensions ("./fare.js"); in Node, use .mjs files or set "type": "module" in package.json.',
          'Modules are strict by default, are evaluated once and cached, and allow top-level await.',
        ],
        ar: [
          'لكل ملف وحدة (module) نطاقه الخاص، ولا يظهر للملفات الأخرى إلا ما تصدّره.',
          'تُستورد التصديرات المسمّاة (export function fare() {}) بالأقواس: import { fare } from "./fare.js"، وأعد التسمية بـ as.',
          'يمكن أن يكون للوحدة تصدير افتراضي واحد (export default Cart) يُستورد دون أقواس وبأي اسم: import Cart from "./Cart.js".',
          'تستورد import * as utils from "./utils.js" كل شيء ككائن مساحة أسماء، وتحمّل import("./chart.js") الديناميكية وحدة عند الطلب وتُرجع وعدًا (promise).',
          'في المتصفحات استخدم <script type="module"> ومسارات نسبية كاملة بامتداداتها ("./fare.js")، وفي Node استخدم ملفات ‎.mjs أو اضبط "type": "module" في package.json.',
          'الوحدات صارمة افتراضيًا، وتُقيَّم مرة واحدة وتُخزَّن مؤقتًا، وتسمح بـ await في المستوى الأعلى (top-level await).',
        ],
      },
      code: { lang: 'js', src: `// fare.js
export const PRICE_PER_KM = 250;
export function fare(km) { return km * PRICE_PER_KM; }
export default function formatIQD(n) { return \`\${n.toLocaleString('en-US')} IQD\`; }

// main.js
import formatIQD, { fare, PRICE_PER_KM as RATE } from './fare.js';
console.log(formatIQD(fare(12)), RATE);   // "3,000 IQD" 250

// load heavy code only when needed
document.querySelector('#stats').addEventListener('click', async () => {
  const { drawChart } = await import('./chart.js');
  drawChart();
});` },
      sources: [MDN('Guide/Modules', 'JavaScript modules'), JI('modules-intro', 'Modules, introduction')],
    },
    {
      id: 'js5-5', minutes: 9, title: t('Classes, private fields and inheritance', 'الأصناف والحقول الخاصة والوراثة'),
      points: {
        en: [
          'A class is a blueprint for objects: the constructor runs on new, and methods are shared by all instances through the prototype.',
          'Public fields (seats = 4;) are declared in the class body; private fields and methods start with # (#balance) and cannot be accessed outside the class at all.',
          'static members belong to the class itself, not to instances: Wallet.fromJSON(data), Trip.MAX_SEATS.',
          'get and set define computed properties that look like normal fields: wallet.balance reads through a getter, and a setter can validate assignments.',
          'class Bus extends Vehicle inherits methods; in a subclass constructor you must call super(...) before using this, and super.method() calls the parent version.',
          'Classes are not hoisted like functions and always run in strict mode; prefer composition and plain objects when you do not need instances with behavior.',
        ],
        ar: [
          'الصنف (class) مخطط لإنشاء الكائنات: يعمل constructor عند new، وتتشارك كل النسخ الدوالَ عبر النموذج الأولي (prototype).',
          'تُعلن الحقول العامة (seats = 4;) في جسم الصنف، وتبدأ الحقول والدوال الخاصة بـ # (مثل #balance) ولا يمكن الوصول إليها خارج الصنف إطلاقًا.',
          'تنتمي الأعضاء الساكنة (static) إلى الصنف نفسه لا إلى النسخ: Wallet.fromJSON(data) وTrip.MAX_SEATS.',
          'تعرّف get وset خصائص محسوبة تبدو كحقول عادية: تُقرأ wallet.balance عبر جالب (getter)، ويمكن للضابط (setter) التحقق من الإسنادات.',
          'يرث class Bus extends Vehicle الدوال، وفي باني الصنف الفرعي يجب استدعاء super(...) قبل استخدام this، وتستدعي super.method() نسخة الأب.',
          'لا تُرفع الأصناف مثل الدوال، وتعمل دائمًا في الوضع الصارم؛ وفضّل التركيب (composition) والكائنات العادية حين لا تحتاج نسخًا ذات سلوك.',
        ],
      },
      code: { lang: 'js', src: `class Wallet {
  #balance = 0;                       // private field
  static currency = 'IQD';

  constructor(owner) { this.owner = owner; }

  get balance() { return this.#balance; }

  deposit(amount) {
    if (amount <= 0) throw new RangeError('Amount must be positive');
    this.#balance += amount;
    return this;                      // allows chaining
  }
}

class MerchantWallet extends Wallet {
  constructor(owner, shopName) {
    super(owner);                     // must come before "this"
    this.shopName = shopName;
  }
  deposit(amount) {
    return super.deposit(amount - 100); // fee
  }
}

const w = new MerchantWallet('Ali', 'Tea House').deposit(5000);
console.log(w.balance, Wallet.currency); // 4900 "IQD"
// w.#balance → SyntaxError outside the class` },
      sources: [MDN('Reference/Classes', 'Classes'), MDN('Reference/Classes/Private_properties', 'Private properties')],
    },
    {
      id: 'js5-6', minutes: 8, title: t('Map, Set and iterators', 'Map وSet والمكررات'),
      points: {
        en: [
          'Map stores key–value pairs where keys can be ANY type (objects, numbers), keeps insertion order, and has size, get, set, has and delete.',
          'Use a Map instead of a plain object for dynamic keys or frequent additions/removals; plain objects remain best for fixed-shape records and JSON.',
          'Set stores unique values: new Set(array) removes duplicates and set.has(x) is a fast membership check; ES2025 adds methods like union, intersection and difference.',
          'Anything with a [Symbol.iterator]() method is iterable: arrays, strings, Maps, Sets — that is what makes for...of, spread and destructuring work.',
          'Generator functions (function*) with yield are the easiest way to create your own iterators, producing values lazily one at a time.',
        ],
        ar: [
          'تخزّن Map أزواج مفتاح–قيمة يمكن أن تكون مفاتيحها من أي نوع (كائنات أو أرقام)، وتحافظ على ترتيب الإدراج، ولها size وget وset وhas وdelete.',
          'استخدم Map بدل الكائن العادي للمفاتيح الديناميكية أو الإضافة والحذف المتكررين، وتبقى الكائنات العادية الأفضل للسجلات ثابتة الشكل وJSON.',
          'تخزّن Set قيمًا فريدة: new Set(array) تزيل التكرار وset.has(x) فحص عضوية سريع، وتضيف ES2025 دوالًا مثل union وintersection وdifference.',
          'كل ما يملك الدالة [Symbol.iterator]() قابل للتكرار (iterable): المصفوفات والنصوص وMap وSet — وهذا ما يجعل for...of والنشر والتفكيك تعمل.',
          'دوال المولّد (function*) مع yield أسهل طريقة لإنشاء مكرراتك الخاصة، وهي تنتج القيم بكسل (lazily) واحدة تلو الأخرى.',
        ],
      },
      code: { lang: 'js', src: `const visits = new Map();
visits.set('Erbil', 3).set('Basra', 1);
visits.set('Erbil', visits.get('Erbil') + 1);
console.log(visits.size, visits.get('Erbil'));   // 2 4
for (const [city, n] of visits) console.log(city, n);

const tags = ['js', 'ts', 'js', 'react'];
const unique = [...new Set(tags)];               // ['js', 'ts', 'react']

function* seatNumbers(rows) {
  for (let r = 1; r <= rows; r++) {
    yield \`\${r}A\`;
    yield \`\${r}B\`;
  }
}
console.log([...seatNumbers(2)]);                // ['1A', '1B', '2A', '2B']` },
      sources: [JI('map-set', 'Map and Set'), JI('iterable', 'Iterables')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What is the value of 0 ?? 5?', 'ما قيمة 0 ?? 5؟'),
      options: ['0', '5', 'undefined', 'false'], answer: 0,
      why: t('?? only falls back on null or undefined; 0 is kept. (0 || 5 would be 5.)', 'لا يلجأ ?? إلى البديل إلا مع null أو undefined، لذا يبقى 0. (أما 0 || 5 فيساوي 5).') },
    { type: 'tf', q: t('A private field like #balance can be read from outside the class with obj["#balance"].', 'يمكن قراءة حقل خاص مثل #balance من خارج الصنف عبر obj["#balance"].'), answer: false,
      why: t('#private fields are truly private; obj["#balance"] just looks for a normal property named "#balance" and gives undefined.', 'الحقول الخاصة # خاصة فعلًا؛ وobj["#balance"] يبحث فقط عن خاصية عادية اسمها "#balance" فيُرجع undefined.') },
    { type: 'fill', q: t('Remove password from user without mutating it.', 'أزل password من user دون تعديله.'),
      template: 'const { password, ___safeUser } = user;',
      options: ['...', '&', '??', '?.'], answer: 0,
      why: t('The rest pattern ...safeUser collects all remaining properties into a new object.', 'يجمع نمط البقية ...safeUser كل الخصائص المتبقية في كائن جديد.') },
    { type: 'mcq', q: t('What is new Set([1, 2, 2, 3, 3, 3]).size?', 'ما قيمة new Set([1, 2, 2, 3, 3, 3]).size؟'),
      options: ['6', '1', '3', '2'], answer: 2,
      why: t('A Set keeps only unique values: 1, 2, 3.', 'تحتفظ Set بالقيم الفريدة فقط: 1 و2 و3.') },
    { type: 'order', q: t('Order the lines of a valid subclass.', 'رتّب أسطر صنف فرعي صالح.'),
      items: ['class Bus extends Vehicle {', '  constructor(seats) {', '    super("bus");', '    this.seats = seats;', '  }', '}'],
      why: t('super() must be called before using this inside a derived constructor.', 'يجب استدعاء super() قبل استخدام this داخل باني الصنف المشتق.') },
    { type: 'bug', q: t('Which line is a SyntaxError?', 'أي سطر يمثل خطأ صياغة (SyntaxError)؟'),
      lines: ['const user = getUser();', 'const city = user?.address?.city ?? "Unknown";', 'user?.name = "Ali";', 'console.log(city);'], answer: 2,
      why: t('Optional chaining cannot be used on the left side of an assignment. Use if (user) user.name = "Ali".', 'لا يمكن استخدام التسلسل الاختياري في الطرف الأيسر من الإسناد؛ استخدم if (user) user.name = "Ali".') },
    { type: 'mcq', q: t('Which import matches export default function formatIQD() {} in money.js?', 'أي استيراد يطابق export default function formatIQD() {} في money.js؟'),
      options: ['import { default } from "./money.js"', 'import { formatIQD } from "./money.js"', 'import * from "./money.js"', 'import formatIQD from "./money.js"'], answer: 3,
      why: t('Default exports are imported without braces, under any local name.', 'تُستورد التصديرات الافتراضية دون أقواس وبأي اسم محلي.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Create an ES-module "wallet" library: wallet.js exports a Wallet class (private #balance and #history, deposit/withdraw with validation, a balance getter, static fromJSON) and a MerchantWallet subclass with a fee; utils.js exports formatIQD as default plus named helpers; main.js imports them, uses destructuring, spread, ?. and ??, tracks unique payees in a Set and totals per payee in a Map.',
      'أنشئ مكتبة "محفظة" بوحدات ES: يصدّر wallet.js صنف Wallet (حقلان خاصان #balance و#history، وdeposit/withdraw مع التحقق، وجالب balance، ودالة ساكنة fromJSON) وصنفًا فرعيًا MerchantWallet مع رسوم؛ ويصدّر utils.js الدالة formatIQD افتراضيًا مع دوال مساعدة مسمّاة؛ ويستوردها main.js ويستخدم التفكيك والنشر و?. و??، ويتتبع المستفيدين الفريدين في Set والمجاميع لكل مستفيد في Map.'),
    checklist: t(['Balance can only change through methods (#private fields)', 'The subclass calls super() and overrides a method using super.method()', 'Both default and named exports/imports are used correctly', '?? is used where 0 is a valid value', 'Set and Map are used for unique payees and totals', 'Runs in Node with "type": "module" or in the browser with type="module"'],
      ['لا يتغير الرصيد إلا عبر الدوال (حقول #خاصة)', 'يستدعي الصنف الفرعي super() ويعيد تعريف دالة باستخدام super.method()', 'تُستخدم التصديرات والاستيرادات الافتراضية والمسمّاة بشكل صحيح', 'يُستخدم ?? حيث يكون 0 قيمة صالحة', 'تُستخدم Set وMap للمستفيدين الفريدين والمجاميع', 'يعمل في Node مع "type": "module" أو في المتصفح مع type="module"']),
    xp: 50,
  },
};

/* ============================== js6 ============================== */
const js6 = {
  id: 'js6', level: 'advanced', icon: 'Timer',
  title: t('Async JavaScript', 'JavaScript غير المتزامنة'),
  desc: t('Understand the event loop, then handle asynchronous work with callbacks, timers, promises, Promise.all/allSettled/race/any, async/await with try/catch, fetch with JSON and AbortController.',
    'افهم حلقة الأحداث (event loop)، ثم تعامل مع العمل غير المتزامن بالاستدعاءات الراجعة والمؤقتات والوعود (promises) وPromise.all/allSettled/race/any وasync/await مع try/catch وfetch مع JSON وAbortController.'),
  lessons: [
    {
      id: 'js6-1', minutes: 9, title: t('The event loop', 'حلقة الأحداث (Event Loop)'),
      points: {
        en: [
          'JavaScript runs your code on a single main thread with one call stack: functions are pushed when called and popped when they return.',
          'Slow work (timers, network, file I/O) is handed to the host (browser or Node); when it finishes, a callback is queued instead of blocking the thread.',
          'There are two important queues: the task (macrotask) queue for setTimeout, setInterval, events and I/O, and the microtask queue for promise callbacks (then/catch/finally, await) and queueMicrotask.',
          'The loop: run the current task until the stack is empty → run ALL microtasks → the browser may render → take the next task.',
          'So promise callbacks always run before a setTimeout(..., 0) callback that was queued at the same time.',
          'A long synchronous loop blocks everything — clicks, rendering and timers — so split heavy work or move it to a Web Worker.',
        ],
        ar: [
          'تشغّل JavaScript شيفرتك على خيط رئيسي واحد بمكدس استدعاءات (call stack) واحد: تُدفع الدوال عند استدعائها وتُزال عند انتهائها.',
          'يُسلَّم العمل البطيء (المؤقتات والشبكة وقراءة الملفات) إلى بيئة التشغيل (المتصفح أو Node)، وعند انتهائه يُوضع استدعاء راجع في طابور بدل حجب الخيط.',
          'هناك طابوران مهمان: طابور المهام (macrotask) لـ setTimeout وsetInterval والأحداث والإدخال/الإخراج، وطابور المهام الدقيقة (microtask) لاستدعاءات الوعود (then/catch/finally وawait) وqueueMicrotask.',
          'تعمل الحلقة هكذا: نفّذ المهمة الحالية حتى يفرغ المكدس ← نفّذ كل المهام الدقيقة ← قد يرسم المتصفح الصفحة ← خذ المهمة التالية.',
          'لذلك تعمل استدعاءات الوعود دائمًا قبل استدعاء setTimeout(..., 0) الموضوع في الطابور في الوقت نفسه.',
          'الحلقة المتزامنة الطويلة تحجب كل شيء — النقرات والرسم والمؤقتات — لذا قسّم العمل الثقيل أو انقله إلى Web Worker.',
        ],
      },
      code: { lang: 'js', src: `console.log('1: sync start');

setTimeout(() => console.log('4: timeout (task)'), 0);

Promise.resolve().then(() => console.log('3: promise (microtask)'));

console.log('2: sync end');

// Output: 1, 2, 3, 4
// sync code → all microtasks → next task` },
      sources: [JI('event-loop', 'Event loop: microtasks and macrotasks'), NODE('asynchronous-work/event-loop-timers-and-nexttick', 'The Node.js Event Loop')],
    },
    {
      id: 'js6-2', minutes: 7, title: t('Callbacks and timers', 'الاستدعاءات الراجعة والمؤقتات'),
      points: {
        en: [
          'A callback is a function you pass to be called later, e.g. when a timer fires or an event happens.',
          'setTimeout(fn, ms) runs fn once after AT LEAST ms milliseconds (it can be later if the thread is busy); setInterval(fn, ms) repeats.',
          'Both return an id: clear them with clearTimeout(id) / clearInterval(id), for example when a component or page section is removed.',
          'Node\'s classic APIs use error-first callbacks: (err, data) => { if (err) ... }.',
          'Nesting callbacks inside callbacks ("callback hell") makes error handling and ordering hard — the main reason promises and async/await exist.',
        ],
        ar: [
          'الاستدعاء الراجع (callback) دالة تمررها لتُستدعى لاحقًا، مثلًا عند انطلاق مؤقت أو وقوع حدث.',
          'تشغّل setTimeout(fn, ms) الدالة مرة واحدة بعد ms ميلي ثانية على الأقل (وقد تتأخر إذا كان الخيط مشغولًا)، وتكرر setInterval(fn, ms) التنفيذ.',
          'تُرجع كلتاهما معرّفًا: أوقفهما بـ clearTimeout(id) / clearInterval(id)، مثلًا عند إزالة مكوّن أو قسم من الصفحة.',
          'تستخدم واجهات Node الكلاسيكية استدعاءات "الخطأ أولًا" (error-first): (err, data) => { if (err) ... }.',
          'تداخل الاستدعاءات داخل الاستدعاءات ("جحيم الاستدعاءات" callback hell) يصعّب معالجة الأخطاء والترتيب — وهذا السبب الرئيسي لوجود الوعود وasync/await.',
        ],
      },
      code: { lang: 'js', src: `// Countdown that stops itself
let seconds = 5;
const id = setInterval(() => {
  console.log(seconds);
  seconds -= 1;
  if (seconds === 0) {
    clearInterval(id);
    console.log('Bus departs!');
  }
}, 1000);

// Debounce: wait until the user stops typing for 300 ms
function debounce(fn, ms) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}
const onSearch = debounce((q) => console.log('search', q), 300);` },
      sources: [JI('callbacks', 'Introduction: callbacks'), JI('settimeout-setinterval', 'Scheduling: setTimeout and setInterval')],
    },
    {
      id: 'js6-3', minutes: 8, title: t('Promises', 'الوعود (Promises)'),
      points: {
        en: [
          'A Promise represents a future value; it is pending, then settles once as fulfilled (with a value) or rejected (with an error).',
          '.then(onFulfilled) runs on success, .catch(onRejected) handles errors, and .finally() runs either way (e.g. hide a spinner).',
          'then always returns a NEW promise, so you can chain steps; returning a value or another promise from then passes it to the next step.',
          'An error thrown anywhere in the chain skips to the nearest catch — always end a chain with catch (or use try/catch with await).',
          'Create promises with new Promise((resolve, reject) => ...) mostly to wrap callback APIs; Promise.withResolvers() (ES2024) returns { promise, resolve, reject } when you need them outside.',
        ],
        ar: [
          'يمثّل الوعد (Promise) قيمة مستقبلية؛ يكون معلّقًا (pending) ثم يستقر مرة واحدة إما محقَّقًا (fulfilled) بقيمة أو مرفوضًا (rejected) بخطأ.',
          'تعمل ‎.then(onFulfilled)‎ عند النجاح، وتعالج ‎.catch(onRejected)‎ الأخطاء، وتعمل ‎.finally()‎ في الحالتين (مثل إخفاء مؤشر التحميل).',
          'تُرجع then دائمًا وعدًا جديدًا، لذا يمكنك سلسلة الخطوات، وإرجاع قيمة أو وعد آخر من then يمرره إلى الخطوة التالية.',
          'الخطأ المرمي في أي مكان من السلسلة يقفز إلى أقرب catch — لذا أنهِ كل سلسلة بـ catch دائمًا (أو استخدم try/catch مع await).',
          'أنشئ الوعود بـ new Promise((resolve, reject) => ...) غالبًا لتغليف واجهات الاستدعاءات الراجعة، وتُرجع Promise.withResolvers() (ES2024) الكائن { promise, resolve, reject } عندما تحتاجها خارجه.',
        ],
      },
      code: { lang: 'js', src: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findSeat(tripId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (tripId < 0) reject(new Error('Unknown trip'));
      else resolve({ tripId, seat: '3A' });
    }, 200);
  });
}

findSeat(7)
  .then((booking) => {
    console.log('Booked', booking.seat);
    return wait(100).then(() => booking.tripId);  // chain another promise
  })
  .then((id) => console.log('Ticket for trip', id))
  .catch((err) => console.error('Failed:', err.message))
  .finally(() => console.log('Done'));` },
      sources: [MDN('Guide/Using_promises', 'Using promises'), JI('promise-basics', 'Promise')],
    },
    {
      id: 'js6-4', minutes: 7, title: t('Promise.all, allSettled, race and any', 'Promise.all وallSettled وrace وany'),
      points: {
        en: [
          'Promise.all([p1, p2]) runs in parallel and fulfills with an array of results in the SAME order — but rejects as soon as ANY promise rejects.',
          'Promise.allSettled waits for all and never rejects; each result is { status: "fulfilled", value } or { status: "rejected", reason } — ideal for dashboards with independent widgets.',
          'Promise.race settles with the FIRST promise to settle, whether it fulfills or rejects — often used for timeouts.',
          'Promise.any fulfills with the first SUCCESS and only rejects (with an AggregateError) if all of them fail — useful for mirrors/fallback servers.',
          'Start independent requests together and await them with Promise.all instead of awaiting one after another.',
        ],
        ar: [
          'تشغّل Promise.all([p1, p2]) الوعود بالتوازي وتتحقق بمصفوفة نتائج بالترتيب نفسه — لكنها تُرفض بمجرد رفض أي وعد.',
          'تنتظر Promise.allSettled الجميع ولا تُرفض أبدًا؛ وكل نتيجة إما { status: "fulfilled", value } أو { status: "rejected", reason } — مثالية للوحات التحكم ذات الأجزاء المستقلة.',
          'تستقر Promise.race بنتيجة أول وعد يستقر، سواء تحقق أو رُفض — وتُستخدم غالبًا للمهلات الزمنية.',
          'تتحقق Promise.any بأول نجاح، ولا تُرفض (بخطأ AggregateError) إلا إذا فشلت كلها — مفيدة للخوادم البديلة.',
          'ابدأ الطلبات المستقلة معًا وانتظرها بـ Promise.all بدل انتظارها واحدًا تلو الآخر.',
        ],
      },
      code: { lang: 'js', src: `const getUser = () => fetch('/api/me').then((r) => r.json());
const getTrips = () => fetch('/api/trips').then((r) => r.json());

// parallel — total time ≈ the slowest request
const [user, trips] = await Promise.all([getUser(), getTrips()]);

const results = await Promise.allSettled([getUser(), getTrips()]);
for (const r of results) {
  if (r.status === 'fulfilled') console.log(r.value);
  else console.warn(r.reason);
}

const timeout = (ms) => new Promise((_, reject) =>
  setTimeout(() => reject(new Error('Timeout')), ms));
const fastest = await Promise.race([getTrips(), timeout(3000)]);` },
      sources: [JI('promise-api', 'Promise API'), MDN('Reference/Global_Objects/Promise/allSettled', 'Promise.allSettled()')],
    },
    {
      id: 'js6-5', minutes: 8, title: t('async/await and try/catch', 'async/await وtry/catch'),
      points: {
        en: [
          'An async function always returns a promise; inside it, await pauses that function (not the whole thread) until a promise settles.',
          'await gives you the fulfilled value; a rejection is thrown as an exception, so handle it with try/catch/finally like synchronous code.',
          'Do not await independent work in sequence: const a = await x(); const b = await y(); takes the sum of both times — use Promise.all.',
          'Inside forEach, await does not wait for each item; use for...of for sequential steps or Promise.all(items.map(async ...)) for parallel ones.',
          'Top-level await works in ES modules; elsewhere, an unhandled rejection is reported as an error (and can crash a Node process), so always catch.',
        ],
        ar: [
          'تُرجع الدالة async وعدًا دائمًا، وداخلها يوقف await تلك الدالة (لا الخيط كله) حتى يستقر الوعد.',
          'يعطيك await القيمة المحققة، أما الرفض فيُرمى كاستثناء، لذا عالجه بـ try/catch/finally كالشيفرة المتزامنة.',
          'لا تنتظر الأعمال المستقلة بالتتابع: const a = await x(); const b = await y();‎ تستغرق مجموع الوقتين — استخدم Promise.all.',
          'داخل forEach لا ينتظر await كل عنصر؛ استخدم for...of للخطوات المتتابعة أو Promise.all(items.map(async ...)) للمتوازية.',
          'يعمل await في المستوى الأعلى داخل وحدات ES، وفي غير ذلك يُبلَّغ عن الرفض غير المعالج كخطأ (وقد يُسقط عملية Node)، لذا التقط الأخطاء دائمًا.',
        ],
      },
      code: { lang: 'js', src: `async function loadDashboard() {
  showSpinner();
  try {
    const [user, trips] = await Promise.all([getUser(), getTrips()]);
    render(user, trips);
  } catch (err) {
    showError(\`Could not load: \${err.message}\`);
  } finally {
    hideSpinner();
  }
}

// sequential on purpose: each step needs the previous one
async function bookAndPay(tripId) {
  const booking = await reserveSeat(tripId);
  const receipt = await pay(booking.id);
  return receipt;
}` },
      sources: [JI('async-await', 'Async/await'), MDN('Reference/Statements/async_function', 'async function')],
    },
    {
      id: 'js6-6', minutes: 9, title: t('fetch, JSON and AbortController', 'fetch وJSON وAbortController'),
      points: {
        en: [
          'fetch(url, options) returns a promise of a Response; it only rejects on network failure — a 404 or 500 still fulfills, so check response.ok or response.status.',
          'Read the body once with await res.json(), res.text() or res.blob().',
          'For POST/PUT send method, headers ({ "Content-Type": "application/json" }) and body: JSON.stringify(data).',
          'AbortController cancels requests: pass controller.signal to fetch and call controller.abort(); the fetch rejects with an AbortError you can ignore.',
          'AbortSignal.timeout(5000) creates a signal that aborts automatically — an easy request timeout.',
          'Cancel stale requests (e.g. a previous search) so old responses cannot overwrite newer results.',
        ],
        ar: [
          'تُرجع fetch(url, options) وعدًا بكائن Response، ولا تُرفض إلا عند فشل الشبكة — فالخطأ 404 أو 500 يُعدّ تحققًا، لذا افحص response.ok أو response.status.',
          'اقرأ الجسم مرة واحدة بـ await res.json() أو res.text() أو res.blob().',
          'لطلبات POST/PUT أرسل method وheaders ({ "Content-Type": "application/json" }) وbody: JSON.stringify(data).',
          'يلغي AbortController الطلبات: مرّر controller.signal إلى fetch واستدعِ controller.abort()، فتُرفض fetch بخطأ AbortError يمكنك تجاهله.',
          'تُنشئ AbortSignal.timeout(5000) إشارة تُلغي تلقائيًا — وهي مهلة زمنية سهلة للطلب.',
          'ألغِ الطلبات القديمة (مثل بحث سابق) حتى لا تكتب الاستجابات القديمة فوق النتائج الأحدث.',
        ],
      },
      code: { lang: 'js', src: `async function getJSON(url, options = {}) {
  const res = await fetch(url, { signal: AbortSignal.timeout(5000), ...options });
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}

async function createBooking(data) {
  return getJSON('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

let controller;
async function search(q) {
  controller?.abort();                 // cancel the previous search
  controller = new AbortController();
  try {
    const res = await fetch(\`/api/trips?q=\${encodeURIComponent(q)}\`, { signal: controller.signal });
    return await res.json();
  } catch (err) {
    if (err.name !== 'AbortError') throw err;
  }
}` },
      sources: [API('Fetch_API/Using_Fetch', 'Using the Fetch API'), API('AbortController', 'AbortController')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What is printed? console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C")); console.log("D");', 'ماذا يُطبع؟ console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C")); console.log("D");'),
      options: ['A B C D', 'A D B C', 'A D C B', 'A C D B'], answer: 2,
      why: t('Synchronous code first (A, D), then microtasks (C), then the next task from the timer queue (B).', 'الشيفرة المتزامنة أولًا (A وD)، ثم المهام الدقيقة (C)، ثم المهمة التالية من طابور المؤقتات (B).') },
    { type: 'tf', q: t('fetch() rejects its promise when the server answers 404 Not Found.', 'ترفض fetch() وعدها عندما يجيب الخادم بـ 404 Not Found.'), answer: false,
      why: t('fetch only rejects on network errors or aborts; check res.ok for HTTP errors.', 'لا تُرفض fetch إلا عند أخطاء الشبكة أو الإلغاء؛ افحص res.ok لأخطاء HTTP.') },
    { type: 'fill', q: t('Read the JSON body inside an async function.', 'اقرأ جسم JSON داخل دالة async.'),
      template: 'const data = ___ res.json();',
      options: ['await', 'async', 'yield', 'then'], answer: 0,
      why: t('res.json() returns a promise; await unwraps its value.', 'تُرجع res.json() وعدًا، ويستخرج await قيمته.') },
    { type: 'order', q: t('Order the steps to safely load JSON with fetch.', 'رتّب خطوات تحميل JSON بأمان باستخدام fetch.'),
      items: ['const res = await fetch(url)', 'if (!res.ok) throw new Error(res.status)', 'const data = await res.json()', 'render(data)'],
      why: t('Request, check the HTTP status, parse the body, then use the data.', 'أرسل الطلب، وافحص حالة HTTP، وحلّل الجسم، ثم استخدم البيانات.') },
    { type: 'bug', q: t('Which line causes "res.json is not a function"?', 'أي سطر يسبب الخطأ "res.json is not a function"؟'),
      lines: ['async function loadTrips() {', '  const res = fetch("/api/trips");', '  const data = await res.json();', '  return data;', '}'], answer: 1,
      why: t('fetch returns a promise; without await, res is a Promise, not a Response.', 'تُرجع fetch وعدًا، وبدون await تكون res كائن Promise لا Response.') },
    { type: 'mcq', q: t('Which combinator waits for every promise and never rejects?', 'أي دالة تجميع تنتظر كل الوعود ولا تُرفض أبدًا؟'),
      options: ['Promise.allSettled', 'Promise.all', 'Promise.race', 'Promise.any'], answer: 0,
      why: t('allSettled reports each outcome as fulfilled or rejected.', 'تُبلغ allSettled عن نتيجة كل وعد بأنها محققة أو مرفوضة.') },
    { type: 'tf', q: t('await inside an async function blocks the whole browser tab until the promise settles.', 'يحجب await داخل دالة async تبويب المتصفح كله حتى يستقر الوعد.'), answer: false,
      why: t('Only that async function is paused; the event loop keeps handling other tasks.', 'تتوقف تلك الدالة غير المتزامنة فقط، وتستمر حلقة الأحداث في معالجة المهام الأخرى.') },
    { type: 'mcq', q: t('You query 3 mirror servers and want the first SUCCESSFUL response, ignoring failures. Use…', 'تستعلم من 3 خوادم بديلة وتريد أول استجابة ناجحة متجاهلًا الإخفاقات. استخدم…'),
      options: ['Promise.race', 'Promise.all', 'Promise.allSettled', 'Promise.any'], answer: 3,
      why: t('Promise.any fulfills with the first success; race could settle with the first failure.', 'تتحقق Promise.any بأول نجاح، بينما قد تستقر race بأول فشل.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a "City weather & trips" page using a free public JSON API (or a local JSON file served by Vite): a search box with 300 ms debounce, AbortController to cancel stale searches, a 5-second timeout, loading / error / empty states, and a dashboard that loads 3 independent sections with Promise.allSettled so one failing section does not break the others.',
      'ابنِ صفحة "طقس المدينة والرحلات" باستخدام واجهة JSON عامة مجانية (أو ملف JSON محلي يقدمه Vite): صندوق بحث مع تأخير (debounce) ‏300 ميلي ثانية، وAbortController لإلغاء عمليات البحث القديمة، ومهلة 5 ثوانٍ، وحالات التحميل/الخطأ/النتيجة الفارغة، ولوحة تحمّل 3 أقسام مستقلة بـ Promise.allSettled حتى لا يُفسد فشل قسم الأقسام الأخرى.'),
    checklist: t(['Every fetch checks res.ok before parsing', 'async/await with try/catch/finally (spinner hidden in finally)', 'Previous requests are aborted and AbortError is ignored', 'Independent requests run in parallel', 'Debounce uses setTimeout/clearTimeout correctly', 'User input in URLs uses encodeURIComponent'],
      ['كل fetch تفحص res.ok قبل التحليل', 'async/await مع try/catch/finally (يُخفى مؤشر التحميل في finally)', 'تُلغى الطلبات السابقة ويُتجاهل AbortError', 'تعمل الطلبات المستقلة بالتوازي', 'يستخدم التأخير setTimeout/clearTimeout بشكل صحيح', 'تستخدم مدخلات المستخدم في الروابط encodeURIComponent']),
    xp: 50,
  },
};

/* ============================== js7 ============================== */
const js7 = {
  id: 'js7', level: 'pro', icon: 'FileType',
  title: t('TypeScript Basics', 'أساسيات TypeScript'),
  desc: t('Add static types to JavaScript: why TypeScript, tsc and a strict tsconfig, annotations and inference, arrays and tuples, object types, interfaces vs type aliases, unions and literals, narrowing, typed functions, any vs unknown, and enum alternatives.',
    'أضف أنواعًا ثابتة إلى JavaScript: لماذا TypeScript، وtsc وملف tsconfig صارم، والتوصيفات والاستنتاج، والمصفوفات والصفوف (tuples)، وأنواع الكائنات، والواجهات مقابل الأسماء المستعارة للأنواع، والاتحادات والأنواع الحرفية، والتضييق، والدوال المنوَّعة، وany مقابل unknown، وبدائل enum.'),
  lessons: [
    {
      id: 'js7-1', minutes: 8, title: t('Why TypeScript, tsc and tsconfig', 'لماذا TypeScript وtsc وtsconfig'),
      points: {
        en: [
          'TypeScript is JavaScript plus a static type system: the compiler checks your code BEFORE it runs, catching typos, wrong arguments and null mistakes, and powering editor autocomplete.',
          'Types are erased at build time — the output is plain JavaScript, so types never exist at runtime and cannot validate data coming from users or APIs on their own.',
          'Install it per project (npm i -D typescript) and create a config with npx tsc --init; npx tsc compiles, and npx tsc --noEmit only type-checks (common when Vite or another tool does the bundling).',
          'Keep "strict": true — it enables strictNullChecks, noImplicitAny and more; recent TypeScript versions turn strict on by default and the generated tsconfig also includes extra checks like noUncheckedIndexedAccess.',
          'Important options: target (JS version to emit), module/moduleResolution (how imports work), outDir/rootDir, and lib (which built-in APIs exist, e.g. "DOM").',
          'TypeScript 7 (2026) ships a native compiler that is many times faster; the language and tsconfig you learn here work the same across modern versions.',
        ],
        ar: [
          'TypeScript هي JavaScript مع نظام أنواع ثابت: يفحص المترجم شيفرتك قبل تشغيلها، فيكتشف الأخطاء الإملائية والوسائط الخاطئة وأخطاء null، ويدعم الإكمال التلقائي في المحرر.',
          'تُمحى الأنواع وقت البناء — والناتج JavaScript عادية، لذا لا توجد الأنواع وقت التشغيل ولا يمكنها وحدها التحقق من البيانات القادمة من المستخدمين أو الواجهات البرمجية.',
          'ثبّتها لكل مشروع (npm i -D typescript) وأنشئ ملف الإعداد بـ npx tsc --init؛ وتترجم npx tsc الشيفرة، بينما تفحص npx tsc --noEmit الأنواع فقط (وهو الشائع عندما يتولى Vite أو أداة أخرى التجميع).',
          'أبقِ "strict": true — فهو يفعّل strictNullChecks وnoImplicitAny وغيرهما؛ وتفعّل إصدارات TypeScript الحديثة الوضع الصارم افتراضيًا، ويتضمن tsconfig المولَّد فحوصًا إضافية مثل noUncheckedIndexedAccess.',
          'خيارات مهمة: target (نسخة JS الناتجة)، وmodule/moduleResolution (طريقة عمل الاستيراد)، وoutDir/rootDir، وlib (الواجهات المدمجة المتاحة مثل "DOM").',
          'يأتي TypeScript 7 (‏2026) بمترجم أصلي (native) أسرع بعدة مرات، واللغة وإعدادات tsconfig التي تتعلمها هنا تعمل بالطريقة نفسها عبر الإصدارات الحديثة.',
        ],
      },
      code: { lang: 'ts', src: `// Terminal:
//   npm i -D typescript
//   npx tsc --init        → creates tsconfig.json (strict: true)
//   npx tsc --noEmit      → type-check only

// tsconfig.json (typical app checked by tsc, bundled by Vite)
// {
//   "compilerOptions": {
//     "target": "ES2022",
//     "module": "ESNext",
//     "moduleResolution": "bundler",
//     "lib": ["ES2023", "DOM"],
//     "strict": true,
//     "noEmit": true
//   },
//   "include": ["src"]
// }

function total(prices: number[]): number {
  return prices.reduce((sum, p) => sum + p, 0);
}
// total('25000');   // Error: Argument of type 'string' is not assignable to parameter of type 'number[]'.` },
      sources: [TS('typescript-in-5-minutes.html', 'TypeScript for JavaScript Programmers'), { label: 'TSConfig Reference — strict', url: 'https://www.typescriptlang.org/tsconfig/#strict' }],
    },
    {
      id: 'js7-2', minutes: 7, title: t('Annotations, inference, arrays and tuples', 'التوصيفات والاستنتاج والمصفوفات والصفوف'),
      points: {
        en: [
          'Annotate with a colon: let city: string; function fare(km: number): number. The primitive types are string, number, boolean, bigint, symbol, null and undefined.',
          'TypeScript infers types from values (const n = 5 is number; let names = ["Ali"] is string[]), so annotate function parameters and public APIs, and let inference handle local variables.',
          'const narrows to literal types: const mode = "dark" has the type "dark", while let mode = "dark" has type string.',
          'Arrays are written number[] or Array<number>; readonly string[] prevents push and other mutations.',
          'Tuples are fixed-length arrays with a type per position: [number, number] for coordinates, or labeled [lat: number, lng: number].',
        ],
        ar: [
          'وصّف النوع بنقطتين: let city: string وfunction fare(km: number): number. والأنواع الأولية هي string وnumber وboolean وbigint وsymbol وnull وundefined.',
          'تستنتج TypeScript الأنواع من القيم (const n = 5 من نوع number، وlet names = ["Ali"] من نوع string[])، لذا وصّف معاملات الدوال والواجهات العامة، ودع الاستنتاج يتولى المتغيرات المحلية.',
          'تضيّق const النوع إلى نوع حرفي: const mode = "dark" نوعها "dark"، بينما let mode = "dark" نوعها string.',
          'تُكتب المصفوفات number[] أو Array<number>، وتمنع readonly string[] الدالة push وغيرها من التعديلات.',
          'الصفوف (tuples) مصفوفات ثابتة الطول لكل موقع فيها نوع: [number, number] للإحداثيات، أو مع تسميات [lat: number, lng: number].',
        ],
      },
      code: { lang: 'ts', src: `let city: string = 'Baghdad';     // explicit (not needed here)
const seats = 4;                   // inferred: 4 (literal type)
let price = 25000;                 // inferred: number

const cities: string[] = ['Erbil', 'Basra'];
const frozen: readonly string[] = cities;
// frozen.push('Najaf');           // Error: Property 'push' does not exist on type 'readonly string[]'.

type LatLng = [lat: number, lng: number];
const baghdad: LatLng = [33.31, 44.36];
const [lat, lng] = baghdad;        // both number

function fare(km: number, perKm = 250): number {   // perKm inferred as number
  return km * perKm;
}` },
      sources: [TS('2/everyday-types.html', 'Everyday Types'), TS('2/objects.html', 'Object Types')],
    },
    {
      id: 'js7-3', minutes: 8, title: t('Object types: interfaces vs type aliases', 'أنواع الكائنات: الواجهات مقابل الأسماء المستعارة'),
      points: {
        en: [
          'Describe object shapes with an interface (interface Trip { id: number; to: string }) or a type alias (type Trip = { id: number; to: string }).',
          'Mark properties optional with ? (note?: string) and immutable with readonly (readonly id: number).',
          'interface supports extends and declaration merging (two interfaces with the same name combine); type aliases can name ANY type — unions, tuples, primitives, functions.',
          'Combine type aliases with intersections (A & B); a common rule of thumb is to use interface for object shapes and type for unions and everything else — be consistent in your project.',
          'TypeScript is structural: any object with the required properties fits the type, no matter how it was created.',
          'Index signatures ({ [city: string]: number }) or Record<string, number> describe dictionary-like objects.',
        ],
        ar: [
          'صِف أشكال الكائنات بواجهة (interface Trip { id: number; to: string }) أو باسم مستعار للنوع (type Trip = { id: number; to: string }).',
          'اجعل الخصائص اختيارية بـ ? (note?: string) وغير قابلة للتغيير بـ readonly (readonly id: number).',
          'تدعم interface الوراثة extends ودمج التصريحات (واجهتان بالاسم نفسه تندمجان)، أما الأسماء المستعارة type فيمكنها تسمية أي نوع — الاتحادات والصفوف والأنواع الأولية والدوال.',
          'اجمع الأسماء المستعارة بالتقاطع (A & B)، والقاعدة الشائعة: استخدم interface لأشكال الكائنات وtype للاتحادات وكل ما عداها — والتزم بأسلوب واحد في مشروعك.',
          'نظام أنواع TypeScript بنيوي (structural): أي كائن يملك الخصائص المطلوبة يناسب النوع، بغض النظر عن طريقة إنشائه.',
          'تصف تواقيع الفهرسة ({ [city: string]: number }) أو Record<string, number> الكائنات الشبيهة بالقواميس.',
        ],
      },
      code: { lang: 'ts', src: `interface Trip {
  readonly id: number;
  from: string;
  to: string;
  price: number;
  note?: string;              // optional
}

interface VipTrip extends Trip {
  lounge: boolean;
}

type ID = number | string;     // only a type alias can do this
type Timestamps = { createdAt: Date };
type SavedTrip = Trip & Timestamps;

const t1: VipTrip = { id: 1, from: 'Baghdad', to: 'Erbil', price: 40000, lounge: true };
// t1.id = 2;                  // Error: Cannot assign to 'id' because it is a read-only property.

const visits: Record<string, number> = { Erbil: 3, Basra: 1 };` },
      sources: [TS('2/objects.html', 'Object Types'), TS('2/everyday-types.html', 'Everyday Types — Differences Between Type Aliases and Interfaces')],
    },
    {
      id: 'js7-4', minutes: 9, title: t('Unions, literal types and narrowing', 'الاتحادات والأنواع الحرفية والتضييق'),
      points: {
        en: [
          'A union type allows one of several types: string | number; literal unions model fixed options: type Status = "pending" | "paid" | "cancelled".',
          'You can only use members common to all union types until you NARROW: inside if (typeof x === "string") TypeScript knows x is a string.',
          'Narrowing tools: typeof for primitives, Array.isArray, instanceof for classes, the in operator ("lounge" in trip), equality checks and truthiness checks (if (user)).',
          'Discriminated unions give each variant a common literal field (kind: "card" | "cash"); switching on that field narrows to the exact variant.',
          'For exhaustive checks, assign the remaining value to never in the default branch: adding a new variant then causes a compile error until you handle it.',
        ],
        ar: [
          'يسمح نوع الاتحاد (union) بأحد عدة أنواع: string | number، وتمثّل الاتحادات الحرفية الخيارات الثابتة: type Status = "pending" | "paid" | "cancelled".',
          'لا يمكنك إلا استخدام الأعضاء المشتركة بين كل أنواع الاتحاد حتى تضيّق (NARROW) النوع: داخل if (typeof x === "string") تعرف TypeScript أن x نص.',
          'أدوات التضييق: typeof للأنواع الأولية، وArray.isArray، وinstanceof للأصناف، والمعامل in ("lounge" in trip)، وفحوص المساواة والصدق (if (user)).',
          'تعطي الاتحادات المميَّزة (discriminated unions) كل شكل حقلًا حرفيًا مشتركًا (kind: "card" | "cash")، والتفرع على هذا الحقل يضيّق إلى الشكل المحدد.',
          'للفحص الشامل أسند القيمة المتبقية إلى never في الفرع default: فإضافة شكل جديد تسبب خطأ ترجمة حتى تعالجه.',
        ],
      },
      code: { lang: 'ts', src: `type Payment =
  | { kind: 'card'; last4: string }
  | { kind: 'cash' }
  | { kind: 'wallet'; provider: 'ZainCash' | 'FIB' };

function describe(p: Payment): string {
  switch (p.kind) {
    case 'card':   return \`Card •••• \${p.last4}\`;   // p is the card variant
    case 'cash':   return 'Cash on arrival';
    case 'wallet': return \`Wallet: \${p.provider}\`;
    default: {
      const unreachable: never = p;                   // exhaustive check
      return unreachable;
    }
  }
}

function len(x: string | string[] | number): number {
  if (typeof x === 'number') return String(x).length;
  return x.length;                                    // string | string[]
}` },
      sources: [TS('2/narrowing.html', 'Narrowing'), TS('2/everyday-types.html', 'Everyday Types — Union Types')],
    },
    {
      id: 'js7-5', minutes: 8, title: t('Functions, any and unknown', 'الدوال وany وunknown'),
      points: {
        en: [
          'Type parameters and (optionally) the return type: function book(tripId: number, seats = 1): Booking; optional parameters use ? and must come after required ones.',
          'void means a function returns nothing useful; function types are written (msg: string) => void.',
          'any turns type checking OFF for that value — anything is allowed and errors spread silently; avoid it (strict mode reports implicit any).',
          'unknown is the safe "I do not know yet" type: you must narrow it (typeof, in, a validator) before using it — perfect for JSON.parse results, API data and catch errors.',
          'In strict mode, catch (err) gives err the type unknown, so check err instanceof Error before reading err.message.',
          'Avoid the non-null assertion (value!) and type assertions (as Trip) unless you truly know more than the compiler — they silence errors instead of fixing them.',
        ],
        ar: [
          'حدّد أنواع المعاملات و(اختياريًا) نوع الإرجاع: function book(tripId: number, seats = 1): Booking، وتستخدم المعاملات الاختيارية ? ويجب أن تأتي بعد الإلزامية.',
          'تعني void أن الدالة لا تُرجع شيئًا مفيدًا، وتُكتب أنواع الدوال هكذا: (msg: string) => void.',
          'يُطفئ any فحص الأنواع لتلك القيمة — فيُسمح بكل شيء وتنتشر الأخطاء بصمت؛ تجنّبه (ويبلّغ الوضع الصارم عن any الضمني).',
          'unknown هو النوع الآمن لـ "لا أعرف بعد": يجب أن تضيّقه (typeof أو in أو دالة تحقق) قبل استخدامه — وهو مثالي لنتائج JSON.parse وبيانات الواجهات وأخطاء catch.',
          'في الوضع الصارم يكون نوع err في catch (err) هو unknown، لذا افحص err instanceof Error قبل قراءة err.message.',
          'تجنّب تأكيد عدم الفراغ (value!) وتأكيدات النوع (as Trip) إلا إذا كنت تعرف فعلًا أكثر من المترجم — فهي تُسكت الأخطاء بدل إصلاحها.',
        ],
      },
      code: { lang: 'ts', src: `type Logger = (msg: string) => void;

function greet(name: string, title?: string): string {
  return title ? \`\${title} \${name}\` : name;
}

const log: Logger = (msg) => console.log(msg);

function parseSeats(json: string): number {
  const data: unknown = JSON.parse(json);
  if (typeof data === 'object' && data !== null && 'seats' in data && typeof data.seats === 'number') {
    return data.seats;           // narrowed safely
  }
  throw new Error('Invalid data');
}

try {
  parseSeats('{"seats": "two"}');
} catch (err) {                  // err: unknown
  log(err instanceof Error ? err.message : String(err));
}` },
      sources: [TS('2/functions.html', 'More on Functions'), TS('2/narrowing.html', 'Narrowing')],
    },
    {
      id: 'js7-6', minutes: 6, title: t('Enums vs union alternatives', 'enum مقابل بدائل الاتحاد'),
      points: {
        en: [
          'enum Direction { Up, Down } is one of the few TypeScript features that generates runtime JavaScript code (an object), unlike normal types which are erased.',
          'Numeric enums create reverse mappings (Direction[0] is "Up") and show up as bare numbers in logs and JSON; string enums (Status.Paid = "PAID") are clearer when you do use enums.',
          'Many teams prefer string literal unions (type Status = "pending" | "paid") — zero runtime cost, readable values in JSON and great autocomplete.',
          'When you also need the values at runtime (e.g. for a <select>), use a const object with as const and derive the union: type Status = typeof STATUS[keyof typeof STATUS].',
          'Tools that only strip types (Node\'s built-in TypeScript support, the erasableSyntaxOnly option) do not support enums, which is another reason to prefer unions.',
        ],
        ar: [
          'enum Direction { Up, Down } من الميزات القليلة في TypeScript التي تولّد شيفرة JavaScript وقت التشغيل (كائنًا)، بخلاف الأنواع العادية التي تُمحى.',
          'تُنشئ التعدادات الرقمية ربطًا عكسيًا (Direction[0] يساوي "Up") وتظهر كأرقام مجردة في السجلات وJSON، والتعدادات النصية (Status.Paid = "PAID") أوضح إذا كنت ستستخدم enum.',
          'تفضّل فرق كثيرة اتحادات النصوص الحرفية (type Status = "pending" | "paid") — بلا تكلفة وقت التشغيل، وقيم مقروءة في JSON، وإكمال تلقائي ممتاز.',
          'عندما تحتاج القيم وقت التشغيل أيضًا (مثلًا لقائمة <select>) استخدم كائنًا ثابتًا مع as const واشتق الاتحاد: type Status = typeof STATUS[keyof typeof STATUS].',
          'الأدوات التي تكتفي بنزع الأنواع (دعم TypeScript المدمج في Node، والخيار erasableSyntaxOnly) لا تدعم enum، وهذا سبب آخر لتفضيل الاتحادات.',
        ],
      },
      code: { lang: 'ts', src: `// 1) enum — generates a runtime object
enum OrderStatus { Pending = 'PENDING', Paid = 'PAID' }

// 2) literal union — types only, erased at build time
type Status = 'pending' | 'paid' | 'cancelled';

// 3) const object + derived union — runtime values AND a type
const STATUS = {
  Pending: 'pending',
  Paid: 'paid',
  Cancelled: 'cancelled',
} as const;
type StatusValue = typeof STATUS[keyof typeof STATUS]; // 'pending' | 'paid' | 'cancelled'

function setStatus(s: StatusValue) { console.log(s); }
setStatus(STATUS.Paid);
setStatus('cancelled');
// setStatus('done');   // Error: not assignable to type StatusValue
const options = Object.values(STATUS);   // for a <select>` },
      sources: [TS('enums.html', 'Enums'), NODE('typescript/run-natively', 'Running TypeScript Natively')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which type should the result of JSON.parse(userInput) get so that TypeScript forces you to check it before use?', 'أي نوع يجب أن تأخذه نتيجة JSON.parse(userInput) لكي تجبرك TypeScript على فحصها قبل الاستخدام؟'),
      options: ['any', 'object', 'never', 'unknown'], answer: 3,
      why: t('unknown must be narrowed before use; any disables checking entirely.', 'يجب تضييق unknown قبل استخدامه، أما any فيعطّل الفحص تمامًا.') },
    { type: 'tf', q: t('TypeScript interfaces are available at runtime, so you can check if (obj instanceof Trip) where Trip is an interface.', 'الواجهات في TypeScript متاحة وقت التشغيل، لذا يمكنك فحص if (obj instanceof Trip) حيث Trip واجهة.'), answer: false,
      why: t('Types and interfaces are erased at compile time; instanceof only works with classes (runtime values).', 'تُمحى الأنواع والواجهات وقت الترجمة، ولا تعمل instanceof إلا مع الأصناف (قيم وقت التشغيل).') },
    { type: 'fill', q: t('Make the title parameter optional.', 'اجعل المعامل title اختياريًا.'),
      template: 'function greet(name: string, title___: string) {}',
      options: ['?', '!', '*', '&'], answer: 0,
      why: t('A ? after the parameter name makes it optional (its type becomes string | undefined).', 'تجعل ? بعد اسم المعامل المعاملَ اختياريًا (ويصبح نوعه string | undefined).') },
    { type: 'order', q: t('Order the steps to add TypeScript to an existing project.', 'رتّب خطوات إضافة TypeScript إلى مشروع موجود.'),
      items: ['npm i -D typescript', 'npx tsc --init', 'Keep "strict": true in tsconfig.json', 'Rename a file from .js to .ts and fix the errors', 'Run npx tsc --noEmit in CI'],
      why: t('Install, create the config, keep strict on, migrate files gradually, then enforce type checks automatically.', 'ثبّت، وأنشئ ملف الإعداد، وأبقِ الوضع الصارم، وانقل الملفات تدريجيًا، ثم افرض فحص الأنواع تلقائيًا.') },
    { type: 'bug', q: t('Which line does TypeScript reject?', 'أي سطر ترفضه TypeScript؟'),
      lines: ['function size(x: string | number): number {', '  return x.length;', '}', 'size("Basra");'], answer: 1,
      why: t('length does not exist on number. Narrow first: if (typeof x === "number") return String(x).length.', 'الخاصية length غير موجودة في number؛ ضيّق النوع أولًا: if (typeof x === "number") return String(x).length.') },
    { type: 'mcq', q: t('Which can ONLY be done with a type alias, not an interface?', 'ما الذي لا يمكن فعله إلا باسم مستعار للنوع (type) لا بواجهة؟'),
      options: ['Describe an object shape', 'Name a union like "card" | "cash"', 'Use optional properties', 'Extend another shape'], answer: 1,
      why: t('Interfaces describe object shapes; unions (and tuples, primitives) need a type alias.', 'تصف الواجهات أشكال الكائنات، أما الاتحادات (والصفوف والأنواع الأولية) فتحتاج type.') },
    { type: 'mcq', q: t('In a discriminated union, how does TypeScript know which variant you have?', 'في الاتحاد المميَّز، كيف تعرف TypeScript أي شكل لديك؟'),
      options: t(['By checking a shared literal field such as kind', 'By the order of the variants', 'It checks at runtime automatically', 'By using any'],
        ['بفحص حقل حرفي مشترك مثل kind', 'بترتيب الأشكال', 'تفحص تلقائيًا وقت التشغيل', 'باستخدام any']), answer: 0,
      why: t('Comparing the discriminant (p.kind === "card") narrows the union to that variant.', 'مقارنة الحقل المميِّز (p.kind === "card") تضيّق الاتحاد إلى ذلك الشكل.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Convert your JavaScript wallet or shopping-list project to TypeScript with "strict": true: model the domain with interfaces and literal unions (e.g. Transaction as a discriminated union of deposit / withdraw / transfer), type every function, parse localStorage or API data as unknown and narrow it, and make tsc --noEmit pass with zero errors and no any.',
      'حوّل مشروع المحفظة أو قائمة التسوق المكتوب بـ JavaScript إلى TypeScript مع "strict": true: صمّم النطاق بالواجهات والاتحادات الحرفية (مثل Transaction كاتحاد مميَّز من deposit / withdraw / transfer)، ونوِّع كل الدوال، وحلّل بيانات localStorage أو الواجهة كـ unknown ثم ضيّقها، واجعل tsc --noEmit تمر دون أي خطأ ودون any.'),
    checklist: t(['tsconfig has "strict": true and tsc --noEmit passes', 'No explicit any and no unnecessary "as" assertions', 'A discriminated union with an exhaustive never check', 'External data starts as unknown and is narrowed', 'Literal unions or as const objects instead of magic strings', 'catch blocks check err instanceof Error'],
      ['في tsconfig الخيار "strict": true وتمر tsc --noEmit', 'لا any صريح ولا تأكيدات "as" غير ضرورية', 'اتحاد مميَّز مع فحص شامل بـ never', 'تبدأ البيانات الخارجية بنوع unknown ثم تُضيَّق', 'اتحادات حرفية أو كائنات as const بدل النصوص السحرية', 'تفحص كتل catch الشرط err instanceof Error']),
    xp: 50,
  },
};

/* ============================== js8 ============================== */
const js8 = {
  id: 'js8', level: 'pro', icon: 'ShieldCheck',
  title: t('Advanced TypeScript', 'TypeScript المتقدمة'),
  desc: t('Build reusable, precise types: generics and constraints, keyof/typeof/indexed access, utility types, mapped, conditional and template literal types, satisfies, type guards, declaration files, TypeScript with Vite and Node, and best practices.',
    'ابنِ أنواعًا دقيقة قابلة لإعادة الاستخدام: الأنواع العامة (generics) والقيود، وkeyof/typeof والوصول المفهرس، والأنواع المساعدة، والأنواع المعيّنة والشرطية وأنواع القوالب النصية، وsatisfies، وحُرّاس الأنواع، وملفات التصريح، وTypeScript مع Vite وNode، وأفضل الممارسات.'),
  lessons: [
    {
      id: 'js8-1', minutes: 9, title: t('Generics and constraints', 'الأنواع العامة والقيود'),
      points: {
        en: [
          'Generics are type parameters: function first<T>(items: T[]): T | undefined keeps the link between input and output types instead of falling back to any.',
          'TypeScript usually infers the type argument from the call (first(["a"]) gives string | undefined); pass it explicitly only when it cannot be inferred: useState<User | null>(null).',
          'Constraints limit what T can be: <T extends { length: number }> lets you use .length inside the function safely.',
          'K extends keyof T ties one parameter to the keys of another: getProp(obj, key) then returns exactly T[K].',
          'Interfaces, type aliases and classes can be generic too (ApiResponse<T>, Result<T, E = Error>), and type parameters can have defaults.',
          'Keep generics purposeful: if a type parameter appears only once, you probably do not need it.',
        ],
        ar: [
          'الأنواع العامة (generics) معاملات أنواع: function first<T>(items: T[]): T | undefined تحافظ على الصلة بين نوع المدخل والمخرج بدل اللجوء إلى any.',
          'تستنتج TypeScript غالبًا وسيط النوع من الاستدعاء (first(["a"]) تعطي string | undefined)، ومرّره صراحة فقط عندما يتعذر استنتاجه: useState<User | null>(null).',
          'تحدّ القيود (constraints) مما يمكن أن يكونه T: ‏<T extends { length: number }> تتيح لك استخدام ‎.length داخل الدالة بأمان.',
          'تربط K extends keyof T معاملًا بمفاتيح معامل آخر: فتُرجع getProp(obj, key) بالضبط النوع T[K].',
          'يمكن أن تكون الواجهات والأسماء المستعارة والأصناف عامة أيضًا (ApiResponse<T> وResult<T, E = Error>)، ويمكن أن تكون لمعاملات الأنواع قيم افتراضية.',
          'اجعل الأنواع العامة هادفة: إذا ظهر معامل النوع مرة واحدة فقط فغالبًا لا تحتاجه.',
        ],
      },
      code: { lang: 'ts', src: `function first<T>(items: T[]): T | undefined {
  return items[0];
}
const c = first(['Erbil', 'Basra']);       // string | undefined

function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}
longest('tea', 'coffee');                  // OK: strings have length
// longest(10, 20);                        // Error: number has no 'length'

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const trip = { id: 1, to: 'Najaf', price: 15000 };
const p = getProp(trip, 'price');          // number
// getProp(trip, 'cost');                  // Error: '"cost"' is not assignable to '"id" | "to" | "price"'

interface ApiResponse<T> { data: T; error: string | null }
type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };` },
      sources: [TS('2/generics.html', 'Generics'), TS('2/types-from-types.html', 'Creating Types from Types')],
    },
    {
      id: 'js8-2', minutes: 7, title: t('keyof, typeof and indexed access', 'keyof وtypeof والوصول المفهرس'),
      points: {
        en: [
          'keyof T produces a union of T\'s property names: keyof { id: number; to: string } is "id" | "to".',
          'In a type position, typeof value captures the type of an existing JavaScript value — great for config objects and functions: type Config = typeof config.',
          'Indexed access types read a property\'s type: Trip["price"] is number, and Trip["from" | "to"] is the union of both property types.',
          'For arrays use [number]: typeof cities[number] gives the element type, and with as const it becomes a union of the literal values.',
          'Deriving types from a single source of truth (the data or one main interface) keeps types in sync when the code changes.',
        ],
        ar: [
          'ينتج keyof T اتحادًا من أسماء خصائص T: ‏keyof { id: number; to: string } يساوي "id" | "to".',
          'في موضع النوع، يلتقط typeof value نوع قيمة JavaScript موجودة — وهو ممتاز لكائنات الإعداد والدوال: type Config = typeof config.',
          'تقرأ أنواع الوصول المفهرس (indexed access) نوع خاصية: Trip["price"] هو number، وTrip["from" | "to"] اتحاد نوعي الخاصيتين.',
          'للمصفوفات استخدم [number]: تعطي typeof cities[number] نوع العنصر، ومع as const يصبح اتحادًا من القيم الحرفية.',
          'اشتقاق الأنواع من مصدر حقيقة واحد (البيانات أو واجهة رئيسية واحدة) يُبقي الأنواع متزامنة عند تغيّر الشيفرة.',
        ],
      },
      code: { lang: 'ts', src: `const config = { apiUrl: 'https://api.example.com', retries: 3, darkMode: false };
type Config = typeof config;           // { apiUrl: string; retries: number; darkMode: boolean }
type ConfigKey = keyof Config;         // "apiUrl" | "retries" | "darkMode"

interface Trip { id: number; from: string; to: string; price: number }
type Price = Trip['price'];            // number
type Place = Trip['from' | 'to'];      // string

const CITIES = ['Baghdad', 'Erbil', 'Basra'] as const;
type City = typeof CITIES[number];     // "Baghdad" | "Erbil" | "Basra"

function setOption<K extends ConfigKey>(key: K, value: Config[K]) {
  config[key] = value;
}
setOption('retries', 5);
// setOption('retries', 'five');       // Error: string is not assignable to number` },
      sources: [TS('2/keyof-types.html', 'Keyof Type Operator'), TS('2/indexed-access-types.html', 'Indexed Access Types')],
    },
    {
      id: 'js8-3', minutes: 8, title: t('Utility types', 'الأنواع المساعدة (Utility Types)'),
      points: {
        en: [
          'Partial<T> makes every property optional (perfect for update/patch payloads); Required<T> does the opposite; Readonly<T> blocks reassignment.',
          'Pick<T, "a" | "b"> keeps only some properties and Omit<T, "password"> removes some — e.g. a PublicUser type without secrets.',
          'Record<K, V> builds an object type with keys K and values V: Record<City, number>.',
          'ReturnType<typeof fn> and Parameters<typeof fn> extract a function\'s return and parameter types without repeating them.',
          'Awaited<T> unwraps promises (Awaited<Promise<User>> is User) — combine it as Awaited<ReturnType<typeof fetchUser>>.',
          'NonNullable<T> removes null and undefined from a union.',
        ],
        ar: [
          'يجعل Partial<T> كل الخصائص اختيارية (مثالي لبيانات التحديث الجزئي)، ويفعل Required<T> العكس، ويمنع Readonly<T> إعادة الإسناد.',
          'يُبقي Pick<T, "a" | "b"> بعض الخصائص فقط، ويزيل Omit<T, "password"> بعضها — مثل نوع PublicUser دون أسرار.',
          'يبني Record<K, V> نوع كائن مفاتيحه K وقيمه V: ‏Record<City, number>.',
          'يستخرج ReturnType<typeof fn> وParameters<typeof fn> نوع إرجاع الدالة وأنواع معاملاتها دون تكرارها.',
          'يفك Awaited<T> الوعود (Awaited<Promise<User>> يساوي User)، ويمكن دمجه هكذا: Awaited<ReturnType<typeof fetchUser>>.',
          'يزيل NonNullable<T> القيمتين null وundefined من الاتحاد.',
        ],
      },
      code: { lang: 'ts', src: `interface User { id: number; name: string; email: string; password: string }

type UserPatch = Partial<Omit<User, 'id'>>;      // name?, email?, password?
type PublicUser = Omit<User, 'password'>;
type UserCard = Pick<User, 'id' | 'name'>;

type City = 'Baghdad' | 'Erbil' | 'Basra';
const seatsLeft: Record<City, number> = { Baghdad: 4, Erbil: 0, Basra: 2 };

async function fetchUser(id: number): Promise<PublicUser> {
  const res = await fetch(\`/api/users/\${id}\`);
  return res.json();
}
type Fetched = Awaited<ReturnType<typeof fetchUser>>;  // PublicUser
type FetchArgs = Parameters<typeof fetchUser>;         // [id: number]

type MaybeName = string | null | undefined;
type Name = NonNullable<MaybeName>;                    // string` },
      sources: [TS('utility-types.html', 'Utility Types')],
    },
    {
      id: 'js8-4', minutes: 9, title: t('Mapped, conditional and template literal types', 'الأنواع المعيّنة والشرطية وأنواع القوالب النصية'),
      points: {
        en: [
          'Mapped types transform every key of a type: { [K in keyof T]: T[K] | null } — this is how Partial and Readonly are built.',
          'Modifiers + and - add or remove readonly and ? (e.g. -? removes optionality), and the as clause can rename keys: [K in keyof T as `get${Capitalize<string & K>}`].',
          'Conditional types choose a type based on a check: T extends string ? "text" : "other"; on unions they distribute over each member.',
          'infer captures part of a type inside a conditional: type ElementOf<T> = T extends (infer U)[] ? U : never.',
          'Template literal types build string types from other types: type EventName = `on${Capitalize<"click" | "focus">}` gives "onClick" | "onFocus".',
          'These tools are powerful but can hurt readability — use them in shared library code and prefer simple, explicit types in app code.',
        ],
        ar: [
          'تحوّل الأنواع المعيّنة (mapped types) كل مفتاح في نوع: { [K in keyof T]: T[K] | null } — وهكذا بُني Partial وReadonly.',
          'تضيف المعدِّلات + و- أو تزيل readonly و? (فمثلًا -? تزيل الاختيارية)، ويمكن لعبارة as إعادة تسمية المفاتيح: [K in keyof T as `get${Capitalize<string & K>}`].',
          'تختار الأنواع الشرطية (conditional types) نوعًا بناءً على فحص: T extends string ? "text" : "other"، ومع الاتحادات تتوزع على كل عضو.',
          'تلتقط infer جزءًا من نوع داخل النوع الشرطي: type ElementOf<T> = T extends (infer U)[] ? U : never.',
          'تبني أنواع القوالب النصية (template literal types) أنواعًا نصية من أنواع أخرى: type EventName = `on${Capitalize<"click" | "focus">}` تعطي "onClick" | "onFocus".',
          'هذه الأدوات قوية لكنها قد تضر بالمقروئية — استخدمها في شيفرة المكتبات المشتركة وفضّل الأنواع البسيطة الصريحة في شيفرة التطبيق.',
        ],
      },
      code: { lang: 'ts', src: `type Nullable<T> = { [K in keyof T]: T[K] | null };
type Mutable<T> = { -readonly [K in keyof T]: T[K] };

type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};
type TripGetters = Getters<{ to: string; price: number }>;
// { getTo: () => string; getPrice: () => number }

type IsText<T> = T extends string ? 'text' : 'other';
type A = IsText<'hi'>;                 // 'text'
type B = IsText<number | string>;      // 'other' | 'text' (distributes)

type ElementOf<T> = T extends readonly (infer U)[] ? U : never;
type N = ElementOf<number[]>;          // number

type Lang = 'en' | 'ar';
type TitleKey = \`title_\${Lang}\`;       // 'title_en' | 'title_ar'` },
      sources: [TS('2/mapped-types.html', 'Mapped Types'), TS('2/conditional-types.html', 'Conditional Types')],
    },
    {
      id: 'js8-5', minutes: 8, title: t('satisfies and type guards', 'satisfies وحُرّاس الأنواع'),
      points: {
        en: [
          'value satisfies Type checks that a value matches a type WITHOUT widening it: you get errors for typos but keep the precise inferred type (TS 4.9+).',
          'Compare: const routes: Record<string, string> = {...} forgets the exact keys, while {...} satisfies Record<string, string> keeps them for autocomplete.',
          'A user-defined type guard returns a type predicate: function isTrip(x: unknown): x is Trip — after if (isTrip(data)), data is a Trip.',
          'Assertion functions use asserts: function assertIsDefined<T>(v: T): asserts v is NonNullable<T> throws if the check fails and narrows afterwards.',
          'Type guards are only as correct as their runtime checks — for complex API data, schema libraries such as Zod or Valibot generate both the validator and the type.',
          'Since TypeScript 5.5, simple filter callbacks like arr.filter(x => x !== undefined) are inferred as type predicates automatically.',
        ],
        ar: [
          'يفحص value satisfies Type أن القيمة تطابق النوع دون توسيعه: تحصل على أخطاء عند الأخطاء الإملائية مع الحفاظ على النوع المستنتج الدقيق (TS 4.9+).',
          'قارن: const routes: Record<string, string> = {...} تنسى المفاتيح الدقيقة، بينما {...} satisfies Record<string, string> تحافظ عليها للإكمال التلقائي.',
          'يُرجع حارس النوع المعرّف من المستخدم (type guard) مسندًا نوعيًا (type predicate): function isTrip(x: unknown): x is Trip — وبعد if (isTrip(data)) تصبح data من نوع Trip.',
          'تستخدم دوال التأكيد asserts: الدالة function assertIsDefined<T>(v: T): asserts v is NonNullable<T> ترمي خطأ إذا فشل الفحص وتضيّق النوع بعده.',
          'حُرّاس الأنواع صحيحة بقدر صحة فحوصها وقت التشغيل — ولبيانات الواجهات المعقدة تولّد مكتبات المخططات مثل Zod أو Valibot المتحقق والنوع معًا.',
          'منذ TypeScript 5.5 تُستنتج استدعاءات التصفية البسيطة مثل arr.filter(x => x !== undefined) كمسندات نوعية تلقائيًا.',
        ],
      },
      code: { lang: 'ts', src: `type Route = { path: string; auth: boolean };

const routes = {
  home: { path: '/', auth: false },
  wallet: { path: '/wallet', auth: true },
} satisfies Record<string, Route>;

routes.wallet.path;            // OK — keys 'home' | 'wallet' are kept
// routes.profile;             // Error: Property 'profile' does not exist

interface Trip { id: number; to: string }

function isTrip(x: unknown): x is Trip {
  return typeof x === 'object' && x !== null
    && 'id' in x && typeof x.id === 'number'
    && 'to' in x && typeof x.to === 'string';
}

function assertIsDefined<T>(v: T, msg = 'Missing value'): asserts v is NonNullable<T> {
  if (v === undefined || v === null) throw new Error(msg);
}

const data: unknown = JSON.parse('{"id": 1, "to": "Erbil"}');
if (isTrip(data)) console.log(data.to.toUpperCase());

const el = document.querySelector('#app');
assertIsDefined(el);
el.textContent = 'Ready';      // el is Element here` },
      sources: [TS('release-notes/typescript-4-9.html', 'TypeScript 4.9 — The satisfies Operator'), TS('2/narrowing.html', 'Narrowing — Using type predicates')],
    },
    {
      id: 'js8-6', minutes: 9, title: t('Declaration files, tooling and best practices', 'ملفات التصريح والأدوات وأفضل الممارسات'),
      points: {
        en: [
          'Declaration files (.d.ts) contain only types; many npm packages ship their own, and others get them from DefinitelyTyped: npm i -D @types/node.',
          'For an untyped module write a small declaration: declare module "legacy-lib" { export function run(): void } — or declare global for globals like window.analytics.',
          'Vite (and similar bundlers) strip types WITHOUT checking them, so run tsc --noEmit (or tsc -b) in your build and CI.',
          'Modern Node.js (22.18+ and 23.6+) runs .ts files directly with type stripping: no type checking, only erasable syntax (no enums or parameter properties), and imports must include the .ts extension.',
          'For Node type stripping, enable erasableSyntaxOnly and verbatimModuleSyntax and use import type for type-only imports.',
          'Best practices: strict on, no any (prefer unknown), validate at boundaries, derive types instead of duplicating them, prefer unions over enums, and keep types simple enough for teammates to read.',
        ],
        ar: [
          'تحتوي ملفات التصريح (‎.d.ts) على الأنواع فقط؛ تأتي كثير من حزم npm بملفاتها، ويحصل غيرها عليها من DefinitelyTyped: ‏npm i -D @types/node.',
          'لوحدة بلا أنواع اكتب تصريحًا صغيرًا: declare module "legacy-lib" { export function run(): void } — أو declare global للمتغيرات العامة مثل window.analytics.',
          'ينزع Vite (والمجمّعات المشابهة) الأنواع دون فحصها، لذا شغّل tsc --noEmit (أو tsc -b) في البناء وفي التكامل المستمر (CI).',
          'يشغّل Node.js الحديث (22.18+ و23.6+) ملفات ‎.ts مباشرة بنزع الأنواع: دون فحص أنواع، ومع الصياغة القابلة للمحو فقط (لا enum ولا خصائص المعاملات)، ويجب أن تتضمن الاستيرادات الامتداد ‎.ts.',
          'لنزع الأنواع في Node فعّل erasableSyntaxOnly وverbatimModuleSyntax، واستخدم import type للاستيرادات الخاصة بالأنواع فقط.',
          'أفضل الممارسات: الوضع الصارم مفعّل، ولا any (فضّل unknown)، وتحقّق من البيانات عند الحدود، واشتق الأنواع بدل تكرارها، وفضّل الاتحادات على enum، واجعل الأنواع بسيطة بما يكفي ليقرأها زملاؤك.',
        ],
      },
      code: { lang: 'ts', src: `// src/types/legacy-lib.d.ts
declare module 'legacy-lib' {
  export function slugify(text: string): string;
}

// src/types/global.d.ts
export {};
declare global {
  interface Window { analytics?: { track(event: string): void } }
}

// server.ts  — run directly with:  node server.ts   (Node 22.18+ / 23.6+)
// import type { Trip } from './types.ts';
// import { fare } from './fare.ts';      // note the .ts extension

// package.json scripts
// "typecheck": "tsc --noEmit",
// "build": "tsc --noEmit && vite build"` },
      sources: [TS('declaration-files/introduction.html', 'Declaration Files Introduction'), NODE('typescript/run-natively', 'Running TypeScript Natively')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which type describes an update payload where every field of Trip is optional?', 'أي نوع يصف بيانات تحديث تكون فيها كل حقول Trip اختيارية؟'),
      options: ['Required<Trip>', 'Readonly<Trip>', 'Partial<Trip>', 'Pick<Trip>'], answer: 2,
      why: t('Partial<T> marks every property of T as optional.', 'يجعل Partial<T> كل خصائص T اختيارية.') },
    { type: 'tf', q: t('Using "satisfies" checks a value against a type while keeping its more precise inferred type.', 'يفحص استخدام "satisfies" القيمة مقابل نوع مع الحفاظ على نوعها المستنتج الأدق.'), answer: true,
      why: t('Unlike an annotation, satisfies validates without widening, so literal keys and values stay precise.', 'بخلاف التوصيف، يتحقق satisfies دون توسيع النوع، فتبقى المفاتيح والقيم الحرفية دقيقة.') },
    { type: 'fill', q: t('Complete the generic function signature.', 'أكمل توقيع الدالة العامة.'),
      template: 'function first<___>(items: T[]): T | undefined { return items[0]; }',
      options: ['T', 'any', 'unknown', 'T[]'], answer: 0,
      why: t('Declaring the type parameter <T> links the array element type to the return type.', 'التصريح عن معامل النوع <T> يربط نوع عنصر المصفوفة بنوع الإرجاع.') },
    { type: 'order', q: t('Order the steps to use an npm package that has no TypeScript types.', 'رتّب خطوات استخدام حزمة npm لا تملك أنواع TypeScript.'),
      items: t(['Check whether the package ships its own .d.ts', 'Try npm i -D @types/<package>', 'If none exists, write declare module "<package>" in a .d.ts file', 'Make sure the .d.ts is included by tsconfig', 'Run tsc --noEmit to verify'],
        ['تحقّق هل تأتي الحزمة بملف ‎.d.ts خاص بها', 'جرّب npm i -D @types/<package>', 'إن لم يوجد فاكتب declare module "<package>" في ملف ‎.d.ts', 'تأكد أن tsconfig يشمل ملف ‎.d.ts', 'شغّل tsc --noEmit للتحقق']),
      why: t('Prefer bundled types, then DefinitelyTyped, and only then hand-written declarations.', 'فضّل الأنواع المضمّنة، ثم DefinitelyTyped، وبعدها فقط التصريحات المكتوبة يدويًا.') },
    { type: 'bug', q: t('Which line does TypeScript reject?', 'أي سطر ترفضه TypeScript؟'),
      lines: ['function size<T>(value: T): number {', '  return value.length;', '}', 'size("Erbil");'], answer: 1,
      why: t('T has no constraint, so .length is not known to exist. Use <T extends { length: number }>.', 'ليس لـ T قيد، لذا لا يُعرف وجود ‎.length؛ استخدم <T extends { length: number }>.') },
    { type: 'mcq', q: t('What is Awaited<ReturnType<typeof load>> if async function load(): Promise<string[]>?', 'ما هو Awaited<ReturnType<typeof load>> إذا كانت async function load(): Promise<string[]>؟'),
      options: ['Promise<string[]>', 'string[]', 'string', 'unknown'], answer: 1,
      why: t('ReturnType gives Promise<string[]>, and Awaited unwraps it to string[].', 'يعطي ReturnType النوع Promise<string[]>، ويفكه Awaited إلى string[].') },
    { type: 'mcq', q: t('Your Vite + TS app builds fine but has type errors. Why?', 'يُبنى تطبيق Vite + TS بنجاح رغم وجود أخطاء أنواع. لماذا؟'),
      options: t(['Vite type-checks only in production', 'Vite strips types without checking them', 'strict mode is ignored by tsc', 'Type errors are only warnings in TypeScript 7'],
        ['يفحص Vite الأنواع في الإنتاج فقط', 'ينزع Vite الأنواع دون فحصها', 'يتجاهل tsc الوضع الصارم', 'أخطاء الأنواع مجرد تحذيرات في TypeScript 7']), answer: 1,
      why: t('Bundlers only transpile; add tsc --noEmit to your build or CI to catch type errors.', 'المجمّعات تحوّل الشيفرة فقط؛ أضف tsc --noEmit إلى البناء أو CI لاكتشاف أخطاء الأنواع.') },
    { type: 'mcq', q: t('What does type K = keyof { id: number; to: string } produce?', 'ماذا ينتج type K = keyof { id: number; to: string }؟'),
      options: ['"id" | "to"', 'number | string', '{ id: "id"; to: "to" }', 'string[]'], answer: 0,
      why: t('keyof gives a union of the property names as string literal types.', 'يعطي keyof اتحادًا من أسماء الخصائص كأنواع نصية حرفية.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: build "Rihla" — a typed trip-booking mini app with Vite + TypeScript (strict). It loads trips from a JSON endpoint (or local JSON), validates them with type guards, lets users search with debounce and AbortController, filter and sort without mutation, book seats through a Wallet class with private fields, and saves bookings to localStorage. Write a typed fetch helper getJSON<T>(url, guard), use utility types (Omit/Partial/Pick/Record), a discriminated union for booking status, satisfies for the route/config object, and run a small Node script (node scripts/report.ts) that prints a revenue report using type stripping.',
      'المشروع الختامي: ابنِ "رحلة" — تطبيقًا مصغّرًا لحجز الرحلات بأنواع صارمة باستخدام Vite + TypeScript (strict). يحمّل الرحلات من نقطة JSON (أو JSON محلي)، ويتحقق منها بحُرّاس الأنواع، ويتيح البحث مع debounce وAbortController، والتصفية والترتيب دون تعديل البيانات، وحجز المقاعد عبر صنف Wallet بحقول خاصة، ويحفظ الحجوزات في localStorage. اكتب دالة مساعدة منوَّعة getJSON<T>(url, guard)، واستخدم الأنواع المساعدة (Omit/Partial/Pick/Record)، واتحادًا مميَّزًا لحالة الحجز، وsatisfies لكائن المسارات/الإعداد، وشغّل سكربت Node صغيرًا (node scripts/report.ts) يطبع تقرير الإيرادات باستخدام نزع الأنواع.'),
    checklist: t(['tsc --noEmit passes with strict on and zero any', 'getJSON<T> is generic and returns validated data via a type guard', 'Booking status is a discriminated union with an exhaustive never check', 'Utility types and keyof/typeof derive types instead of duplicating them', 'No innerHTML with user data; DOM updates use textContent', 'Async code handles res.ok, errors, aborts and loading states', 'The Node report script runs with node scripts/report.ts (erasable syntax only)'],
      ['تمر tsc --noEmit مع الوضع الصارم ودون أي any', 'الدالة getJSON<T> عامة وتُرجع بيانات متحققًا منها عبر حارس نوع', 'حالة الحجز اتحاد مميَّز مع فحص شامل بـ never', 'تشتق الأنواع المساعدة وkeyof/typeof الأنواع بدل تكرارها', 'لا innerHTML مع بيانات المستخدم، وتحديثات DOM تستخدم textContent', 'تعالج الشيفرة غير المتزامنة res.ok والأخطاء والإلغاء وحالات التحميل', 'يعمل سكربت تقرير Node بالأمر node scripts/report.ts (صياغة قابلة للمحو فقط)']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS2[u.id] || [] });

export const JSTS = {
  id: 'jsts',
  title: t('JavaScript + TypeScript', 'JavaScript و TypeScript'),
  subtitle: t('From your first variable to type-safe apps with modern JavaScript and TypeScript', 'من أول متغير إلى تطبيقات آمنة الأنواع مع JavaScript الحديثة و TypeScript'),
  levels: LEVELS,
  units: [js1, js2, js3, js4, js5, js6, js7, js8].map(withVideos),
};

export default JSTS;
