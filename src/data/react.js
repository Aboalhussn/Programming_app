// SkillForge — React learning path (beginner → pro)
// Follows the order of react.dev/learn and current APIs (React 19 / 19.2, React Compiler 1.0),
// plus TypeScript, React Router, TanStack Query, Vitest + Testing Library and the Next.js App Router.
import { VIDEOS } from './videos.js';

const t = (en, ar) => ({ en, ar });
const R = (path, label) => ({ label: `react.dev — ${label}`, url: `https://react.dev/${path}` });
const N = (path, label) => ({ label: `Next.js Docs — ${label}`, url: `https://nextjs.org/docs/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== re1 ============================== */
const re1 = {
  id: 're1', level: 'beginner', icon: 'Atom',
  title: t('Setup & Describing the UI', 'الإعداد ووصف الواجهة'),
  desc: t('Create a React app, then learn components, JSX, curly braces, props, conditional rendering, lists, purity and the UI tree.',
    'أنشئ تطبيق React، ثم تعلّم المكونات وJSX والأقواس المعقوصة والخصائص (props) والعرض الشرطي والقوائم والنقاء وشجرة الواجهة.'),
  lessons: [
    {
      id: 're1-1', minutes: 6, title: t('Creating a React app', 'إنشاء تطبيق React'),
      points: {
        en: [
          'react.dev recommends starting new apps with a framework such as Next.js or React Router (framework mode), or Expo for native apps.',
          'If a framework does not fit, you can build from scratch with a build tool such as Vite, Parcel or Rsbuild.',
          'Create React App is deprecated (since early 2025) and should not be used for new projects.',
          'A Vite app starts from index.html, which loads src/main.jsx; main.jsx calls createRoot(...).render(<App />).',
          'Install React Developer Tools in your browser to inspect components, props and state.',
        ],
        ar: [
          'يوصي react.dev ببدء التطبيقات الجديدة بإطار عمل مثل Next.js أو React Router (وضع الإطار)، أو Expo للتطبيقات الأصلية.',
          'إذا لم يناسبك إطار عمل، يمكنك البناء من الصفر بأداة بناء مثل Vite أو Parcel أو Rsbuild.',
          'أصبحت Create React App متقادمة (منذ بداية 2025) ولا يجب استخدامها في المشاريع الجديدة.',
          'يبدأ تطبيق Vite من index.html الذي يحمّل src/main.jsx، ويستدعي main.jsx الدالة createRoot(...).render(<App />).',
          'ثبّت أدوات مطوري React (React Developer Tools) في متصفحك لفحص المكونات والخصائص والحالة.',
        ],
      },
      code: { lang: 'jsx', src: `// Terminal:  npm create vite@latest my-app -- --template react
//            cd my-app && npm install && npm run dev

// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);` },
      sources: [R('learn/creating-a-react-app', 'Creating a React App'), R('learn/build-a-react-app-from-scratch', 'Build a React App from Scratch')],
    },
    {
      id: 're1-2', minutes: 7, title: t('Components and JSX', 'المكونات و JSX'),
      points: {
        en: [
          'A React component is a JavaScript function that returns markup; its name must start with a capital letter.',
          'JSX is a syntax extension that lets you write HTML-like markup inside JavaScript.',
          'A component must return a single root element; wrap siblings in a <div> or a Fragment (<>...</>).',
          'JSX is stricter than HTML: close every tag (<img />) and use camelCase attributes such as className and onClick.',
          'Export components with export default or named exports, and never define a component inside another component.',
        ],
        ar: [
          'مكوّن React دالة JavaScript تُرجع ترميزًا (markup)، ويجب أن يبدأ اسمها بحرف كبير.',
          'JSX امتداد لصياغة JavaScript يتيح كتابة ترميز يشبه HTML داخل JavaScript.',
          'يجب أن يُرجع المكوّن عنصرًا جذريًا واحدًا؛ فغلّف العناصر المتجاورة بـ <div> أو بـ Fragment (<>...</>).',
          'JSX أكثر صرامة من HTML: أغلق كل وسم (<img />) واستخدم أسماء الخصائص بصيغة camelCase مثل className وonClick.',
          'صدّر المكونات بـ export default أو بالتصدير المسمّى، ولا تعرّف مكوّنًا داخل مكوّن آخر أبدًا.',
        ],
      },
      code: { lang: 'jsx', src: `function Avatar() {
  return <img className="avatar" src="/ali.png" alt="Ali" />;
}

export default function Profile() {
  return (
    <>
      <h1>My profile</h1>
      <Avatar />
    </>
  );
}` },
      sources: [R('learn/your-first-component', 'Your First Component'), R('learn/writing-markup-with-jsx', 'Writing Markup with JSX')],
    },
    {
      id: 're1-3', minutes: 7, title: t('Curly braces and props', 'الأقواس المعقوصة والخصائص (props)'),
      points: {
        en: [
          'Curly braces open a "window" into JavaScript inside JSX: {name}, {price * 2}, {formatDate(today)}.',
          'Double curlies like style={{ color: "blue" }} are just a JavaScript object inside JSX braces.',
          'Props are the inputs of a component, passed like attributes and read by destructuring: function Card({ title, price }).',
          'You can give props default values ({ size = 100 }) and pass nested JSX through the special children prop.',
          'Props are read-only snapshots; a component must never change its own props — use state for values that change.',
        ],
        ar: [
          'تفتح الأقواس المعقوصة "نافذة" إلى JavaScript داخل JSX: ‎{name}‎ و‎{price * 2}‎ و‎{formatDate(today)}‎.',
          'الأقواس المزدوجة مثل style={{ color: "blue" }} مجرد كائن JavaScript داخل أقواس JSX.',
          'الخصائص (props) مدخلات المكوّن، تُمرَّر كالسمات وتُقرأ بالتفكيك: function Card({ title, price }).',
          'يمكنك إعطاء الخصائص قيمًا افتراضية ({ size = 100 }) وتمرير JSX متداخل عبر الخاصية الخاصة children.',
          'الخصائص لقطات للقراءة فقط؛ لا يجوز للمكوّن تغيير خصائصه، واستخدم الحالة (state) للقيم المتغيرة.',
        ],
      },
      code: { lang: 'jsx', src: `function Card({ children, title, price = 0 }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <p>{price.toLocaleString('en-US')} IQD</p>
      {children}
    </section>
  );
}

export default function Menu() {
  return (
    <Card title="Iraqi tea" price={1000}>
      <p style={{ color: 'green' }}>Fresh</p>
    </Card>
  );
}` },
      sources: [R('learn/javascript-in-jsx-with-curly-braces', 'JavaScript in JSX with Curly Braces'), R('learn/passing-props-to-a-component', 'Passing Props to a Component')],
    },
    {
      id: 're1-4', minutes: 7, title: t('Conditional rendering and lists', 'العرض الشرطي والقوائم'),
      points: {
        en: [
          'Render conditionally with if statements, the ternary operator (cond ? a : b) or logical && (cond && <Badge />).',
          'Avoid numbers on the left of &&: {count && <p/>} renders "0" when count is 0; write {count > 0 && <p/>}.',
          'Return null to render nothing.',
          'Render lists with array.map() and filter them with array.filter().',
          'Each list item needs a key that is unique among siblings and stable over time, ideally an id from your data; avoid array indexes when items can be reordered.',
        ],
        ar: [
          'اعرض بشكل شرطي بجمل if أو المعامل الثلاثي (cond ? a : b) أو المعامل المنطقي && (cond && <Badge />).',
          'تجنّب وضع رقم على يسار &&: ‎{count && <p/>}‎ يعرض "0" عندما يكون count صفرًا؛ اكتب ‎{count > 0 && <p/>}‎.',
          'أرجِع null لعدم عرض أي شيء.',
          'اعرض القوائم بـ array.map() وصفّها بـ array.filter().',
          'يحتاج كل عنصر في القائمة مفتاحًا (key) فريدًا بين إخوته وثابتًا مع الوقت، ويفضّل أن يكون معرّفًا من بياناتك؛ وتجنب فهارس المصفوفة إذا كان ترتيب العناصر قد يتغير.',
        ],
      },
      code: { lang: 'jsx', src: `const trips = [
  { id: 't1', to: 'Basra', seats: 4 },
  { id: 't2', to: 'Erbil', seats: 0 },
];

export default function TripList() {
  return (
    <ul>
      {trips.map(trip => (
        <li key={trip.id}>
          {trip.to} {trip.seats > 0 ? <span>{trip.seats} seats</span> : <em>Sold out</em>}
        </li>
      ))}
    </ul>
  );
}` },
      sources: [R('learn/conditional-rendering', 'Conditional Rendering'), R('learn/rendering-lists', 'Rendering Lists')],
    },
    {
      id: 're1-5', minutes: 6, title: t('Keeping components pure and the UI tree', 'نقاء المكونات وشجرة الواجهة'),
      points: {
        en: [
          'A pure component minds its own business: given the same inputs (props, state, context) it always returns the same JSX.',
          'Do not change objects or variables that existed before rendering; local mutation of values created during the render is fine.',
          'Side effects (fetching, timers, DOM changes) belong in event handlers or, as a last resort, in Effects.',
          'In development, StrictMode calls components twice to help you find impure code.',
          'React models your app as a render tree of components; the module dependency tree of imports affects bundle size.',
        ],
        ar: [
          'المكوّن النقي يهتم بشؤونه فقط: مع المدخلات نفسها (الخصائص والحالة والسياق) يُرجع دائمًا JSX نفسه.',
          'لا تغيّر كائنات أو متغيرات كانت موجودة قبل العرض؛ أما تعديل قيم أُنشئت أثناء العرض نفسه فلا بأس به.',
          'الآثار الجانبية (جلب البيانات، والمؤقتات، وتغيير DOM) مكانها معالجات الأحداث، أو Effects كحل أخير.',
          'في وضع التطوير، يستدعي StrictMode المكونات مرتين لمساعدتك على اكتشاف الشيفرة غير النقية.',
          'يمثّل React تطبيقك كشجرة عرض (render tree) من المكونات، وشجرة اعتماديات الوحدات (الاستيرادات) تؤثر على حجم الحزمة.',
        ],
      },
      code: { lang: 'jsx', src: `let guest = 0;

// ❌ Impure: changes a variable outside the component
function BadCup() {
  guest = guest + 1;
  return <h2>Tea cup for guest #{guest}</h2>;
}

// ✅ Pure: output depends only on props
function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}` },
      sources: [R('learn/keeping-components-pure', 'Keeping Components Pure'), R('learn/understanding-your-ui-as-a-tree', 'Understanding Your UI as a Tree')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which is a valid React component name?', 'أي اسم صالح لمكوّن React؟'),
      options: ['tripCard', 'trip-card', 'TripCard', '_tripcard'], answer: 2,
      why: t('Component names must start with a capital letter, otherwise JSX treats them as HTML tags.', 'يجب أن تبدأ أسماء المكونات بحرف كبير، وإلا يعاملها JSX كوسوم HTML.') },
    { type: 'tf', q: t('Create React App is still the recommended way to start a new React project.', 'ما زالت Create React App الطريقة الموصى بها لبدء مشروع React جديد.'), answer: false,
      why: t('CRA is deprecated; react.dev recommends a framework or a build tool like Vite.', 'CRA متقادمة؛ ويوصي react.dev بإطار عمل أو أداة بناء مثل Vite.') },
    { type: 'fill', q: t('Complete the list rendering.', 'أكمل عرض القائمة.'),
      template: '{items.map(item => <li ___={item.id}>{item.name}</li>)}',
      options: ['key', 'id', 'ref', 'index'], answer: 0,
      why: t('Each list item needs a stable, unique key so React can match items between renders.', 'يحتاج كل عنصر مفتاحًا ثابتًا وفريدًا ليطابق React العناصر بين عمليات العرض.') },
    { type: 'bug', q: t('Which line has a bug?', 'أي سطر فيه خطأ؟'),
      lines: ['function Cart({ count }) {', '  return (', '    <div class="cart">', '      {count > 0 && <p>{count} items</p>}', '    </div>', '  );', '}'],
      answer: 2, why: t('JSX uses className, not class.', 'يستخدم JSX الخاصية className لا class.') },
    { type: 'mcq', q: t('What does {count && <p>New</p>} render when count is 0?', 'ماذا يعرض ‎{count && <p>New</p>}‎ عندما يكون count صفرًا؟'),
      options: t(['Nothing', 'The text "0"', '<p>New</p>', 'An error'], ['لا شيء', 'النص "0"', '<p>New</p>', 'خطأ']), answer: 1,
      why: t('0 is falsy, so && returns 0, and React renders numbers. Use count > 0 &&.', 'الصفر قيمة خاطئة فيُرجع && القيمة 0، وReact يعرض الأرقام. استخدم count > 0 &&.') },
    { type: 'order', q: t('Order the steps to show a React app on screen with Vite.', 'رتّب خطوات عرض تطبيق React على الشاشة باستخدام Vite.'),
      items: ['npm create vite@latest', 'npm install', 'index.html loads src/main.jsx', 'createRoot(el).render(<App />)', 'App returns JSX'],
      why: t('Scaffold, install, then the entry file mounts the root component.', 'أنشئ المشروع، ثبّت الحزم، ثم يركّب ملف الدخول المكوّن الجذري.') },
    { type: 'tf', q: t('A component may modify its props if the parent does not need them anymore.', 'يجوز للمكوّن تعديل خصائصه إذا لم يعد الأب بحاجة إليها.'), answer: false,
      why: t('Props are read-only; components must be pure with respect to their inputs.', 'الخصائص للقراءة فقط، ويجب أن تكون المكونات نقية تجاه مدخلاتها.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Create a Vite + React app that shows a "Baghdad café menu": a MenuItem component with name, price (IQD) and an optional "New" badge, rendered from an array of at least 6 items, grouped by category, with a "Sold out" state.',
      'أنشئ تطبيق Vite + React يعرض "قائمة مقهى بغدادي": مكوّن MenuItem فيه الاسم والسعر (بالدينار) وشارة "جديد" اختيارية، يُعرض من مصفوفة من 6 عناصر على الأقل مجمّعة حسب الصنف، مع حالة "نفدت الكمية".'),
    checklist: t(['Project created with Vite (no Create React App)', 'Components are named with capital letters and live in their own files', 'Data comes from an array rendered with map() and stable keys', 'Props have defaults and children is used at least once', 'Conditional rendering avoids the "0 &&" pitfall', 'Components are pure (no outside mutation during render)'],
      ['أُنشئ المشروع بـ Vite (لا Create React App)', 'أسماء المكونات تبدأ بحرف كبير وكل منها في ملفه', 'البيانات من مصفوفة تُعرض بـ map() ومفاتيح ثابتة', 'للخصائص قيم افتراضية واستُخدمت children مرة على الأقل', 'العرض الشرطي يتجنب فخ "0 &&"', 'المكونات نقية (لا تعديل لقيم خارجية أثناء العرض)']),
    xp: 50,
  },
};

/* ============================== re2 ============================== */
const re2 = {
  id: 're2', level: 'beginner', icon: 'MousePointerClick',
  title: t('Adding Interactivity', 'إضافة التفاعل'),
  desc: t('Events, state, render and commit, state as a snapshot, queueing updates, and updating objects and arrays immutably.',
    'الأحداث، والحالة، والعرض والتثبيت، والحالة كلقطة، وتتابع التحديثات، وتحديث الكائنات والمصفوفات دون تعديلها مباشرة.'),
  lessons: [
    {
      id: 're2-1', minutes: 6, title: t('Responding to events', 'الاستجابة للأحداث'),
      points: {
        en: [
          'Pass an event handler function to a prop like onClick={handleClick} — do not call it: onClick={handleClick()} runs during render.',
          'Inline handlers are fine: onClick={() => setOpen(true)}.',
          'Events propagate (bubble) up the tree; call e.stopPropagation() to stop it and e.preventDefault() to stop browser defaults like form submits.',
          'By convention, custom event props start with "on" (onSelect, onPlay) and handlers start with "handle".',
          'Event handlers are the best place for side effects, because they run only when the user acts.',
        ],
        ar: [
          'مرّر دالة معالج الحدث إلى خاصية مثل onClick={handleClick} ولا تستدعِها: onClick={handleClick()} تُنفَّذ أثناء العرض.',
          'المعالجات المضمّنة مقبولة: onClick={() => setOpen(true)}.',
          'تنتشر الأحداث (تفقع) صعودًا في الشجرة؛ استدعِ e.stopPropagation() لإيقافها وe.preventDefault() لمنع سلوك المتصفح الافتراضي مثل إرسال النموذج.',
          'جرت العادة أن تبدأ خصائص الأحداث المخصصة بـ "on" (onSelect وonPlay) وأن تبدأ المعالجات بـ "handle".',
          'معالجات الأحداث أفضل مكان للآثار الجانبية لأنها تعمل فقط عندما يتصرف المستخدم.',
        ],
      },
      code: { lang: 'jsx', src: `function SeatButton({ seat, onSelect }) {
  return <button onClick={() => onSelect(seat)}>Seat {seat}</button>;
}

export default function BookingForm() {
  function handleSubmit(e) {
    e.preventDefault(); // stop page reload
    alert('Booked!');
  }
  return (
    <form onSubmit={handleSubmit}>
      <SeatButton seat="4A" onSelect={s => console.log(s)} />
      <button type="submit">Book</button>
    </form>
  );
}` },
      sources: [R('learn/responding-to-events', 'Responding to Events')],
    },
    {
      id: 're2-2', minutes: 7, title: t("State: a component's memory", 'الحالة: ذاكرة المكوّن'),
      points: {
        en: [
          'Local variables do not persist between renders and changing them does not trigger a render — that is why we need state.',
          'useState returns a pair: the current value and a setter function, e.g. const [index, setIndex] = useState(0).',
          'Hooks (functions starting with use) must be called at the top level of a component or custom Hook, never inside conditions or loops.',
          'State is local and private to each component instance: rendering <Gallery /> twice gives two independent states.',
          'If two components need the same state, lift it up to their closest common parent (Managing State unit).',
        ],
        ar: [
          'المتغيرات المحلية لا تبقى بين عمليات العرض وتغييرها لا يُطلق عرضًا جديدًا، ولهذا نحتاج الحالة (state).',
          'يُرجع useState زوجًا: القيمة الحالية ودالة الضبط، مثل const [index, setIndex] = useState(0).',
          'يجب استدعاء الخطافات (Hooks، الدوال التي تبدأ بـ use) في المستوى الأعلى من المكوّن أو الخطاف المخصص، لا داخل الشروط أو الحلقات.',
          'الحالة محلية وخاصة بكل نسخة من المكوّن: عرض <Gallery /> مرتين يعطي حالتين مستقلتين.',
          'إذا احتاج مكونان الحالة نفسها، فارفعها إلى أقرب أب مشترك لهما (في وحدة إدارة الحالة).',
        ],
      },
      code: { lang: 'jsx', src: `import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Cups of tea: {count}
    </button>
  );
}` },
      sources: [R('learn/state-a-components-memory', "State: A Component's Memory")],
    },
    {
      id: 're2-3', minutes: 6, title: t('Render and commit', 'العرض والتثبيت'),
      points: {
        en: [
          'Showing UI happens in three steps: trigger a render, render the components, and commit to the DOM.',
          'A render is triggered by the initial render (createRoot().render) or by a state update in a component or its ancestors.',
          'Rendering means React calls your component functions to figure out what should be on screen; it is recursive through children.',
          'During commit React applies only the minimal necessary DOM changes, then the browser paints the screen.',
        ],
        ar: [
          'يتم عرض الواجهة في ثلاث خطوات: إطلاق العرض، ثم عرض المكونات، ثم التثبيت (commit) في DOM.',
          'يُطلق العرض عند العرض الأول (createRoot().render) أو عند تحديث الحالة في المكوّن أو أحد أسلافه.',
          'العرض (render) يعني أن React يستدعي دوال مكوناتك ليعرف ما يجب أن يظهر، ويتم ذلك تكراريًا عبر الأبناء.',
          'أثناء التثبيت يطبّق React أقل تغييرات ضرورية على DOM فقط، ثم يرسم المتصفح الشاشة.',
        ],
      },
      sources: [R('learn/render-and-commit', 'Render and Commit')],
    },
    {
      id: 're2-4', minutes: 7, title: t('State as a snapshot and queueing updates', 'الحالة كلقطة وتتابع التحديثات'),
      points: {
        en: [
          'Setting state does not change the variable in the current render; it requests a new render with the new value.',
          'Inside one render, state is a fixed snapshot: an alert after setCount(count + 1) still shows the old count.',
          'React batches state updates: it waits until all code in the event handler has run before re-rendering.',
          'To update the same state several times in a row, pass an updater function: setCount(c => c + 1).',
          'Calling setCount(count + 1) three times adds 1; calling setCount(c => c + 1) three times adds 3.',
        ],
        ar: [
          'ضبط الحالة لا يغيّر المتغير في العرض الحالي، بل يطلب عرضًا جديدًا بالقيمة الجديدة.',
          'داخل عرض واحد، الحالة لقطة ثابتة: تنبيه بعد setCount(count + 1) يُظهر القيمة القديمة.',
          'يجمع React تحديثات الحالة (batching): ينتظر حتى تنتهي كل شيفرة معالج الحدث قبل إعادة العرض.',
          'لتحديث الحالة نفسها عدة مرات متتالية، مرّر دالة تحديث: setCount(c => c + 1).',
          'استدعاء setCount(count + 1) ثلاث مرات يضيف 1، أما استدعاء setCount(c => c + 1) ثلاث مرات فيضيف 3.',
        ],
      },
      code: { lang: 'jsx', src: `import { useState } from 'react';

export default function Plus3() {
  const [score, setScore] = useState(0);

  function addThree() {
    setScore(s => s + 1);
    setScore(s => s + 1);
    setScore(s => s + 1); // score becomes score + 3
  }
  return <button onClick={addThree}>Score: {score}</button>;
}` },
      sources: [R('learn/state-as-a-snapshot', 'State as a Snapshot'), R('learn/queueing-a-series-of-state-updates', 'Queueing a Series of State Updates')],
    },
    {
      id: 're2-5', minutes: 8, title: t('Updating objects and arrays in state', 'تحديث الكائنات والمصفوفات في الحالة'),
      points: {
        en: [
          'Treat state as read-only: never mutate objects or arrays in state (no obj.x = 1, no arr.push()).',
          'Create a new object with spread syntax: setPerson({ ...person, name: "Sara" }); spread is shallow, so copy nested objects too.',
          'For arrays use non-mutating methods: add with [...arr, item], remove with filter(), change with map(), insert with slice().',
          'Mutating state directly will not trigger a re-render and can cause stale, buggy UI.',
          'For deeply nested updates, a library like Immer lets you write "mutating" code that produces immutable copies.',
        ],
        ar: [
          'تعامل مع الحالة كقيمة للقراءة فقط: لا تعدّل الكائنات أو المصفوفات في الحالة مباشرة (لا obj.x = 1 ولا arr.push()).',
          'أنشئ كائنًا جديدًا بصيغة النشر: setPerson({ ...person, name: "Sara" })، والنشر سطحي فانسخ الكائنات المتداخلة أيضًا.',
          'للمصفوفات استخدم دوال لا تعدّل الأصل: أضف بـ [...arr, item]، واحذف بـ filter()، وغيّر بـ map()، وأدرج بـ slice().',
          'تعديل الحالة مباشرة لن يُطلق إعادة عرض وقد يسبب واجهة قديمة مليئة بالأخطاء.',
          'للتحديثات المتداخلة بعمق، تتيح مكتبة مثل Immer كتابة شيفرة "معدِّلة" تنتج نسخًا جديدة غير معدّلة.',
        ],
      },
      code: { lang: 'jsx', src: `import { useState } from 'react';

export default function Cart() {
  const [items, setItems] = useState([{ id: 1, name: 'Tea', qty: 1 }]);

  const add = name => setItems([...items, { id: Date.now(), name, qty: 1 }]);
  const remove = id => setItems(items.filter(i => i.id !== id));
  const inc = id => setItems(items.map(i => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));

  return (
    <ul>
      {items.map(i => (
        <li key={i.id}>
          {i.name} × {i.qty}
          <button onClick={() => inc(i.id)}>+</button>
          <button onClick={() => remove(i.id)}>Remove</button>
        </li>
      ))}
      <button onClick={() => add('Coffee')}>Add coffee</button>
    </ul>
  );
}` },
      sources: [R('learn/updating-objects-in-state', 'Updating Objects in State'), R('learn/updating-arrays-in-state', 'Updating Arrays in State')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('The handler runs setCount(count + 1) three times. count starts at 0. What is count after one click?', 'المعالج ينفّذ setCount(count + 1) ثلاث مرات، وcount يبدأ من 0. ما قيمة count بعد نقرة واحدة؟'),
      options: ['0', '1', '3', 'NaN'], answer: 1,
      why: t('Handler: setCount(count+1) ×3. Each call uses the same snapshot (0), so the result is 1.', 'المعالج: setCount(count+1) ثلاث مرات. كل استدعاء يستخدم اللقطة نفسها (0)، فالنتيجة 1.') },
    { type: 'bug', q: t('Which line is the bug?', 'أي سطر هو الخطأ؟'),
      lines: ['function Delete({ id, onDelete }) {', '  return (', '    <button onClick={onDelete(id)}>', '      Delete', '    </button>', '  );', '}'],
      answer: 2, why: t('onDelete(id) is called during render. Use onClick={() => onDelete(id)}.', 'تُستدعى onDelete(id) أثناء العرض. استخدم onClick={() => onDelete(id)}.') },
    { type: 'fill', q: t('Add 1 three times correctly.', 'أضف 1 ثلاث مرات بشكل صحيح.'),
      template: 'setScore(___ => s + 1); // ×3',
      options: ['s', 'score', 'this', 'prev()'], answer: 0,
      why: t('An updater function receives the pending state, so updates stack up.', 'دالة التحديث تستقبل الحالة المعلّقة، فتتراكم التحديثات.') },
    { type: 'tf', q: t('items.push(newItem); setItems(items); is a correct way to add an item.', 'items.push(newItem); setItems(items); طريقة صحيحة لإضافة عنصر.'), answer: false,
      why: t('push mutates state and the same array reference may not trigger a re-render. Use setItems([...items, newItem]).', 'push يعدّل الحالة مباشرة، ومرجع المصفوفة نفسه قد لا يُطلق إعادة عرض. استخدم setItems([...items, newItem]).') },
    { type: 'order', q: t('Order the steps React takes to update the screen.', 'رتّب الخطوات التي يتبعها React لتحديث الشاشة.'),
      items: t(['State update triggers a render', 'React calls your components', 'React commits DOM changes', 'Browser paints the screen'], ['تحديث الحالة يُطلق العرض', 'React يستدعي مكوناتك', 'React يثبّت تغييرات DOM', 'المتصفح يرسم الشاشة']),
      why: t('Trigger → render → commit, then the browser paints.', 'إطلاق ← عرض ← تثبيت، ثم يرسم المتصفح.') },
    { type: 'mcq', q: t('Which call removes the item with id 3 without mutating state?', 'أي استدعاء يحذف العنصر ذا المعرّف 3 دون تعديل الحالة مباشرة؟'),
      options: ['items.splice(2, 1)', 'setItems(items.filter(i => i.id !== 3))', 'delete items[2]', 'items.pop()'], answer: 1,
      why: t('filter() returns a new array; splice, delete and pop mutate the original.', 'filter() تُرجع مصفوفة جديدة؛ أما splice وdelete وpop فتعدّل الأصل.') },
    { type: 'tf', q: t('Rendering the same component twice gives each copy its own independent state.', 'عرض المكوّن نفسه مرتين يعطي كل نسخة حالتها المستقلة.'), answer: true,
      why: t('State is tied to the component\'s position in the tree, and is private to each instance.', 'الحالة مرتبطة بموضع المكوّن في الشجرة وخاصة بكل نسخة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a bus seat picker: a 10×4 seat grid where tapping toggles a seat, booked seats are disabled, a summary shows selected seats and total price (15,000 IQD per seat), with "Clear" and a max of 4 seats.',
      'ابنِ منتقي مقاعد حافلة: شبكة مقاعد 10×4 يبدّل النقر اختيار المقعد، والمقاعد المحجوزة معطلة، وملخص يُظهر المقاعد المختارة والسعر الإجمالي (15,000 دينار للمقعد)، مع زر "مسح" وحد أقصى 4 مقاعد.'),
    checklist: t(['Selected seats are stored in state as an array or Set copy (never mutated)', 'Handlers are passed, not called, in JSX', 'Updater functions are used where updates depend on previous state', 'Booked seats cannot be selected and the 4-seat limit shows a message', 'Total price is derived during render, not stored in state', 'Buttons have accessible labels such as "Seat 4A"'],
      ['المقاعد المختارة مخزنة في الحالة كمصفوفة أو نسخة Set (دون تعديل مباشر)', 'المعالجات تُمرَّر ولا تُستدعى في JSX', 'استُخدمت دوال التحديث حين يعتمد التحديث على الحالة السابقة', 'لا يمكن اختيار المقاعد المحجوزة، ويظهر تنبيه عند حد 4 مقاعد', 'السعر الإجمالي يُحسب أثناء العرض ولا يُخزن في الحالة', 'للأزرار تسميات متاحة مثل "Seat 4A"']),
    xp: 50,
  },
};

/* ============================== re3 ============================== */
const re3 = {
  id: 're3', level: 'intermediate', icon: 'Database',
  title: t('Managing State', 'إدارة الحالة'),
  desc: t('Declarative UI states, choosing state structure, lifting state, preserving and resetting state, reducers and context.',
    'حالات الواجهة التصريحية، واختيار بنية الحالة، ورفع الحالة، والحفاظ عليها وإعادة ضبطها، والمخفّضات (reducers)، والسياق (context).'),
  lessons: [
    {
      id: 're3-1', minutes: 7, title: t('Reacting to input with state', 'الاستجابة للإدخال بالحالة'),
      points: {
        en: [
          'React is declarative: you describe the UI for each state, instead of imperatively telling the DOM what to change.',
          'Start by identifying the visual states of a component, e.g. empty, typing, submitting, success and error.',
          'Determine what triggers each state change: human inputs (typing, clicking) and computer inputs (a response arriving).',
          'Represent the states with the minimum state variables — often a single status variable instead of many booleans.',
          'Remove impossible states: isSending and isSent both true should not be representable.',
        ],
        ar: [
          'React تصريحي: تصف الواجهة لكل حالة بدل أن تأمر DOM بما يجب تغييره خطوة بخطوة.',
          'ابدأ بتحديد الحالات المرئية للمكوّن، مثل: فارغ، وكتابة، وإرسال، ونجاح، وخطأ.',
          'حدّد ما يُطلق كل تغيير: مدخلات بشرية (الكتابة والنقر) ومدخلات حاسوبية (وصول استجابة).',
          'مثّل الحالات بأقل عدد من متغيرات الحالة، وغالبًا بمتغير status واحد بدل عدة قيم منطقية.',
          'أزل الحالات المستحيلة: يجب ألا يكون ممكنًا أن تكون isSending وisSent صحيحتين معًا.',
        ],
      },
      code: { lang: 'jsx', src: `import { useState } from 'react';

export default function Quiz() {
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState('typing'); // 'typing' | 'submitting' | 'success'
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    try {
      await submitForm(answer);
      setStatus('success');
    } catch (err) {
      setStatus('typing');
      setError(err);
    }
  }

  if (status === 'success') return <h1>That's right!</h1>;
  return (
    <form onSubmit={handleSubmit}>
      <textarea value={answer} onChange={e => setAnswer(e.target.value)} disabled={status === 'submitting'} />
      <button disabled={answer.length === 0 || status === 'submitting'}>Submit</button>
      {error && <p role="alert">{error.message}</p>}
    </form>
  );
}

function submitForm(answer) {
  return new Promise((resolve, reject) =>
    setTimeout(() => (answer.toLowerCase() === 'baghdad' ? resolve() : reject(new Error('Try again'))), 800)
  );
}` },
      sources: [R('learn/reacting-to-input-with-state', 'Reacting to Input with State')],
    },
    {
      id: 're3-2', minutes: 7, title: t('Choosing the state structure', 'اختيار بنية الحالة'),
      points: {
        en: [
          'Group related state: if two values always change together (x and y), store them in one object.',
          'Avoid contradictions and redundant state: if a value can be calculated from props or other state (fullName), compute it during render.',
          'Avoid duplication: store the selected item\'s id rather than a copy of the whole object.',
          'Avoid deeply nested state; prefer a flat ("normalized") structure keyed by ids.',
          'Do not copy props into state unless you deliberately want to ignore later updates (name it initialX).',
        ],
        ar: [
          'اجمع الحالة المترابطة: إذا كانت قيمتان تتغيران معًا دائمًا (x وy)، فخزّنهما في كائن واحد.',
          'تجنّب التناقض والحالة الزائدة: إذا أمكن حساب قيمة من الخصائص أو حالة أخرى (fullName)، فاحسبها أثناء العرض.',
          'تجنّب التكرار: خزّن معرّف العنصر المختار بدل نسخة من الكائن كاملًا.',
          'تجنّب الحالة المتداخلة بعمق، وفضّل بنية مسطحة ("مطبّعة") مفهرسة بالمعرّفات.',
          'لا تنسخ الخصائص إلى الحالة إلا إذا أردت عمدًا تجاهل تحديثاتها اللاحقة (وسمّها initialX).',
        ],
      },
      code: { lang: 'jsx', src: `// ❌ redundant + duplicated
const [fullName, setFullName] = useState('');
const [selectedTrip, setSelectedTrip] = useState(trips[0]);

// ✅ derive and store ids
const fullName = firstName + ' ' + lastName;
const [selectedId, setSelectedId] = useState(trips[0].id);
const selectedTrip = trips.find(t => t.id === selectedId);` },
      sources: [R('learn/choosing-the-state-structure', 'Choosing the State Structure')],
    },
    {
      id: 're3-3', minutes: 6, title: t('Sharing state between components', 'مشاركة الحالة بين المكونات'),
      points: {
        en: [
          'To make two components change together, remove state from both, move it to their closest common parent, and pass it down via props — "lifting state up".',
          'Pass event handlers down too, so children can ask the parent to change the state.',
          'A component whose important data is driven by props is "controlled"; one driven by its own local state is "uncontrolled".',
          'For each unique piece of state, choose one component that owns it — a single source of truth.',
        ],
        ar: [
          'لجعل مكونين يتغيران معًا، أزل الحالة منهما، وانقلها إلى أقرب أب مشترك، ومرّرها إليهما عبر الخصائص؛ وهذا ما يسمى "رفع الحالة".',
          'مرّر معالجات الأحداث أيضًا حتى يطلب الأبناء من الأب تغيير الحالة.',
          'المكوّن الذي تقوده الخصائص في بياناته المهمة يسمى "متحكَّمًا به" (controlled)، والذي تقوده حالته المحلية "غير متحكَّم به" (uncontrolled).',
          'لكل جزء فريد من الحالة، اختر مكوّنًا واحدًا يملكه؛ أي مصدرًا واحدًا للحقيقة.',
        ],
      },
      code: { lang: 'jsx', src: `import { useState } from 'react';

function Panel({ title, isActive, onShow, children }) {
  return (
    <section>
      <h3>{title}</h3>
      {isActive ? <p>{children}</p> : <button onClick={onShow}>Show</button>}
    </section>
  );
}

export default function Accordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <>
      <Panel title="Baghdad" isActive={activeIndex === 0} onShow={() => setActiveIndex(0)}>Capital of Iraq.</Panel>
      <Panel title="Basra" isActive={activeIndex === 1} onShow={() => setActiveIndex(1)}>Port city in the south.</Panel>
    </>
  );
}` },
      sources: [R('learn/sharing-state-between-components', 'Sharing State Between Components')],
    },
    {
      id: 're3-4', minutes: 7, title: t('Preserving and resetting state', 'الحفاظ على الحالة وإعادة ضبطها'),
      points: {
        en: [
          'State is tied to a position in the render tree, not to the component function or the JSX variable.',
          'The same component rendered at the same position keeps its state across re-renders.',
          'Rendering a different component at the same position, or removing it, resets the state of it and its subtree.',
          'Give a component a different key (<Chat key={contact.id} />) to force React to reset its state.',
          'Never define a component inside another one: it becomes a new type on every render, so its state resets every time.',
        ],
        ar: [
          'الحالة مرتبطة بموضع في شجرة العرض، لا بدالة المكوّن ولا بمتغير JSX.',
          'المكوّن نفسه المعروض في الموضع نفسه يحتفظ بحالته عبر عمليات إعادة العرض.',
          'عرض مكوّن مختلف في الموضع نفسه، أو إزالته، يعيد ضبط حالته وحالة شجرته الفرعية.',
          'أعطِ المكوّن مفتاحًا مختلفًا (<Chat key={contact.id} />) لإجبار React على إعادة ضبط حالته.',
          'لا تعرّف مكوّنًا داخل مكوّن آخر أبدًا: سيصبح نوعًا جديدًا في كل عرض فتُعاد ضبط حالته كل مرة.',
        ],
      },
      code: { lang: 'jsx', src: `export default function Messenger({ contact }) {
  // A new key = a fresh Chat with an empty draft
  return <Chat key={contact.id} contact={contact} />;
}` },
      sources: [R('learn/preserving-and-resetting-state', 'Preserving and Resetting State')],
    },
    {
      id: 're3-5', minutes: 8, title: t('Extracting state logic into a reducer', 'نقل منطق الحالة إلى مخفّض (reducer)'),
      points: {
        en: [
          'When many event handlers update state in complex ways, move the logic into a reducer function outside the component.',
          'Instead of setting state, handlers dispatch actions that describe what happened: dispatch({ type: "added", text }).',
          'A reducer takes (state, action) and returns the next state; it must be pure and must not mutate state.',
          'useReducer(reducer, initialState) returns [state, dispatch].',
          'Reducers make logic easier to test and debug because every change goes through one place.',
        ],
        ar: [
          'عندما تحدّث معالجات أحداث كثيرة الحالة بطرق معقدة، انقل المنطق إلى دالة مخفّض (reducer) خارج المكوّن.',
          'بدل ضبط الحالة، ترسل المعالجات إجراءات (actions) تصف ما حدث: dispatch({ type: "added", text }).',
          'يأخذ المخفّض (state, action) ويُرجع الحالة التالية؛ ويجب أن يكون نقيًا ولا يعدّل الحالة مباشرة.',
          'يُرجع useReducer(reducer, initialState) الزوج [state, dispatch].',
          'تسهّل المخفّضات اختبار المنطق وتصحيحه لأن كل تغيير يمر من مكان واحد.',
        ],
      },
      code: { lang: 'jsx', src: `import { useReducer } from 'react';

function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added':
      return [...tasks, { id: action.id, text: action.text, done: false }];
    case 'toggled':
      return tasks.map(t => (t.id === action.id ? { ...t, done: !t.done } : t));
    case 'deleted':
      return tasks.filter(t => t.id !== action.id);
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

export default function TaskApp() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  return (
    <button onClick={() => dispatch({ type: 'added', id: Date.now(), text: 'Study React' })}>
      Add task ({tasks.length})
    </button>
  );
}` },
      sources: [R('learn/extracting-state-logic-into-a-reducer', 'Extracting State Logic into a Reducer')],
    },
    {
      id: 're3-6', minutes: 8, title: t('Passing data deeply with context', 'تمرير البيانات بعمق بالسياق (context)'),
      points: {
        en: [
          'Context lets a parent provide data to the whole tree below it without passing props through every level ("prop drilling").',
          'Create it with createContext(defaultValue), provide it, and read it with useContext(MyContext) (or use(MyContext)).',
          'In React 19 you can render <ThemeContext value="dark"> directly as the provider; <ThemeContext.Provider> still works.',
          'Components read the value from the nearest provider above them; the default is used only when there is none.',
          'Combine a reducer with context to manage app-wide state, but try passing props or using children before reaching for context.',
        ],
        ar: [
          'يتيح السياق (context) للأب تقديم بيانات لكامل الشجرة تحته دون تمرير الخصائص عبر كل مستوى ("الحفر بالخصائص").',
          'أنشئه بـ createContext(defaultValue)، وقدّمه، واقرأه بـ useContext(MyContext) (أو use(MyContext)).',
          'في React 19 يمكنك عرض <ThemeContext value="dark"> مباشرة كمزوّد، وما زال <ThemeContext.Provider> يعمل.',
          'تقرأ المكونات القيمة من أقرب مزوّد فوقها، ولا تُستخدم القيمة الافتراضية إلا عند عدم وجوده.',
          'ادمج المخفّض مع السياق لإدارة حالة التطبيق كله، لكن جرّب تمرير الخصائص أو children قبل اللجوء إلى السياق.',
        ],
      },
      code: { lang: 'jsx', src: `import { createContext, useContext, useState } from 'react';

const LangContext = createContext('en');

function Greeting() {
  const lang = useContext(LangContext);
  return <h1 dir={lang === 'ar' ? 'rtl' : 'ltr'}>{lang === 'ar' ? 'مرحبًا' : 'Hello'}</h1>;
}

export default function App() {
  const [lang, setLang] = useState('ar');
  return (
    <LangContext value={lang}>
      <Greeting />
      <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>Switch</button>
    </LangContext>
  );
}` },
      sources: [R('learn/passing-data-deeply-with-context', 'Passing Data Deeply with Context'), R('learn/scaling-up-with-reducer-and-context', 'Scaling Up with Reducer and Context')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Two sibling components must always show the same selected tab. What should you do?', 'مكونان شقيقان يجب أن يعرضا دائمًا التبويب المختار نفسه. ماذا تفعل؟'),
      options: t(['Duplicate the state in both', 'Use a global variable', 'Lift the state up to their common parent', 'Use a ref'], ['تكرار الحالة في كليهما', 'استخدام متغير عام', 'رفع الحالة إلى أبيهما المشترك', 'استخدام ref']), answer: 2,
      why: t('The common parent owns the state and passes it down with handlers.', 'يملك الأب المشترك الحالة ويمرّرها مع المعالجات.') },
    { type: 'tf', q: t('Giving a component a new key resets its state.', 'إعطاء المكوّن مفتاحًا جديدًا يعيد ضبط حالته.'), answer: true,
      why: t('React treats a different key as a different component at that position.', 'يعامل React المفتاح المختلف كمكوّن مختلف في ذلك الموضع.') },
    { type: 'bug', q: t('Which line of this reducer is wrong?', 'أي سطر في هذا المخفّض خاطئ؟'),
      lines: ['function reducer(state, action) {', "  if (action.type === 'added') {", '    state.items.push(action.item);', '    return state;', '  }', '  return state;', '}'],
      answer: 2, why: t('Reducers must not mutate state. Return { ...state, items: [...state.items, action.item] }.', 'يجب ألا تعدّل المخفّضات الحالة. أرجِع { ...state, items: [...state.items, action.item] }.') },
    { type: 'fill', q: t('Complete the hook call.', 'أكمل استدعاء الخطاف.'),
      template: 'const [tasks, ___] = useReducer(tasksReducer, []);',
      options: ['dispatch', 'setTasks', 'reduce', 'action'], answer: 0,
      why: t('useReducer returns the state and a dispatch function.', 'يُرجع useReducer الحالة ودالة dispatch.') },
    { type: 'mcq', q: t('Which value should NOT be stored in state?', 'أي قيمة يجب ألا تُخزن في الحالة؟'),
      options: t(['The text typed in an input', 'Whether a menu is open', 'The selected trip id', 'fullName when firstName and lastName are already in state'], ['النص المكتوب في حقل', 'هل القائمة مفتوحة', 'معرّف الرحلة المختارة', 'fullName بينما firstName وlastName موجودان في الحالة']), answer: 3,
      why: t('fullName is redundant; derive it during render.', 'fullName زائدة؛ احسبها أثناء العرض.') },
    { type: 'order', q: t('Order the steps to set up context.', 'رتّب خطوات إعداد السياق.'),
      items: t(['Create the context with createContext', 'Provide a value high in the tree', 'Read it with useContext in a child', 'Update the provided state to re-render consumers'], ['إنشاء السياق بـ createContext', 'تقديم قيمة في أعلى الشجرة', 'قراءتها بـ useContext في مكوّن ابن', 'تحديث الحالة المقدَّمة لإعادة عرض المستهلكين']),
      why: t('Create → provide → consume; changing the provided value re-renders readers.', 'إنشاء ← تقديم ← استهلاك؛ وتغيير القيمة المقدَّمة يعيد عرض القارئين.') },
    { type: 'tf', q: t('Defining a component inside another component is a good way to keep code close together.', 'تعريف مكوّن داخل مكوّن آخر طريقة جيدة لإبقاء الشيفرة متقاربة.'), answer: false,
      why: t('It creates a new component type each render, resetting its state and hurting performance.', 'يُنشئ نوع مكوّن جديدًا في كل عرض، فيعيد ضبط حالته ويضر بالأداء.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a bilingual to-do/study planner: tasks managed by useReducer (add, edit, toggle, delete, clear done), a filter (all/active/done), and a LanguageContext that switches the whole UI between Arabic (RTL) and English.',
      'ابنِ مخطط مهام/دراسة ثنائي اللغة: المهام تُدار بـ useReducer (إضافة، وتعديل، وتبديل، وحذف، ومسح المنتهية)، ومرشّح (الكل/النشطة/المنتهية)، وLanguageContext يبدّل الواجهة كلها بين العربية (RTL) والإنجليزية.'),
    checklist: t(['All task changes go through a pure reducer with named action types', 'The filtered list is derived, not stored as separate state', 'Form uses a single status value instead of contradictory booleans', 'LanguageContext sets dir and lang on the root element', 'Editing a different task resets the edit form using key', 'No state is duplicated between components'],
      ['كل تغييرات المهام تمر عبر مخفّض نقي بأنواع إجراءات مسمّاة', 'القائمة المرشّحة محسوبة ولا تُخزن كحالة منفصلة', 'النموذج يستخدم قيمة status واحدة بدل قيم منطقية متناقضة', 'يضبط LanguageContext الخاصيتين dir وlang على العنصر الجذري', 'تعديل مهمة مختلفة يعيد ضبط نموذج التعديل باستخدام key', 'لا حالة مكررة بين المكونات']),
    xp: 50,
  },
};

/* ============================== re4 ============================== */
const re4 = {
  id: 're4', level: 'intermediate', icon: 'DoorOpen',
  title: t('Escape Hatches', 'منافذ الهروب'),
  desc: t('Refs, DOM refs, Effects, when you do not need an Effect, the Effect lifecycle, useEffectEvent and custom Hooks.',
    'المراجع (refs)، ومراجع DOM، والتأثيرات (Effects)، ومتى لا تحتاج تأثيرًا، ودورة حياة التأثير، وuseEffectEvent، والخطافات المخصصة.'),
  lessons: [
    {
      id: 're4-1', minutes: 6, title: t('Referencing values with refs', 'حفظ القيم بالمراجع (refs)'),
      points: {
        en: [
          'useRef(initialValue) returns an object { current } that persists between renders.',
          'Changing ref.current does not trigger a re-render, unlike state.',
          'Use refs for values that do not affect the rendered output: timeout ids, interval ids, DOM elements.',
          'Do not read or write ref.current during rendering (except for lazy initialization); do it in event handlers or Effects.',
        ],
        ar: [
          'يُرجع useRef(initialValue) كائنًا { current } يبقى بين عمليات العرض.',
          'تغيير ref.current لا يُطلق إعادة عرض، بخلاف الحالة.',
          'استخدم المراجع للقيم التي لا تؤثر على المخرجات المعروضة: معرّفات المهلات والفواصل الزمنية وعناصر DOM.',
          'لا تقرأ ref.current ولا تكتبه أثناء العرض (إلا للتهيئة الكسولة)، بل في معالجات الأحداث أو التأثيرات.',
        ],
      },
      code: { lang: 'jsx', src: `import { useRef, useState } from 'react';

export default function Stopwatch() {
  const [startTime, setStartTime] = useState(null);
  const [now, setNow] = useState(null);
  const intervalRef = useRef(null);

  function handleStart() {
    setStartTime(Date.now());
    setNow(Date.now());
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => setNow(Date.now()), 10);
  }
  const seconds = startTime && now ? (now - startTime) / 1000 : 0;
  return (
    <>
      <p>{seconds.toFixed(2)}s</p>
      <button onClick={handleStart}>Start</button>
      <button onClick={() => clearInterval(intervalRef.current)}>Stop</button>
    </>
  );
}` },
      sources: [R('learn/referencing-values-with-refs', 'Referencing Values with Refs')],
    },
    {
      id: 're4-2', minutes: 7, title: t('Manipulating the DOM with refs', 'التعامل مع DOM بالمراجع'),
      points: {
        en: [
          'Attach a ref to a JSX element (<input ref={inputRef} />) and React sets ref.current to the DOM node after commit.',
          'Use DOM refs for focus, scrolling, measuring and calling browser APIs — not for changing content React manages.',
          'In React 19, function components receive ref as a regular prop, so forwardRef is no longer needed for new code.',
          'Ref callbacks can return a cleanup function that runs when the element is removed.',
          'useImperativeHandle lets a component expose only a limited set of methods through its ref.',
        ],
        ar: [
          'اربط مرجعًا بعنصر JSX (<input ref={inputRef} />) وسيضبط React قيمة ref.current على عقدة DOM بعد التثبيت.',
          'استخدم مراجع DOM للتركيز والتمرير والقياس واستدعاء واجهات المتصفح، لا لتغيير محتوى يديره React.',
          'في React 19 تستقبل مكونات الدوال ref كخاصية عادية، فلم يعد forwardRef ضروريًا للشيفرة الجديدة.',
          'يمكن لدوال المراجع (ref callbacks) أن تُرجع دالة تنظيف تعمل عند إزالة العنصر.',
          'يتيح useImperativeHandle للمكوّن كشف مجموعة محدودة فقط من الدوال عبر مرجعه.',
        ],
      },
      code: { lang: 'jsx', src: `import { useRef } from 'react';

// React 19: ref is just a prop
function SearchInput({ ref, ...props }) {
  return <input ref={ref} type="search" {...props} />;
}

export default function SearchBar() {
  const inputRef = useRef(null);
  return (
    <>
      <SearchInput ref={inputRef} placeholder="Search trips" aria-label="Search trips" />
      <button onClick={() => inputRef.current.focus()}>Focus search</button>
    </>
  );
}` },
      sources: [R('learn/manipulating-the-dom-with-refs', 'Manipulating the DOM with Refs'), { label: 'react.dev — React 19 release post', url: 'https://react.dev/blog/2024/12/05/react-19' }],
    },
    {
      id: 're4-3', minutes: 8, title: t('Synchronizing with Effects', 'المزامنة بالتأثيرات (Effects)'),
      points: {
        en: [
          'Effects let you synchronize a component with an external system (a network connection, a browser API, a third-party widget) after rendering.',
          'useEffect(setup, dependencies) runs setup after commit, and again whenever a dependency changes.',
          'Return a cleanup function to undo the setup (disconnect, remove listener, clear timer); it runs before the next setup and on unmount.',
          'An empty array [] runs the Effect only after mounting; no array runs it after every render.',
          'In development StrictMode mounts components twice (setup → cleanup → setup) to reveal missing cleanups.',
          'When fetching in an Effect, ignore stale responses with a flag in cleanup — or better, use a framework or a data library.',
        ],
        ar: [
          'تتيح التأثيرات (Effects) مزامنة المكوّن مع نظام خارجي (اتصال شبكي، أو واجهة متصفح، أو أداة طرف ثالث) بعد العرض.',
          'يشغّل useEffect(setup, dependencies) دالة الإعداد بعد التثبيت، ومجددًا كلما تغيّرت إحدى الاعتماديات.',
          'أرجِع دالة تنظيف تلغي الإعداد (قطع الاتصال، وإزالة المستمع، ومسح المؤقت)، وتعمل قبل الإعداد التالي وعند إزالة المكوّن.',
          'المصفوفة الفارغة [] تشغّل التأثير بعد التركيب فقط، وغياب المصفوفة يشغّله بعد كل عرض.',
          'في وضع التطوير يركّب StrictMode المكونات مرتين (إعداد ← تنظيف ← إعداد) ليكشف التنظيف المفقود.',
          'عند جلب البيانات في تأثير، تجاهل الاستجابات القديمة بعلامة في التنظيف، أو الأفضل استخدام إطار عمل أو مكتبة بيانات.',
        ],
      },
      code: { lang: 'jsx', src: `import { useEffect, useState } from 'react';

export default function Weather({ city }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetch('/api/weather?city=' + encodeURIComponent(city))
      .then(r => r.json())
      .then(json => { if (!ignore) setData(json); });
    return () => { ignore = true; }; // avoid race conditions
  }, [city]);

  return <p>{data ? data.temp + '°C' : 'Loading…'}</p>;
}` },
      sources: [R('learn/synchronizing-with-effects', 'Synchronizing with Effects')],
    },
    {
      id: 're4-4', minutes: 7, title: t('You might not need an Effect', 'قد لا تحتاج تأثيرًا'),
      points: {
        en: [
          'If something can be calculated from props or state, compute it during rendering instead of syncing it with an Effect.',
          'Cache expensive calculations with useMemo (or let the React Compiler do it) rather than storing them in state via an Effect.',
          'To reset all state when a prop changes, pass a key instead of resetting state in an Effect.',
          'Code that runs because the user did something (submit, click, buy) belongs in the event handler, not in an Effect.',
          'Avoid chains of Effects that set state to trigger each other; calculate what you can during render and update in the handler.',
        ],
        ar: [
          'إذا أمكن حساب شيء من الخصائص أو الحالة، فاحسبه أثناء العرض بدل مزامنته بتأثير.',
          'خزّن الحسابات المكلفة مؤقتًا بـ useMemo (أو اترك ذلك لـ React Compiler) بدل حفظها في الحالة عبر تأثير.',
          'لإعادة ضبط كل الحالة عند تغيّر خاصية، مرّر key بدل إعادة الضبط داخل تأثير.',
          'الشيفرة التي تعمل لأن المستخدم فعل شيئًا (إرسال، نقر، شراء) مكانها معالج الحدث لا التأثير.',
          'تجنّب سلاسل التأثيرات التي تضبط الحالة لتطلق بعضها؛ احسب ما يمكن أثناء العرض وحدّث داخل المعالج.',
        ],
      },
      code: { lang: 'jsx', src: `// ❌ Redundant state + unnecessary Effect
const [fullName, setFullName] = useState('');
useEffect(() => { setFullName(first + ' ' + last); }, [first, last]);

// ✅ Calculate during render
const fullName = first + ' ' + last;

// ✅ Expensive? memoize
const visible = useMemo(() => filterTrips(trips, query), [trips, query]);` },
      sources: [R('learn/you-might-not-need-an-effect', 'You Might Not Need an Effect')],
    },
    {
      id: 're4-5', minutes: 8, title: t('Effect lifecycle and useEffectEvent', 'دورة حياة التأثير و useEffectEvent'),
      points: {
        en: [
          'Think of each Effect as starting and stopping synchronization, not as mount/unmount lifecycle methods.',
          'Every reactive value (props, state, values derived from them) used inside an Effect must be in its dependency array; the linter checks this.',
          'To remove a dependency, prove it is not needed: move objects/functions inside the Effect or outside the component.',
          'useEffectEvent (stable since React 19.2) extracts non-reactive logic: an Effect Event always sees the latest props and state without re-running the Effect.',
          'Only call Effect Events from inside Effects, and do not list them in dependencies.',
        ],
        ar: [
          'فكّر في كل تأثير على أنه بدء للمزامنة وإيقاف لها، لا كدوال دورة حياة للتركيب والإزالة.',
          'كل قيمة تفاعلية (الخصائص، والحالة، والقيم المشتقة منها) تُستخدم داخل التأثير يجب أن تكون في مصفوفة اعتمادياته، وأداة الفحص (linter) تتحقق من ذلك.',
          'لإزالة اعتمادية، أثبت أنها غير لازمة: انقل الكائنات/الدوال داخل التأثير أو خارج المكوّن.',
          'يستخرج useEffectEvent (مستقر منذ React 19.2) المنطق غير التفاعلي: يرى حدث التأثير دائمًا أحدث الخصائص والحالة دون إعادة تشغيل التأثير.',
          'استدعِ أحداث التأثير من داخل التأثيرات فقط، ولا تضعها في الاعتماديات.',
        ],
      },
      code: { lang: 'jsx', src: `import { useEffect, useEffectEvent } from 'react';

function ChatRoom({ roomId, theme }) {
  const onConnected = useEffectEvent(() => {
    showNotification('Connected!', theme); // reads latest theme
  });

  useEffect(() => {
    const connection = createConnection(roomId);
    connection.on('connected', () => onConnected());
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]); // theme changes do NOT reconnect

  return <h1>Welcome to {roomId}</h1>;
}` },
      sources: [R('learn/lifecycle-of-reactive-effects', 'Lifecycle of Reactive Effects'), R('learn/separating-events-from-effects', 'Separating Events from Effects')],
    },
    {
      id: 're4-6', minutes: 7, title: t('Reusing logic with custom Hooks', 'إعادة استخدام المنطق بالخطافات المخصصة'),
      points: {
        en: [
          'A custom Hook is a function whose name starts with use and that calls other Hooks.',
          'Custom Hooks share stateful logic, not state itself: each call gets its own independent state.',
          'Name Hooks after what they do (useOnlineStatus, useChatRoom), not after lifecycle (useMount).',
          'Wrapping Effects in custom Hooks makes data flow explicit and makes it easier to migrate to better APIs later.',
          'For subscribing to external stores, React provides useSyncExternalStore.',
        ],
        ar: [
          'الخطاف المخصص (custom Hook) دالة يبدأ اسمها بـ use وتستدعي خطافات أخرى.',
          'تشارك الخطافات المخصصة المنطق ذا الحالة، لا الحالة نفسها: كل استدعاء يحصل على حالته المستقلة.',
          'سمِّ الخطافات بحسب وظيفتها (useOnlineStatus وuseChatRoom) لا بحسب دورة الحياة (useMount).',
          'تغليف التأثيرات في خطافات مخصصة يوضّح تدفق البيانات ويسهّل الانتقال لاحقًا إلى واجهات أفضل.',
          'للاشتراك في مخازن خارجية، يوفر React الخطاف useSyncExternalStore.',
        ],
      },
      code: { lang: 'jsx', src: `import { useEffect, useState } from 'react';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  return isOnline;
}

function StatusBar() {
  const isOnline = useOnlineStatus();
  return <p>{isOnline ? 'Online' : 'Offline — bookings will sync later'}</p>;
}` },
      sources: [R('learn/reusing-logic-with-custom-hooks', 'Reusing Logic with Custom Hooks')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What happens when you change ref.current?', 'ماذا يحدث عندما تغيّر ref.current؟'),
      options: t(['The component re-renders', 'Nothing re-renders; the value is kept', 'React throws an error', 'The state resets'], ['يُعاد عرض المكوّن', 'لا يُعاد العرض؛ وتُحفظ القيمة', 'يرمي React خطأ', 'تُعاد ضبط الحالة']), answer: 1,
      why: t('Refs are mutable boxes that do not trigger renders.', 'المراجع صناديق قابلة للتغيير لا تُطلق العرض.') },
    { type: 'bug', q: t('Which line causes a problem?', 'أي سطر يسبب مشكلة؟'),
      lines: ['function Clock() {', '  const [time, setTime] = useState(new Date());', '  useEffect(() => {', '    const id = setInterval(() => setTime(new Date()), 1000);', '  }, []);', '  return <p>{time.toLocaleTimeString()}</p>;', '}'],
      answer: 4, why: t('The Effect never clears the interval. Return () => clearInterval(id) before closing it.', 'لا يمسح التأثير الفاصل الزمني أبدًا. أرجِع () => clearInterval(id) قبل إغلاقه.') },
    { type: 'tf', q: t('If a value can be computed from props and state, you should compute it during render rather than in an Effect.', 'إذا أمكن حساب قيمة من الخصائص والحالة، فيجب حسابها أثناء العرض لا في تأثير.'), answer: true,
      why: t('This avoids extra renders and out-of-sync state.', 'هذا يتجنب عمليات عرض إضافية وحالة غير متزامنة.') },
    { type: 'fill', q: t('Read the latest theme inside an Effect without re-running it.', 'اقرأ أحدث theme داخل تأثير دون إعادة تشغيله.'),
      template: 'const onConnected = ___(() => notify(theme));',
      options: ['useEffectEvent', 'useCallback', 'useMemo', 'useRef'], answer: 0,
      why: t('Effect Events read the latest values but are not reactive dependencies.', 'أحداث التأثير تقرأ أحدث القيم لكنها ليست اعتماديات تفاعلية.') },
    { type: 'order', q: t('Order what happens in development StrictMode for an Effect.', 'رتّب ما يحدث في وضع StrictMode أثناء التطوير لتأثير ما.'),
      items: t(['Component renders', 'Effect setup runs', 'Cleanup runs (simulated unmount)', 'Setup runs again'], ['يُعرض المكوّن', 'تعمل دالة الإعداد', 'يعمل التنظيف (إزالة محاكاة)', 'يعمل الإعداد مرة أخرى']),
      why: t('The extra setup/cleanup cycle reveals missing cleanup logic.', 'دورة الإعداد/التنظيف الإضافية تكشف منطق التنظيف المفقود.') },
    { type: 'mcq', q: t('In React 19, how does a function component receive a ref from its parent?', 'في React 19، كيف يستقبل مكوّن الدالة مرجعًا من أبيه؟'),
      options: t(['Only via forwardRef', 'Via context', 'Via this.refs', 'As a regular prop named ref'], ['فقط عبر forwardRef', 'عبر السياق', 'عبر this.refs', 'كخاصية عادية اسمها ref']), answer: 3,
      why: t('React 19 passes ref as a prop to function components; forwardRef is no longer needed.', 'يمرّر React 19 المرجع كخاصية لمكونات الدوال؛ ولم يعد forwardRef ضروريًا.') },
    { type: 'tf', q: t('Two components calling the same custom Hook share the same state.', 'مكونان يستدعيان الخطاف المخصص نفسه يتشاركان الحالة نفسها.'), answer: false,
      why: t('Custom Hooks share logic; each call has its own state.', 'تشارك الخطافات المخصصة المنطق، ولكل استدعاء حالته الخاصة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a "live trip tracker" page: a useOnlineStatus Hook, a useCountdown(departureTime) Hook with proper cleanup, a search input focused on load via a ref, and a room-style connection Effect that uses useEffectEvent to show a toast with the current theme without reconnecting.',
      'ابنِ صفحة "متتبع الرحلة المباشر": خطاف useOnlineStatus، وخطاف useCountdown(departureTime) بتنظيف صحيح، وحقل بحث يُركَّز عليه عند التحميل عبر ref، وتأثير اتصال يستخدم useEffectEvent لإظهار إشعار بالسمة الحالية دون إعادة الاتصال.'),
    checklist: t(['Every Effect that subscribes or starts a timer returns a cleanup', 'Dependency arrays are complete with no lint warnings', 'No Effect is used for values that can be derived during render', 'useEffectEvent is used for the non-reactive notification logic', 'Custom Hooks start with "use" and return only what callers need', 'The app works correctly under StrictMode double-mount'],
      ['كل تأثير يشترك أو يبدأ مؤقتًا يُرجع دالة تنظيف', 'مصفوفات الاعتماديات كاملة دون تحذيرات من أداة الفحص', 'لا يُستخدم تأثير لقيم يمكن حسابها أثناء العرض', 'استُخدم useEffectEvent لمنطق الإشعار غير التفاعلي', 'الخطافات المخصصة تبدأ بـ "use" وتُرجع ما يحتاجه المستدعي فقط', 'يعمل التطبيق بشكل صحيح مع التركيب المزدوج في StrictMode']),
    xp: 50,
  },
};

/* ============================== re5 ============================== */
const re5 = {
  id: 're5', level: 'advanced', icon: 'Gauge',
  title: t('Performance & React 19', 'الأداء و React 19'),
  desc: t('memo, useMemo and useCallback, React Compiler 1.0, lazy and Suspense, transitions, Actions (useActionState, useFormStatus, useOptimistic), use() and <Activity>.',
    'memo وuseMemo وuseCallback، وReact Compiler 1.0، وlazy وSuspense، والانتقالات، والإجراءات (useActionState وuseFormStatus وuseOptimistic)، وuse() و<Activity>.'),
  lessons: [
    {
      id: 're5-1', minutes: 7, title: t('memo, useMemo and useCallback', 'memo و useMemo و useCallback'),
      points: {
        en: [
          'memo(Component) skips re-rendering a component when its props are unchanged (compared with Object.is).',
          'useMemo(() => compute(a, b), [a, b]) caches the result of an expensive calculation between renders.',
          'useCallback(fn, deps) caches a function definition, useful when passing callbacks to memoized children.',
          'Memoization is a performance optimization, not a guarantee; your code must still work correctly without it.',
          'Measure first with the React DevTools Profiler — most components do not need manual memoization, especially with the React Compiler.',
        ],
        ar: [
          'يتخطى memo(Component) إعادة عرض المكوّن عندما لا تتغير خصائصه (بالمقارنة عبر Object.is).',
          'يخزّن useMemo(() => compute(a, b), [a, b]) نتيجة حساب مكلف مؤقتًا بين عمليات العرض.',
          'يخزّن useCallback(fn, deps) تعريف الدالة مؤقتًا، وهو مفيد عند تمرير دوال إلى أبناء مُذكَّرين (memoized).',
          'الحفظ المؤقت (memoization) تحسين للأداء لا ضمان؛ يجب أن تعمل شيفرتك بشكل صحيح بدونه.',
          'قِس أولًا بأداة Profiler في React DevTools؛ فمعظم المكونات لا تحتاج حفظًا مؤقتًا (memoization) يدويًا، خاصة مع React Compiler.',
        ],
      },
      code: { lang: 'jsx', src: `import { memo, useCallback, useMemo, useState } from 'react';

const TripRow = memo(function TripRow({ trip, onBook }) {
  return <li>{trip.to} <button onClick={() => onBook(trip.id)}>Book</button></li>;
});

export default function Trips({ trips }) {
  const [query, setQuery] = useState('');
  const visible = useMemo(
    () => trips.filter(t => t.to.toLowerCase().includes(query.toLowerCase())),
    [trips, query]
  );
  const handleBook = useCallback(id => console.log('book', id), []);
  return (
    <>
      <input value={query} onChange={e => setQuery(e.target.value)} aria-label="Filter" />
      <ul>{visible.map(t => <TripRow key={t.id} trip={t} onBook={handleBook} />)}</ul>
    </>
  );
}` },
      sources: [{ label: 'react.dev — memo', url: 'https://react.dev/reference/react/memo' }, { label: 'react.dev — useMemo', url: 'https://react.dev/reference/react/useMemo' }],
    },
    {
      id: 're5-2', minutes: 6, title: t('React Compiler', 'مُصرّف React (React Compiler)'),
      points: {
        en: [
          'React Compiler is a build-time tool that automatically memoizes components and values, reducing the need for memo, useMemo and useCallback.',
          'Version 1.0 was released as stable in October 2025 and works with React 17+ (React 19 is the best fit).',
          'It relies on your code following the Rules of React: pure components, immutable props/state, and Hooks called unconditionally.',
          'The compiler-powered rules in eslint-plugin-react-hooks flag code that breaks those rules.',
          'You can opt a specific component out with the "use no memo" directive while you fix it.',
        ],
        ar: [
          'React Compiler أداة تعمل وقت البناء تذكّر المكونات والقيم تلقائيًا، فتقلل الحاجة إلى memo وuseMemo وuseCallback.',
          'صدر الإصدار 1.0 مستقرًا في أكتوبر 2025، ويعمل مع React 17 فما فوق (وReact 19 هو الأنسب).',
          'يعتمد على التزام شيفرتك بقواعد React: مكونات نقية، وخصائص وحالة غير معدّلة، وخطافات تُستدعى دون شروط.',
          'قواعد الفحص المدعومة بالمُصرّف في eslint-plugin-react-hooks تنبّه إلى الشيفرة التي تخالف تلك القواعد.',
          'يمكنك استثناء مكوّن معيّن بالتوجيه "use no memo" ريثما تصلحه.',
        ],
      },
      code: { lang: 'jsx', src: `// npm install -D babel-plugin-react-compiler@latest
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      babel: { plugins: ['babel-plugin-react-compiler'] },
    }),
  ],
});` },
      sources: [R('learn/react-compiler', 'React Compiler'), { label: 'react.dev — React Compiler v1.0', url: 'https://react.dev/blog/2025/10/07/react-compiler-1' }],
    },
    {
      id: 're5-3', minutes: 6, title: t('Code splitting with lazy and Suspense', 'تقسيم الشيفرة بـ lazy و Suspense'),
      points: {
        en: [
          'lazy(() => import("./Page.jsx")) loads a component\'s code only when it is first rendered.',
          'Declare lazy components at the top level of a module, never inside another component.',
          'Wrap lazy or data-loading components in <Suspense fallback={<Spinner />}> to show a fallback while they load.',
          'Place Suspense boundaries thoughtfully: nested boundaries reveal content progressively instead of all at once.',
        ],
        ar: [
          'يحمّل lazy(() => import("./Page.jsx")) شيفرة المكوّن فقط عند عرضه لأول مرة.',
          'عرّف المكونات الكسولة في المستوى الأعلى من الوحدة، ولا تعرّفها داخل مكوّن آخر أبدًا.',
          'غلّف المكونات الكسولة أو التي تحمّل بيانات بـ <Suspense fallback={<Spinner />}> لعرض بديل أثناء التحميل.',
          'ضع حدود Suspense بعناية: الحدود المتداخلة تكشف المحتوى تدريجيًا بدل دفعة واحدة.',
        ],
      },
      code: { lang: 'jsx', src: `import { lazy, Suspense } from 'react';

const SeatMap = lazy(() => import('./SeatMap.jsx'));

export default function Booking() {
  return (
    <Suspense fallback={<p>Loading seat map…</p>}>
      <SeatMap />
    </Suspense>
  );
}` },
      sources: [{ label: 'react.dev — lazy', url: 'https://react.dev/reference/react/lazy' }, { label: 'react.dev — Suspense', url: 'https://react.dev/reference/react/Suspense' }],
    },
    {
      id: 're5-4', minutes: 6, title: t('Transitions and deferred values', 'الانتقالات والقيم المؤجلة'),
      points: {
        en: [
          'useTransition returns [isPending, startTransition] and marks a state update as non-urgent so the UI stays responsive.',
          'Urgent updates (typing) interrupt transitions; React keeps showing the old UI until the new one is ready.',
          'startTransition can take async functions in React 19 — these are called Actions.',
          'useDeferredValue(value) lets part of the UI lag behind, e.g. rendering a slow results list from a deferred query.',
        ],
        ar: [
          'يُرجع useTransition الزوج [isPending, startTransition] ويعلّم تحديث الحالة بأنه غير عاجل لتبقى الواجهة مستجيبة.',
          'التحديثات العاجلة (الكتابة) تقاطع الانتقالات، ويستمر React في عرض الواجهة القديمة حتى تجهز الجديدة.',
          'يمكن أن يستقبل startTransition دوال غير متزامنة في React 19، وتسمى هذه الدوال "إجراءات" (Actions).',
          'يتيح useDeferredValue(value) لجزء من الواجهة أن يتأخر قليلًا، مثل عرض قائمة نتائج بطيئة من استعلام مؤجل.',
        ],
      },
      code: { lang: 'jsx', src: `import { useState, useTransition } from 'react';

export default function Tabs() {
  const [tab, setTab] = useState('trips');
  const [isPending, startTransition] = useTransition();

  function select(next) {
    startTransition(() => setTab(next)); // non-blocking
  }
  return (
    <>
      <button onClick={() => select('trips')}>Trips</button>
      <button onClick={() => select('history')}>History {isPending && '…'}</button>
      {tab === 'trips' ? <TripsTab /> : <SlowHistoryTab />}
    </>
  );
}` },
      sources: [{ label: 'react.dev — useTransition', url: 'https://react.dev/reference/react/useTransition' }, { label: 'react.dev — useDeferredValue', url: 'https://react.dev/reference/react/useDeferredValue' }],
    },
    {
      id: 're5-5', minutes: 9, title: t('Actions: useActionState, useFormStatus, useOptimistic', 'الإجراءات: useActionState و useFormStatus و useOptimistic'),
      points: {
        en: [
          'In React 19 you can pass a function to <form action={fn}>; React calls it with the FormData and resets uncontrolled fields after success.',
          'useActionState(action, initialState) returns [state, formAction, isPending]; the action receives (previousState, formData) and returns the next state.',
          'useFormStatus() — imported from react-dom — gives { pending, data, method, action } of the parent <form>; call it in a component rendered inside the form.',
          'useOptimistic(state, updateFn) shows an optimistic value immediately while an Action runs, and React reverts it automatically if the Action fails.',
          'Always validate again on the server; client validation is only for a better experience.',
        ],
        ar: [
          'في React 19 يمكنك تمرير دالة إلى <form action={fn}>؛ فيستدعيها React مع FormData ويعيد ضبط الحقول غير المتحكَّم بها بعد النجاح.',
          'يُرجع useActionState(action, initialState) القيم [state, formAction, isPending]؛ ويستقبل الإجراء (previousState, formData) ويُرجع الحالة التالية.',
          'يعطي useFormStatus() (المستورد من react-dom) القيم { pending, data, method, action } للنموذج الأب؛ ويُستدعى في مكوّن معروض داخل النموذج.',
          'يعرض useOptimistic(state, updateFn) قيمة متفائلة فورًا أثناء تشغيل الإجراء، ويتراجع React عنها تلقائيًا إن فشل الإجراء.',
          'تحقّق دائمًا من البيانات مجددًا على الخادم؛ فالتحقق في المتصفح لتحسين التجربة فقط.',
        ],
      },
      code: { lang: 'jsx', src: `import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? 'Booking…' : 'Book seat'}</button>;
}

async function bookSeat(prevState, formData) {
  const phone = formData.get('phone');
  if (!/^07\\d{9}$/.test(phone)) return { error: 'Enter a valid 11-digit number' };
  await saveBooking(phone);
  return { error: null, ok: true };
}

export default function BookingForm() {
  const [state, formAction] = useActionState(bookSeat, { error: null });
  return (
    <form action={formAction}>
      <label htmlFor="phone">Phone</label>
      <input id="phone" name="phone" type="tel" />
      <SubmitButton />
      {state.error && <p role="alert">{state.error}</p>}
      {state.ok && <p>Booked!</p>}
    </form>
  );
}` },
      sources: [{ label: 'react.dev — useActionState', url: 'https://react.dev/reference/react/useActionState' }, { label: 'react.dev — useFormStatus', url: 'https://react.dev/reference/react-dom/hooks/useFormStatus' }],
    },
    {
      id: 're5-6', minutes: 7, title: t('use(), <Activity> and other React 19 features', 'use() و <Activity> وميزات أخرى في React 19'),
      points: {
        en: [
          'use(resource) reads a Promise or a Context during render; with a Promise it suspends until it resolves (pair it with Suspense).',
          'Unlike other Hooks, use can be called inside conditions and loops.',
          'Do not create the Promise inside the component render; pass a cached Promise in (e.g. from a framework or a Server Component).',
          'React 19.2 added <Activity mode="visible" | "hidden">: hidden content keeps its state while its Effects are cleaned up and its updates are deferred.',
          'React 19 also supports rendering <title>, <meta> and <link> inside components (hoisted to <head>) and ref cleanup functions.',
        ],
        ar: [
          'يقرأ use(resource) وعدًا (Promise) أو سياقًا أثناء العرض؛ ومع الوعد يعلّق العرض حتى يتحقق (استخدمه مع Suspense).',
          'بخلاف بقية الخطافات، يمكن استدعاء use داخل الشروط والحلقات.',
          'لا تُنشئ الوعد داخل عرض المكوّن؛ بل مرّر وعدًا مخزّنًا مؤقتًا (مثلًا من إطار عمل أو من مكوّن خادم).',
          'أضاف React 19.2 المكوّن <Activity mode="visible" | "hidden">: المحتوى المخفي يحتفظ بحالته بينما تُنظَّف تأثيراته وتؤجَّل تحديثاته.',
          'يدعم React 19 أيضًا عرض <title> و<meta> و<link> داخل المكونات (تُرفع إلى <head>)، ودوال التنظيف للمراجع.',
        ],
      },
      code: { lang: 'jsx', src: `import { Activity, Suspense, use, useState } from 'react';

function Comments({ commentsPromise }) {
  const comments = use(commentsPromise); // suspends until resolved
  return <ul>{comments.map(c => <li key={c.id}>{c.text}</li>)}</ul>;
}

export default function Post({ commentsPromise }) {
  const [showSidebar, setShowSidebar] = useState(true);
  return (
    <>
      <title>Trip reviews</title>
      <Activity mode={showSidebar ? 'visible' : 'hidden'}>
        <Sidebar />
      </Activity>
      <button onClick={() => setShowSidebar(s => !s)}>Toggle sidebar</button>
      <Suspense fallback={<p>Loading comments…</p>}>
        <Comments commentsPromise={commentsPromise} />
      </Suspense>
    </>
  );
}` },
      sources: [{ label: 'react.dev — use', url: 'https://react.dev/reference/react/use' }, { label: 'react.dev — React 19.2', url: 'https://react.dev/blog/2025/10/01/react-19-2' }],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Where is useFormStatus imported from?', 'من أين يُستورد useFormStatus؟'),
      options: ["'react'", "'react-dom'", "'react-router'", "'next/form'"], answer: 1,
      why: t('useFormStatus is a react-dom Hook; useActionState and useOptimistic come from react.', 'useFormStatus خطاف من react-dom، أما useActionState وuseOptimistic فمن react.') },
    { type: 'fill', q: t('Complete the hook result.', 'أكمل ناتج الخطاف.'),
      template: 'const [state, ___, isPending] = useActionState(save, null);',
      options: ['formAction', 'setState', 'dispatch', 'pending'], answer: 0,
      why: t('useActionState returns [state, formAction, isPending]; pass formAction to <form action>.', 'يُرجع useActionState القيم [state, formAction, isPending]؛ ومرّر formAction إلى <form action>.') },
    { type: 'tf', q: t('The use() API can be called inside an if statement.', 'يمكن استدعاء use() داخل جملة if.'), answer: true,
      why: t('use is special: it can be called conditionally, unlike other Hooks.', 'use حالة خاصة: يمكن استدعاؤه بشرط، بخلاف بقية الخطافات.') },
    { type: 'bug', q: t('Which line is the bug?', 'أي سطر هو الخطأ؟'),
      lines: ["import { lazy, Suspense } from 'react';", 'export default function App() {', "  const Map = lazy(() => import('./Map.jsx'));", '  return (', '    <Suspense fallback={<p>Loading…</p>}><Map /></Suspense>', '  );', '}'],
      answer: 2, why: t('lazy must be declared at module top level; inside the component it resets on every render.', 'يجب تعريف lazy في المستوى الأعلى للوحدة؛ داخله يُعاد إنشاؤه في كل عرض وتضيع الحالة.') },
    { type: 'mcq', q: t('What does React Compiler mainly do?', 'ما الوظيفة الأساسية لـ React Compiler؟'),
      options: t(['Converts JSX to HTML on the server', 'Adds TypeScript types', 'Automatically memoizes components and values at build time', 'Replaces useState with signals'], ['يحوّل JSX إلى HTML على الخادم', 'يضيف أنواع TypeScript', 'يطبّق الحفظ المؤقت (memoization) للمكونات والقيم تلقائيًا وقت البناء', 'يستبدل useState بالإشارات']), answer: 2,
      why: t('It analyzes components and inserts memoization automatically.', 'يحلل المكونات ويضيف الحفظ المؤقت (memoization) تلقائيًا.') },
    { type: 'order', q: t('Order an optimistic "send message" flow.', 'رتّب تدفق "إرسال رسالة" المتفائل.'),
      items: t(['User submits the form', 'addOptimistic shows the message as "sending"', 'The Action awaits the server', 'Real state updates and replaces the optimistic value'], ['المستخدم يرسل النموذج', 'addOptimistic يعرض الرسالة كـ "قيد الإرسال"', 'الإجراء ينتظر الخادم', 'تتحدث الحالة الحقيقية وتحل محل القيمة المتفائلة']),
      why: t('Optimistic state is shown during the Action and settles to the real state at the end.', 'الحالة المتفائلة تُعرض أثناء الإجراء ثم تستقر على الحالة الحقيقية في النهاية.') },
    { type: 'tf', q: t('Content inside <Activity mode="hidden"> loses its state.', 'المحتوى داخل <Activity mode="hidden"> يفقد حالته.'), answer: false,
      why: t('Hidden Activity preserves state; it unmounts Effects and defers updates.', 'Activity المخفي يحفظ الحالة؛ ويزيل التأثيرات ويؤجل التحديثات.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a "send review" feature for a trip: a form using useActionState with validation errors, a submit button using useFormStatus, an optimistic review list with useOptimistic, the reviews page lazy-loaded behind Suspense, and React Compiler enabled in Vite.',
      'ابنِ ميزة "إرسال تقييم" لرحلة: نموذج يستخدم useActionState مع أخطاء التحقق، وزر إرسال يستخدم useFormStatus، وقائمة تقييمات متفائلة بـ useOptimistic، وصفحة التقييمات محمّلة كسولًا خلف Suspense، وReact Compiler مفعّل في Vite.'),
    checklist: t(['The form uses <form action> with useActionState (no manual onSubmit state juggling)', 'useFormStatus is called in a child component inside the form', 'Optimistic reviews appear instantly and roll back on failure', 'The page is code-split with lazy() declared at the top level', 'React Compiler is configured and no manual useMemo/useCallback is needed', 'Errors are announced with role="alert"'],
      ['النموذج يستخدم <form action> مع useActionState (دون إدارة يدوية للحالة في onSubmit)', 'يُستدعى useFormStatus في مكوّن ابن داخل النموذج', 'التقييمات المتفائلة تظهر فورًا وتتراجع عند الفشل', 'الصفحة مقسّمة بـ lazy() معرّف في المستوى الأعلى', 'React Compiler مُعدّ ولا حاجة إلى useMemo/useCallback يدويًا', 'الأخطاء تُعلن عبر role="alert"']),
    xp: 50,
  },
};

/* ============================== re6 ============================== */
const re6 = {
  id: 're6', level: 'advanced', icon: 'TestTube',
  title: t('TypeScript, Routing, Data & Testing', 'TypeScript والتوجيه والبيانات والاختبار'),
  desc: t('Type components with TypeScript, route with React Router, fetch and cache server data with TanStack Query, and test with Vitest + React Testing Library.',
    'اكتب أنواع المكونات بـ TypeScript، ووجّه بـ React Router، واجلب بيانات الخادم وخزّنها مؤقتًا بـ TanStack Query، واختبر بـ Vitest وReact Testing Library.'),
  lessons: [
    {
      id: 're6-1', minutes: 8, title: t('TypeScript with React', 'TypeScript مع React'),
      points: {
        en: [
          'Use .tsx files for components; Vite and the major frameworks support TypeScript out of the box.',
          'Describe props with a type or interface; optional props use ?, and children use React.ReactNode.',
          'useState infers types from the initial value; pass a type argument when it cannot, e.g. useState<User | null>(null).',
          'Event handlers have DOM event types such as React.ChangeEvent<HTMLInputElement> and React.FormEvent<HTMLFormElement>.',
          'Type useReducer actions as a discriminated union so each action.type has the right payload.',
        ],
        ar: [
          'استخدم ملفات ‎.tsx‎ للمكونات؛ فـ Vite وأطر العمل الكبرى تدعم TypeScript مباشرة.',
          'صِف الخصائص بـ type أو interface؛ والخصائص الاختيارية تستخدم ?، وchildren تستخدم React.ReactNode.',
          'يستنتج useState النوع من القيمة الأولية؛ ومرّر وسيط نوع عندما يتعذر ذلك، مثل useState<User | null>(null).',
          'لمعالجات الأحداث أنواع أحداث DOM مثل React.ChangeEvent<HTMLInputElement> وReact.FormEvent<HTMLFormElement>.',
          'اكتب أنواع إجراءات useReducer كاتحاد مميَّز (discriminated union) ليحصل كل action.type على الحمولة الصحيحة.',
        ],
      },
      code: { lang: 'tsx', src: `import { useState, type ReactNode, type ChangeEvent } from 'react';

type TripCardProps = {
  from: string;
  to: string;
  price: number;
  onBook?: (to: string) => void;
  children?: ReactNode;
};

export function TripCard({ from, to, price, onBook, children }: TripCardProps) {
  const [note, setNote] = useState('');
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => setNote(e.target.value);
  return (
    <article>
      <h3>{from} → {to}</h3>
      <p>{price.toLocaleString()} IQD</p>
      <input value={note} onChange={handleChange} aria-label="Note" />
      <button onClick={() => onBook?.(to)}>Book</button>
      {children}
    </article>
  );
}

type Action = { type: 'added'; text: string } | { type: 'deleted'; id: number };` },
      sources: [R('learn/typescript', 'Using TypeScript')],
    },
    {
      id: 're6-2', minutes: 8, title: t('Routing with React Router', 'التوجيه بـ React Router'),
      points: {
        en: [
          'Current React Router (v7 and the newer v8) is imported from "react-router" (DOM-only pieces from "react-router/dom"; the old react-router-dom package is gone in v8) and offers declarative, data and framework modes.',
          'Declarative mode: wrap the app in <BrowserRouter> and define <Routes> with <Route path element>.',
          'Dynamic segments like path="trips/:tripId" are read with useParams(); nested routes render inside <Outlet />.',
          'Navigate with <Link to> or <NavLink> (which knows if it is active) and programmatically with useNavigate().',
          'Data mode (createBrowserRouter + RouterProvider) adds loaders and actions that load data before a route renders; framework mode adds SSR and file-based routing via Vite.',
        ],
        ar: [
          'يُستورد React Router الحالي (الإصدار 7 والإصدار الأحدث 8) من "react-router" (والأجزاء الخاصة بـ DOM من "react-router/dom"؛ وأُزيلت حزمة react-router-dom القديمة في الإصدار 8)، ويوفر الوضع التصريحي ووضع البيانات ووضع الإطار.',
          'الوضع التصريحي: غلّف التطبيق بـ <BrowserRouter> وعرّف <Routes> بعناصر <Route path element>.',
          'المقاطع الديناميكية مثل path="trips/:tripId" تُقرأ بـ useParams()، والمسارات المتداخلة تُعرض داخل <Outlet />.',
          'تنقّل بـ <Link to> أو <NavLink> (الذي يعرف إن كان نشطًا)، وبرمجيًا بـ useNavigate().',
          'وضع البيانات (createBrowserRouter مع RouterProvider) يضيف loaders وactions تحمّل البيانات قبل عرض المسار؛ ووضع الإطار يضيف العرض على الخادم والتوجيه بالملفات عبر Vite.',
        ],
      },
      code: { lang: 'jsx', src: `import { BrowserRouter, Routes, Route, Link, NavLink, Outlet, useParams } from 'react-router';

function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink> <NavLink to="/trips">Trips</NavLink>
      </nav>
      <Outlet />
    </>
  );
}

function Trip() {
  const { tripId } = useParams();
  return <h1>Trip {tripId}</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<h1>Home</h1>} />
          <Route path="trips" element={<Link to="/trips/42">Trip 42</Link>} />
          <Route path="trips/:tripId" element={<Trip />} />
          <Route path="*" element={<h1>Not found</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}` },
      sources: [{ label: 'React Router — Docs', url: 'https://reactrouter.com/' }],
    },
    {
      id: 're6-3', minutes: 8, title: t('Server data with TanStack Query', 'بيانات الخادم بـ TanStack Query'),
      points: {
        en: [
          'TanStack Query manages server state: fetching, caching, de-duplication, background refetching and retries.',
          'Wrap the app in <QueryClientProvider client={queryClient}>.',
          'useQuery({ queryKey, queryFn }) returns data plus status flags such as isPending, isError and error; the queryKey must include every variable the query depends on.',
          'staleTime controls how long data is considered fresh before it is refetched.',
          'useMutation runs writes; on success call queryClient.invalidateQueries({ queryKey }) so related queries refetch.',
        ],
        ar: [
          'يدير TanStack Query حالة الخادم: الجلب، والتخزين المؤقت، وإزالة الطلبات المكررة، وإعادة الجلب في الخلفية، وإعادة المحاولة.',
          'غلّف التطبيق بـ <QueryClientProvider client={queryClient}>.',
          'يُرجع useQuery({ queryKey, queryFn }) البيانات مع مؤشرات حالة مثل isPending وisError وerror؛ ويجب أن يتضمن queryKey كل متغير يعتمد عليه الاستعلام.',
          'يتحكم staleTime في مدة اعتبار البيانات حديثة قبل إعادة جلبها.',
          'يُنفّذ useMutation عمليات الكتابة؛ وعند النجاح استدعِ queryClient.invalidateQueries({ queryKey }) لإعادة جلب الاستعلامات المرتبطة.',
        ],
      },
      code: { lang: 'jsx', src: `import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient();

function Trips({ city }) {
  const qc = useQueryClient();
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['trips', city],
    queryFn: () => fetch('/api/trips?city=' + city).then(r => r.json()),
    staleTime: 60_000,
  });
  const book = useMutation({
    mutationFn: id => fetch('/api/book/' + id, { method: 'POST' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['trips'] }),
  });

  if (isPending) return <p>Loading…</p>;
  if (isError) return <p role="alert">{error.message}</p>;
  return (
    <ul>
      {data.map(t => (
        <li key={t.id}>{t.to} <button onClick={() => book.mutate(t.id)}>Book</button></li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Trips city="Baghdad" />
    </QueryClientProvider>
  );
}` },
      sources: [{ label: 'TanStack Query — Overview', url: 'https://tanstack.com/query/latest/docs/framework/react/overview' }],
    },
    {
      id: 're6-4', minutes: 6, title: t('Setting up Vitest and Testing Library', 'إعداد Vitest و Testing Library'),
      points: {
        en: [
          'Vitest is a Vite-native test runner with a Jest-compatible API (describe, test/it, expect, vi for mocks).',
          'Use the jsdom (or happy-dom) environment so components can render to a simulated DOM.',
          'Install @testing-library/react, @testing-library/user-event and @testing-library/jest-dom for matchers like toBeInTheDocument.',
          'Add a setup file that imports "@testing-library/jest-dom/vitest", and run tests with npx vitest.',
        ],
        ar: [
          'Vitest مشغّل اختبارات مبني على Vite بواجهة متوافقة مع Jest (describe وtest/it وexpect وvi للمحاكاة).',
          'استخدم بيئة jsdom (أو happy-dom) ليتمكن المكوّن من العرض في DOM محاكى.',
          'ثبّت ‎@testing-library/react‎ و‎@testing-library/user-event‎ و‎@testing-library/jest-dom‎ للحصول على مطابقات مثل toBeInTheDocument.',
          'أضف ملف إعداد يستورد "@testing-library/jest-dom/vitest"، وشغّل الاختبارات بالأمر npx vitest.',
        ],
      },
      code: { lang: 'jsx', src: `// npm install -D vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom
// vite.config.js
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});

// src/setupTests.js
import '@testing-library/jest-dom/vitest';` },
      sources: [{ label: 'Vitest — Getting Started', url: 'https://vitest.dev/guide/' }, { label: 'Testing Library — React Testing Library', url: 'https://testing-library.com/docs/react-testing-library/intro/' }],
    },
    {
      id: 're6-5', minutes: 8, title: t('Testing components like a user', 'اختبار المكونات كما يستخدمها المستخدم'),
      points: {
        en: [
          'Testing Library\'s guiding principle: the more your tests resemble the way your software is used, the more confidence they give you.',
          'Query by accessibility first: getByRole("button", { name: /book/i }), then getByLabelText, getByText; use getByTestId only as a last resort.',
          'getBy* throws if nothing matches, queryBy* returns null (for asserting absence), and findBy* returns a Promise for async UI.',
          'Simulate real interactions with userEvent: const user = userEvent.setup(); await user.click(button); await user.type(input, "Basra").',
          'Test behavior, not implementation details: assert on what the user sees, and mock the network rather than internal functions.',
        ],
        ar: [
          'المبدأ التوجيهي لـ Testing Library: كلما أشبهت اختباراتك طريقة استخدام برنامجك، زادت الثقة التي تمنحك إياها.',
          'استعلم بإتاحة الوصول أولًا: getByRole("button", { name: /book/i })، ثم getByLabelText وgetByText؛ ولا تستخدم getByTestId إلا كحل أخير.',
          'يرمي getBy* خطأ إذا لم يجد تطابقًا، ويُرجع queryBy* القيمة null (لتأكيد الغياب)، ويُرجع findBy* وعدًا للواجهات غير المتزامنة.',
          'حاكِ تفاعلات حقيقية بـ userEvent: const user = userEvent.setup(); await user.click(button); await user.type(input, "Basra").',
          'اختبر السلوك لا تفاصيل التنفيذ: تحقّق مما يراه المستخدم، وحاكِ الشبكة بدل الدوال الداخلية.',
        ],
      },
      code: { lang: 'jsx', src: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { test, expect } from 'vitest';
import Counter from './Counter.jsx';

test('adds a cup of tea on click', async () => {
  const user = userEvent.setup();
  render(<Counter />);

  const button = screen.getByRole('button', { name: /cups of tea/i });
  await user.click(button);

  expect(button).toHaveTextContent('Cups of tea: 1');
  expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
});` },
      sources: [{ label: 'Testing Library — About Queries', url: 'https://testing-library.com/docs/queries/about/' }, { label: 'Testing Library — user-event', url: 'https://testing-library.com/docs/user-event/intro' }],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which query should you prefer in React Testing Library?', 'أي استعلام يجب أن تفضّله في React Testing Library؟'),
      options: ['getByTestId', 'container.querySelector', 'getByRole', 'getByClassName'], answer: 2,
      why: t('getByRole matches how users and assistive technology find elements.', 'يطابق getByRole طريقة إيجاد المستخدمين والتقنيات المساعدة للعناصر.') },
    { type: 'fill', q: t('Type state that starts empty.', 'اكتب نوع حالة تبدأ فارغة.'),
      template: 'const [user, setUser] = useState<___>(null);',
      options: ['User | null', 'any', 'void', 'never'], answer: 0,
      why: t('The state can be a User or null, so declare the union explicitly.', 'الحالة قد تكون User أو null، فصرّح بالاتحاد بوضوح.') },
    { type: 'bug', q: t('Which line is wrong for TanStack Query?', 'أي سطر خاطئ في TanStack Query؟'),
      lines: ['function Trips({ city }) {', '  const { data } = useQuery({', "    queryKey: ['trips'],", '    queryFn: () => fetchTrips(city),', '  });', '  return <List items={data} />;', '}'],
      answer: 2, why: t('The key must include city: [\'trips\', city]; otherwise every city shares one cached result.', 'يجب أن يتضمن المفتاح city: [\'trips\', city]؛ وإلا تشاركت كل المدن نتيجة مخزنة واحدة.') },
    { type: 'tf', q: t('In React Router you read a dynamic :tripId segment with useParams().', 'في React Router تقرأ المقطع الديناميكي ‎:tripId‎ بـ useParams().'), answer: true,
      why: t('useParams returns an object of the current route\'s dynamic params.', 'يُرجع useParams كائنًا بمعاملات المسار الحالي الديناميكية.') },
    { type: 'order', q: t('Order the steps of a user-centric component test.', 'رتّب خطوات اختبار مكوّن متمركز حول المستخدم.'),
      items: ['const user = userEvent.setup()', 'render(<Form />)', "screen.getByRole('textbox', { name: /city/i })", "await user.type(input, 'Basra')", 'expect(...).toBeInTheDocument()'],
      why: t('Arrange (setup, render), act (query + interact), then assert.', 'التهيئة (الإعداد والعرض)، ثم التنفيذ (الاستعلام والتفاعل)، ثم التحقق.') },
    { type: 'mcq', q: t('Which query returns null instead of throwing when the element is missing?', 'أي استعلام يُرجع null بدل رمي خطأ عند غياب العنصر؟'),
      options: ['getByText', 'findByText', 'getAllByText', 'queryByText'], answer: 3,
      why: t('queryBy* is for asserting that something is NOT present.', 'تُستخدم queryBy* لتأكيد أن شيئًا ما غير موجود.') },
    { type: 'tf', q: t('After a successful mutation, calling invalidateQueries makes related queries refetch.', 'بعد نجاح عملية تعديل، يؤدي استدعاء invalidateQueries إلى إعادة جلب الاستعلامات المرتبطة.'), answer: true,
      why: t('Invalidation marks cached data stale and refetches active queries.', 'الإبطال يعلّم البيانات المخزنة بأنها قديمة ويعيد جلب الاستعلامات النشطة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a typed (TypeScript) "Trip finder" SPA: React Router routes for home, /trips?city= and /trips/:tripId, TanStack Query for trips (mock API or JSON server) with a booking mutation, and at least 5 Vitest + Testing Library tests.',
      'ابنِ تطبيق صفحة واحدة "باحث الرحلات" بـ TypeScript: مسارات React Router للرئيسية و‎/trips?city=‎ و‎/trips/:tripId‎، وTanStack Query للرحلات (API محاكى أو خادم JSON) مع عملية حجز (mutation)، و5 اختبارات على الأقل بـ Vitest وTesting Library.'),
    checklist: t(['No "any" types; props and API responses are typed', 'Routes include a nested layout with <Outlet /> and a 404 route', 'Query keys include every variable (city, tripId)', 'Loading and error states are rendered for every query', 'Booking invalidates the trips query', 'Tests use getByRole/userEvent and cover success, loading and error'],
      ['لا أنواع "any"؛ الخصائص واستجابات الـ API مكتوبة الأنواع', 'المسارات تتضمن تخطيطًا متداخلًا مع <Outlet /> ومسار 404', 'مفاتيح الاستعلام تتضمن كل متغير (city وtripId)', 'تُعرض حالتا التحميل والخطأ لكل استعلام', 'الحجز يُبطل استعلام الرحلات', 'الاختبارات تستخدم getByRole/userEvent وتغطي النجاح والتحميل والخطأ']),
    xp: 50,
  },
};

/* ============================== re7 ============================== */
const re7 = {
  id: 're7', level: 'pro', icon: 'Server',
  title: t('Server Components & Next.js App Router', 'مكونات الخادم و Next.js App Router'),
  desc: t("React Server Components and 'use client', App Router files (page, layout, loading, error, not-found), dynamic routes, data fetching, streaming and Server Functions.",
    "مكونات خادم React و'use client'، وملفات App Router (page وlayout وloading وerror وnot-found)، والمسارات الديناميكية، وجلب البيانات، والبث (streaming)، ودوال الخادم."),
  lessons: [
    {
      id: 're7-1', minutes: 8, title: t("Server Components and 'use client'", "مكونات الخادم و 'use client'"),
      points: {
        en: [
          'Server Components render ahead of time on the server (at build time or per request) and send their result to the client; their code is not added to the JavaScript bundle.',
          'Server Components can be async and read data directly (databases, files, secrets) without an API layer.',
          'They cannot use state, Effects or browser APIs; anything interactive must be a Client Component.',
          "'use client' at the top of a file marks a boundary: that module and everything it imports become part of the client bundle.",
          'Server Components can render Client Components and pass them serializable props (and even JSX as children).',
          'In the Next.js App Router, components are Server Components by default; keep "use client" as low in the tree as possible.',
        ],
        ar: [
          'تُعرض مكونات الخادم (Server Components) مسبقًا على الخادم (وقت البناء أو لكل طلب) وتُرسل نتيجتها إلى المتصفح، ولا تُضاف شيفرتها إلى حزمة JavaScript.',
          'يمكن لمكونات الخادم أن تكون async وأن تقرأ البيانات مباشرة (قواعد البيانات والملفات والأسرار) دون طبقة API.',
          'لا يمكنها استخدام الحالة أو التأثيرات أو واجهات المتصفح؛ وأي شيء تفاعلي يجب أن يكون مكوّن عميل (Client Component).',
          "يضع 'use client' في أعلى الملف حدًا: تصبح تلك الوحدة وكل ما تستورده جزءًا من حزمة المتصفح.",
          'يمكن لمكونات الخادم عرض مكونات العميل وتمرير خصائص قابلة للتسلسل لها (وحتى JSX كأبناء).',
          'في Next.js App Router، المكونات مكونات خادم افتراضيًا؛ فاجعل "use client" في أدنى مستوى ممكن من الشجرة.',
        ],
      },
      code: { lang: 'tsx', src: `// app/trips/page.tsx — Server Component (default)
import LikeButton from './like-button';

export default async function TripsPage() {
  const trips = await db.trip.findMany(); // runs on the server only
  return (
    <ul>
      {trips.map(t => (
        <li key={t.id}>{t.to} <LikeButton tripId={t.id} /></li>
      ))}
    </ul>
  );
}

// app/trips/like-button.tsx — Client Component
'use client';
import { useState } from 'react';

export default function LikeButton({ tripId }: { tripId: string }) {
  const [liked, setLiked] = useState(false);
  return <button aria-pressed={liked} onClick={() => setLiked(!liked)}>Like</button>;
}` },
      sources: [{ label: 'react.dev — Server Components', url: 'https://react.dev/reference/rsc/server-components' }, N('app/getting-started/server-and-client-components', 'Server and Client Components')],
    },
    {
      id: 're7-2', minutes: 8, title: t('App Router file conventions', 'اصطلاحات ملفات App Router'),
      points: {
        en: [
          'Create a project with npx create-next-app@latest; routes live in the app/ folder, and folders define URL segments.',
          'page.tsx makes a route publicly accessible; layout.tsx wraps pages and keeps its state across navigation.',
          'The root app/layout.tsx is required and must contain the <html> and <body> tags.',
          'loading.tsx shows an instant loading UI (it wraps the page in a Suspense boundary).',
          "error.tsx is an error boundary for a segment; it must be a Client Component ('use client') and receives the error and a retry function (named reset in older versions).",
          'not-found.tsx renders when notFound() is called or a URL does not match; folders in parentheses like (marketing) group routes without changing the URL.',
        ],
        ar: [
          'أنشئ مشروعًا بـ npx create-next-app@latest؛ وتوجد المسارات في مجلد app/، والمجلدات تحدد مقاطع عنوان URL.',
          'يجعل page.tsx المسار متاحًا للعامة، ويغلّف layout.tsx الصفحات ويحتفظ بحالته عبر التنقل.',
          'الملف الجذري app/layout.tsx إلزامي ويجب أن يحتوي وسمي <html> و<body>.',
          'يعرض loading.tsx واجهة تحميل فورية (فهو يغلّف الصفحة بحد Suspense).',
          "error.tsx حد أخطاء لمقطع ما؛ ويجب أن يكون مكوّن عميل ('use client') ويستقبل الخطأ ودالة retry لإعادة المحاولة (اسمها reset في الإصدارات الأقدم).",
          'يُعرض not-found.tsx عند استدعاء notFound() أو عند عدم تطابق العنوان؛ والمجلدات بين قوسين مثل (marketing) تجمع المسارات دون تغيير العنوان.',
        ],
      },
      code: { lang: 'tsx', src: `// app/layout.tsx
export const metadata = { title: 'Bus Booking' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}

// app/trips/loading.tsx
export default function Loading() {
  return <p>Loading trips…</p>;
}

// app/trips/error.tsx
'use client';
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const message = error instanceof Error ? error.message : String(error);
  return (
    <div role="alert">
      <p>Something went wrong: {message}</p>
      <button onClick={() => retry()}>Try again</button>
    </div>
  );
}` },
      sources: [N('app/getting-started/layouts-and-pages', 'Layouts and Pages'), N('app/getting-started/error-handling', 'Error Handling')],
    },
    {
      id: 're7-3', minutes: 7, title: t('Dynamic routes, navigation and metadata', 'المسارات الديناميكية والتنقل والبيانات الوصفية'),
      points: {
        en: [
          'A folder in square brackets creates a dynamic segment: app/trips/[id]/page.tsx matches /trips/42.',
          'In recent Next.js versions (15+), params is a Promise in pages and layouts, so you await it: const { id } = await params.',
          'Use <Link href="/trips/42"> from next/link for client-side navigation with automatic prefetching.',
          'In Client Components, useRouter, usePathname and useSearchParams come from next/navigation.',
          'Export a metadata object or a generateMetadata function from a page or layout to set the title and description; generateStaticParams pre-renders dynamic routes at build time.',
        ],
        ar: [
          'المجلد بين أقواس مربعة يُنشئ مقطعًا ديناميكيًا: app/trips/[id]/page.tsx يطابق ‎/trips/42‎.',
          'في إصدارات Next.js الحديثة (15 فما فوق)، params وعدٌ (Promise) في الصفحات والتخطيطات، فتنتظره: const { id } = await params.',
          'استخدم <Link href="/trips/42"> من next/link للتنقل من جهة المتصفح مع جلب مسبق تلقائي.',
          'في مكونات العميل، تأتي useRouter وusePathname وuseSearchParams من next/navigation.',
          'صدّر كائن metadata أو دالة generateMetadata من الصفحة أو التخطيط لضبط العنوان والوصف؛ وتعرض generateStaticParams المسارات الديناميكية مسبقًا وقت البناء.',
        ],
      },
      code: { lang: 'tsx', src: `// app/trips/[id]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: 'Trip ' + id };
}

export default async function TripPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const trip = await getTrip(id);
  if (!trip) notFound();
  return (
    <main>
      <h1>{trip.from} → {trip.to}</h1>
      <Link href="/trips">Back to trips</Link>
    </main>
  );
}` },
      sources: [N('app/getting-started/linking-and-navigating', 'Linking and Navigating'), N('app/getting-started/layouts-and-pages', 'Layouts and Pages')],
    },
    {
      id: 're7-4', minutes: 8, title: t('Fetching data, streaming and caching', 'جلب البيانات والبث والتخزين المؤقت'),
      points: {
        en: [
          'In Server Components fetch data directly with async/await — using fetch, an ORM or a database client.',
          'Start independent requests in parallel (Promise.all) to avoid request waterfalls.',
          'Streaming sends the page in chunks: wrap slow parts in <Suspense fallback> (or use loading.tsx) so the rest of the page shows immediately.',
          'You can pass a Promise from a Server Component to a Client Component and read it there with use().',
          "Caching is explicit: with Cache Components (on by default in new create-next-app projects) you cache data or UI with the 'use cache' directive plus cacheLife, while uncached and request-time data (cookies, headers) streams behind Suspense.",
        ],
        ar: [
          'في مكونات الخادم اجلب البيانات مباشرة بـ async/await، باستخدام fetch أو ORM أو عميل قاعدة بيانات.',
          'ابدأ الطلبات المستقلة بالتوازي (Promise.all) لتجنب تتابع الطلبات (waterfalls).',
          'يرسل البث (streaming) الصفحة على دفعات: غلّف الأجزاء البطيئة بـ <Suspense fallback> (أو استخدم loading.tsx) ليظهر باقي الصفحة فورًا.',
          'يمكنك تمرير وعد من مكوّن خادم إلى مكوّن عميل وقراءته هناك بـ use().',
          "التخزين المؤقت صريح: مع Cache Components (المفعّلة افتراضيًا في مشاريع create-next-app الجديدة) تخزّن البيانات أو الواجهة بالتوجيه 'use cache' مع cacheLife، أما البيانات غير المخزنة وبيانات الطلب (cookies وheaders) فتُبث خلف Suspense.",
        ],
      },
      code: { lang: 'tsx', src: `import { Suspense } from 'react';

export default async function Dashboard() {
  const [user, trips] = await Promise.all([getUser(), getTrips()]); // parallel
  return (
    <main>
      <h1>Welcome, {user.name}</h1>
      <TripList trips={trips} />
      <Suspense fallback={<p>Loading reviews…</p>}>
        <Reviews /> {/* slow: streamed in later */}
      </Suspense>
    </main>
  );
}

async function Reviews() {
  // Not cached: fresh on every request, streamed behind Suspense
  const res = await fetch('https://api.example.com/reviews');
  const reviews = await res.json();
  return <ul>{reviews.map((r: { id: string; text: string }) => <li key={r.id}>{r.text}</li>)}</ul>;
}` },
      sources: [N('app/getting-started/fetching-data', 'Fetching Data'), N('app/getting-started/caching', 'Caching')],
    },
    {
      id: 're7-5', minutes: 8, title: t('Server Functions and mutations', 'دوال الخادم والتعديلات'),
      points: {
        en: [
          "A Server Function is an async function marked with 'use server' (at the top of a file or the function) that runs on the server and can be called from the client.",
          'Pass a Server Function to <form action={createTrip}> and it receives the FormData — the form works even before JavaScript loads (progressive enhancement).',
          "After changing data, call revalidatePath('/trips') (or revalidateTag / updateTag, or refresh()) from next/cache to show fresh data, and redirect() from next/navigation to navigate.",
          'Server Functions are public HTTP endpoints: always validate input and check authentication and authorization inside them.',
          'Combine them with useActionState to show validation errors and pending state on the client.',
        ],
        ar: [
          "دالة الخادم (Server Function) دالة async معلّمة بـ 'use server' (في أعلى الملف أو داخل الدالة) تعمل على الخادم ويمكن استدعاؤها من المتصفح.",
          'مرّر دالة الخادم إلى <form action={createTrip}> فتستقبل FormData، ويعمل النموذج حتى قبل تحميل JavaScript (التحسين التدريجي).',
          "بعد تغيير البيانات، استدعِ revalidatePath('/trips') (أو revalidateTag / updateTag أو refresh()) من next/cache لعرض بيانات حديثة، وredirect() من next/navigation للتنقل.",
          'دوال الخادم نقاط نهاية HTTP عامة: تحقّق دائمًا من المدخلات ومن المصادقة والصلاحيات داخلها.',
          'ادمجها مع useActionState لعرض أخطاء التحقق وحالة الانتظار في المتصفح.',
        ],
      },
      code: { lang: 'tsx', src: `// app/trips/actions.ts
'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createTrip(formData: FormData) {
  const session = await auth();
  if (!session) throw new Error('Unauthorized');

  const to = String(formData.get('to') ?? '').trim();
  if (!to) return;

  await db.trip.create({ data: { to, ownerId: session.userId } });
  revalidatePath('/trips');
  redirect('/trips');
}

// app/trips/new/page.tsx
import { createTrip } from '../actions';

export default function NewTrip() {
  return (
    <form action={createTrip}>
      <label htmlFor="to">Destination</label>
      <input id="to" name="to" required />
      <button type="submit">Create</button>
    </form>
  );
}` },
      sources: [N('app/getting-started/mutating-data', 'Mutating Data'), { label: "react.dev — 'use server'", url: 'https://react.dev/reference/rsc/use-server' }],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('In the Next.js App Router, components are by default…', 'في Next.js App Router، المكونات افتراضيًا…'),
      options: t(['Client Components', 'Server Components', 'Class components', 'Web Components'], ['مكونات عميل', 'مكونات خادم', 'مكونات صنفية', 'مكونات ويب']), answer: 1,
      why: t("Everything is a Server Component unless a 'use client' boundary is added.", "كل شيء مكوّن خادم ما لم يُضف حد 'use client'.") },
    { type: 'bug', q: t('Which line breaks this Server Component?', 'أي سطر يكسر مكوّن الخادم هذا؟'),
      lines: ['// app/page.tsx (no "use client")', "import { useState } from 'react';", 'export default async function Page() {', '  const [open, setOpen] = useState(false);', '  const trips = await getTrips();', '  return <TripList trips={trips} />;', '}'],
      answer: 3, why: t('Server Components cannot use state. Move the interactive part into a Client Component.', 'لا يمكن لمكونات الخادم استخدام الحالة. انقل الجزء التفاعلي إلى مكوّن عميل.') },
    { type: 'fill', q: t('Mark this file as server-only functions callable from forms.', 'علّم هذا الملف كدوال خادم قابلة للاستدعاء من النماذج.'),
      template: "'___';\nexport async function createTrip(formData) { /* ... */ }",
      options: ['use server', 'use client', 'use strict', 'use cache'], answer: 0,
      why: t("'use server' marks Server Functions.", "يعلّم 'use server' دوال الخادم.") },
    { type: 'order', q: t('Order a typical Server Function mutation.', 'رتّب خطوات التعديل المعتادة بدالة خادم.'),
      items: t(['Form submits to the Server Function', 'Check auth and validate FormData', 'Write to the database', "revalidatePath('/trips')", "redirect('/trips')"], ['النموذج يُرسل إلى دالة الخادم', 'التحقق من المصادقة وصحة FormData', 'الكتابة في قاعدة البيانات', "revalidatePath('/trips')", "redirect('/trips')"]),
      why: t('Validate first, mutate, refresh cached data, then navigate.', 'تحقّق أولًا، ثم عدّل، ثم حدّث البيانات المخزنة، ثم انتقل.') },
    { type: 'tf', q: t('error.tsx in the App Router must be a Client Component.', 'يجب أن يكون error.tsx في App Router مكوّن عميل.'), answer: true,
      why: t("Error boundaries rely on client-side React, so error.tsx starts with 'use client'.", "تعتمد حدود الأخطاء على React في المتصفح، لذا يبدأ error.tsx بـ 'use client'.") },
    { type: 'mcq', q: t('Which file shows an instant loading UI for a route segment?', 'أي ملف يعرض واجهة تحميل فورية لمقطع مسار؟'),
      options: ['layout.tsx', 'template.tsx', 'route.ts', 'loading.tsx'], answer: 3,
      why: t('loading.tsx wraps the page in a Suspense boundary with that fallback.', 'يغلّف loading.tsx الصفحة بحد Suspense بتلك الواجهة البديلة.') },
    { type: 'tf', q: t('Server Functions do not need input validation because only your own forms can call them.', 'دوال الخادم لا تحتاج تحققًا من المدخلات لأن نماذجك فقط تستطيع استدعاءها.'), answer: false,
      why: t('They are reachable as public endpoints; always validate and authorize.', 'يمكن الوصول إليها كنقاط نهاية عامة؛ فتحقّق دائمًا وافحص الصلاحيات.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a Next.js App Router app "Iraq Trips": a root layout with RTL support, /trips listing (Server Component reading data), /trips/[id] with generateMetadata and notFound(), loading.tsx and error.tsx, a Client Component favourite button, and a "new trip" form using a Server Function with validation and revalidatePath.',
      'ابنِ تطبيق Next.js App Router باسم "رحلات العراق": تخطيط جذري يدعم RTL، وصفحة ‎/trips‎ (مكوّن خادم يقرأ البيانات)، و‎/trips/[id]‎ مع generateMetadata وnotFound()، وloading.tsx وerror.tsx، وزر مفضّلة كمكوّن عميل، ونموذج "رحلة جديدة" يستخدم دالة خادم مع تحقق وrevalidatePath.'),
    checklist: t(["'use client' is used only for interactive leaves", 'Dynamic params are awaited (params is a Promise)', 'loading.tsx, error.tsx and not-found.tsx all exist and work', 'Independent data requests run in parallel', 'The Server Function validates input and checks auth', 'revalidatePath refreshes the list after creating a trip', 'Slow sections stream with Suspense'],
      ["يُستخدم 'use client' فقط للعناصر التفاعلية الطرفية", 'تُنتظر المعاملات الديناميكية (params وعد)', 'الملفات loading.tsx وerror.tsx وnot-found.tsx موجودة وتعمل', 'طلبات البيانات المستقلة تعمل بالتوازي', 'دالة الخادم تتحقق من المدخلات وتفحص المصادقة', 'revalidatePath يحدّث القائمة بعد إنشاء رحلة', 'الأقسام البطيئة تُبث مع Suspense']),
    xp: 50,
  },
};

/* ============================== re8 ============================== */
const re8 = {
  id: 're8', level: 'pro', icon: 'Rocket',
  title: t('Production React', 'React في بيئة الإنتاج'),
  desc: t('Error boundaries, accessible components and forms with validation, project structure, environment variables, deployment and performance profiling.',
    'حدود الأخطاء، والمكونات والنماذج المتاحة مع التحقق، وهيكلة المشروع، ومتغيرات البيئة، والنشر، وتحليل الأداء.'),
  lessons: [
    {
      id: 're8-1', minutes: 7, title: t('Error boundaries', 'حدود الأخطاء (Error boundaries)'),
      points: {
        en: [
          'Without an error boundary, an error during rendering unmounts the whole app, leaving a blank screen.',
          'An error boundary is a class component that implements static getDerivedStateFromError (to show a fallback) and optionally componentDidCatch (to log).',
          'There is no Hook equivalent yet; most teams use the react-error-boundary package or a framework feature such as Next.js error.tsx.',
          'Error boundaries do not catch errors in event handlers or in code that runs later, such as setTimeout; handle those with try/catch. Errors thrown inside transitions/Actions do reach the nearest boundary.',
          'Place boundaries around independent features (a widget, a route) so one failure does not take down the page, and report errors to a monitoring service.',
        ],
        ar: [
          'بدون حد أخطاء، يؤدي خطأ أثناء العرض إلى إزالة التطبيق كله وترك شاشة فارغة.',
          'حد الأخطاء (error boundary) مكوّن صنفي يطبّق static getDerivedStateFromError (لعرض واجهة بديلة)، واختياريًا componentDidCatch (للتسجيل).',
          'لا يوجد خطاف مكافئ حتى الآن؛ ومعظم الفرق تستخدم حزمة react-error-boundary أو ميزة في إطار العمل مثل error.tsx في Next.js.',
          'لا تلتقط حدود الأخطاء الأخطاء في معالجات الأحداث أو في شيفرة تعمل لاحقًا مثل setTimeout؛ عالجها بـ try/catch. أما الأخطاء داخل الانتقالات/الإجراءات فتصل إلى أقرب حد.',
          'ضع الحدود حول الميزات المستقلة (أداة، أو مسار) حتى لا يُسقط عطل واحد الصفحة كلها، وأرسل الأخطاء إلى خدمة مراقبة.',
        ],
      },
      code: { lang: 'jsx', src: `import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    reportError(error, info.componentStack); // send to monitoring
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// <ErrorBoundary fallback={<p role="alert">Could not load the seat map.</p>}>
//   <SeatMap />
// </ErrorBoundary>` },
      sources: [{ label: 'react.dev — Catching rendering errors with an error boundary', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary' }],
    },
    {
      id: 're8-2', minutes: 7, title: t('Accessible React components', 'مكونات React متاحة للجميع'),
      points: {
        en: [
          'Use semantic HTML first: <button> for actions, <a href> for navigation, <nav>, <main>, headings in order.',
          'In JSX, label inputs with <label htmlFor={id}>, and generate stable unique ids with useId() rather than Math.random().',
          'Manage focus deliberately: move focus into dialogs, return it when they close, and move it to the new heading after client-side route changes.',
          'Use ARIA only to fill gaps (aria-expanded, aria-live, aria-describedby) and follow the WAI-ARIA Authoring Practices for custom widgets.',
          'Catch issues early with eslint-plugin-jsx-a11y and accessible-role queries in tests, then verify with a real screen reader.',
        ],
        ar: [
          'استخدم HTML الدلالي أولًا: <button> للإجراءات، و<a href> للتنقل، و<nav> و<main>، والعناوين بالترتيب.',
          'في JSX، اربط الحقول بـ <label htmlFor={id}>، وولّد معرّفات فريدة ثابتة بـ useId() بدل Math.random().',
          'أدر التركيز عن قصد: انقله إلى نوافذ الحوار، وأعده عند إغلاقها، وانقله إلى العنوان الجديد بعد تغيير المسار في المتصفح.',
          'استخدم ARIA فقط لسد الفجوات (aria-expanded وaria-live وaria-describedby)، واتبع ممارسات WAI-ARIA للمكونات المخصصة.',
          'اكتشف المشكلات مبكرًا بـ eslint-plugin-jsx-a11y واستعلامات الأدوار في الاختبارات، ثم تحقّق بقارئ شاشة حقيقي.',
        ],
      },
      code: { lang: 'jsx', src: `import { useId, useState } from 'react';

export default function Disclosure({ title, children }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <section>
      <h3>
        <button aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(o => !o)}>
          {title}
        </button>
      </h3>
      <div id={panelId} hidden={!open}>{children}</div>
    </section>
  );
}` },
      sources: [{ label: 'react.dev — useId', url: 'https://react.dev/reference/react/useId' }, { label: 'W3C WAI — ARIA Authoring Practices Guide', url: 'https://www.w3.org/WAI/ARIA/apg/' }],
    },
    {
      id: 're8-3', minutes: 8, title: t('Forms with validation', 'النماذج مع التحقق'),
      points: {
        en: [
          'Start with native validation attributes (required, type="email", minLength, pattern) — they are free and accessible.',
          'Show errors in text next to the field, connect them with aria-describedby, and set aria-invalid on invalid fields.',
          'Validate on blur or submit rather than on every keystroke, and move focus to the first invalid field on submit.',
          'Define one schema (e.g. with Zod) and reuse it on the client and on the server; libraries like React Hook Form reduce boilerplate for large forms.',
          'Always validate on the server too — client-side checks can be bypassed.',
        ],
        ar: [
          'ابدأ بسمات التحقق الأصلية (required وtype="email" وminLength وpattern)؛ فهي مجانية ومتاحة للجميع.',
          'اعرض الأخطاء نصيًا بجانب الحقل، واربطها بـ aria-describedby، واضبط aria-invalid على الحقول غير الصالحة.',
          'تحقّق عند مغادرة الحقل أو عند الإرسال بدل كل ضغطة مفتاح، وانقل التركيز إلى أول حقل غير صالح عند الإرسال.',
          'عرّف مخططًا واحدًا (مثلًا بـ Zod) وأعد استخدامه في المتصفح والخادم؛ ومكتبات مثل React Hook Form تقلل الشيفرة المتكررة في النماذج الكبيرة.',
          'تحقّق دائمًا على الخادم أيضًا؛ فالتحقق في المتصفح يمكن تجاوزه.',
        ],
      },
      code: { lang: 'jsx', src: `import { useId, useState } from 'react';

export default function PhoneField() {
  const id = useId();
  const errorId = id + '-error';
  const [error, setError] = useState('');

  function validate(e) {
    const ok = /^07\\d{9}$/.test(e.target.value);
    setError(ok ? '' : 'Enter an 11-digit number starting with 07');
  }

  return (
    <div>
      <label htmlFor={id}>Phone number</label>
      <input
        id={id}
        name="phone"
        type="tel"
        dir="ltr"
        required
        onBlur={validate}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <p id={errorId} role="alert">{error}</p>}
    </div>
  );
}` },
      sources: [R('reference/react-dom/components/input', '<input>'), { label: 'W3C WAI — Forms Tutorial', url: 'https://www.w3.org/WAI/tutorials/forms/' }],
    },
    {
      id: 're8-4', minutes: 6, title: t('Project structure and code quality', 'هيكلة المشروع وجودة الشيفرة'),
      points: {
        en: [
          'React has no required folder structure; group code by feature (features/booking/…) and colocate components, hooks, tests and styles.',
          'Keep shared building blocks in components/ui, reusable logic in hooks/, and API clients and utilities in lib/.',
          'Extract a component or Hook when logic is reused or a file becomes hard to read — not before.',
          'Use TypeScript, ESLint (with eslint-plugin-react-hooks) and Prettier, and run lint, type-check and tests in CI on every pull request.',
          'Prefer composition (children, props) over deep inheritance or huge configurable components.',
        ],
        ar: [
          'لا يفرض React هيكلًا معيّنًا للمجلدات؛ اجمع الشيفرة حسب الميزة (features/booking/…) وضع المكونات والخطافات والاختبارات والأنماط معًا.',
          'احفظ اللبنات المشتركة في components/ui، والمنطق القابل لإعادة الاستخدام في hooks/، وعملاء الـ API والأدوات في lib/.',
          'استخرج مكوّنًا أو خطافًا عندما يتكرر المنطق أو يصعب قراءة الملف، لا قبل ذلك.',
          'استخدم TypeScript وESLint (مع eslint-plugin-react-hooks) وPrettier، وشغّل الفحص والتحقق من الأنواع والاختبارات في CI مع كل طلب دمج.',
          'فضّل التركيب (children والخصائص) على الوراثة العميقة أو المكونات الضخمة كثيرة الإعدادات.',
        ],
      },
      code: { lang: 'text', src: `src/
  app/                # routes / app shell
  features/
    booking/
      BookingForm.tsx
      BookingForm.test.tsx
      useBooking.ts
      api.ts
    trips/
  components/ui/      # Button, Input, Dialog
  hooks/              # shared hooks
  lib/                # fetch client, formatters
  styles/` },
      sources: [R('learn/thinking-in-react', 'Thinking in React')],
    },
    {
      id: 're8-5', minutes: 7, title: t('Environment variables and deployment', 'متغيرات البيئة والنشر'),
      points: {
        en: [
          'Vite exposes only variables prefixed with VITE_ to client code via import.meta.env; Next.js exposes only NEXT_PUBLIC_ variables to the browser.',
          'Anything shipped to the browser is public — never put secrets (API keys with write access, database URLs) in client-side env vars.',
          'Keep .env.local out of git and configure production values in your hosting dashboard.',
          'npm run build produces optimized static files (Vite: dist/) or a server build (Next.js) that you deploy to a host such as Vercel, Netlify or your own server.',
          'Single-page apps with client-side routing need a rewrite so every path serves index.html; test the production build locally (npm run preview) before deploying.',
        ],
        ar: [
          'لا يكشف Vite لشيفرة المتصفح إلا المتغيرات التي تبدأ بـ VITE_ عبر import.meta.env، ولا يكشف Next.js للمتصفح إلا متغيرات NEXT_PUBLIC_.',
          'كل ما يُرسل إلى المتصفح عام؛ فلا تضع الأسرار (مفاتيح API بصلاحية كتابة، وعناوين قواعد البيانات) في متغيرات بيئة المتصفح أبدًا.',
          'أبقِ ملف ‎.env.local‎ خارج git، واضبط قيم الإنتاج في لوحة تحكم الاستضافة.',
          'ينتج npm run build ملفات ثابتة محسّنة (في Vite: dist/) أو بناءً للخادم (في Next.js) تنشره على استضافة مثل Vercel أو Netlify أو خادمك الخاص.',
          'تطبيقات الصفحة الواحدة ذات التوجيه في المتصفح تحتاج إعادة توجيه (rewrite) لتخدم كل المسارات index.html؛ واختبر بناء الإنتاج محليًا (npm run preview) قبل النشر.',
        ],
      },
      code: { lang: 'jsx', src: `// .env.local  (never commit)
// VITE_API_URL=https://api.example.com
// SECRET_DB_URL=...   <- not exposed to the client by Vite

const API = import.meta.env.VITE_API_URL;

export async function getTrips() {
  const res = await fetch(API + '/trips');
  if (!res.ok) throw new Error('Failed to load trips');
  return res.json();
}` },
      sources: [{ label: 'Vite — Env Variables and Modes', url: 'https://vite.dev/guide/env-and-mode' }, N('app/getting-started/deploying', 'Deploying')],
    },
    {
      id: 're8-6', minutes: 7, title: t('Performance profiling', 'تحليل الأداء'),
      points: {
        en: [
          'Measure before optimizing: use the React DevTools Profiler to see which components render, how often and why.',
          'React 19.2 adds React Performance Tracks to the Chrome DevTools Performance panel, showing scheduler and component work on the timeline.',
          'Track Core Web Vitals in production: LCP (good ≤ 2.5s), INP (good ≤ 200ms) and CLS (good ≤ 0.1).',
          'Common fixes: code-split routes, virtualize very long lists, optimize and size images, avoid unnecessary client JavaScript, and keep state close to where it is used.',
          'Always profile a production build — development mode is intentionally slower.',
        ],
        ar: [
          'قِس قبل التحسين: استخدم Profiler في React DevTools لترى أي المكونات تُعرض، وكم مرة، ولماذا.',
          'يضيف React 19.2 مسارات أداء React (Performance Tracks) إلى لوحة Performance في أدوات Chrome، فتُظهر عمل المجدول والمكونات على الخط الزمني.',
          'تابع مؤشرات الويب الأساسية (Core Web Vitals) في الإنتاج: LCP (جيد ≤ 2.5 ثانية)، وINP (جيد ≤ 200 مللي ثانية)، وCLS (جيد ≤ 0.1).',
          'حلول شائعة: تقسيم شيفرة المسارات، وعرض القوائم الطويلة جدًا افتراضيًا (virtualization)، وتحسين الصور وتحديد أبعادها، وتجنب JavaScript غير الضروري في المتصفح، وإبقاء الحالة قرب مكان استخدامها.',
          'حلّل دائمًا بناء الإنتاج؛ فوضع التطوير أبطأ عمدًا.',
        ],
      },
      code: { lang: 'jsx', src: `import { Profiler } from 'react';

function onRender(id, phase, actualDuration) {
  if (actualDuration > 16) console.warn(id, phase, actualDuration.toFixed(1) + 'ms');
}

export default function App() {
  return (
    <Profiler id="TripList" onRender={onRender}>
      <TripList />
    </Profiler>
  );
}` },
      sources: [{ label: 'react.dev — <Profiler>', url: 'https://react.dev/reference/react/Profiler' }, { label: 'react.dev — React 19.2', url: 'https://react.dev/blog/2025/10/01/react-19-2' }],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which error is NOT caught by an error boundary?', 'أي خطأ لا يلتقطه حد الأخطاء؟'),
      options: t(['An error while rendering a child', 'An error thrown inside an onClick handler', 'An error in a child component\'s render during an update', 'An error thrown inside a transition'], ['خطأ أثناء عرض مكوّن ابن', 'خطأ داخل معالج onClick', 'خطأ في عرض مكوّن ابن أثناء التحديث', 'خطأ داخل انتقال (transition)']), answer: 1,
      why: t('Event handler errors do not happen during rendering; catch them with try/catch.', 'أخطاء معالجات الأحداث لا تحدث أثناء العرض؛ التقطها بـ try/catch.') },
    { type: 'bug', q: t('Which line is a security problem in a Vite app?', 'أي سطر يمثل مشكلة أمنية في تطبيق Vite؟'),
      lines: ['VITE_API_URL=https://api.example.com', 'VITE_STRIPE_SECRET_KEY=sk_live_123', 'VITE_APP_NAME=Iraq Trips', 'SECRET_DB_URL=postgres://...'],
      answer: 1, why: t('VITE_ variables are bundled into public client code; a secret key must stay on the server.', 'متغيرات VITE_ تُضمَّن في شيفرة المتصفح العامة؛ والمفتاح السري يجب أن يبقى على الخادم.') },
    { type: 'fill', q: t('Generate a stable id for label/input pairs.', 'ولّد معرّفًا ثابتًا لأزواج التسمية/الحقل.'),
      template: 'const id = ___();',
      options: ['useId', 'Math.random', 'useRef', 'crypto.randomUUID'], answer: 0,
      why: t('useId produces ids that are unique and stable across server and client renders.', 'يولّد useId معرّفات فريدة وثابتة بين العرض على الخادم والمتصفح.') },
    { type: 'tf', q: t('If the client validates a form, server validation is unnecessary.', 'إذا تحقق المتصفح من النموذج، فلا داعي للتحقق على الخادم.'), answer: false,
      why: t('Client checks can be bypassed; the server must always validate.', 'يمكن تجاوز تحقق المتصفح؛ ويجب أن يتحقق الخادم دائمًا.') },
    { type: 'order', q: t('Order a safe release process.', 'رتّب عملية إصدار آمنة.'),
      items: t(['Lint, type-check and run tests in CI', 'npm run build', 'Preview the production build locally', 'Set production env vars on the host', 'Deploy and monitor errors and Web Vitals'], ['الفحص والتحقق من الأنواع وتشغيل الاختبارات في CI', 'npm run build', 'معاينة بناء الإنتاج محليًا', 'ضبط متغيرات بيئة الإنتاج في الاستضافة', 'النشر ومراقبة الأخطاء ومؤشرات الويب']),
      why: t('Quality gates first, then build, verify, configure and ship with monitoring.', 'بوابات الجودة أولًا، ثم البناء، ثم التحقق، ثم الإعداد، ثم الإطلاق مع المراقبة.') },
    { type: 'mcq', q: t('What is a "good" INP value?', 'ما القيمة "الجيدة" لمؤشر INP؟'),
      options: ['≤ 200ms', '≤ 2.5s', '≤ 0.1', '≤ 50ms TTFB'], answer: 0,
      why: t('INP good threshold is 200ms; 2.5s is LCP and 0.1 is CLS.', 'الحد الجيد لـ INP هو 200 مللي ثانية؛ أما 2.5 ثانية فلـ LCP و0.1 لـ CLS.') },
    { type: 'tf', q: t('You should profile performance using the production build.', 'يجب تحليل الأداء باستخدام بناء الإنتاج.'), answer: true,
      why: t('Development builds include extra checks that make them slower.', 'بناء التطوير يتضمن فحوصًا إضافية تجعله أبطأ.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: ship a production-ready bilingual (Arabic RTL + English) React app — e.g. an Iraqi intercity bus-booking app — with routing, server data, accessible validated booking forms, error boundaries, tests in CI, environment-based config and a live deployment, plus a short performance report.',
      'المشروع الختامي: أطلق تطبيق React جاهزًا للإنتاج وثنائي اللغة (العربية RTL والإنجليزية)، مثل تطبيق حجز حافلات بين المحافظات العراقية، يتضمن التوجيه، وبيانات الخادم، ونماذج حجز متاحة ومتحقَّقًا منها، وحدود أخطاء، واختبارات في CI، وإعدادات مبنية على البيئة، ونشرًا حيًا، مع تقرير أداء قصير.'),
    checklist: t(['Feature-based structure with TypeScript, ESLint and Prettier passing in CI', 'Error boundaries around independent features with a friendly fallback', 'Forms: labels, aria-invalid/aria-describedby errors, focus on first error, server-side validation', 'Full RTL support with logical CSS properties and a language switch', 'No secrets in client env vars; production config set on the host', 'Vitest + Testing Library tests for key flows', 'Deployed URL plus a Lighthouse/Web Vitals report with at least one fix applied'],
      ['هيكل مبني على الميزات مع TypeScript وESLint وPrettier ناجحة في CI', 'حدود أخطاء حول الميزات المستقلة بواجهة بديلة لطيفة', 'النماذج: تسميات، وأخطاء مع aria-invalid/aria-describedby، والتركيز على أول خطأ، وتحقق على الخادم', 'دعم RTL كامل بخصائص CSS المنطقية ومبدّل لغة', 'لا أسرار في متغيرات بيئة المتصفح؛ وإعدادات الإنتاج مضبوطة في الاستضافة', 'اختبارات Vitest وTesting Library للتدفقات الأساسية', 'رابط نشر حي مع تقرير Lighthouse/مؤشرات الويب وتطبيق إصلاح واحد على الأقل']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS[u.id] || [] });

export const REACT = {
  id: 'react',
  title: t('React', 'React'),
  subtitle: t('From your first component to production apps with React 19 and Next.js', 'من أول مكوّن إلى تطبيقات إنتاجية مع React 19 و Next.js'),
  levels: LEVELS,
  units: [re1, re2, re3, re4, re5, re6, re7, re8].map(withVideos),
};

export default REACT;
