// SkillForge — Vue.js learning path (beginner → pro)
// Vue 3.5 with the Composition API and <script setup>, Vite, Vue Router 4, Pinia, Vitest + Vue Test Utils, Nuxt.
import { VIDEOS4 } from './videos4.js';

const t = (en, ar) => ({ en, ar });
const VUE_DOC = (path, label) => ({ label: `vuejs.org — ${label}`, url: `https://vuejs.org/${path}` });
const ROUTER = (path, label) => ({ label: `Vue Router — ${label}`, url: `https://router.vuejs.org/${path}` });
const PINIA = (path, label) => ({ label: `Pinia — ${label}`, url: `https://pinia.vuejs.org/${path}` });
const VTU = (path, label) => ({ label: `Vue Test Utils — ${label}`, url: `https://test-utils.vuejs.org/${path}` });
const NUXT = (path, label) => ({ label: `Nuxt Docs — ${label}`, url: `https://nuxt.com/docs/${path}` });
const VITE = (path, label) => ({ label: `Vite — ${label}`, url: `https://vite.dev/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== vu1 ============================== */
const vu1 = {
  id: 'vu1', level: 'beginner', icon: 'Triangle',
  title: t('Vue Basics', 'أساسيات Vue'),
  desc: t('What Vue is and why it is called progressive, scaffolding a project with create-vue and Vite, Single-File Components, template syntax and interpolation, attribute binding with v-bind and events with v-on.',
    'ما هي Vue ولماذا تُسمّى إطارًا تدريجيًا (progressive)، وإنشاء مشروع بـ create-vue و Vite، ومكونات الملف الواحد (SFC)، وصياغة القوالب والإقحام (interpolation)، وربط السمات بـ v-bind والأحداث بـ v-on.'),
  lessons: [
    {
      id: 'vu1-1', minutes: 6, title: t('What Vue is: the progressive framework', 'ما هي Vue: الإطار التدريجي'),
      points: {
        en: [
          'Vue is a JavaScript framework for building user interfaces: you describe the UI declaratively with templates, and Vue keeps the DOM in sync with your state.',
          'Its two core ideas are declarative rendering (a template that reads like HTML extended with data) and reactivity (Vue tracks which state each part of the UI uses and updates only what changed).',
          '"Progressive" means you can adopt as much as you need: enhance one static page with a script tag, build a full single-page app (SPA), or render on the server with Nuxt.',
          'Vue 3 offers two API styles: the Options API (data, methods, computed as object options) and the Composition API (functions like ref and computed). Modern apps use the Composition API with <script setup>, which this track teaches.',
          'Vue is maintained by Evan You and the core team; the current major version is Vue 3 (Vue 2 reached end of life at the end of 2023), with official libraries for routing (Vue Router) and state (Pinia).',
        ],
        ar: [
          'Vue إطار JavaScript لبناء واجهات المستخدم: تصف الواجهة تصريحيًا (declaratively) بالقوالب، وتُبقي Vue عناصر DOM متزامنة مع حالتك (state).',
          'فكرتاها الأساسيتان هما العرض التصريحي (قالب يشبه HTML مع البيانات) والتفاعلية (reactivity): تتتبع Vue الحالة التي يستخدمها كل جزء من الواجهة وتحدّث ما تغيّر فقط.',
          'تعني كلمة "تدريجي" (progressive) أنك تتبنى منها ما تحتاجه: تحسين صفحة ثابتة واحدة بوسم script، أو بناء تطبيق صفحة واحدة (SPA) كامل، أو العرض على الخادم مع Nuxt.',
          'تقدّم Vue 3 أسلوبين: Options API (خيارات كائن مثل data وmethods وcomputed) وComposition API (دوال مثل ref وcomputed). التطبيقات الحديثة تستخدم Composition API مع <script setup>، وهو ما يعلّمه هذا المسار.',
          'يطوّر Vue إيفان يو (Evan You) والفريق الأساسي، والإصدار الرئيسي الحالي هو Vue 3 (انتهى دعم Vue 2 نهاية 2023)، مع مكتبات رسمية للتوجيه (Vue Router) وإدارة الحالة (Pinia).',
        ],
      },
      example: t('A Baghdad restaurant can start by adding Vue to its existing menu page to make a live "add to cart" counter, and later grow it into a full ordering SPA without switching frameworks.',
        'يمكن لمطعم في بغداد أن يبدأ بإضافة Vue إلى صفحة قائمة الطعام الحالية لعمل عدّاد "أضف إلى السلة" حي، ثم يوسّعها لاحقًا إلى تطبيق طلبات SPA كامل دون تغيير الإطار.'),
      code: { lang: 'vue', src: `<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <!-- Declarative: the button text always matches count -->
  <button @click="count++">Added to cart: {{ count }}</button>
</template>` },
      sources: [VUE_DOC('guide/introduction.html', 'Introduction')],
    },
    {
      id: 'vu1-2', minutes: 6, title: t('Scaffolding with create-vue and Vite', 'إنشاء مشروع بـ create-vue و Vite'),
      points: {
        en: [
          'The official way to start a project is: npm create vue@latest. It runs create-vue, the official scaffolding tool, which builds the project on Vite.',
          'The prompts let you opt into TypeScript, JSX, Vue Router, Pinia, Vitest, an end-to-end testing tool, and ESLint/Prettier; you can say No to everything for a minimal project.',
          'Then run: cd my-app, npm install, npm run dev. Vite starts a dev server (by default on http://localhost:5173) with instant hot module replacement (HMR).',
          'Key files: index.html (the entry page), src/main.js (createApp(App).mount("#app")), src/App.vue (the root component) and vite.config.js (plugins such as @vitejs/plugin-vue).',
          'npm run build creates an optimized production bundle in dist/, and npm run preview serves that build locally so you can check it before deploying.',
        ],
        ar: [
          'الطريقة الرسمية لبدء مشروع هي: npm create vue@latest. يشغّل هذا الأمر create-vue، أداة الإنشاء الرسمية التي تبني المشروع على Vite.',
          'تتيح لك الأسئلة اختيار TypeScript وJSX وVue Router وPinia وVitest وأداة اختبار شامل (end-to-end) وESLint/Prettier، ويمكنك رفض كل شيء لمشروع بسيط.',
          'ثم نفّذ: cd my-app ثم npm install ثم npm run dev. يشغّل Vite خادم تطوير (افتراضيًا على http://localhost:5173) مع استبدال فوري للوحدات (HMR).',
          'الملفات المهمة: index.html (صفحة الدخول)، وsrc/main.js (فيه createApp(App).mount("#app")) وsrc/App.vue (المكوّن الجذري) وvite.config.js (الإضافات مثل @vitejs/plugin-vue).',
          'ينشئ npm run build حزمة إنتاج محسّنة في المجلد dist/، ويعرض npm run preview هذه النسخة محليًا لتتحقق منها قبل النشر.',
        ],
      },
      code: { lang: 'bash', src: `npm create vue@latest
# Project name: … baghdad-menu
# Add TypeScript? … No / Yes
# Add Vue Router? … Yes
# Add Pinia? … Yes
# Add Vitest? … Yes

cd baghdad-menu
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/` },
      sources: [VUE_DOC('guide/quick-start.html', 'Quick Start')],
    },
    {
      id: 'vu1-3', minutes: 7, title: t('Single-File Components', 'مكونات الملف الواحد (SFC)'),
      points: {
        en: [
          'A Single-File Component (*.vue file) keeps a component\'s logic, template and styles together in three blocks: <script setup>, <template> and <style>.',
          '<script setup> is compile-time sugar for the Composition API: top-level variables, functions and imports are automatically available in the template, with no return statement needed.',
          'Imported components can be used directly in the template: import MenuItem from "./MenuItem.vue" and then write <MenuItem />. PascalCase names are recommended.',
          '<style scoped> limits CSS to this component: Vue adds a unique data-v-xxxx attribute to the elements and rewrites selectors so styles do not leak to other components.',
          'SFCs need a build step: Vite\'s Vue plugin compiles each .vue file into JavaScript (a render function plus CSS), which also lets Vue optimize templates ahead of time.',
        ],
        ar: [
          'مكوّن الملف الواحد (ملف *.vue) يجمع منطق المكوّن وقالبه وأنماطه في ثلاث كتل: <script setup> و<template> و<style>.',
          '<script setup> اختصار وقت الترجمة (compile-time) لـ Composition API: المتغيرات والدوال والاستيرادات في المستوى الأعلى متاحة تلقائيًا في القالب دون حاجة إلى return.',
          'يمكن استخدام المكوّنات المستوردة مباشرة في القالب: import MenuItem from "./MenuItem.vue" ثم تكتب <MenuItem />، ويُنصح بأسماء PascalCase.',
          'يحصر <style scoped> أنماط CSS في هذا المكوّن: تضيف Vue سمة فريدة data-v-xxxx إلى العناصر وتعيد كتابة المحددات كي لا تتسرب الأنماط إلى مكوّنات أخرى.',
          'تحتاج ملفات SFC إلى خطوة بناء: تترجم إضافة Vue في Vite كل ملف .vue إلى JavaScript (دالة عرض render مع CSS)، وهذا يسمح لـ Vue بتحسين القوالب مسبقًا.',
        ],
      },
      code: { lang: 'vue', src: `<!-- MenuItem.vue -->
<script setup>
const name = 'Masgouf'
const price = 25000
function formatIQD(n) {
  return n.toLocaleString('en-US') + ' IQD'
}
</script>

<template>
  <article class="item">
    <h3>{{ name }}</h3>
    <p>{{ formatIQD(price) }}</p>
  </article>
</template>

<style scoped>
.item { padding: 1rem; border-radius: 12px; }
h3 { color: #42b883; } /* only affects this component */
</style>` },
      sources: [VUE_DOC('guide/scaling-up/sfc.html', 'Single-File Components'), VUE_DOC('api/sfc-script-setup.html', '<script setup>')],
    },
    {
      id: 'vu1-4', minutes: 6, title: t('Template syntax and interpolation', 'صياغة القوالب والإقحام'),
      points: {
        en: [
          'Text interpolation uses double curly braces ("mustache" syntax): {{ message }} renders the value as plain text and updates whenever message changes.',
          'Interpolation escapes HTML for safety; to render raw HTML use the v-html directive, and only with trusted content, because untrusted HTML enables XSS attacks.',
          'Each binding accepts one JavaScript expression: {{ price * qty }}, {{ ok ? "Yes" : "No" }} or {{ name.toUpperCase() }} work, but statements like if or let do not.',
          'You can call functions from the template, such as {{ formatIQD(total) }}; they run again on every re-render, so keep them fast and free of side effects.',
          'Template expressions are sandboxed: they can use your component state and a restricted list of globals such as Math and Date, but not arbitrary window properties.',
        ],
        ar: [
          'يستخدم إقحام النص (interpolation) الأقواس المزدوجة (صياغة mustache): يعرض {{ message }} القيمة كنص عادي ويتحدّث كلما تغيّرت message.',
          'يهرّب الإقحام وسوم HTML حفاظًا على الأمان؛ ولعرض HTML خام استخدم التوجيه v-html مع محتوى موثوق فقط، لأن HTML غير الموثوق يفتح الباب لهجمات XSS.',
          'يقبل كل ربط تعبير JavaScript واحدًا: {{ price * qty }} و{{ ok ? "Yes" : "No" }} و{{ name.toUpperCase() }} تعمل، أما الجمل مثل if أو let فلا.',
          'يمكنك استدعاء دوال من القالب مثل {{ formatIQD(total) }}، وهي تُنفَّذ من جديد مع كل إعادة عرض، فاجعلها سريعة وخالية من الآثار الجانبية.',
          'تعابير القالب معزولة (sandboxed): تستطيع استخدام حالة المكوّن وقائمة محدودة من الكائنات العامة مثل Math وDate، لكن ليس أي خاصية في window.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
const dish = 'Dolma'
const price = 8000
const qty = 3
const note = '<b>Spicy</b>'
</script>

<template>
  <p>{{ dish.toUpperCase() }} × {{ qty }} = {{ price * qty }} IQD</p>
  <p>{{ qty > 2 ? 'Family size' : 'Single' }}</p>
  <p>{{ note }}</p>          <!-- shows the tags as text -->
  <p v-html="note"></p>     <!-- renders bold: trusted content only! -->
</template>` },
      sources: [VUE_DOC('guide/essentials/template-syntax.html', 'Template Syntax')],
    },
    {
      id: 'vu1-5', minutes: 7, title: t('Attribute binding with v-bind', 'ربط السمات بـ v-bind'),
      points: {
        en: [
          'Mustaches cannot be used inside HTML attributes; use the v-bind directive instead: v-bind:src="imageUrl" sets the attribute from a JavaScript expression.',
          'The shorthand is a colon: :src="imageUrl", :href="link", :disabled="isSoldOut". Without the colon, the value is just a static string.',
          'Since Vue 3.4, same-name shorthand lets you write :id instead of :id="id" when the attribute and the variable share a name.',
          'Boolean attributes follow truthiness: :disabled="false" removes the attribute, while a truthy value (or an empty string) includes it. If a bound value is null or undefined, the attribute is removed.',
          'v-bind="obj" without an argument binds every key of an object as attributes at once, which is handy for passing a group of attributes or props.',
        ],
        ar: [
          'لا تعمل الأقواس المزدوجة داخل سمات HTML؛ استخدم بدلها التوجيه v-bind: يضبط v-bind:src="imageUrl" السمة من تعبير JavaScript.',
          'الاختصار هو النقطتان: :src="imageUrl" و:href="link" و:disabled="isSoldOut". ومن دون النقطتين تكون القيمة نصًا ثابتًا فقط.',
          'منذ Vue 3.4 يتيح اختصار الاسم نفسه أن تكتب :id بدل :id="id" عندما يتطابق اسم السمة مع اسم المتغير.',
          'تتبع السمات المنطقية (boolean) القيمة الصادقة: :disabled="false" يزيل السمة، والقيمة الصادقة (أو النص الفارغ) تضيفها. وإذا كانت القيمة المربوطة null أو undefined تُزال السمة.',
          'يربط v-bind="obj" بلا وسيط كل مفاتيح الكائن كسمات دفعة واحدة، وهذا مفيد لتمرير مجموعة سمات أو خصائص (props).',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
const imageUrl = '/img/kebab.jpg'
const alt = 'Iraqi kebab plate'
const isSoldOut = true
const linkAttrs = { href: '/menu', target: '_blank', rel: 'noopener' }
</script>

<template>
  <img :src="imageUrl" :alt />            <!-- :alt is shorthand for :alt="alt" -->
  <button :disabled="isSoldOut">Order</button>
  <a v-bind="linkAttrs">Full menu</a>
</template>` },
      sources: [VUE_DOC('guide/essentials/template-syntax.html#attribute-bindings', 'Attribute Bindings')],
    },
    {
      id: 'vu1-6', minutes: 7, title: t('Event handling with v-on and directive shorthands', 'معالجة الأحداث بـ v-on واختصارات التوجيهات'),
      points: {
        en: [
          'v-on:click="handler" listens to a DOM event; the shorthand is @click. The value can be a method name (@click="addToCart") or an inline statement (@click="count++").',
          'With a method handler, Vue passes the native event object; with an inline call you can pass arguments and the event explicitly: @click="add(item, $event)".',
          'Event modifiers keep handlers clean: @submit.prevent calls preventDefault(), .stop stops propagation, .once runs the handler only once, and .self fires only when the element itself is the target.',
          'Key modifiers filter keyboard events: @keyup.enter="send" or @keydown.esc="close"; there are also system modifiers like .ctrl and .shift.',
          'Every directive has the form name:argument.modifiers="value". Remember the two most common shorthands: : for v-bind and @ for v-on (and # for v-slot, covered later).',
        ],
        ar: [
          'يستمع v-on:click="handler" إلى حدث DOM، واختصاره @click. يمكن أن تكون القيمة اسم دالة (@click="addToCart") أو جملة مباشرة (@click="count++").',
          'مع دالة المعالجة تمرّر Vue كائن الحدث الأصلي، ومع الاستدعاء المباشر يمكنك تمرير وسائط والحدث صراحة: @click="add(item, $event)".',
          'معدِّلات الأحداث (event modifiers) تجعل المعالجات أنظف: @submit.prevent يستدعي preventDefault()، و.stop يوقف الانتشار، و.once ينفّذ المعالج مرة واحدة، و.self يعمل فقط عندما يكون العنصر نفسه هو الهدف.',
          'معدِّلات المفاتيح تصفّي أحداث لوحة المفاتيح: @keyup.enter="send" أو @keydown.esc="close"، وهناك أيضًا معدِّلات النظام مثل .ctrl و.shift.',
          'لكل توجيه الشكل name:argument.modifiers="value". تذكّر أشهر اختصارين: : لـ v-bind و@ لـ v-on (و# لـ v-slot الذي سنراه لاحقًا).',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref } from 'vue'

const qty = ref(1)
const phone = ref('')

function submitOrder() {
  alert('Order sent for ' + phone.value)
}
</script>

<template>
  <form @submit.prevent="submitOrder">
    <button type="button" @click="qty--" :disabled="qty <= 1">-</button>
    <span>{{ qty }}</span>
    <button type="button" @click="qty++">+</button>
    <input v-model="phone" @keyup.enter="submitOrder" placeholder="07xx..." />
    <button type="submit">Send order</button>
  </form>
</template>` },
      sources: [VUE_DOC('guide/essentials/event-handling.html', 'Event Handling')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which command scaffolds a new Vue project with the official tool?', 'أي أمر ينشئ مشروع Vue جديدًا بالأداة الرسمية؟'),
      options: ['npm create vue@latest', 'npx create-react-app', 'npm install vue-cli-new', 'vue init webpack'], answer: 0,
      why: t('npm create vue@latest runs create-vue, the official Vite-based scaffolding tool.', 'يشغّل npm create vue@latest أداة create-vue الرسمية المبنية على Vite.') },
    { type: 'tf', q: t('You can use {{ }} inside an HTML attribute, e.g. <img src="{{ url }}">.', 'يمكنك استخدام {{ }} داخل سمة HTML مثل <img src="{{ url }}">.'), answer: false,
      why: t('Mustaches only work in text content; use :src="url" (v-bind) for attributes.', 'الأقواس المزدوجة تعمل في محتوى النص فقط؛ استخدم :src="url" (v-bind) للسمات.') },
    { type: 'mcq', q: t('What does <style scoped> do?', 'ماذا يفعل <style scoped>؟'),
      options: t(['Loads the CSS lazily', 'Applies the CSS globally to the whole app', 'Limits the CSS to the current component\'s elements', 'Converts CSS to inline styles'],
        ['يحمّل CSS بشكل كسول', 'يطبّق CSS على التطبيق كله', 'يحصر CSS في عناصر المكوّن الحالي', 'يحوّل CSS إلى أنماط مضمّنة']), answer: 2,
      why: t('Vue adds a unique data-v attribute and rewrites selectors so the styles apply only to this component.', 'تضيف Vue سمة data-v فريدة وتعيد كتابة المحددات فتُطبَّق الأنماط على هذا المكوّن فقط.') },
    { type: 'fill', q: t('Prevent the page from reloading when the form is submitted.', 'امنع إعادة تحميل الصفحة عند إرسال النموذج.'),
      template: '<form @submit.___="save">',
      options: ['prevent', 'stop', 'once', 'self'], answer: 0,
      why: t('.prevent calls event.preventDefault(), which stops the browser\'s default form submission.', 'يستدعي .prevent الدالة event.preventDefault() فيمنع الإرسال الافتراضي للنموذج.') },
    { type: 'order', q: t('Order the steps to start a new Vue app locally.', 'رتّب خطوات تشغيل تطبيق Vue جديد محليًا.'),
      items: ['npm create vue@latest', 'cd my-app', 'npm install', 'npm run dev', 'Open http://localhost:5173'],
      why: t('Scaffold, enter the folder, install dependencies, start the Vite dev server, then open it.', 'أنشئ المشروع، وادخل المجلد، وثبّت الاعتماديات، وشغّل خادم Vite، ثم افتحه.') },
    { type: 'bug', q: t('Which line will not display the image correctly?', 'أي سطر لن يعرض الصورة بشكل صحيح؟'),
      lines: ['<script setup>', "const logo = '/img/logo.png'", '</script>', '<template>', '  <img src="logo" alt="Logo" />', '</template>'], answer: 4,
      why: t('Without the colon, src is the literal string "logo". Use :src="logo".', 'من دون النقطتين تكون src النص الحرفي "logo"؛ استخدم :src="logo".') },
    { type: 'mcq', q: t('In <script setup>, how do you make a top-level function available to the template?', 'في <script setup> كيف تجعل دالة في المستوى الأعلى متاحة للقالب؟'),
      options: t(['Return it from setup()', 'Register it in methods: {}', 'Export it with export default', 'Nothing: top-level bindings are exposed automatically'],
        ['أرجعها من setup()', 'سجّلها في methods: {}', 'صدّرها بـ export default', 'لا شيء: الروابط في المستوى الأعلى تُتاح تلقائيًا']), answer: 3,
      why: t('<script setup> automatically exposes top-level variables, functions and imports to the template.', 'يتيح <script setup> تلقائيًا المتغيرات والدوال والاستيرادات في المستوى الأعلى للقالب.') },
    { type: 'tf', q: t('@click is the shorthand for v-on:click.', '@click اختصار لـ v-on:click.'), answer: true,
      why: t('@ is shorthand for v-on, and : is shorthand for v-bind.', 'الرمز @ اختصار لـ v-on، والنقطتان : اختصار لـ v-bind.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Scaffold "chai-house" with npm create vue@latest and build a single DishCard.vue for an Iraqi tea house: show the dish name and price (interpolation), an image with :src and :alt, a quantity stepper with @click, an "Order" button disabled when quantity is 0, and a total formatted in IQD. Use <script setup> and scoped styles.',
      'أنشئ مشروع "chai-house" بالأمر npm create vue@latest وابنِ مكوّنًا واحدًا DishCard.vue لمقهى شاي عراقي: اعرض اسم الطبق وسعره (إقحام)، وصورة بـ :src و:alt، وعدّاد كمية بـ @click، وزر "اطلب" معطّلًا عندما تكون الكمية 0، والمجموع منسقًا بالدينار. استخدم <script setup> وأنماطًا scoped.'),
    checklist: t(['The project runs with npm run dev without console errors', 'DishCard.vue uses <script setup>, <template> and <style scoped>', 'Attributes use v-bind (:src, :alt, :disabled), never mustaches', 'Events use @click and the quantity never goes below 0', 'The total is computed from price × quantity and formatted as IQD', 'App.vue imports DishCard and renders it inside the page layout'],
      ['يعمل المشروع بالأمر npm run dev دون أخطاء في وحدة التحكم', 'يستخدم DishCard.vue الكتل <script setup> و<template> و<style scoped>', 'تُربط السمات بـ v-bind (:src و:alt و:disabled) وليس بالأقواس المزدوجة', 'تستخدم الأحداث @click ولا تنزل الكمية تحت 0', 'يُحسب المجموع من السعر × الكمية ويُنسَّق بالدينار', 'يستورد App.vue مكوّن DishCard ويعرضه داخل تخطيط الصفحة']),
    xp: 50,
  },
};

/* ============================== vu2 ============================== */
const vu2 = {
  id: 'vu2', level: 'beginner', icon: 'RefreshCw',
  title: t('Reactivity & Rendering', 'التفاعلية والعرض'),
  desc: t('ref and .value, reactive and its limits, computed vs methods, conditional rendering with v-if and v-show, list rendering with v-for and :key, class and style bindings, and form input binding with v-model.',
    'ref و.value، وreactive وحدوده، والفرق بين computed والدوال، والعرض الشرطي بـ v-if وv-show، وعرض القوائم بـ v-for و:key، وربط الأصناف (class) والأنماط (style)، وربط حقول النماذج بـ v-model.'),
  lessons: [
    {
      id: 'vu2-1', minutes: 7, title: t('ref and .value', 'ref و .value'),
      points: {
        en: [
          'ref() is the recommended way to declare reactive state in the Composition API: const count = ref(0) returns a ref object whose current value lives in count.value.',
          'In <script>, you must read and write through .value (count.value++). In the template, top-level refs are auto-unwrapped, so you just write {{ count }}.',
          'Vue tracks a ref when its .value is read during rendering (or inside computed/watch) and triggers updates when .value is assigned. This is why plain variables (let n = 0) never update the UI.',
          'A ref can hold any type, including objects and arrays; objects inside a ref are made deeply reactive, so items.value.push(x) updates the UI.',
          'DOM updates are batched and applied asynchronously: changing state several times in one tick results in a single re-render (use nextTick() to wait for it).',
        ],
        ar: [
          'ref() هي الطريقة الموصى بها لتعريف الحالة التفاعلية في Composition API: const count = ref(0) تُرجع كائن ref قيمته الحالية في count.value.',
          'في <script> يجب القراءة والكتابة عبر .value (count.value++)، أما في القالب فتُفك (auto-unwrap) قيم ref في المستوى الأعلى تلقائيًا فتكتب {{ count }} فقط.',
          'تتتبع Vue الـ ref عند قراءة .value أثناء العرض (أو داخل computed/watch) وتطلق التحديث عند إسناد .value، ولهذا لا تحدّث المتغيرات العادية (let n = 0) الواجهة أبدًا.',
          'يمكن أن يحمل ref أي نوع بما فيها الكائنات والمصفوفات، والكائنات داخل ref تصبح تفاعلية بعمق، لذا تحدّث items.value.push(x) الواجهة.',
          'تُجمع تحديثات DOM وتُطبَّق بشكل غير متزامن: تغيير الحالة عدة مرات في الدورة نفسها (tick) ينتج إعادة عرض واحدة (استخدم nextTick() لانتظارها).',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref } from 'vue'

const count = ref(0)
const cart = ref([])          // arrays in a ref are deeply reactive

function add(dish) {
  cart.value.push(dish)       // .value in script
  count.value++
}
</script>

<template>
  <!-- auto-unwrapped in the template: no .value -->
  <button @click="add('Tashreeb')">Add ({{ count }})</button>
  <p>{{ cart.join(', ') }}</p>
</template>` },
      sources: [VUE_DOC('guide/essentials/reactivity-fundamentals.html', 'Reactivity Fundamentals')],
    },
    {
      id: 'vu2-2', minutes: 7, title: t('reactive() and its limits', 'reactive() وحدوده'),
      points: {
        en: [
          'reactive() makes an object itself reactive using a JavaScript Proxy: const order = reactive({ items: [], tip: 0 }), then read and write order.tip directly without .value.',
          'Limit 1: reactive() only works with object types (objects, arrays, Map, Set); it cannot hold primitives like strings or numbers.',
          'Limit 2: you cannot replace the whole object: order = reactive({...}) breaks the connection to the original proxy, so the UI stops tracking it.',
          'Limit 3: destructuring loses reactivity: const { tip } = order copies the current value; use toRefs(order) if you need reactive pieces.',
          'Because of these limits, the Vue docs recommend ref() as the primary API. A ref nested in a reactive object is unwrapped when accessed as a property (but not inside reactive arrays or Maps).',
        ],
        ar: [
          'يجعل reactive() الكائن نفسه تفاعليًا باستخدام Proxy في JavaScript: const order = reactive({ items: [], tip: 0 }) ثم تقرأ order.tip وتكتبه مباشرة دون .value.',
          'الحد الأول: يعمل reactive() مع أنواع الكائنات فقط (كائنات ومصفوفات وMap وSet) ولا يحمل القيم الأولية مثل النصوص والأرقام.',
          'الحد الثاني: لا يمكنك استبدال الكائن كله: order = reactive({...}) يقطع الصلة بالـ Proxy الأصلي فتتوقف الواجهة عن تتبعه.',
          'الحد الثالث: التفكيك (destructuring) يُفقد التفاعلية: const { tip } = order ينسخ القيمة الحالية، فاستخدم toRefs(order) إذا احتجت أجزاء تفاعلية.',
          'بسبب هذه الحدود توصي توثيقات Vue بـ ref() كواجهة أساسية. والـ ref المتداخل في كائن reactive يُفك عند الوصول إليه كخاصية (لكن ليس داخل المصفوفات أو Map التفاعلية).',
        ],
      },
      code: { lang: 'js', src: `import { reactive, toRefs } from 'vue'

const order = reactive({ items: [], tip: 0 })
order.items.push('Kubba')   // reactive, no .value
order.tip = 2000            // reactive

const { tip } = order       // ✗ plain number, not reactive
const refs = toRefs(order)  // ✓ refs.tip.value stays linked
refs.tip.value = 3000
console.log(order.tip)      // 3000` },
      sources: [VUE_DOC('guide/essentials/reactivity-fundamentals.html#limitations-of-reactive', 'Limitations of reactive()')],
    },
    {
      id: 'vu2-3', minutes: 6, title: t('computed vs methods', 'computed مقابل الدوال'),
      points: {
        en: [
          'computed() derives a value from other reactive state: const total = computed(() => items.value.reduce(...)). It returns a read-only ref.',
          'Computed values are cached: they recompute only when one of their reactive dependencies changes, while a method called in the template runs on every re-render.',
          'Use computed for derived data (totals, filtered lists, formatted labels) and methods for actions triggered by events (add, remove, submit).',
          'A computed getter must be pure: no API calls, no DOM changes and no mutation of other state. Side effects belong in watchers.',
          'A computed that reads no reactive value never updates: computed(() => Date.now()) is evaluated once and stays cached.',
        ],
        ar: [
          'يشتق computed() قيمة من حالة تفاعلية أخرى: const total = computed(() => items.value.reduce(...))، ويُرجع ref للقراءة فقط.',
          'القيم المحسوبة مخزّنة مؤقتًا (cached): لا تُعاد حسابها إلا عند تغيّر إحدى اعتمادياتها التفاعلية، أما الدالة المستدعاة في القالب فتُنفَّذ مع كل إعادة عرض.',
          'استخدم computed للبيانات المشتقة (المجاميع والقوائم المصفّاة والتسميات المنسقة) والدوال للأفعال التي تطلقها الأحداث (إضافة وحذف وإرسال).',
          'يجب أن تكون دالة الحساب نقية (pure): لا استدعاءات API ولا تعديل DOM ولا تغيير لحالة أخرى؛ الآثار الجانبية مكانها المراقِبات (watchers).',
          'القيمة المحسوبة التي لا تقرأ أي قيمة تفاعلية لا تتحدّث أبدًا: computed(() => Date.now()) تُحسب مرة واحدة وتبقى مخزّنة.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref, computed } from 'vue'

const items = ref([
  { name: 'Biryani', price: 12000, qty: 2 },
  { name: 'Laban', price: 1000, qty: 3 },
])

// cached: recalculates only when items change
const total = computed(() =>
  items.value.reduce((sum, i) => sum + i.price * i.qty, 0)
)
</script>

<template>
  <p>Total: {{ total.toLocaleString() }} IQD</p> <!-- 27,000 -->
</template>` },
      sources: [VUE_DOC('guide/essentials/computed.html', 'Computed Properties')],
    },
    {
      id: 'vu2-4', minutes: 6, title: t('Conditional rendering: v-if, v-else, v-show', 'العرض الشرطي: v-if وv-else وv-show'),
      points: {
        en: [
          'v-if="cond" renders the element only when cond is truthy; v-else-if and v-else must immediately follow a v-if (or v-else-if) element.',
          'To toggle several elements together without a wrapper div, put v-if on a <template> element; the <template> itself is not rendered.',
          'v-show="cond" always renders the element and toggles its CSS display property; it does not work on <template> and has no v-else.',
          'v-if is "real" conditional rendering: child components are destroyed and recreated. It has a higher toggle cost, while v-show has a higher initial render cost.',
          'Rule of thumb: use v-show for things toggled very often (a dropdown, tabs), and v-if when the condition rarely changes or the content is heavy.',
        ],
        ar: [
          'يعرض v-if="cond" العنصر فقط عندما تكون cond صادقة، ويجب أن يأتي v-else-if وv-else مباشرة بعد عنصر فيه v-if (أو v-else-if).',
          'لإظهار عدة عناصر معًا دون غلاف div ضع v-if على عنصر <template>، وعنصر <template> نفسه لا يُعرض.',
          'يعرض v-show="cond" العنصر دائمًا ويبدّل خاصية display في CSS، ولا يعمل على <template> وليس له v-else.',
          'v-if عرض شرطي "حقيقي": تُدمَّر المكوّنات الأبناء وتُنشأ من جديد، وكلفة التبديل فيه أعلى، أما v-show فكلفة العرض الأولي فيه أعلى.',
          'قاعدة عامة: استخدم v-show لما يتبدّل كثيرًا جدًا (قائمة منسدلة أو تبويبات)، وv-if عندما يندر تغيّر الشرط أو يكون المحتوى ثقيلًا.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref } from 'vue'
const status = ref('loading') // 'loading' | 'empty' | 'ready'
const showFilters = ref(false)
</script>

<template>
  <p v-if="status === 'loading'">Loading menu…</p>
  <p v-else-if="status === 'empty'">No dishes today.</p>
  <template v-else>
    <h2>Today's menu</h2>
    <ul>…</ul>
  </template>

  <button @click="showFilters = !showFilters">Filters</button>
  <aside v-show="showFilters">…</aside>
</template>` },
      sources: [VUE_DOC('guide/essentials/conditional.html', 'Conditional Rendering')],
    },
    {
      id: 'vu2-5', minutes: 7, title: t('List rendering with v-for and :key', 'عرض القوائم بـ v-for و :key'),
      points: {
        en: [
          'v-for="item in items" repeats an element for each array item; you can also get the index: v-for="(item, index) in items". It also works with objects and ranges (v-for="n in 5").',
          'Always give each item a stable, unique :key such as item.id. Vue uses keys to match old and new elements and to keep each item\'s state and DOM in the right place.',
          'Avoid using the index as a key when the list can be reordered, filtered or have items inserted: state such as input text can end up attached to the wrong row.',
          'Do not put v-if and v-for on the same element: in Vue 3 v-if has higher priority, so it cannot access the loop variable. Filter with a computed, or wrap with <template v-for>.',
          'Array mutation methods (push, splice, sort…) trigger updates; methods like filter() return a new array, so assign it back (items.value = items.value.filter(...)).',
        ],
        ar: [
          'يكرّر v-for="item in items" العنصر لكل عنصر في المصفوفة، ويمكن الحصول على الفهرس: v-for="(item, index) in items"، ويعمل أيضًا مع الكائنات والمدى (v-for="n in 5").',
          'أعطِ كل عنصر دائمًا مفتاحًا :key ثابتًا وفريدًا مثل item.id؛ تستخدم Vue المفاتيح لمطابقة العناصر القديمة والجديدة وإبقاء حالة كل عنصر وDOM الخاص به في مكانه الصحيح.',
          'تجنّب استخدام الفهرس مفتاحًا إذا كانت القائمة قد يُعاد ترتيبها أو تُصفّى أو تُدرج فيها عناصر: قد تنتقل حالة مثل نص حقل الإدخال إلى صف خاطئ.',
          'لا تضع v-if وv-for على العنصر نفسه: في Vue 3 أولوية v-if أعلى فلا يستطيع الوصول إلى متغير الحلقة. صفِّ بـ computed أو غلّف بـ <template v-for>.',
          'دوال تعديل المصفوفة (push وsplice وsort…) تطلق التحديث، أما دوال مثل filter() فتُرجع مصفوفة جديدة فأسندها من جديد (items.value = items.value.filter(...)).',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref, computed } from 'vue'

const dishes = ref([
  { id: 1, name: 'Quzi', available: true },
  { id: 2, name: 'Pacha', available: false },
  { id: 3, name: 'Kleicha', available: true },
])
const available = computed(() => dishes.value.filter(d => d.available))
</script>

<template>
  <ul>
    <li v-for="(dish, i) in available" :key="dish.id">
      {{ i + 1 }}. {{ dish.name }}
    </li>
  </ul>
</template>` },
      sources: [VUE_DOC('guide/essentials/list.html', 'List Rendering')],
    },
    {
      id: 'vu2-6', minutes: 7, title: t('Class & style bindings and v-model', 'ربط class وstyle و v-model'),
      points: {
        en: [
          ':class accepts an object ({ active: isActive, "sold-out": !inStock }) or an array; it merges with a static class attribute on the same element.',
          ':style accepts an object with camelCase or quoted kebab-case properties: :style="{ color: brand, fontSize: size + \'px\' }".',
          'v-model creates two-way binding on form inputs: <input v-model="name"> is sugar for :value="name" plus @input="name = $event.target.value".',
          'It adapts to the input type: text and textarea use value/input, checkboxes use checked/change (a boolean, or an array for multiple boxes), radios and <select> bind the chosen value.',
          'Modifiers: v-model.trim removes surrounding whitespace, .number casts the input with parseFloat (if it cannot be parsed, the original string is kept; Vue applies it automatically on type="number" inputs), and .lazy syncs on change instead of every input event.',
        ],
        ar: [
          'يقبل :class كائنًا ({ active: isActive, "sold-out": !inStock }) أو مصفوفة، ويُدمج مع سمة class الثابتة على العنصر نفسه.',
          'يقبل :style كائنًا بخصائص camelCase أو kebab-case بين علامتي اقتباس: :style="{ color: brand, fontSize: size + \'px\' }".',
          'ينشئ v-model ربطًا ثنائي الاتجاه على حقول النماذج: <input v-model="name"> اختصار لـ :value="name" مع @input="name = $event.target.value".',
          'يتكيّف مع نوع الحقل: النص وtextarea يستخدمان value/input، ومربعات الاختيار checked/change (قيمة منطقية، أو مصفوفة لعدة مربعات)، وأزرار الراديو و<select> تربط القيمة المختارة.',
          'المعدِّلات: v-model.trim يزيل الفراغات المحيطة، و.number يحوّل المدخل بـ parseFloat (وإن تعذّر التحويل يبقى النص الأصلي، وتطبّقه Vue تلقائيًا على حقول type="number")، و.lazy يزامن عند حدث change بدل كل حدث input.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref } from 'vue'
const name = ref('')
const guests = ref(2)
const extras = ref([])        // checkbox group → array
const isVip = ref(false)
</script>

<template>
  <input v-model.trim="name" placeholder="Your name" />
  <input v-model.number="guests" type="number" min="1" />
  <label><input type="checkbox" value="salad" v-model="extras" /> Salad</label>
  <label><input type="checkbox" value="bread" v-model="extras" /> Samoon</label>
  <label><input type="checkbox" v-model="isVip" /> VIP table</label>

  <p class="summary" :class="{ vip: isVip }" :style="{ fontWeight: isVip ? 700 : 400 }">
    {{ name }} · {{ guests }} guests · {{ extras.join(', ') }}
  </p>
</template>` },
      sources: [VUE_DOC('guide/essentials/class-and-style.html', 'Class and Style Bindings'), VUE_DOC('guide/essentials/forms.html', 'Form Input Bindings')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Inside <script setup>, how do you increase const count = ref(0)?', 'داخل <script setup> كيف تزيد const count = ref(0)؟'),
      options: ['count++', 'this.count++', 'count.set(count + 1)', 'count.value++'], answer: 3,
      why: t('In JavaScript code a ref is read and written through .value; only templates auto-unwrap it.', 'في شيفرة JavaScript يُقرأ ref ويُكتب عبر .value، والقوالب وحدها تفكّه تلقائيًا.') },
    { type: 'tf', q: t('const { tip } = reactive({ tip: 0 }) gives you a reactive tip variable.', 'const { tip } = reactive({ tip: 0 }) يعطيك متغير tip تفاعليًا.'), answer: false,
      why: t('Destructuring copies the current value and loses reactivity; use toRefs() instead.', 'التفكيك ينسخ القيمة الحالية ويُفقد التفاعلية؛ استخدم toRefs() بدلًا منه.') },
    { type: 'mcq', q: t('Why prefer computed over a method for a cart total shown in the template?', 'لماذا تفضّل computed على دالة لمجموع السلة المعروض في القالب؟'),
      options: t(['computed is cached and only recalculates when dependencies change', 'computed can make API calls', 'methods cannot be used in templates', 'computed values are writable by default'],
        ['لأن computed مخزّنة مؤقتًا ولا تُعاد إلا عند تغيّر اعتمادياتها', 'لأن computed تستطيع استدعاء API', 'لأن الدوال لا تُستخدم في القوالب', 'لأن قيم computed قابلة للكتابة افتراضيًا']), answer: 0,
      why: t('Computed refs cache their result; a method re-runs on every render.', 'تخزّن computed نتيجتها مؤقتًا، أما الدالة فتُنفَّذ مع كل عرض.') },
    { type: 'fill', q: t('Make the input value a number automatically.', 'اجعل قيمة الحقل رقمًا تلقائيًا.'),
      template: '<input v-model.___="guests" inputmode="numeric" />',
      options: ['number', 'trim', 'lazy', 'int'], answer: 0,
      why: t('.number casts the value with parseFloat. On an input with type="number" Vue applies it automatically; on a text input like this one you add it yourself.', 'يحوّل المعدِّل .number القيمة باستخدام parseFloat. في حقل type="number" تطبّقه Vue تلقائيًا، أما في حقل نصي كهذا فتضيفه بنفسك.') },
    { type: 'mcq', q: t('A filter panel is opened and closed many times per minute. Which is the better fit?', 'لوحة فلاتر تُفتح وتُغلق مرات كثيرة في الدقيقة. أيهما أنسب؟'),
      options: ['v-if', 'v-for', 'v-show', 'v-html'], answer: 2,
      why: t('v-show keeps the element rendered and only toggles display, so frequent toggling is cheap.', 'يُبقي v-show العنصر معروضًا ويبدّل display فقط، فيكون التبديل المتكرر رخيصًا.') },
    { type: 'bug', q: t('Which line is the problem? (Vue 3)', 'أي سطر هو المشكلة؟ (Vue 3)'),
      lines: ['<ul>', '  <li v-for="d in dishes" v-if="d.available" :key="d.id">', '    {{ d.name }}', '  </li>', '</ul>'], answer: 1,
      why: t('In Vue 3, v-if is evaluated before v-for on the same element, so d is not defined. Filter with a computed or use <template v-for>.', 'في Vue 3 يُقيَّم v-if قبل v-for على العنصر نفسه فلا يكون d معرّفًا؛ صفِّ بـ computed أو استخدم <template v-for>.') },
    { type: 'order', q: t('Order what happens when the user clicks a button that runs count.value++.', 'رتّب ما يحدث عندما ينقر المستخدم زرًا ينفّذ count.value++.'),
      items: t(['The click handler runs', 'count.value is assigned a new value', 'Vue triggers the effects that depend on count', 'The component re-renders in the next tick', 'The DOM shows the new number'],
        ['يُنفَّذ معالج النقر', 'تُسند قيمة جديدة إلى count.value', 'تطلق Vue التأثيرات المعتمدة على count', 'يُعاد عرض المكوّن في الدورة التالية (tick)', 'يُظهر DOM الرقم الجديد']),
      why: t('Writing .value triggers dependent effects; Vue batches the re-render and then patches the DOM.', 'الكتابة في .value تطلق التأثيرات المعتمدة، وتجمع Vue إعادة العرض ثم ترقّع DOM.') },
    { type: 'tf', q: t('Using the array index as :key is risky when list items can be reordered or removed.', 'استخدام فهرس المصفوفة كـ :key خطِر عندما يمكن إعادة ترتيب عناصر القائمة أو حذفها.'), answer: true,
      why: t('Indexes shift when items move, so Vue may reuse the wrong element and its state.', 'تتغيّر الفهارس عند تحرّك العناصر، فقد تعيد Vue استخدام عنصر خاطئ وحالته.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build "Menu Board" for a Mosul restaurant in one component: a ref array of dishes (id, name, price, category, available), category filter buttons with an active :class, a search box with v-model.trim, a computed filtered list rendered with v-for and :key, a "sold out" badge with v-if, a cart with quantities and a computed total in IQD, and an empty-state message.',
      'ابنِ "لوحة القائمة" لمطعم في الموصل في مكوّن واحد: مصفوفة ref للأطباق (id وname وprice وcategory وavailable)، وأزرار تصفية حسب الفئة مع :class للزر النشط، ومربع بحث بـ v-model.trim، وقائمة مصفّاة محسوبة (computed) تُعرض بـ v-for و:key، وشارة "نفدت الكمية" بـ v-if، وسلة بكميات ومجموع محسوب بالدينار، ورسالة للحالة الفارغة.'),
    checklist: t(['State uses ref(), and .value appears only in script, never in the template', 'Filtering and the total use computed, not methods called in the template', 'Every v-for has a unique :key from the data (not the index)', 'v-if and v-for are never on the same element', 'The search input uses v-model.trim and the filters use :class', 'An empty state shows when nothing matches'],
      ['تستخدم الحالة ref() ولا تظهر .value إلا في السكربت وليس في القالب', 'التصفية والمجموع يستخدمان computed وليس دوالًا مستدعاة في القالب', 'لكل v-for مفتاح :key فريد من البيانات (وليس الفهرس)', 'لا يجتمع v-if وv-for على العنصر نفسه أبدًا', 'يستخدم حقل البحث v-model.trim وتستخدم الفلاتر :class', 'تظهر حالة فارغة عندما لا يطابق أي عنصر']),
    xp: 50,
  },
};

/* ============================== vu3 ============================== */
const vu3 = {
  id: 'vu3', level: 'intermediate', icon: 'Component',
  title: t('Components', 'المكوّنات'),
  desc: t('Importing and registering components, props with defineProps and one-way data flow, custom events with defineEmits, default, named and scoped slots, component v-model with defineModel, provide/inject and fallthrough attributes.',
    'استيراد المكوّنات وتسجيلها، والخصائص (props) بـ defineProps وتدفق البيانات باتجاه واحد، والأحداث المخصّصة بـ defineEmits، والفتحات (slots) الافتراضية والمسمّاة وذات النطاق، وv-model للمكوّنات بـ defineModel، وprovide/inject، والسمات المارّة (fallthrough attributes).'),
  lessons: [
    {
      id: 'vu3-1', minutes: 6, title: t('Importing and registering components', 'استيراد المكوّنات وتسجيلها'),
      points: {
        en: [
          'With <script setup>, importing a .vue file is enough to use it: import DishCard from "./DishCard.vue" makes <DishCard /> available in that component\'s template (local registration).',
          'Global registration with app.component("BaseButton", BaseButton) in main.js makes a component available everywhere, but unused global components cannot be tree-shaken and dependencies become less explicit.',
          'Prefer local registration for most components; reserve global registration for a few truly universal base components, or rely on a library\'s plugin.',
          'Use PascalCase for component names in SFC templates (<DishCard />) so they are visually distinct from native HTML elements; Vue also resolves kebab-case (<dish-card>).',
          'Split a page into small components with a single responsibility, e.g. MenuPage → CategoryTabs, DishList → DishCard, CartSummary.',
        ],
        ar: [
          'مع <script setup> يكفي استيراد ملف .vue لاستخدامه: import DishCard from "./DishCard.vue" يجعل <DishCard /> متاحًا في قالب هذا المكوّن (تسجيل محلي).',
          'التسجيل العام بـ app.component("BaseButton", BaseButton) في main.js يجعل المكوّن متاحًا في كل مكان، لكن المكوّنات العامة غير المستخدمة لا يمكن حذفها عند البناء (tree-shaking) وتصبح الاعتماديات أقل وضوحًا.',
          'فضّل التسجيل المحلي لمعظم المكوّنات، واحتفظ بالتسجيل العام لعدد قليل من المكوّنات الأساسية العامة فعلًا، أو اعتمد على إضافة (plugin) المكتبة.',
          'استخدم PascalCase لأسماء المكوّنات في قوالب SFC (<DishCard />) لتتميّز بصريًا عن عناصر HTML الأصلية، وتفهم Vue أيضًا kebab-case (<dish-card>).',
          'قسّم الصفحة إلى مكوّنات صغيرة لكل منها مسؤولية واحدة، مثل MenuPage ← CategoryTabs وDishList ← DishCard وCartSummary.',
        ],
      },
      code: { lang: 'vue', src: `<!-- MenuPage.vue -->
<script setup>
import CategoryTabs from './CategoryTabs.vue'
import DishList from './DishList.vue'
import CartSummary from './CartSummary.vue'
</script>

<template>
  <CategoryTabs />
  <DishList />
  <CartSummary />
</template>

<!-- main.js: global registration (use sparingly)
import BaseButton from './components/BaseButton.vue'
app.component('BaseButton', BaseButton) -->` },
      sources: [VUE_DOC('guide/components/registration.html', 'Component Registration'), VUE_DOC('guide/essentials/component-basics.html', 'Components Basics')],
    },
    {
      id: 'vu3-2', minutes: 8, title: t('Props with defineProps', 'الخصائص (props) بـ defineProps'),
      points: {
        en: [
          'Props are the inputs a parent passes to a child. Declare them with the compiler macro defineProps (no import needed): const props = defineProps({ name: String, price: Number }).',
          'Use the object syntax for validation: { price: { type: Number, required: true }, spicy: { type: Boolean, default: false } }. Object or array defaults must come from a factory function: default: () => [].',
          'Pass static values as strings (name="Kebab") and anything else with v-bind (:price="9000", :spicy="true"). In templates, a prop declared as camelCase can be passed in kebab-case (is-new).',
          'Since Vue 3.5 you can destructure props reactively and give defaults in JavaScript: const { price, spicy = false } = defineProps([...]); the compiler keeps them reactive.',
          'One-way data flow: props flow down from parent to child, and a child must never mutate a prop. Emit an event to ask the parent to change it, or copy it into local state or a computed.',
        ],
        ar: [
          'الخصائص (props) هي المدخلات التي يمرّرها الأب إلى الابن. عرّفها بماكرو المترجم defineProps (لا يحتاج استيرادًا): const props = defineProps({ name: String, price: Number }).',
          'استخدم صيغة الكائن للتحقق: { price: { type: Number, required: true }, spicy: { type: Boolean, default: false } }. والقيم الافتراضية للكائنات أو المصفوفات يجب أن تأتي من دالة مصنع: default: () => [].',
          'مرّر القيم الثابتة كنصوص (name="Kebab") وأي شيء آخر بـ v-bind (:price="9000" و:spicy="true"). وفي القوالب يمكن تمرير خاصية معرّفة بـ camelCase بصيغة kebab-case (is-new).',
          'منذ Vue 3.5 يمكنك تفكيك الخصائص تفاعليًا وإعطاء قيم افتراضية بـ JavaScript: const { price, spicy = false } = defineProps([...])، ويُبقيها المترجم تفاعلية.',
          'تدفق البيانات باتجاه واحد: تنزل الخصائص من الأب إلى الابن، ولا يجوز للابن تعديل خاصية أبدًا؛ أطلق حدثًا ليطلب من الأب تغييرها، أو انسخها إلى حالة محلية أو computed.',
        ],
      },
      code: { lang: 'vue', src: `<!-- DishCard.vue -->
<script setup>
const props = defineProps({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  spicy: { type: Boolean, default: false },
  tags: { type: Array, default: () => [] },
})
</script>

<template>
  <h3>{{ name }} <span v-if="spicy">🌶</span></h3>
  <p>{{ props.price.toLocaleString() }} IQD</p>
</template>

<!-- Parent: <DishCard name="Kebab" :price="9000" spicy /> -->` },
      sources: [VUE_DOC('guide/components/props.html', 'Props')],
    },
    {
      id: 'vu3-3', minutes: 7, title: t('Custom events with defineEmits', 'الأحداث المخصّصة بـ defineEmits'),
      points: {
        en: [
          'A child talks to its parent by emitting events. Declare them with defineEmits: const emit = defineEmits(["add", "remove"]), then call emit("add", dish).',
          'The parent listens with v-on just like a DOM event: <DishCard @add="addToCart" />. Extra arguments passed to emit become the handler\'s arguments.',
          'In the template you can also use $emit directly: @click="$emit(\'add\', name)". In <script setup> you must use the emit function returned by defineEmits.',
          'Emit event names in camelCase (emit("addItem")) and listen in kebab-case (@add-item) in templates; Vue converts between them.',
          'Component events do not bubble: only the direct parent can listen. For distant components use provide/inject or a store such as Pinia.',
        ],
        ar: [
          'يتواصل الابن مع أبيه بإطلاق الأحداث. عرّفها بـ defineEmits: const emit = defineEmits(["add", "remove"]) ثم استدعِ emit("add", dish).',
          'يستمع الأب بـ v-on كما مع أحداث DOM: <DishCard @add="addToCart" />، والوسائط الإضافية الممرّرة إلى emit تصبح وسائط المعالج.',
          'في القالب يمكنك أيضًا استخدام $emit مباشرة: @click="$emit(\'add\', name)"، أما داخل <script setup> فيجب استخدام دالة emit التي تُرجعها defineEmits.',
          'أطلق أسماء الأحداث بـ camelCase (emit("addItem")) واستمع إليها بـ kebab-case (@add-item) في القوالب، وVue تحوّل بينهما.',
          'أحداث المكوّنات لا تنتشر للأعلى (لا bubbling): يستطيع الأب المباشر فقط الاستماع إليها. وللمكوّنات البعيدة استخدم provide/inject أو مخزنًا مثل Pinia.',
        ],
      },
      code: { lang: 'vue', src: `<!-- DishCard.vue -->
<script setup>
const props = defineProps({ id: Number, name: String })
const emit = defineEmits(['add'])

function onAdd() {
  emit('add', { id: props.id, name: props.name })
}
</script>

<template>
  <button @click="onAdd">Add {{ name }}</button>
</template>

<!-- Parent.vue
<DishCard v-for="d in dishes" :key="d.id" v-bind="d" @add="cart.push($event)" /> -->` },
      sources: [VUE_DOC('guide/components/events.html', 'Component Events')],
    },
    {
      id: 'vu3-4', minutes: 8, title: t('Slots: default, named and scoped', 'الفتحات: الافتراضية والمسمّاة وذات النطاق'),
      points: {
        en: [
          'Props pass data; slots pass template content. A child renders <slot /> where the parent\'s inner content should go, and <slot>Fallback</slot> shows fallback content when nothing is passed.',
          'Named slots allow several outlets: the child declares <slot name="header" />, and the parent fills it with <template v-slot:header> or the shorthand <template #header>.',
          'Slot content is compiled in the parent\'s scope: it can access the parent\'s data, but not the child\'s.',
          'Scoped slots let the child pass data back to the slot: <slot :item="dish" /> in the child and <template #default="{ item }"> in the parent, which is great for reusable lists and tables.',
          'A typical use is a BaseCard or Modal component that owns layout and behaviour while the parent decides the content of the header, body and footer.',
        ],
        ar: [
          'الخصائص تمرّر بيانات والفتحات (slots) تمرّر محتوى قالب. يعرض الابن <slot /> حيث يجب أن يظهر المحتوى الداخلي للأب، ويعرض <slot>Fallback</slot> محتوى احتياطيًا عندما لا يُمرَّر شيء.',
          'تتيح الفتحات المسمّاة عدة منافذ: يعرّف الابن <slot name="header" />، ويملؤها الأب بـ <template v-slot:header> أو بالاختصار <template #header>.',
          'يُترجَم محتوى الفتحة في نطاق الأب: يستطيع الوصول إلى بيانات الأب وليس بيانات الابن.',
          'الفتحات ذات النطاق (scoped slots) تسمح للابن بإعادة بيانات إلى الفتحة: <slot :item="dish" /> في الابن و<template #default="{ item }"> في الأب، وهذا ممتاز للقوائم والجداول القابلة لإعادة الاستخدام.',
          'استخدام شائع: مكوّن BaseCard أو Modal يملك التخطيط والسلوك، بينما يقرّر الأب محتوى الرأس والجسم والتذييل.',
        ],
      },
      code: { lang: 'vue', src: `<!-- DishList.vue (child) -->
<script setup>
defineProps({ dishes: Array })
</script>
<template>
  <header><slot name="title">Menu</slot></header>
  <ul>
    <li v-for="dish in dishes" :key="dish.id">
      <slot :item="dish">{{ dish.name }}</slot>
    </li>
  </ul>
</template>

<!-- Parent.vue -->
<template>
  <DishList :dishes="dishes">
    <template #title>Basra seafood</template>
    <template #default="{ item }">
      <strong>{{ item.name }}</strong> — {{ item.price }} IQD
    </template>
  </DishList>
</template>` },
      sources: [VUE_DOC('guide/components/slots.html', 'Slots')],
    },
    {
      id: 'vu3-5', minutes: 7, title: t('Component v-model with defineModel', 'v-model للمكوّنات بـ defineModel'),
      points: {
        en: [
          'v-model works on your own components too. Inside the child, defineModel() (stable since Vue 3.4) returns a ref that is synced with the parent\'s v-model value.',
          'Reading model.value gives the parent\'s value, and assigning model.value = x emits update:modelValue automatically, so the parent\'s state updates without you writing props and emits by hand.',
          'Under the hood, <QtyPicker v-model="qty" /> expands to :modelValue="qty" @update:modelValue="v => qty = v".',
          'You can have several v-models with arguments: v-model:size="size" in the parent and const size = defineModel("size") in the child.',
          'defineModel accepts prop options such as { required: true } or { default: 1 }; bind the ref directly to inputs inside the child (<input v-model="model">).',
        ],
        ar: [
          'يعمل v-model على مكوّناتك أيضًا. داخل الابن تُرجع defineModel() (مستقرة منذ Vue 3.4) ref متزامنًا مع قيمة v-model عند الأب.',
          'قراءة model.value تعطي قيمة الأب، وإسناد model.value = x يطلق update:modelValue تلقائيًا، فتتحدّث حالة الأب دون أن تكتب props وemits يدويًا.',
          'داخليًا يتحوّل <QtyPicker v-model="qty" /> إلى :modelValue="qty" @update:modelValue="v => qty = v".',
          'يمكن استخدام عدة v-model بوسائط: v-model:size="size" في الأب وconst size = defineModel("size") في الابن.',
          'تقبل defineModel خيارات الخاصية مثل { required: true } أو { default: 1 }، واربط الـ ref مباشرة بالحقول داخل الابن (<input v-model="model">).',
        ],
      },
      code: { lang: 'vue', src: `<!-- QtyPicker.vue -->
<script setup>
const qty = defineModel({ type: Number, default: 1 })
</script>

<template>
  <button @click="qty = Math.max(1, qty - 1)">-</button>
  <span>{{ qty }}</span>
  <button @click="qty++">+</button>
</template>

<!-- Parent -->
<script setup>
import { ref } from 'vue'
import QtyPicker from './QtyPicker.vue'
const teaCups = ref(2)
</script>
<template>
  <QtyPicker v-model="teaCups" />
  <p>{{ teaCups }} cups of chai</p>
</template>` },
      sources: [VUE_DOC('guide/components/v-model.html', 'Component v-model')],
    },
    {
      id: 'vu3-6', minutes: 7, title: t('provide/inject and fallthrough attributes', 'provide/inject والسمات المارّة'),
      points: {
        en: [
          'Prop drilling means passing a prop through many layers that do not use it. provide/inject solves it: an ancestor calls provide("key", value) and any descendant calls inject("key").',
          'inject accepts a default value: inject("currency", "IQD"). Provide a ref to keep the value reactive, and keep mutations in the provider (provide a function such as updateTheme) so data flow stays traceable.',
          'app.provide() in main.js provides a value to every component in the app, which is how many plugins expose services.',
          'Fallthrough attributes: attributes and v-on listeners passed to a component that are not declared as props or emits (class, style, id, @click…) are automatically added to its root element.',
          'Turn this off with defineOptions({ inheritAttrs: false }) and place them yourself with v-bind="$attrs" (or useAttrs() in script), e.g. to put attributes on an inner <input> instead of the wrapper.',
        ],
        ar: [
          'تمرير الخصائص عبر الطبقات (prop drilling) يعني تمرير خاصية عبر طبقات كثيرة لا تستخدمها. يحل provide/inject المشكلة: يستدعي سلفٌ provide("key", value) ويستدعي أي حفيد inject("key").',
          'تقبل inject قيمة افتراضية: inject("currency", "IQD"). وفّر ref لتبقى القيمة تفاعلية، وأبقِ التعديلات عند المزوّد (وفّر دالة مثل updateTheme) ليبقى تدفق البيانات واضحًا.',
          'توفّر app.provide() في main.js قيمة لكل مكوّنات التطبيق، وبهذه الطريقة تعرض كثير من الإضافات خدماتها.',
          'السمات المارّة (fallthrough attributes): السمات ومستمعات v-on الممرّرة إلى مكوّن دون أن تُعرَّف كـ props أو emits (مثل class وstyle وid و@click) تُضاف تلقائيًا إلى عنصره الجذري.',
          'أوقف ذلك بـ defineOptions({ inheritAttrs: false }) وضعها بنفسك بـ v-bind="$attrs" (أو useAttrs() في السكربت)، مثلًا لوضع السمات على <input> داخلي بدل الغلاف.',
        ],
      },
      code: { lang: 'vue', src: `<!-- App.vue (provider) -->
<script setup>
import { ref, provide } from 'vue'
const currency = ref('IQD')
provide('currency', currency)
</script>

<!-- PriceTag.vue (deep descendant) -->
<script setup>
import { inject } from 'vue'
defineProps({ amount: Number })
const currency = inject('currency', 'IQD')
</script>
<template><span>{{ amount }} {{ currency }}</span></template>

<!-- BaseInput.vue: send attrs to the inner input -->
<script setup>
defineOptions({ inheritAttrs: false })
</script>
<template>
  <label class="field"><input v-bind="$attrs" /></label>
</template>` },
      sources: [VUE_DOC('guide/components/provide-inject.html', 'Provide / Inject'), VUE_DOC('guide/components/attrs.html', 'Fallthrough Attributes')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('How does a child component ask its parent to change data it received as a prop?', 'كيف يطلب مكوّن ابن من أبيه تغيير بيانات استلمها كخاصية؟'),
      options: t(['Emit an event that the parent handles', 'Assign to the prop directly', 'Use v-html', 'Call location.reload()'],
        ['يطلق حدثًا يعالجه الأب', 'يسند قيمة إلى الخاصية مباشرة', 'يستخدم v-html', 'يستدعي location.reload()']), answer: 0,
      why: t('Props are one-way; the child emits an event and the parent, which owns the data, updates it.', 'الخصائص باتجاه واحد؛ يطلق الابن حدثًا والأب المالك للبيانات يحدّثها.') },
    { type: 'tf', q: t('Slot content can directly access the child component\'s local state.', 'يستطيع محتوى الفتحة الوصول مباشرة إلى الحالة المحلية للمكوّن الابن.'), answer: false,
      why: t('Slot content is compiled in the parent scope; the child must expose data through scoped slot props.', 'يُترجَم محتوى الفتحة في نطاق الأب؛ ويجب أن يعرض الابن البيانات عبر خصائص الفتحة ذات النطاق.') },
    { type: 'fill', q: t('Sync a child\'s local ref with the parent\'s v-model.', 'زامن ref محليًا في الابن مع v-model عند الأب.'),
      template: 'const qty = ___()',
      options: ['defineModel', 'defineProps', 'defineEmits', 'defineExpose'], answer: 0,
      why: t('defineModel() returns a ref bound to the modelValue prop and update:modelValue event.', 'تُرجع defineModel() ref مربوطًا بالخاصية modelValue والحدث update:modelValue.') },
    { type: 'mcq', q: t('Which prop default is correct for an array?', 'أي قيمة افتراضية صحيحة لخاصية مصفوفة؟'),
      options: ["tags: { type: Array, default: [] }", "tags: { type: Array, default: () => [] }", "tags: { type: Array, value: [] }", "tags: Array = []"], answer: 1,
      why: t('Object and array defaults must be returned from a factory function so each instance gets its own copy.', 'يجب أن تُرجَع القيم الافتراضية للكائنات والمصفوفات من دالة مصنع ليحصل كل مثيل على نسخته.') },
    { type: 'bug', q: t('Which line breaks one-way data flow?', 'أي سطر يكسر تدفق البيانات باتجاه واحد؟'),
      lines: ['<script setup>', 'const props = defineProps({ qty: Number })', 'const emit = defineEmits([\'update\'])', 'function inc() { props.qty++ }', '</script>'], answer: 3,
      why: t('Props are read-only in the child. Emit an event (emit("update", props.qty + 1)) or use defineModel.', 'الخصائص للقراءة فقط داخل الابن؛ أطلق حدثًا (emit("update", props.qty + 1)) أو استخدم defineModel.') },
    { type: 'order', q: t('Order the flow when a child emits "add" and the list updates.', 'رتّب التدفق عندما يطلق الابن الحدث "add" وتتحدّث القائمة.'),
      items: t(['User clicks the button in DishCard', 'DishCard calls emit("add", dish)', 'Parent\'s @add handler runs', 'Parent updates its cart ref', 'Parent re-renders and passes new props down'],
        ['ينقر المستخدم الزر في DishCard', 'يستدعي DishCard الدالة emit("add", dish)', 'يُنفَّذ معالج @add في الأب', 'يحدّث الأب الـ ref الخاص بالسلة', 'يُعاد عرض الأب ويمرّر خصائص جديدة للأسفل']),
      why: t('Events go up, the owner mutates its state, and props flow back down.', 'الأحداث تصعد، والمالك يعدّل حالته، والخصائص تنزل من جديد.') },
    { type: 'mcq', q: t('A class="wide" passed to <BaseButton> (which declares no class prop) ends up…', 'سمة class="wide" الممرّرة إلى <BaseButton> (الذي لا يعرّف خاصية class) تنتهي…'),
      options: t(['Ignored with a warning', 'On every child element', 'Only in $props', 'On the component\'s root element'],
        ['متجاهَلة مع تحذير', 'على كل عنصر ابن', 'في $props فقط', 'على العنصر الجذري للمكوّن']), answer: 3,
      why: t('Undeclared attributes fall through to the root element unless inheritAttrs is false.', 'السمات غير المعرّفة تمرّ إلى العنصر الجذري ما لم تكن inheritAttrs مساوية لـ false.') },
    { type: 'tf', q: t('provide/inject lets a deeply nested component receive data without every intermediate component passing it as a prop.', 'يسمح provide/inject لمكوّن متداخل بعمق باستلام بيانات دون أن تمرّرها كل المكوّنات الوسيطة كخاصية.'), answer: true,
      why: t('That is exactly the prop-drilling problem provide/inject solves.', 'هذه بالضبط مشكلة تمرير الخصائص عبر الطبقات التي يحلها provide/inject.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Refactor the Menu Board into reusable components: DishCard (typed props, emits "add"), QtyPicker (defineModel), BaseCard with named slots (header, default, footer), a DishList with a scoped slot so the parent controls how each dish looks, and a currency value provided from App.vue and injected in PriceTag.',
      'أعد هيكلة لوحة القائمة إلى مكوّنات قابلة لإعادة الاستخدام: DishCard (خصائص بأنواع ويطلق "add")، وQtyPicker (بـ defineModel)، وBaseCard بفتحات مسمّاة (header وdefault وfooter)، وDishList بفتحة ذات نطاق ليتحكم الأب بشكل كل طبق، وقيمة العملة توفَّر من App.vue وتُحقن في PriceTag.'),
    checklist: t(['Every prop has a type, and required/default where it makes sense', 'No child mutates a prop; changes go through emits or defineModel', 'QtyPicker works with v-model in the parent', 'BaseCard uses named slots with sensible fallback content', 'DishList exposes each dish through a scoped slot', 'currency is provided once and injected with a default value'],
      ['لكل خاصية نوع، مع required/default حيث يلزم', 'لا يعدّل أي ابن خاصية؛ التغييرات تمر عبر emits أو defineModel', 'يعمل QtyPicker مع v-model في الأب', 'يستخدم BaseCard فتحات مسمّاة مع محتوى احتياطي مناسب', 'يعرض DishList كل طبق عبر فتحة ذات نطاق', 'تُوفَّر العملة مرة واحدة وتُحقن مع قيمة افتراضية']),
    xp: 50,
  },
};

/* ============================== vu4 ============================== */
const vu4 = {
  id: 'vu4', level: 'intermediate', icon: 'Workflow',
  title: t('Composition API in Depth', 'Composition API بعمق'),
  desc: t('Lifecycle hooks, watch vs watchEffect (deep, immediate, cleanup), template refs with useTemplateRef, reusable composables, nextTick, and the built-in KeepAlive, Teleport and Transition components.',
    'خطافات دورة الحياة، والفرق بين watch وwatchEffect (deep وimmediate والتنظيف)، ومراجع القالب بـ useTemplateRef، والدوال المركّبة (composables) القابلة لإعادة الاستخدام، وnextTick، والمكوّنات المدمجة KeepAlive وTeleport وTransition.'),
  lessons: [
    {
      id: 'vu4-1', minutes: 7, title: t('Lifecycle hooks', 'خطافات دورة الحياة'),
      points: {
        en: [
          'Every component goes through creation, mounting (inserted into the DOM), updating (re-render after state changes) and unmounting. Lifecycle hooks let you run code at those moments.',
          'onMounted(fn) runs after the component\'s DOM is created and inserted: the right place to access DOM elements, start timers or initialize a third-party library such as a map.',
          'onUpdated(fn) runs after a re-render has patched the DOM; avoid changing state inside it, because that can cause an infinite update loop.',
          'onUnmounted(fn) (and onBeforeUnmount) is where you clean up: clear intervals, remove window event listeners, close WebSocket connections.',
          'Hooks must be registered synchronously during setup (top level of <script setup>), not inside a setTimeout or after an await at an arbitrary point. The code in <script setup> itself runs once per instance, like the old created hook.',
        ],
        ar: [
          'يمر كل مكوّن بالإنشاء ثم التركيب (mounting، أي الإدراج في DOM) ثم التحديث (إعادة العرض بعد تغيّر الحالة) ثم الإزالة (unmounting)، وخطافات دورة الحياة تتيح تنفيذ شيفرة في تلك اللحظات.',
          'يعمل onMounted(fn) بعد إنشاء DOM المكوّن وإدراجه: المكان الصحيح للوصول إلى عناصر DOM أو بدء المؤقتات أو تهيئة مكتبة خارجية مثل خريطة.',
          'يعمل onUpdated(fn) بعد أن ترقّع إعادةُ العرض DOM، وتجنّب تغيير الحالة داخله لأن ذلك قد يسبب حلقة تحديث لا نهائية.',
          'onUnmounted(fn) (وonBeforeUnmount) مكان التنظيف: امسح المؤقتات، وأزل مستمعات أحداث window، وأغلق اتصالات WebSocket.',
          'يجب تسجيل الخطافات بشكل متزامن أثناء setup (في المستوى الأعلى من <script setup>) لا داخل setTimeout أو بعد await في موضع عشوائي. وشيفرة <script setup> نفسها تُنفَّذ مرة واحدة لكل مثيل مثل الخطاف created القديم.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const now = ref(new Date())
let timer

onMounted(() => {
  timer = setInterval(() => (now.value = new Date()), 1000)
})

onUnmounted(() => {
  clearInterval(timer)   // avoid leaks when the component is removed
})
</script>

<template>
  <p>Baghdad time: {{ now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Baghdad' }) }}</p>
</template>` },
      sources: [VUE_DOC('guide/essentials/lifecycle.html', 'Lifecycle Hooks'), VUE_DOC('api/composition-api-lifecycle.html', 'Composition API: Lifecycle Hooks')],
    },
    {
      id: 'vu4-2', minutes: 8, title: t('watch vs watchEffect', 'watch مقابل watchEffect'),
      points: {
        en: [
          'Watchers run side effects in reaction to state changes (fetch data, save to localStorage, log). computed derives values; watchers do things.',
          'watch(source, callback) watches an explicit source (a ref, a getter like () => order.status, a reactive object, or an array of them) and gives you (newValue, oldValue). It is lazy: it runs only when the source changes, unless you pass { immediate: true }.',
          'Watching a ref that holds an object only fires when .value is replaced; add { deep: true } to react to nested changes. Watching a reactive object directly is implicitly deep.',
          'watchEffect(fn) runs immediately and automatically tracks every reactive value read during its run; it is concise when the effect uses several sources, but it does not give you old values.',
          'Clean up stale work: the callback\'s onCleanup argument (or onWatcherCleanup(), new in Vue 3.5) runs before the next run and when the watcher stops, for example to abort an outdated fetch with AbortController.',
        ],
        ar: [
          'تنفّذ المراقِبات (watchers) آثارًا جانبية استجابةً لتغيّر الحالة (جلب بيانات أو حفظ في localStorage أو تسجيل). computed تشتق القيم، والمراقِبات تنفّذ أفعالًا.',
          'يراقب watch(source, callback) مصدرًا صريحًا (ref، أو دالة getter مثل () => order.status، أو كائنًا reactive، أو مصفوفة منها) ويعطيك (newValue, oldValue). وهو كسول: لا يعمل إلا عند تغيّر المصدر ما لم تمرّر { immediate: true }.',
          'مراقبة ref يحمل كائنًا لا تُطلق إلا عند استبدال .value، فأضف { deep: true } للاستجابة للتغييرات المتداخلة. أما مراقبة كائن reactive مباشرة فهي عميقة ضمنيًا.',
          'يعمل watchEffect(fn) فورًا ويتتبع تلقائيًا كل قيمة تفاعلية تُقرأ أثناء تنفيذه، وهو مختصر عندما يستخدم التأثير عدة مصادر، لكنه لا يعطيك القيم القديمة.',
          'نظّف العمل القديم: الوسيط onCleanup في دالة الاستدعاء (أو onWatcherCleanup() الجديدة في Vue 3.5) يعمل قبل التشغيل التالي وعند إيقاف المراقِب، مثلًا لإلغاء طلب fetch قديم بـ AbortController.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref, watch, watchEffect } from 'vue'

const city = ref('Erbil')
const weather = ref(null)

// explicit source + old value + cleanup
watch(city, async (newCity, oldCity, onCleanup) => {
  const ctrl = new AbortController()
  onCleanup(() => ctrl.abort())        // cancels the previous request
  const res = await fetch('/api/weather?city=' + newCity, { signal: ctrl.signal })
  weather.value = await res.json()
}, { immediate: true })

// tracks city automatically, runs right away
watchEffect(() => {
  localStorage.setItem('lastCity', city.value)
})
</script>` },
      sources: [VUE_DOC('guide/essentials/watchers.html', 'Watchers')],
    },
    {
      id: 'vu4-3', minutes: 6, title: t('Template refs and nextTick', 'مراجع القالب و nextTick'),
      points: {
        en: [
          'Sometimes you need the real DOM element (focus an input, measure size, init a chart). Add ref="searchInput" in the template to mark it.',
          'In Vue 3.5+, get it with useTemplateRef: const input = useTemplateRef("searchInput"). Before 3.5, you declared const searchInput = ref(null) with the same name as the ref attribute.',
          'The element is null until the component is mounted, so access it in onMounted, in an event handler, or in a watcher, and guard against null when it is inside a v-if.',
          'A ref on a child component gives you its instance; with <script setup> the child is closed by default and must expose things with defineExpose({ reset }).',
          'Because DOM updates are async, after changing state call await nextTick() before reading the updated DOM, e.g. to scroll to a newly added message.',
        ],
        ar: [
          'تحتاج أحيانًا إلى عنصر DOM الحقيقي (تركيز حقل، أو قياس حجم، أو تهيئة مخطط). أضف ref="searchInput" في القالب لتعليمه.',
          'في Vue 3.5 فما بعد احصل عليه بـ useTemplateRef: const input = useTemplateRef("searchInput"). وقبل 3.5 كنت تعرّف const searchInput = ref(null) بالاسم نفسه لسمة ref.',
          'تكون قيمة العنصر null حتى يُركَّب المكوّن، فاستخدمه في onMounted أو في معالج حدث أو مراقِب، وتحقق من null إذا كان داخل v-if.',
          'الـ ref على مكوّن ابن يعطيك مثيله، ومع <script setup> يكون الابن مغلقًا افتراضيًا ويجب أن يعرض ما يريده بـ defineExpose({ reset }).',
          'لأن تحديثات DOM غير متزامنة، استدعِ await nextTick() بعد تغيير الحالة وقبل قراءة DOM المحدّث، مثلًا للتمرير إلى رسالة أُضيفت للتو.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref, useTemplateRef, onMounted, nextTick } from 'vue'

const search = useTemplateRef('searchInput')
const list = useTemplateRef('list')
const messages = ref(['Welcome to Basra Bites!'])

onMounted(() => search.value?.focus())

async function addMessage(text) {
  messages.value.push(text)
  await nextTick()                       // wait for the DOM patch
  list.value.scrollTop = list.value.scrollHeight
}
</script>

<template>
  <input ref="searchInput" placeholder="Search dishes" />
  <ul ref="list"><li v-for="(m, i) in messages" :key="i">{{ m }}</li></ul>
  <button @click="addMessage('Order #12 is ready')">Notify</button>
</template>` },
      sources: [VUE_DOC('guide/essentials/template-refs.html', 'Template Refs'), VUE_DOC('api/general.html#nexttick', 'nextTick()')],
    },
    {
      id: 'vu4-4', minutes: 8, title: t('Composables: the useX pattern', 'الدوال المركّبة: نمط useX'),
      points: {
        en: [
          'A composable is a function that uses Composition API features to encapsulate and reuse stateful logic. By convention its name starts with "use": useMouse, useFetch, useCart.',
          'It usually creates refs, computed values and watchers, registers lifecycle hooks if needed, and returns an object of refs: return { x, y }. Returning refs (not a reactive object) keeps destructuring reactive.',
          'Composables must be called synchronously in <script setup> (or another composable) so their hooks and watchers are tied to the calling component and cleaned up with it.',
          'Each call creates fresh, independent state. To share state across components, create the refs outside the function (module scope) or, better for apps, use a Pinia store.',
          'Accept refs or getters as arguments and normalize them with toValue() (Vue 3.3+), so callers can pass plain values, refs or functions: useFetch(() => "/api/dishes/" + id.value).',
        ],
        ar: [
          'الدالة المركّبة (composable) دالة تستخدم ميزات Composition API لتغليف المنطق ذي الحالة وإعادة استخدامه، ويبدأ اسمها اصطلاحًا بـ "use": useMouse وuseFetch وuseCart.',
          'عادةً تنشئ refs وقيمًا محسوبة ومراقِبات، وتسجّل خطافات دورة الحياة عند الحاجة، وتُرجع كائنًا من refs: return { x, y }. إرجاع refs (لا كائن reactive) يُبقي التفكيك تفاعليًا.',
          'يجب استدعاء الدوال المركّبة بشكل متزامن في <script setup> (أو داخل دالة مركّبة أخرى) لترتبط خطافاتها ومراقِباتها بالمكوّن المستدعي وتُنظَّف معه.',
          'كل استدعاء ينشئ حالة جديدة مستقلة. ولمشاركة الحالة بين المكوّنات أنشئ الـ refs خارج الدالة (على مستوى الوحدة) أو، وهو الأفضل للتطبيقات، استخدم مخزن Pinia.',
          'اقبل refs أو دوال getter كوسائط ووحّدها بـ toValue() (منذ Vue 3.3)، ليتمكن المستدعي من تمرير قيم عادية أو refs أو دوال: useFetch(() => "/api/dishes/" + id.value).',
        ],
      },
      code: { lang: 'js', src: `// composables/useOnline.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useOnline() {
  const online = ref(navigator.onLine)
  const update = () => (online.value = navigator.onLine)

  onMounted(() => {
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
  })
  onUnmounted(() => {
    window.removeEventListener('online', update)
    window.removeEventListener('offline', update)
  })

  return { online }
}

// In a component:
// const { online } = useOnline()
// <p v-if="!online">You are offline — orders will sync later</p>` },
      sources: [VUE_DOC('guide/reusability/composables.html', 'Composables')],
    },
    {
      id: 'vu4-5', minutes: 7, title: t('KeepAlive, Teleport and Transition', 'KeepAlive و Teleport و Transition'),
      points: {
        en: [
          '<KeepAlive> caches component instances that are switched out (e.g. tabs with <component :is="tab">), so their state such as a half-filled form survives; limit it with include, exclude or max.',
          'Cached components receive onActivated and onDeactivated hooks instead of being mounted and unmounted every time.',
          '<Teleport to="body"> renders its content in another part of the DOM while keeping it logically inside the component, which is ideal for modals, toasts and tooltips that must escape overflow or z-index issues.',
          '<Transition name="fade"> animates a single element or component entering and leaving (v-if, v-show, or a changing :key) by adding classes: fade-enter-from, fade-enter-active, fade-leave-to, and so on.',
          '<TransitionGroup> animates items in a v-for list; every child still needs a unique :key. Respect users who prefer less motion with the prefers-reduced-motion media query.',
        ],
        ar: [
          'يخزّن <KeepAlive> مثيلات المكوّنات التي يُبدَّل بينها (مثل التبويبات مع <component :is="tab">) فتبقى حالتها، كنموذج مملوء جزئيًا، ويمكن تحديده بـ include أو exclude أو max.',
          'تتلقى المكوّنات المخزّنة الخطافين onActivated وonDeactivated بدل أن تُركَّب وتُزال في كل مرة.',
          'يعرض <Teleport to="body"> محتواه في جزء آخر من DOM مع بقائه منطقيًا داخل المكوّن، وهذا مثالي للنوافذ المنبثقة (modals) والإشعارات والتلميحات التي يجب أن تتجاوز مشاكل overflow أو z-index.',
          'يحرّك <Transition name="fade"> دخول عنصر أو مكوّن واحد وخروجه (بـ v-if أو v-show أو :key متغيّر) بإضافة أصناف مثل fade-enter-from وfade-enter-active وfade-leave-to وغيرها.',
          'يحرّك <TransitionGroup> عناصر قائمة v-for، ويبقى لكل ابن مفتاح :key فريد. واحترم المستخدمين الذين يفضّلون حركة أقل باستعلام الوسائط prefers-reduced-motion.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <button @click="open = true">View cart</button>

  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="modal" role="dialog" aria-modal="true">
        <p>Your cart</p>
        <button @click="open = false">Close</button>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .fade-enter-active, .fade-leave-active { transition: none; }
}
</style>` },
      sources: [VUE_DOC('guide/built-ins/teleport.html', 'Teleport'), VUE_DOC('guide/built-ins/transition.html', 'Transition')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Where should you start a setInterval that updates a clock in the component?', 'أين يجب أن تبدأ setInterval التي تحدّث ساعة في المكوّن؟'),
      options: t(['onUpdated', 'In the template', 'Inside a computed', 'onMounted (and clear it in onUnmounted)'], ['onUpdated', 'في القالب', 'داخل computed', 'onMounted (مع مسحها في onUnmounted)']), answer: 3,
      why: t('Start side effects when mounted and clean them up when unmounted to avoid leaks.', 'ابدأ الآثار الجانبية عند التركيب ونظّفها عند الإزالة لتجنّب التسريب.') },
    { type: 'tf', q: t('watch(order, cb) where order = ref({ status: "new" }) fires when you set order.value.status = "paid".', 'يُطلق watch(order, cb) حيث order = ref({ status: "new" }) عند تنفيذ order.value.status = "paid".'), answer: false,
      why: t('Watching a ref is shallow: it fires only when .value is replaced. Use { deep: true } or watch the getter () => order.value.status.', 'مراقبة ref سطحية: تُطلق فقط عند استبدال .value. استخدم { deep: true } أو راقب الدالة () => order.value.status.') },
    { type: 'mcq', q: t('Which statement about watchEffect is true?', 'أي عبارة عن watchEffect صحيحة؟'),
      options: t(['It runs only after the first change', 'It provides the old value', 'It runs immediately and tracks dependencies automatically', 'It cannot be stopped'],
        ['لا يعمل إلا بعد أول تغيير', 'يعطي القيمة القديمة', 'يعمل فورًا ويتتبع الاعتماديات تلقائيًا', 'لا يمكن إيقافه']), answer: 2,
      why: t('watchEffect runs eagerly and tracks whatever reactive state it reads; it returns a stop function.', 'يعمل watchEffect فورًا ويتتبع أي حالة تفاعلية يقرؤها، ويُرجع دالة إيقاف.') },
    { type: 'fill', q: t('Get the element marked with ref="email" (Vue 3.5+).', 'احصل على العنصر المعلَّم بـ ref="email" (Vue 3.5 فما بعد).'),
      template: "const emailEl = ___('email')",
      options: ['useTemplateRef', 'inject', 'defineExpose', 'toRef'], answer: 0,
      why: t('useTemplateRef(key) returns a shallow ref that points to the element with that ref attribute.', 'تُرجع useTemplateRef(key) مرجعًا سطحيًا يشير إلى العنصر الذي يحمل سمة ref بهذا الاسم.') },
    { type: 'bug', q: t('Which line reads the DOM too early?', 'أي سطر يقرأ DOM مبكرًا جدًا؟'),
      lines: ['async function addRow() {', '  rows.value.push(newRow())', '  table.value.lastElementChild.scrollIntoView()', '  await nextTick()', '}'], answer: 2,
      why: t('The DOM has not been patched yet; await nextTick() must come before reading the new row.', 'لم يُرقَّع DOM بعد؛ يجب أن يأتي await nextTick() قبل قراءة الصف الجديد.') },
    { type: 'order', q: t('Order the lifecycle of a component shown with v-if and later hidden.', 'رتّب دورة حياة مكوّن يُعرض بـ v-if ثم يُخفى لاحقًا.'),
      items: t(['<script setup> code runs', 'onMounted', 'onUpdated (after a state change)', 'onBeforeUnmount', 'onUnmounted'], ['تُنفَّذ شيفرة <script setup>', 'onMounted', 'onUpdated (بعد تغيّر الحالة)', 'onBeforeUnmount', 'onUnmounted']),
      why: t('Setup runs first, then mount, updates as state changes, and finally unmount hooks when v-if becomes false.', 'يُنفَّذ setup أولًا ثم التركيب ثم التحديثات مع تغيّر الحالة وأخيرًا خطافات الإزالة عندما يصبح v-if خاطئًا.') },
    { type: 'mcq', q: t('Which built-in component is best for rendering a modal at the end of <body>?', 'أي مكوّن مدمج أنسب لعرض نافذة منبثقة في نهاية <body>؟'),
      options: ['<Teleport>', '<Suspense>', '<KeepAlive>', '<TransitionGroup>'], answer: 0,
      why: t('<Teleport to="body"> moves the rendered DOM elsewhere while the component logic stays in place.', 'ينقل <Teleport to="body"> عناصر DOM المعروضة إلى مكان آخر بينما يبقى منطق المكوّن في مكانه.') },
    { type: 'tf', q: t('Calling useCart() in two components creates two independent sets of state if the refs are created inside the function.', 'استدعاء useCart() في مكوّنين ينشئ مجموعتين مستقلتين من الحالة إذا أُنشئت الـ refs داخل الدالة.'), answer: true,
      why: t('Each call runs the function again and creates new refs; share state with module-level refs or Pinia.', 'كل استدعاء ينفّذ الدالة من جديد وينشئ refs جديدة؛ شارك الحالة بـ refs على مستوى الوحدة أو بـ Pinia.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build three composables for a Kurdistan travel app and use them in one page: useLocalStorage(key, initial) that syncs a ref with localStorage via watch, useCountdown(targetDate) that ticks every second and cleans up its interval, and useDebouncedSearch(query) that waits 300 ms and aborts stale fetches with onCleanup. Add an auto-focused search input (useTemplateRef) and a teleported, animated booking modal.',
      'ابنِ ثلاث دوال مركّبة لتطبيق سفر في كردستان واستخدمها في صفحة واحدة: useLocalStorage(key, initial) تزامن ref مع localStorage عبر watch، وuseCountdown(targetDate) تعدّ كل ثانية وتنظّف مؤقتها، وuseDebouncedSearch(query) تنتظر 300 ملّي ثانية وتلغي الطلبات القديمة بـ onCleanup. أضف حقل بحث يتركّز تلقائيًا (useTemplateRef) ونافذة حجز منقولة بـ Teleport ومتحركة.'),
    checklist: t(['Each composable starts with "use" and returns an object of refs', 'Intervals and listeners are removed in onUnmounted', 'watch uses the correct options (deep/immediate) for its source', 'Stale requests are aborted with AbortController in the cleanup', 'The search input is focused in onMounted through useTemplateRef', 'The modal uses <Teleport to="body"> and <Transition> with reduced-motion support'],
      ['يبدأ اسم كل دالة مركّبة بـ "use" وتُرجع كائنًا من refs', 'تُزال المؤقتات والمستمعات في onUnmounted', 'يستخدم watch الخيارات الصحيحة (deep/immediate) لمصدره', 'تُلغى الطلبات القديمة بـ AbortController في دالة التنظيف', 'يُركَّز حقل البحث في onMounted عبر useTemplateRef', 'تستخدم النافذة <Teleport to="body"> و<Transition> مع دعم تقليل الحركة']),
    xp: 50,
  },
};

/* ============================== vu5 ============================== */
const vu5 = {
  id: 'vu5', level: 'advanced', icon: 'Route',
  title: t('Vue Router', 'Vue Router'),
  desc: t('Defining routes with RouterView and RouterLink, dynamic params with useRoute and useRouter, nested routes, programmatic navigation, navigation guards and route meta, lazy-loaded routes and a 404 catch-all.',
    'تعريف المسارات مع RouterView وRouterLink، والمعاملات الديناميكية مع useRoute وuseRouter، والمسارات المتداخلة، والتنقّل البرمجي، وحرّاس التنقّل (navigation guards) وبيانات meta، والمسارات المحمّلة كسولًا (lazy)، ومسار 404 الشامل.'),
  lessons: [
    {
      id: 'vu5-1', minutes: 7, title: t('Routes, RouterView and RouterLink', 'المسارات و RouterView و RouterLink'),
      points: {
        en: [
          'Vue Router 4 is the official router for Vue 3. It maps URL paths to components so a single-page app can have many "pages" without full reloads.',
          'Create it with createRouter({ history: createWebHistory(), routes }) where routes is an array like { path: "/menu", name: "menu", component: MenuView }, then install it with app.use(router).',
          '<RouterView /> is the placeholder where the matched route\'s component renders; <RouterLink to="/menu"> renders an <a> that navigates without reloading.',
          'RouterLink adds the classes router-link-active and router-link-exact-active to the current link, which you can style; it also sets aria-current="page" on the exact active link.',
          'createWebHistory gives clean URLs (/menu) but the server must send index.html for unknown paths; createWebHashHistory (/#/menu) needs no server config but is worse for SEO.',
        ],
        ar: [
          'Vue Router 4 هو الموجِّه الرسمي لـ Vue 3، يربط مسارات URL بالمكوّنات ليصبح لتطبيق الصفحة الواحدة "صفحات" كثيرة دون إعادة تحميل كاملة.',
          'أنشئه بـ createRouter({ history: createWebHistory(), routes }) حيث routes مصفوفة مثل { path: "/menu", name: "menu", component: MenuView }، ثم ثبّته بـ app.use(router).',
          '<RouterView /> هو المكان الذي يُعرض فيه مكوّن المسار المطابق، و<RouterLink to="/menu"> يعرض وسم <a> ينقلك دون إعادة تحميل.',
          'يضيف RouterLink الصنفين router-link-active وrouter-link-exact-active إلى الرابط الحالي لتنسيقه، ويضع أيضًا aria-current="page" على الرابط النشط تمامًا.',
          'يعطي createWebHistory روابط نظيفة (/menu) لكن يجب أن يرسل الخادم index.html للمسارات غير المعروفة، أما createWebHashHistory (/#/menu) فلا يحتاج إعداد خادم لكنه أسوأ لمحركات البحث (SEO).',
        ],
      },
      code: { lang: 'js', src: `// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MenuView from '../views/MenuView.vue'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/menu', name: 'menu', component: MenuView },
  ],
})

// src/main.js
// createApp(App).use(router).mount('#app')

// App.vue template:
// <nav><RouterLink to="/">Home</RouterLink> <RouterLink :to="{ name: 'menu' }">Menu</RouterLink></nav>
// <RouterView />` },
      sources: [ROUTER('guide/', 'Getting Started'), ROUTER('guide/essentials/history-mode.html', 'Different History modes')],
    },
    {
      id: 'vu5-2', minutes: 7, title: t('Dynamic params with useRoute and useRouter', 'المعاملات الديناميكية مع useRoute و useRouter'),
      points: {
        en: [
          'A colon marks a dynamic segment: { path: "/dish/:id", name: "dish", component: DishView } matches /dish/7 and /dish/42.',
          'In <script setup>, useRoute() returns the current reactive route: route.params.id, route.query.sort (from ?sort=price) and route.hash. Params are strings.',
          'useRouter() returns the router instance for navigation (router.push, router.back). Both must be called in setup, because this.$route is not available there.',
          'When only the params change (/dish/7 → /dish/8), the same component instance is reused, so lifecycle hooks do not run again; watch(() => route.params.id, load) to refetch.',
          'Set props: true on the route to receive params as component props (defineProps({ id: String })), which decouples the component from the router and eases testing.',
        ],
        ar: [
          'تحدد النقطتان مقطعًا ديناميكيًا: { path: "/dish/:id", name: "dish", component: DishView } يطابق /dish/7 و/dish/42.',
          'في <script setup> تُرجع useRoute() المسار الحالي التفاعلي: route.params.id وroute.query.sort (من ?sort=price) وroute.hash، وقيم المعاملات نصوص.',
          'تُرجع useRouter() كائن الموجِّه للتنقّل (router.push وrouter.back)، ويجب استدعاء الاثنتين داخل setup لأن this.$route غير متاح هناك.',
          'عندما تتغيّر المعاملات فقط (/dish/7 ← /dish/8) يُعاد استخدام مثيل المكوّن نفسه فلا تعمل خطافات دورة الحياة من جديد؛ استخدم watch(() => route.params.id, load) لإعادة الجلب.',
          'اضبط props: true في المسار لتستقبل المعاملات كخصائص للمكوّن (defineProps({ id: String }))، فينفصل المكوّن عن الموجِّه ويسهل اختباره.',
        ],
      },
      code: { lang: 'vue', src: `<!-- DishView.vue  (route: { path: '/dish/:id', component: DishView }) -->
<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const dish = ref(null)

watch(
  () => route.params.id,
  async (id) => {
    const res = await fetch('/api/dishes/' + id)
    if (res.status === 404) return router.replace({ name: 'not-found' })
    dish.value = await res.json()
  },
  { immediate: true }
)
</script>

<template>
  <h1 v-if="dish">{{ dish.name }}</h1>
  <p>Sort: {{ route.query.sort ?? 'default' }}</p>
</template>` },
      sources: [ROUTER('guide/essentials/dynamic-matching.html', 'Dynamic Route Matching with Params'), ROUTER('guide/advanced/composition-api.html', 'Vue Router and the Composition API')],
    },
    {
      id: 'vu5-3', minutes: 6, title: t('Nested routes and programmatic navigation', 'المسارات المتداخلة والتنقّل البرمجي'),
      points: {
        en: [
          'Nested routes reflect nested layouts: a parent route declares children, and the parent component contains its own <RouterView /> where the child renders.',
          'Child paths without a leading slash are relative: under /account, { path: "orders" } matches /account/orders. A child with path "" renders at the parent path itself.',
          'router.push(location) navigates and adds a history entry. Location can be a string ("/menu") or an object ({ name: "dish", params: { id: 7 }, query: { tab: "reviews" } }).',
          'router.replace() navigates without adding a history entry (useful after login or redirects), and router.go(-1) or router.back() moves through history.',
          'push returns a Promise: await router.push(...) resolves after the navigation finishes, and resolves with a navigation failure (instead of throwing) if a guard blocked it.',
        ],
        ar: [
          'تعكس المسارات المتداخلة التخطيطات المتداخلة: يعرّف المسار الأب children، ويحتوي مكوّن الأب على <RouterView /> خاص به حيث يُعرض الابن.',
          'مسارات الأبناء التي لا تبدأ بشرطة مائلة نسبية: تحت /account يطابق { path: "orders" } المسار /account/orders، والابن ذو المسار "" يُعرض عند مسار الأب نفسه.',
          'ينقل router.push(location) ويضيف سجلًا في التاريخ، ويمكن أن يكون الموقع نصًا ("/menu") أو كائنًا ({ name: "dish", params: { id: 7 }, query: { tab: "reviews" } }).',
          'ينقل router.replace() دون إضافة سجل في التاريخ (مفيد بعد تسجيل الدخول أو عند إعادة التوجيه)، ويتنقّل router.go(-1) أو router.back() في التاريخ.',
          'تُرجع push وعدًا (Promise): await router.push(...) يكتمل بعد انتهاء التنقّل، ويكتمل بكائن فشل تنقّل (بدل رمي خطأ) إذا منعه حارس.',
        ],
      },
      code: { lang: 'js', src: `const routes = [
  {
    path: '/account',
    component: AccountLayout,          // contains <RouterView />
    children: [
      { path: '', name: 'profile', component: ProfileView },     // /account
      { path: 'orders', name: 'orders', component: OrdersView }, // /account/orders
      { path: 'orders/:id', name: 'order', component: OrderView, props: true },
    ],
  },
]

// in a component
const router = useRouter()
async function openOrder(id) {
  await router.push({ name: 'order', params: { id } })
}
function afterLogin() {
  router.replace({ name: 'profile' })   // no back to the login page
}` },
      sources: [ROUTER('guide/essentials/nested-routes.html', 'Nested Routes'), ROUTER('guide/essentials/navigation.html', 'Programmatic Navigation')],
    },
    {
      id: 'vu5-4', minutes: 8, title: t('Navigation guards and route meta', 'حرّاس التنقّل وبيانات meta'),
      points: {
        en: [
          'Navigation guards run before a navigation is confirmed. router.beforeEach((to, from) => { … }) is a global guard that runs for every navigation.',
          'A guard\'s return value decides the outcome: return false to cancel, return a route location (e.g. { name: "login" }) to redirect, or return nothing/true to continue. Guards can be async.',
          'Attach custom data to routes with meta: { requiresAuth: true }, then check to.meta.requiresAuth in the global guard; meta from parent routes is merged into to.meta.',
          'Per-route guards use beforeEnter in the route record; in components, onBeforeRouteLeave (e.g. "unsaved changes, leave?") and onBeforeRouteUpdate are available.',
          'Avoid infinite redirects: when redirecting to login, make sure the login route itself is not protected. Guards improve UX but real security must be enforced on the server.',
        ],
        ar: [
          'يعمل حرّاس التنقّل (navigation guards) قبل تأكيد التنقّل. router.beforeEach((to, from) => { … }) حارس عام يعمل مع كل تنقّل.',
          'القيمة التي يُرجعها الحارس تحدد النتيجة: أرجِع false للإلغاء، أو أرجِع موقع مسار (مثل { name: "login" }) لإعادة التوجيه، أو لا تُرجع شيئًا/true للمتابعة، ويمكن أن تكون الحرّاس غير متزامنة (async).',
          'أرفق بيانات مخصّصة بالمسارات عبر meta: { requiresAuth: true } ثم افحص to.meta.requiresAuth في الحارس العام، وتُدمج meta من المسارات الأب في to.meta.',
          'الحرّاس الخاصة بمسار تستخدم beforeEnter في سجل المسار، وفي المكوّنات يتوفر onBeforeRouteLeave (مثل "تغييرات غير محفوظة، هل تغادر؟") وonBeforeRouteUpdate.',
          'تجنّب إعادة التوجيه اللانهائية: عند التوجيه إلى صفحة الدخول تأكد أن مسارها نفسه غير محمي. الحرّاس تحسّن تجربة المستخدم لكن الأمان الحقيقي يجب فرضه على الخادم.',
        ],
      },
      code: { lang: 'js', src: `const routes = [
  { path: '/login', name: 'login', component: LoginView },
  { path: '/admin', component: AdminView, meta: { requiresAuth: true, role: 'owner' } },
]

router.beforeEach(async (to) => {
  const auth = useAuthStore()               // Pinia store
  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.role && auth.user?.role !== to.meta.role) {
    return false                             // cancel navigation
  }
  // returning nothing = allow
})` },
      sources: [ROUTER('guide/advanced/navigation-guards.html', 'Navigation Guards'), ROUTER('guide/advanced/meta.html', 'Route Meta Fields')],
    },
    {
      id: 'vu5-5', minutes: 6, title: t('Lazy-loaded routes and the 404 route', 'المسارات الكسولة ومسار 404'),
      points: {
        en: [
          'Lazy loading splits each page into its own JavaScript chunk: component: () => import("../views/AdminView.vue"). The chunk is downloaded only when the route is first visited.',
          'This keeps the initial bundle small and speeds up the first load; Vite creates the separate chunks automatically at build time.',
          'A catch-all route shows a 404 page: { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView }. Put it last for readability; Vue Router ranks routes by specificity, so it only matches when nothing else does.',
          'Redirects and aliases keep old URLs working: { path: "/home", redirect: "/" } or { path: "/", alias: "/start" }.',
          'scrollBehavior(to, from, savedPosition) in createRouter controls scrolling: return savedPosition on back/forward, or { top: 0 } for new pages.',
        ],
        ar: [
          'يقسم التحميل الكسول (lazy loading) كل صفحة إلى جزء JavaScript مستقل: component: () => import("../views/AdminView.vue")، ولا يُنزَّل الجزء إلا عند أول زيارة للمسار.',
          'هذا يُبقي الحزمة الأولية صغيرة ويسرّع التحميل الأول، وينشئ Vite الأجزاء المنفصلة تلقائيًا وقت البناء.',
          'يعرض المسار الشامل (catch-all) صفحة 404: { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView }. ضعه في الأخير للوضوح؛ فـ Vue Router يرتّب المسارات حسب الدقة فلا يطابق إلا إذا لم يطابق غيره.',
          'إعادة التوجيه والأسماء البديلة تُبقي الروابط القديمة تعمل: { path: "/home", redirect: "/" } أو { path: "/", alias: "/start" }.',
          'تتحكم scrollBehavior(to, from, savedPosition) في createRouter بالتمرير: أرجِع savedPosition عند الرجوع/التقدّم، أو { top: 0 } للصفحات الجديدة.',
        ],
      },
      code: { lang: 'js', src: `export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/home', redirect: '/' },
    { path: '/admin', name: 'admin', component: () => import('../views/AdminView.vue') },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue') },
  ],
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  },
})` },
      sources: [ROUTER('guide/advanced/lazy-loading.html', 'Lazy Loading Routes'), ROUTER('guide/essentials/route-matching-syntax.html', 'Routes Matching Syntax')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Where does the component of the matched route render?', 'أين يُعرض مكوّن المسار المطابق؟'),
      options: ['<RouterView>', '<RouterLink>', '<Teleport>', '<KeepAlive>'], answer: 0,
      why: t('<RouterView> is the outlet for the matched component; <RouterLink> only creates links.', '<RouterView> هو منفذ المكوّن المطابق، أما <RouterLink> فينشئ روابط فقط.') },
    { type: 'tf', q: t('Navigating from /dish/3 to /dish/4 re-runs onMounted in DishView by default.', 'التنقّل من /dish/3 إلى /dish/4 يعيد تشغيل onMounted في DishView افتراضيًا.'), answer: false,
      why: t('The same instance is reused when only params change; watch route.params or use onBeforeRouteUpdate.', 'يُعاد استخدام المثيل نفسه عندما تتغيّر المعاملات فقط؛ راقب route.params أو استخدم onBeforeRouteUpdate.') },
    { type: 'fill', q: t('Lazy-load the admin page component.', 'حمّل مكوّن صفحة الإدارة بشكل كسول.'),
      template: "{ path: '/admin', component: () => ___('./views/AdminView.vue') }",
      options: ['import', 'require', 'fetch', 'load'], answer: 0,
      why: t('A dynamic import() returns a Promise; Vite turns it into a separate chunk.', 'يُرجع الاستيراد الديناميكي import() وعدًا، ويحوّله Vite إلى جزء منفصل.') },
    { type: 'mcq', q: t('What does returning { name: "login" } from router.beforeEach do?', 'ماذا يفعل إرجاع { name: "login" } من router.beforeEach؟'),
      options: t(['Cancels the navigation without moving', 'Redirects to the login route', 'Throws an error', 'Reloads the whole page'],
        ['يلغي التنقّل دون انتقال', 'يعيد التوجيه إلى مسار الدخول', 'يرمي خطأ', 'يعيد تحميل الصفحة كلها']), answer: 1,
      why: t('Returning a route location from a guard redirects; returning false cancels.', 'إرجاع موقع مسار من الحارس يعيد التوجيه، وإرجاع false يلغي التنقّل.') },
    { type: 'bug', q: t('Which route record is wrong for a 404 page?', 'أي سجل مسار خاطئ لصفحة 404؟'),
      lines: ["const routes = [", "  { path: '/', component: HomeView },", "  { path: '/menu', component: MenuView },", "  { path: '*', component: NotFound },", "]"], answer: 3,
      why: t('Vue Router 4 removed the "*" path; use "/:pathMatch(.*)*" for a catch-all.', 'أزال Vue Router 4 المسار "*"؛ استخدم "/:pathMatch(.*)*" للمسار الشامل.') },
    { type: 'order', q: t('Order the steps to protect /admin with a login guard.', 'رتّب خطوات حماية /admin بحارس دخول.'),
      items: t(['Register router.beforeEach((to) => { … })', 'Inside the guard, check to.meta.requiresAuth', 'If it is true, check whether the user is logged in', 'If not logged in, return { name: "login" }', 'Otherwise return nothing so the navigation continues'],
        ['سجّل router.beforeEach((to) => { … })', 'داخل الحارس افحص to.meta.requiresAuth', 'إذا كانت true فافحص هل المستخدم مسجّل الدخول', 'إذا لم يكن مسجّلًا فأرجِع { name: "login" }', 'وإلا فلا تُرجع شيئًا ليكتمل التنقّل']),
      why: t('The global guard runs on every navigation: it reads the route meta (meta: { requiresAuth: true } on /admin), checks the login state, then redirects or allows.', 'يعمل الحارس العام مع كل تنقّل: يقرأ meta المسار (meta: { requiresAuth: true } على /admin)، ويفحص حالة الدخول، ثم يعيد التوجيه أو يسمح.') },
    { type: 'mcq', q: t('Which call navigates without adding a new browser history entry?', 'أي استدعاء ينقلك دون إضافة سجل جديد في تاريخ المتصفح؟'),
      options: ['router.push()', 'router.resolve()', 'router.go(1)', 'router.replace()'], answer: 3,
      why: t('replace() swaps the current entry, so Back will not return to it.', 'يستبدل replace() السجل الحالي فلا يعود زر الرجوع إليه.') },
    { type: 'tf', q: t('With createWebHistory, the server must return index.html for unknown paths or a page refresh on /menu gives a 404.', 'مع createWebHistory يجب أن يُرجع الخادم index.html للمسارات غير المعروفة وإلا فتحديث الصفحة على /menu يعطي 404.'), answer: true,
      why: t('History mode URLs look like real paths, so the server needs a fallback to the SPA entry.', 'روابط وضع التاريخ تشبه مسارات حقيقية، لذا يحتاج الخادم إلى إرجاع مدخل التطبيق كبديل.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Add Vue Router to the restaurant app: routes for Home, Menu, Dish details (/dish/:id with props: true), an Account layout with nested Profile and Orders pages, a lazy-loaded Admin page protected by a beforeEach guard using meta.requiresAuth, a login page that redirects back via ?redirect=, and a friendly Arabic/English 404 page.',
      'أضف Vue Router إلى تطبيق المطعم: مسارات للرئيسية والقائمة وتفاصيل الطبق (/dish/:id مع props: true)، وتخطيط حساب بصفحتين متداخلتين للملف الشخصي والطلبات، وصفحة إدارة محمّلة كسولًا ومحمية بحارس beforeEach يستخدم meta.requiresAuth، وصفحة دخول تعيد المستخدم عبر ?redirect=، وصفحة 404 لطيفة بالعربية والإنجليزية.'),
    checklist: t(['Navigation uses <RouterLink> with active-link styling, not plain <a href>', 'DishView refetches when the :id param changes', 'Account uses children routes and its own <RouterView />', 'Admin is lazy-loaded with () => import(...)', 'The guard redirects to login with the original path and never loops', 'The catch-all route "/:pathMatch(.*)*" shows the 404 page'],
      ['يستخدم التنقّل <RouterLink> مع تنسيق للرابط النشط وليس <a href> العادي', 'يعيد DishView الجلب عند تغيّر المعامل :id', 'يستخدم الحساب مسارات children و<RouterView /> خاصًا به', 'تُحمَّل صفحة الإدارة كسولًا بـ () => import(...)', 'يعيد الحارس التوجيه إلى الدخول مع المسار الأصلي ولا يدخل في حلقة', 'يعرض المسار الشامل "/:pathMatch(.*)*" صفحة 404']),
    xp: 50,
  },
};

/* ============================== vu6 ============================== */
const vu6 = {
  id: 'vu6', level: 'advanced', icon: 'Database',
  title: t('State & Data', 'الحالة والبيانات'),
  desc: t('Pinia setup stores with state, getters and actions, storeToRefs, fetching data in composables with loading and error states, async components and Suspense, and app-wide error handling with onErrorCaptured and app.config.errorHandler.',
    'مخازن Pinia بأسلوب setup مع الحالة والمُحصِّلات (getters) والأفعال (actions)، وstoreToRefs، وجلب البيانات في الدوال المركّبة مع حالات التحميل والخطأ، والمكوّنات غير المتزامنة وSuspense، ومعالجة الأخطاء على مستوى التطبيق بـ onErrorCaptured وapp.config.errorHandler.'),
  lessons: [
    {
      id: 'vu6-1', minutes: 8, title: t('Pinia stores: state, getters, actions', 'مخازن Pinia: الحالة والمُحصِّلات والأفعال'),
      points: {
        en: [
          'Pinia is the official state management library for Vue (the successor of Vuex). A store holds state that many components share, such as the cart, the logged-in user or settings.',
          'Install it once: app.use(createPinia()). Define a store with defineStore("cart", ...) and a unique id; by convention export it as useCartStore.',
          'A setup store is a function like <script setup>: ref() becomes state, computed() becomes getters and plain functions become actions. You must return every piece of state you want Pinia to track.',
          'The option-store syntax ({ state: () => ({...}), getters: {...}, actions: {...} }) also exists and feels like the Options API; both are fully supported.',
          'Stores are created lazily the first time useCartStore() is called and are shared singletons across the app; Vue DevTools shows their state, getters and a timeline of actions.',
        ],
        ar: [
          'Pinia مكتبة إدارة الحالة الرسمية لـ Vue (خليفة Vuex). يحمل المخزن (store) حالة تتشاركها مكوّنات كثيرة مثل السلة أو المستخدم المسجّل أو الإعدادات.',
          'ثبّتها مرة واحدة: app.use(createPinia()). عرّف مخزنًا بـ defineStore("cart", ...) مع معرّف فريد، واصطلاحًا صدّره باسم useCartStore.',
          'مخزن setup دالة تشبه <script setup>: يصبح ref() حالة وcomputed() مُحصِّلات (getters) والدوال العادية أفعالًا (actions). ويجب أن تُرجع كل جزء من الحالة تريد أن تتتبعه Pinia.',
          'صيغة مخزن الخيارات ({ state: () => ({...}), getters: {...}, actions: {...} }) موجودة أيضًا وتشبه Options API، والصيغتان مدعومتان بالكامل.',
          'تُنشأ المخازن عند أول استدعاء لـ useCartStore() وتكون نسخة واحدة مشتركة (singleton) في التطبيق، وتعرض أدوات Vue DevTools حالتها ومُحصِّلاتها وخطًا زمنيًا للأفعال.',
        ],
      },
      code: { lang: 'js', src: `// stores/cart.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])                                   // state
  const count = computed(() => items.value.reduce((n, i) => n + i.qty, 0))  // getter
  const total = computed(() => items.value.reduce((s, i) => s + i.price * i.qty, 0))

  function add(dish) {                                     // action
    const found = items.value.find(i => i.id === dish.id)
    found ? found.qty++ : items.value.push({ ...dish, qty: 1 })
  }
  function clear() { items.value = [] }

  return { items, count, total, add, clear }               // return ALL state
})` },
      sources: [PINIA('core-concepts/', 'Defining a Store'), PINIA('introduction.html', 'Introduction')],
    },
    {
      id: 'vu6-2', minutes: 6, title: t('Using stores and storeToRefs', 'استخدام المخازن و storeToRefs'),
      points: {
        en: [
          'Call the store in a component: const cart = useCartStore(). The store is a reactive object, so use cart.total and cart.add(dish) directly, without .value.',
          'Destructuring the store directly breaks reactivity, just like with reactive(): const { total } = cart gives a value that never updates.',
          'Use storeToRefs(cart) to extract state and getters as refs: const { items, total } = storeToRefs(cart). Actions can be destructured from the store itself: const { add } = cart.',
          'Update several properties at once with cart.$patch({ ... }) or cart.$patch(state => { ... }). $reset() exists only for option stores; in a setup store write your own reset action.',
          'Stores can use other stores inside actions or getters (call useAuthStore() inside), and you can subscribe to changes with cart.$subscribe(), e.g. to persist the cart in localStorage.',
        ],
        ar: [
          'استدعِ المخزن في المكوّن: const cart = useCartStore(). المخزن كائن تفاعلي، فاستخدم cart.total وcart.add(dish) مباشرة دون .value.',
          'تفكيك المخزن مباشرة يكسر التفاعلية تمامًا كما مع reactive(): const { total } = cart يعطي قيمة لا تتحدّث أبدًا.',
          'استخدم storeToRefs(cart) لاستخراج الحالة والمُحصِّلات كـ refs: const { items, total } = storeToRefs(cart). أما الأفعال فيمكن تفكيكها من المخزن نفسه: const { add } = cart.',
          'حدّث عدة خصائص دفعة واحدة بـ cart.$patch({ ... }) أو cart.$patch(state => { ... }). الدالة $reset() موجودة لمخازن الخيارات فقط؛ في مخزن setup اكتب فعل إعادة ضبط خاصًا بك.',
          'يمكن أن تستخدم المخازن مخازن أخرى داخل الأفعال أو المُحصِّلات (باستدعاء useAuthStore() داخلها)، ويمكنك الاشتراك في التغييرات بـ cart.$subscribe() مثلًا لحفظ السلة في localStorage.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const { items, total } = storeToRefs(cart)   // reactive refs
const { add, clear } = cart                  // actions are fine to destructure

cart.$subscribe((_mutation, state) => {
  localStorage.setItem('cart', JSON.stringify(state.items))
})
</script>

<template>
  <p>{{ items.length }} items · {{ total.toLocaleString() }} IQD</p>
  <button @click="add({ id: 9, name: 'Samoon', price: 250 })">Add samoon</button>
  <button @click="clear">Empty cart</button>
</template>` },
      sources: [PINIA('core-concepts/', 'Using the store'), PINIA('core-concepts/state.html', 'State')],
    },
    {
      id: 'vu6-3', minutes: 8, title: t('Fetching data with loading and error states', 'جلب البيانات مع حالات التحميل والخطأ'),
      points: {
        en: [
          'Every remote request has at least three UI states: loading, error and success (plus "empty" when the list has no items). Model them explicitly with refs.',
          'fetch() only rejects on network failure; HTTP errors like 404 or 500 still resolve, so check res.ok and throw your own error.',
          'Wrap the logic in a composable such as useFetch(url) that returns { data, error, loading }, and accept a ref or getter so it refetches when the URL changes (watchEffect + toValue).',
          'Use try/catch/finally so loading is always reset, and abort outdated requests with AbortController to avoid race conditions when the user types or navigates quickly.',
          'For shared server data (menus, orders) you can call the fetch in a Pinia action; for heavy caching, deduping and background refetch, libraries like TanStack Query for Vue exist.',
        ],
        ar: [
          'لكل طلب بعيد ثلاث حالات واجهة على الأقل: التحميل والخطأ والنجاح (إضافة إلى "فارغ" عندما لا تحتوي القائمة عناصر)، فمثّلها صراحةً بـ refs.',
          'لا ترفض fetch() إلا عند فشل الشبكة؛ أخطاء HTTP مثل 404 أو 500 تكتمل بنجاح، لذا افحص res.ok وارمِ خطأك الخاص.',
          'غلّف المنطق في دالة مركّبة مثل useFetch(url) تُرجع { data, error, loading }، واقبل ref أو getter لتعيد الجلب عند تغيّر الرابط (watchEffect مع toValue).',
          'استخدم try/catch/finally ليُعاد ضبط loading دائمًا، وألغِ الطلبات القديمة بـ AbortController لتجنّب حالات السباق (race conditions) عندما يكتب المستخدم أو يتنقّل بسرعة.',
          'لبيانات الخادم المشتركة (القوائم والطلبات) يمكنك الجلب داخل فعل Pinia، وللتخزين المؤقت الثقيل ومنع التكرار وإعادة الجلب في الخلفية توجد مكتبات مثل TanStack Query لـ Vue.',
        ],
      },
      code: { lang: 'js', src: `// composables/useFetch.js
import { ref, watchEffect, toValue } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(false)

  watchEffect(async (onCleanup) => {
    const ctrl = new AbortController()
    onCleanup(() => ctrl.abort())
    loading.value = true
    error.value = null
    try {
      const res = await fetch(toValue(url), { signal: ctrl.signal })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      data.value = await res.json()
    } catch (e) {
      if (e.name !== 'AbortError') error.value = e
    } finally {
      loading.value = false
    }
  })

  return { data, error, loading }
}
// const { data: dishes, loading, error } = useFetch(() => '/api/dishes?cat=' + cat.value)` },
      sources: [VUE_DOC('guide/reusability/composables.html#async-state-example', 'Composables — Async State Example')],
    },
    {
      id: 'vu6-4', minutes: 7, title: t('Async components and Suspense', 'المكوّنات غير المتزامنة و Suspense'),
      points: {
        en: [
          'defineAsyncComponent(() => import("./MapPicker.vue")) loads a heavy component only when it is rendered, splitting it into a separate chunk.',
          'The options form adds UX states: { loader, loadingComponent, errorComponent, delay: 200, timeout: 3000 } shows a spinner after the delay and an error view if loading fails or times out.',
          'A component with top-level await in <script setup> becomes an async component and must be rendered inside <Suspense>.',
          '<Suspense> shows its #fallback slot while any async dependency in its #default slot is pending, then switches to the default content once all of them have resolved.',
          'Suspense is still marked experimental in the Vue docs, so its API may change; combine it with onErrorCaptured to handle errors thrown by async setup.',
        ],
        ar: [
          'تحمّل defineAsyncComponent(() => import("./MapPicker.vue")) مكوّنًا ثقيلًا فقط عند عرضه، وتفصله في جزء مستقل.',
          'صيغة الخيارات تضيف حالات للواجهة: { loader, loadingComponent, errorComponent, delay: 200, timeout: 3000 } تعرض مؤشر تحميل بعد التأخير وواجهة خطأ إذا فشل التحميل أو تجاوز المهلة.',
          'المكوّن الذي يحتوي await في المستوى الأعلى من <script setup> يصبح مكوّنًا غير متزامن ويجب عرضه داخل <Suspense>.',
          'يعرض <Suspense> فتحة #fallback ما دامت أي اعتمادية غير متزامنة في فتحة #default معلّقة، ثم ينتقل إلى المحتوى الافتراضي عندما تكتمل جميعها.',
          'ما زال Suspense موسومًا بأنه تجريبي (experimental) في توثيق Vue فقد تتغيّر واجهته، وادمجه مع onErrorCaptured لمعالجة الأخطاء التي يرميها setup غير المتزامن.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { defineAsyncComponent } from 'vue'
import Spinner from './Spinner.vue'
import LoadError from './LoadError.vue'
import OrderDetails from './OrderDetails.vue'

const DeliveryMap = defineAsyncComponent({
  loader: () => import('./DeliveryMap.vue'),
  loadingComponent: Spinner,
  errorComponent: LoadError,
  delay: 200,
  timeout: 3000,
})
</script>

<template>
  <Suspense>
    <!-- OrderDetails uses top-level await in <script setup> -->
    <OrderDetails :id="42" />
    <template #fallback><Spinner /></template>
  </Suspense>
  <DeliveryMap />
</template>` },
      sources: [VUE_DOC('guide/components/async.html', 'Async Components'), VUE_DOC('guide/built-ins/suspense.html', 'Suspense')],
    },
    {
      id: 'vu6-5', minutes: 6, title: t('Error handling in Vue apps', 'معالجة الأخطاء في تطبيقات Vue'),
      points: {
        en: [
          'onErrorCaptured((err, instance, info) => { … }) in a component catches errors thrown by its descendants (render, setup, watchers, lifecycle hooks, event handlers).',
          'Return false from onErrorCaptured to stop the error from propagating further; otherwise it continues up to ancestors and finally to the app handler.',
          'This lets you build an ErrorBoundary component: keep an error ref, render a friendly message with a "Try again" button instead of the slot when an error happened.',
          'app.config.errorHandler = (err, instance, info) => { … } in main.js is the global last line of defence: report errors to a monitoring service such as Sentry, and show a toast.',
          'Errors in async code you do not await (e.g. a fire-and-forget promise) are not captured by Vue; handle them with try/catch inside the async function or an unhandledrejection listener.',
        ],
        ar: [
          'يلتقط onErrorCaptured((err, instance, info) => { … }) داخل مكوّن الأخطاءَ التي يرميها أحفاده (العرض وsetup والمراقِبات وخطافات دورة الحياة ومعالجات الأحداث).',
          'أرجِع false من onErrorCaptured لإيقاف انتشار الخطأ، وإلا فإنه يصعد إلى الأسلاف ثم أخيرًا إلى معالج التطبيق.',
          'هذا يتيح بناء مكوّن ErrorBoundary: احتفظ بـ ref للخطأ، واعرض رسالة لطيفة مع زر "حاول مجددًا" بدل الفتحة عند حدوث خطأ.',
          'app.config.errorHandler = (err, instance, info) => { … } في main.js هو خط الدفاع الأخير على مستوى التطبيق: أرسل الأخطاء إلى خدمة مراقبة مثل Sentry واعرض إشعارًا.',
          'الأخطاء في الشيفرة غير المتزامنة التي لا تنتظرها (مثل وعد يُطلق ويُترك) لا تلتقطها Vue؛ عالجها بـ try/catch داخل الدالة غير المتزامنة أو بمستمع unhandledrejection.',
        ],
      },
      code: { lang: 'vue', src: `<!-- ErrorBoundary.vue -->
<script setup>
import { ref, onErrorCaptured } from 'vue'
const error = ref(null)

onErrorCaptured((err, instance, info) => {
  error.value = err
  console.warn('Captured in', info)
  return false          // stop propagation
})
</script>

<template>
  <div v-if="error" role="alert">
    Something went wrong. <button @click="error = null">Try again</button>
  </div>
  <slot v-else />
</template>

<!-- main.js
app.config.errorHandler = (err, instance, info) => {
  reportToMonitoring(err, info)
} -->` },
      sources: [VUE_DOC('api/composition-api-lifecycle.html#onerrorcaptured', 'onErrorCaptured()'), VUE_DOC('api/application.html#app-config-errorhandler', 'app.config.errorHandler')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('In a Pinia setup store, what does computed() represent?', 'في مخزن Pinia بأسلوب setup، ماذا يمثّل computed()؟'),
      options: t(['state', 'a plugin', 'an action', 'a getter'], ['حالة (state)', 'إضافة (plugin)', 'فعل (action)', 'مُحصِّل (getter)']), answer: 3,
      why: t('ref() is state, computed() is a getter and functions are actions.', 'ref() حالة، وcomputed() مُحصِّل (getter)، والدوال أفعال (actions).') },
    { type: 'tf', q: t('const { total } = useCartStore() keeps total reactive.', 'const { total } = useCartStore() يُبقي total تفاعليًا.'), answer: false,
      why: t('Destructuring a store loses reactivity; use storeToRefs(store) for state and getters.', 'تفكيك المخزن يُفقد التفاعلية؛ استخدم storeToRefs(store) للحالة والمُحصِّلات.') },
    { type: 'fill', q: t('Extract reactive refs from the store.', 'استخرج refs تفاعلية من المخزن.'),
      template: 'const { items, total } = ___(cart)',
      options: ['storeToRefs', 'toRaw', 'reactive', 'defineStore'], answer: 0,
      why: t('storeToRefs creates refs for every state property and getter, skipping actions.', 'تنشئ storeToRefs مراجع refs لكل خاصية حالة ومُحصِّل، وتتجاوز الأفعال.') },
    { type: 'bug', q: t('Which line makes this store\'s state invisible to Pinia?', 'أي سطر يجعل حالة هذا المخزن غير مرئية لـ Pinia؟'),
      lines: ["export const useUserStore = defineStore('user', () => {", '  const name = ref("")', '  const token = ref(null)', '  function login(n, t) { name.value = n; token.value = t }', '  return { name, login }', '})'], answer: 4,
      why: t('token is not returned, so Pinia does not track it (DevTools, SSR, plugins). Setup stores must return all state.', 'لم تُرجَع token فلا تتتبعها Pinia (أدوات المطور وSSR والإضافات)؛ يجب أن تُرجع مخازن setup كل الحالة.') },
    { type: 'mcq', q: t('fetch("/api/menu") returns HTTP 500. What happens?', 'أعاد fetch("/api/menu") حالة HTTP 500. ماذا يحدث؟'),
      options: t(['The promise resolves; you must check res.ok', 'The promise rejects automatically', 'Vue retries the request', 'The browser shows an error page'],
        ['يكتمل الوعد بنجاح ويجب أن تفحص res.ok', 'يُرفض الوعد تلقائيًا', 'تعيد Vue المحاولة', 'يعرض المتصفح صفحة خطأ']), answer: 0,
      why: t('fetch only rejects on network errors; HTTP error statuses resolve normally.', 'لا ترفض fetch إلا عند أخطاء الشبكة، وحالات خطأ HTTP تكتمل بشكل عادي.') },
    { type: 'order', q: t('Order a robust data-loading function.', 'رتّب دالة تحميل بيانات متينة.'),
      items: ['loading.value = true; error.value = null', 'const res = await fetch(url)', "if (!res.ok) throw new Error('HTTP ' + res.status)", 'data.value = await res.json()', 'catch (e) { error.value = e } finally { loading.value = false }'],
      why: t('Set loading, request, check status, parse, then always handle errors and reset loading.', 'اضبط التحميل، ثم اطلب، ثم افحص الحالة، ثم حلّل، ثم عالج الأخطاء وأعد ضبط التحميل دائمًا.') },
    { type: 'mcq', q: t('What does returning false from onErrorCaptured do?', 'ماذا يفعل إرجاع false من onErrorCaptured؟'),
      options: t(['Rethrows the error', 'Stops the error from propagating to ancestors and app.config.errorHandler', 'Unmounts the whole app', 'Disables the component'],
        ['يعيد رمي الخطأ', 'يوقف انتشار الخطأ إلى الأسلاف وإلى app.config.errorHandler', 'يزيل التطبيق كله', 'يعطّل المكوّن']), answer: 1,
      why: t('Returning false marks the error as handled and stops further propagation.', 'إرجاع false يعلّم الخطأ كمُعالَج ويوقف انتشاره.') },
    { type: 'tf', q: t('A component that uses top-level await in <script setup> must be rendered inside <Suspense>.', 'المكوّن الذي يستخدم await في المستوى الأعلى من <script setup> يجب أن يُعرض داخل <Suspense>.'), answer: true,
      why: t('Top-level await makes setup async, and async setup requires a Suspense boundary.', 'يجعل await في المستوى الأعلى setup غير متزامن، وsetup غير المتزامن يتطلب حدود Suspense.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Move the restaurant app\'s shared state into Pinia: a cart setup store (items, count, total, add, remove, clear, persisted with $subscribe), an auth store used by the router guard, and a menu store whose fetchMenu action loads dishes from a mock API with loading/error states. Lazy-load a heavy DeliveryMap with defineAsyncComponent and wrap pages in an ErrorBoundary.',
      'انقل الحالة المشتركة لتطبيق المطعم إلى Pinia: مخزن سلة بأسلوب setup (items وcount وtotal وadd وremove وclear مع حفظها عبر $subscribe)، ومخزن مصادقة يستخدمه حارس الموجِّه، ومخزن قائمة يحمّل فعله fetchMenu الأطباق من واجهة تجريبية مع حالات التحميل والخطأ. حمّل مكوّن DeliveryMap الثقيل كسولًا بـ defineAsyncComponent وغلّف الصفحات بـ ErrorBoundary.'),
    checklist: t(['Setup stores return all of their state, getters and actions', 'Components use storeToRefs for state/getters and call actions directly', 'The cart survives a page refresh through localStorage', 'Loading, error, empty and success states are all visible in the UI', 'res.ok is checked and errors reach the error ref', 'DeliveryMap is async with loading and error components', 'An ErrorBoundary with onErrorCaptured and a global app.config.errorHandler exist'],
      ['تُرجع مخازن setup كل حالتها ومُحصِّلاتها وأفعالها', 'تستخدم المكوّنات storeToRefs للحالة والمُحصِّلات وتستدعي الأفعال مباشرة', 'تبقى السلة بعد تحديث الصفحة عبر localStorage', 'حالات التحميل والخطأ والفارغ والنجاح كلها ظاهرة في الواجهة', 'يُفحص res.ok وتصل الأخطاء إلى ref الخطأ', 'مكوّن DeliveryMap غير متزامن مع مكوّنَي تحميل وخطأ', 'يوجد ErrorBoundary بـ onErrorCaptured ومعالج عام app.config.errorHandler']),
    xp: 50,
  },
};

/* ============================== vu7 ============================== */
const vu7 = {
  id: 'vu7', level: 'pro', icon: 'TestTube',
  title: t('TypeScript & Testing', 'TypeScript والاختبارات'),
  desc: t('Vue with TypeScript (lang="ts", typed defineProps and defineEmits, typed refs, generic components), type-checking with vue-tsc, unit tests with Vitest and Vue Test Utils, testing Pinia stores, and ESLint for Vue.',
    'Vue مع TypeScript (lang="ts" وdefineProps وdefineEmits بأنواع وrefs بأنواع ومكوّنات عامة generic)، وفحص الأنواع بـ vue-tsc، واختبارات الوحدات بـ Vitest وVue Test Utils، واختبار مخازن Pinia، وESLint لـ Vue.'),
  lessons: [
    {
      id: 'vu7-1', minutes: 8, title: t('Vue with TypeScript: typed props and emits', 'Vue مع TypeScript: خصائص وأحداث بأنواع'),
      points: {
        en: [
          'Choose TypeScript when scaffolding with create-vue, then write <script setup lang="ts"> in your SFCs. Vue 3 itself is written in TypeScript and has first-class type support.',
          'Type-based props: defineProps<{ name: string; price: number; spicy?: boolean }>(). The compiler generates the runtime declaration, and optional props are marked with ?.',
          'Defaults for type-based props: destructure with defaults (Vue 3.5+) const { spicy = false } = defineProps<Props>(), or use withDefaults(defineProps<Props>(), { spicy: false }).',
          'Typed emits use a named-tuple syntax (Vue 3.3+): defineEmits<{ add: [dish: Dish]; close: [] }>(), so emit("add", wrongValue) becomes a compile-time error.',
          'Typed state: ref<Dish | null>(null), computed<number>(() => …), useTemplateRef<HTMLInputElement>("search"), and defineModel<number>() for v-model.',
        ],
        ar: [
          'اختر TypeScript عند إنشاء المشروع بـ create-vue، ثم اكتب <script setup lang="ts"> في ملفات SFC. Vue 3 نفسها مكتوبة بـ TypeScript وتدعم الأنواع دعمًا كاملًا.',
          'الخصائص المعتمدة على الأنواع: defineProps<{ name: string; price: number; spicy?: boolean }>()، ويولّد المترجم تعريف وقت التشغيل، وتُعلَّم الخصائص الاختيارية بـ ?.',
          'القيم الافتراضية للخصائص المعتمدة على الأنواع: فكّكها مع قيم افتراضية (Vue 3.5 فما بعد) const { spicy = false } = defineProps<Props>()، أو استخدم withDefaults(defineProps<Props>(), { spicy: false }).',
          'الأحداث بأنواع تستخدم صيغة الصفوف المسمّاة (منذ Vue 3.3): defineEmits<{ add: [dish: Dish]; close: [] }>()، فيصبح emit("add", wrongValue) خطأً وقت الترجمة.',
          'الحالة بأنواع: ref<Dish | null>(null) وcomputed<number>(() => …) وuseTemplateRef<HTMLInputElement>("search") وdefineModel<number>() لـ v-model.',
        ],
      },
      code: { lang: 'vue', src: `<script setup lang="ts">
import { computed } from 'vue'

export interface Dish { id: number; name: string; price: number }

const { dish, qty = 1 } = defineProps<{ dish: Dish; qty?: number }>()

const emit = defineEmits<{
  add: [dish: Dish, qty: number]
  remove: [id: number]
}>()

const subtotal = computed<number>(() => dish.price * qty)

function onAdd() {
  emit('add', dish, qty)      // emit('add', 'oops') → type error
}
</script>

<template>
  <button @click="onAdd">{{ dish.name }} — {{ subtotal }} IQD</button>
</template>` },
      sources: [VUE_DOC('guide/typescript/overview.html', 'Using Vue with TypeScript'), VUE_DOC('guide/typescript/composition-api.html', 'TypeScript with Composition API')],
    },
    {
      id: 'vu7-2', minutes: 6, title: t('Generic components and vue-tsc', 'المكوّنات العامة و vue-tsc'),
      points: {
        en: [
          'A generic component works with any item type while keeping type safety: <script setup lang="ts" generic="T extends { id: number }">, then defineProps<{ items: T[]; selected?: T }>().',
          'The parent gets correct inference automatically: passing Dish[] makes T = Dish, so scoped slot props and emitted values are typed as Dish too.',
          'Vite only strips types for speed; it does not type-check. Run vue-tsc (the Vue-aware wrapper around tsc) to check .vue files: npx vue-tsc --noEmit, or the type-check script create-vue adds.',
          'In create-vue TypeScript projects, npm run build runs type-checking and the Vite build together, so type errors fail the build in CI.',
          'In VS Code, install the official "Vue - Official" extension (formerly Volar) for template type checking, auto-completion and go-to-definition inside .vue files.',
        ],
        ar: [
          'يعمل المكوّن العام (generic) مع أي نوع عناصر مع الحفاظ على أمان الأنواع: <script setup lang="ts" generic="T extends { id: number }"> ثم defineProps<{ items: T[]; selected?: T }>().',
          'يحصل الأب على الاستدلال الصحيح تلقائيًا: تمرير Dish[] يجعل T = Dish، فتصبح خصائص الفتحة ذات النطاق والقيم المطلقة من نوع Dish أيضًا.',
          'يزيل Vite الأنواع فقط من أجل السرعة ولا يفحصها. شغّل vue-tsc (غلاف tsc الذي يفهم Vue) لفحص ملفات .vue: npx vue-tsc --noEmit، أو سكربت type-check الذي يضيفه create-vue.',
          'في مشاريع create-vue المكتوبة بـ TypeScript يشغّل npm run build فحص الأنواع وبناء Vite معًا، فتُفشل أخطاء الأنواع البناء في التكامل المستمر (CI).',
          'في VS Code ثبّت الإضافة الرسمية "Vue - Official" (سابقًا Volar) لفحص أنواع القوالب والإكمال التلقائي والانتقال إلى التعريف داخل ملفات .vue.',
        ],
      },
      code: { lang: 'vue', src: `<!-- SelectList.vue -->
<script setup lang="ts" generic="T extends { id: number }">
defineProps<{ items: T[] }>()
const selected = defineModel<T | null>({ default: null })
</script>

<template>
  <ul>
    <li v-for="item in items" :key="item.id" @click="selected = item">
      <slot :item="item" />
    </li>
  </ul>
</template>

<!-- Type-check the whole project (Vite does not):
npx vue-tsc --noEmit -->` },
      sources: [VUE_DOC('api/sfc-script-setup.html#generics', '<script setup> — Generics'), VUE_DOC('guide/scaling-up/tooling.html#ide-support', 'Tooling — IDE Support')],
    },
    {
      id: 'vu7-3', minutes: 8, title: t('Component tests with Vitest and Vue Test Utils', 'اختبار المكوّنات بـ Vitest و Vue Test Utils'),
      points: {
        en: [
          'Vitest is a Vite-native test runner with a Jest-like API (describe, it, expect, vi). It reuses your Vite config, so .vue files and aliases just work. Run it with npx vitest.',
          '@vue/test-utils is the official component testing library: mount(Component, { props: { … } }) renders it in a simulated DOM (jsdom or happy-dom) and returns a wrapper.',
          'Query and assert: wrapper.find("button"), wrapper.get("[data-test=total]") (throws if missing), wrapper.text() and wrapper.findAll("li").length.',
          'Interact asynchronously: await wrapper.find("button").trigger("click") and await input.setValue("Kebab"). Awaiting lets Vue finish the DOM update before you assert.',
          'Check events with wrapper.emitted("add"): it returns an array of calls, each an array of arguments, so expect(wrapper.emitted("add")[0]).toEqual([dish]). Test behaviour users see, not internal implementation.',
        ],
        ar: [
          'Vitest مشغّل اختبارات أصيل لـ Vite بواجهة تشبه Jest (describe وit وexpect وvi)، ويعيد استخدام إعدادات Vite فتعمل ملفات .vue والأسماء المستعارة مباشرة. شغّله بـ npx vitest.',
          '@vue/test-utils مكتبة اختبار المكوّنات الرسمية: mount(Component, { props: { … } }) يعرضه في DOM محاكى (jsdom أو happy-dom) ويُرجع غلافًا (wrapper).',
          'الاستعلام والتحقق: wrapper.find("button") وwrapper.get("[data-test=total]") (يرمي خطأ إن لم يجده) وwrapper.text() وwrapper.findAll("li").length.',
          'التفاعل غير متزامن: await wrapper.find("button").trigger("click") وawait input.setValue("Kebab")، والانتظار يسمح لـ Vue بإنهاء تحديث DOM قبل التحقق.',
          'افحص الأحداث بـ wrapper.emitted("add"): تُرجع مصفوفة من الاستدعاءات كل منها مصفوفة وسائط، لذا expect(wrapper.emitted("add")[0]).toEqual([dish]). اختبر السلوك الذي يراه المستخدم لا التفاصيل الداخلية.',
        ],
      },
      code: { lang: 'ts', src: `// DishCard.spec.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DishCard from './DishCard.vue'

const dish = { id: 1, name: 'Masgouf', price: 25000 }

describe('DishCard', () => {
  it('shows the name and price', () => {
    const wrapper = mount(DishCard, { props: { dish } })
    expect(wrapper.text()).toContain('Masgouf')
    expect(wrapper.text()).toContain('25000')
  })

  it('emits add with the dish and quantity', async () => {
    const wrapper = mount(DishCard, { props: { dish, qty: 2 } })
    await wrapper.get('button').trigger('click')
    expect(wrapper.emitted('add')).toHaveLength(1)
    expect(wrapper.emitted('add')![0]).toEqual([dish, 2])
  })
})` },
      sources: [VTU('guide/', 'Getting Started'), { label: 'Vitest — Getting Started', url: 'https://vitest.dev/guide/' }],
    },
    {
      id: 'vu7-4', minutes: 6, title: t('Testing a Pinia store', 'اختبار مخزن Pinia'),
      points: {
        en: [
          'Stores are plain functions plus reactive state, so you can unit-test them without mounting any component.',
          'Create a fresh Pinia before each test so state does not leak between tests: beforeEach(() => setActivePinia(createPinia())).',
          'Then call the store and its actions directly and assert on state and getters: cart.add(dish); expect(cart.total).toBe(25000).',
          'Mock network calls inside actions with vi.fn() or vi.spyOn(globalThis, "fetch") so tests are fast and deterministic.',
          'For component tests that use stores, @pinia/testing provides createTestingPinia(), which stubs actions by default and lets you set initialState; pass it in global.plugins of mount().',
        ],
        ar: [
          'المخازن دوال عادية مع حالة تفاعلية، لذا يمكنك اختبارها وحدويًا دون تركيب أي مكوّن.',
          'أنشئ Pinia جديدة قبل كل اختبار كي لا تتسرب الحالة بين الاختبارات: beforeEach(() => setActivePinia(createPinia())).',
          'ثم استدعِ المخزن وأفعاله مباشرة وتحقق من الحالة والمُحصِّلات: cart.add(dish); expect(cart.total).toBe(25000).',
          'حاكِ (mock) طلبات الشبكة داخل الأفعال بـ vi.fn() أو vi.spyOn(globalThis, "fetch") لتكون الاختبارات سريعة وحتمية.',
          'لاختبارات المكوّنات التي تستخدم المخازن توفّر @pinia/testing الدالة createTestingPinia() التي تستبدل الأفعال افتراضيًا وتسمح بضبط initialState؛ مرّرها في global.plugins داخل mount().',
        ],
      },
      code: { lang: 'ts', src: `// cart.spec.ts
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '@/stores/cart'

describe('cart store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('adds items and merges quantities', () => {
    const cart = useCartStore()
    cart.add({ id: 1, name: 'Dolma', price: 5000 })
    cart.add({ id: 1, name: 'Dolma', price: 5000 })
    cart.add({ id: 2, name: 'Laban', price: 1500 })
    expect(cart.count).toBe(3)
    expect(cart.total).toBe(11500)
  })

  it('clears the cart', () => {
    const cart = useCartStore()
    cart.add({ id: 1, name: 'Dolma', price: 5000 })
    cart.clear()
    expect(cart.items).toEqual([])
  })
})` },
      sources: [PINIA('cookbook/testing.html', 'Testing stores')],
    },
    {
      id: 'vu7-5', minutes: 5, title: t('ESLint for Vue projects', 'ESLint لمشاريع Vue'),
      points: {
        en: [
          'ESLint finds bugs and style problems before runtime. create-vue can set it up with eslint-plugin-vue (the official Vue plugin) and, for TypeScript, @vue/eslint-config-typescript.',
          'Modern ESLint uses a flat config file, eslint.config.js, which exports an array of configs, e.g. the bug-catching rules in pluginVue.configs["flat/essential"] or the stricter "flat/recommended" set used below.',
          'eslint-plugin-vue catches Vue-specific mistakes: missing :key in v-for, v-if together with v-for, mutating props, unused components and invalid directives.',
          'Run npm run lint (it often runs eslint . --fix) and add it to CI; editor integration shows problems while you type.',
          'Keep formatting in Prettier and correctness in ESLint (create-vue can add both, with a config that turns off conflicting style rules).',
        ],
        ar: [
          'يكتشف ESLint الأخطاء ومشاكل الأسلوب قبل التشغيل، ويستطيع create-vue إعداده مع eslint-plugin-vue (الإضافة الرسمية لـ Vue)، ومع @vue/eslint-config-typescript لـ TypeScript.',
          'يستخدم ESLint الحديث ملف إعداد مسطّح (flat config) باسم eslint.config.js يُصدّر مصفوفة من الإعدادات، مثل قواعد كشف الأخطاء في pluginVue.configs["flat/essential"] أو المجموعة الأشد "flat/recommended" المستخدمة أدناه.',
          'يلتقط eslint-plugin-vue أخطاء خاصة بـ Vue: غياب :key في v-for، واجتماع v-if مع v-for، وتعديل الخصائص، والمكوّنات غير المستخدمة، والتوجيهات غير الصالحة.',
          'شغّل npm run lint (وغالبًا ينفّذ eslint . --fix) وأضفه إلى التكامل المستمر، ويُظهر تكامل المحرر المشاكل أثناء الكتابة.',
          'اترك التنسيق لـ Prettier والصحة لـ ESLint (يستطيع create-vue إضافة الاثنين مع إعداد يعطّل قواعد الأسلوب المتعارضة).',
        ],
      },
      code: { lang: 'js', src: `// eslint.config.js (flat config)
import pluginVue from 'eslint-plugin-vue'

export default [
  { ignores: ['dist/**', 'coverage/**'] },
  ...pluginVue.configs['flat/recommended'],
  {
    rules: {
      'vue/multi-word-component-names': 'warn',
      'vue/no-mutating-props': 'error',
    },
  },
]
// npm run lint` },
      sources: [{ label: 'eslint-plugin-vue — User Guide', url: 'https://eslint.vuejs.org/user-guide/' }, VUE_DOC('guide/scaling-up/tooling.html#linting', 'Tooling — Linting')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which declares a typed optional prop "spicy" in <script setup lang="ts">?', 'أي سطر يعرّف خاصية اختيارية "spicy" بنوع في <script setup lang="ts">؟'),
      options: ['defineProps<{ spicy?: boolean }>()', 'defineProps({ spicy?: Boolean })', 'defineProps<spicy: boolean>()', 'props: { spicy: boolean? }'], answer: 0,
      why: t('Type-based declaration uses a generic type argument; ? marks the prop optional.', 'التعريف المعتمد على الأنواع يستخدم وسيط نوع عام، و? تجعل الخاصية اختيارية.') },
    { type: 'tf', q: t('Running npm run dev with Vite reports TypeScript type errors in .vue files.', 'تشغيل npm run dev مع Vite يبلّغ عن أخطاء أنواع TypeScript في ملفات .vue.'), answer: false,
      why: t('Vite only transpiles; use vue-tsc (or your IDE) for type-checking.', 'يحوّل Vite الشيفرة فقط؛ استخدم vue-tsc (أو المحرر) لفحص الأنواع.') },
    { type: 'fill', q: t('Simulate a click and wait for the DOM update.', 'حاكِ نقرة وانتظر تحديث DOM.'),
      template: "___ wrapper.get('button').trigger('click')",
      options: ['await', 'return', 'yield', 'new'], answer: 0,
      why: t('trigger returns a Promise that resolves after Vue updates the DOM.', 'تُرجع trigger وعدًا يكتمل بعد أن تحدّث Vue عناصر DOM.') },
    { type: 'mcq', q: t('After one click that emits add(dish), what is wrapper.emitted("add")?', 'بعد نقرة واحدة تطلق add(dish)، ما قيمة wrapper.emitted("add")؟'),
      options: ['dish', '[dish]', '[[dish]]', 'true'], answer: 2,
      why: t('emitted returns an array of calls, and each call is an array of its arguments.', 'تُرجع emitted مصفوفة من الاستدعاءات، وكل استدعاء مصفوفة من وسائطه.') },
    { type: 'bug', q: t('Why can state leak between these store tests? Pick the faulty line.', 'لماذا قد تتسرب الحالة بين اختبارات المخزن هذه؟ اختر السطر الخاطئ.'),
      lines: ["import { setActivePinia, createPinia } from 'pinia'", 'setActivePinia(createPinia())', "describe('cart', () => {", "  it('adds', () => { useCartStore().add(d) })", "  it('starts empty', () => { expect(useCartStore().items).toEqual([]) })", '})'], answer: 1,
      why: t('A single Pinia is created once for the whole file, so the second test sees the first test\'s item. Create it in beforeEach.', 'تُنشأ Pinia واحدة للملف كله فيرى الاختبار الثاني عنصر الاختبار الأول؛ أنشئها في beforeEach.') },
    { type: 'order', q: t('Order the steps of a typical component test.', 'رتّب خطوات اختبار مكوّن نموذجي.'),
      items: t(['Import mount and the component', 'mount() it with props', 'Find an element', 'await trigger() or setValue()', 'expect() on text or emitted events'],
        ['استورد mount والمكوّن', 'ركّبه بـ mount() مع الخصائص', 'ابحث عن عنصر', 'نفّذ await trigger() أو setValue()', 'تحقق بـ expect() من النص أو الأحداث المطلقة']),
      why: t('Arrange (mount), act (interact and await), assert (expect).', 'التهيئة (mount) ثم الفعل (التفاعل والانتظار) ثم التحقق (expect).') },
    { type: 'mcq', q: t('Which attribute makes a <script setup> component generic over T?', 'أي سمة تجعل مكوّن <script setup> عامًا (generic) على النوع T؟'),
      options: ['type="T"', 'setup="T"', 'lang="T"', 'generic="T"'], answer: 3,
      why: t('<script setup lang="ts" generic="T"> declares type parameters for the component.', 'يعرّف <script setup lang="ts" generic="T"> معاملات النوع للمكوّن.') },
    { type: 'tf', q: t('eslint-plugin-vue can warn you about a v-for without a :key.', 'يستطيع eslint-plugin-vue تحذيرك من v-for دون :key.'), answer: true,
      why: t('The vue/require-v-for-key rule is part of the essential config.', 'القاعدة vue/require-v-for-key جزء من الإعداد الأساسي (essential).') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Convert the restaurant app to TypeScript and add a test suite: lang="ts" in every SFC, shared Dish and CartItem interfaces, typed props/emits/defineModel, a generic SelectList<T> component, vue-tsc passing with zero errors, Vitest + Vue Test Utils tests for DishCard and QtyPicker, store tests for the cart, and ESLint with eslint-plugin-vue in CI.',
      'حوّل تطبيق المطعم إلى TypeScript وأضف مجموعة اختبارات: lang="ts" في كل SFC، وواجهات Dish وCartItem مشتركة، وprops/emits/defineModel بأنواع، ومكوّن عام SelectList<T>، ونجاح vue-tsc بلا أخطاء، واختبارات Vitest وVue Test Utils لـ DishCard وQtyPicker، واختبارات مخزن السلة، وESLint مع eslint-plugin-vue في التكامل المستمر.'),
    checklist: t(['No "any" in component props, emits or store state', 'npx vue-tsc --noEmit (or npm run type-check) passes', 'Component tests use await with trigger/setValue and check emitted()', 'Store tests create a fresh Pinia in beforeEach', 'fetch is mocked with vi so tests run offline', 'npm run lint passes with eslint-plugin-vue rules'],
      ['لا يوجد "any" في خصائص المكوّنات أو أحداثها أو حالة المخزن', 'ينجح npx vue-tsc --noEmit (أو npm run type-check)', 'تستخدم اختبارات المكوّنات await مع trigger/setValue وتفحص emitted()', 'تنشئ اختبارات المخزن Pinia جديدة في beforeEach', 'تُحاكى fetch بـ vi لتعمل الاختبارات دون إنترنت', 'ينجح npm run lint مع قواعد eslint-plugin-vue']),
    xp: 50,
  },
};

/* ============================== vu8 ============================== */
const vu8 = {
  id: 'vu8', level: 'pro', icon: 'Rocket',
  title: t('Production & Nuxt', 'الإنتاج و Nuxt'),
  desc: t('Performance (v-memo, shallowRef, lazy loading, keyed lists), building and deploying a Vite app, environment variables, Nuxt basics (file-based routing, layouts, useFetch and $fetch, SSR vs SPA, server routes) and accessibility in Vue.',
    'الأداء (v-memo وshallowRef والتحميل الكسول والقوائم ذات المفاتيح)، وبناء تطبيق Vite ونشره، ومتغيرات البيئة، وأساسيات Nuxt (التوجيه المعتمد على الملفات والتخطيطات وuseFetch و$fetch والفرق بين SSR وSPA ومسارات الخادم)، وإمكانية الوصول (accessibility) في Vue.'),
  lessons: [
    {
      id: 'vu8-1', minutes: 8, title: t('Performance techniques', 'تقنيات الأداء'),
      points: {
        en: [
          'Measure first: use Vue DevTools (component render timings) and the browser Performance panel, and optimize the slow parts rather than guessing.',
          'Page-load performance: lazy-load routes and heavy components (() => import(...), defineAsyncComponent), and avoid importing whole libraries when you need one function.',
          'shallowRef(bigList) tracks only .value replacement, not deep changes, which saves work for large or immutable data (replace the array instead of mutating it, or call triggerRef). markRaw() keeps third-party objects such as map instances out of reactivity.',
          'v-memo="[item.id === selectedId]" skips re-rendering a subtree when the listed values have not changed, which is useful for very long v-for lists; use it only when profiling shows a need.',
          'Keep stable :key values in lists, keep props stable (pass active as a boolean instead of the whole selected id to each row), and virtualize huge lists so only visible rows are rendered.',
        ],
        ar: [
          'قِس أولًا: استخدم Vue DevTools (أزمنة عرض المكوّنات) ولوحة Performance في المتصفح، وحسّن الأجزاء البطيئة بدل التخمين.',
          'أداء تحميل الصفحة: حمّل المسارات والمكوّنات الثقيلة كسولًا (() => import(...) وdefineAsyncComponent)، وتجنّب استيراد مكتبات كاملة عندما تحتاج دالة واحدة.',
          'يتتبع shallowRef(bigList) استبدال .value فقط لا التغييرات العميقة، فيوفّر العمل للبيانات الكبيرة أو الثابتة (استبدل المصفوفة بدل تعديلها، أو استدعِ triggerRef). ويُبقي markRaw() كائنات المكتبات الخارجية مثل مثيلات الخرائط خارج التفاعلية.',
          'يتخطى v-memo="[item.id === selectedId]" إعادة عرض شجرة فرعية عندما لا تتغيّر القيم المذكورة، وهو مفيد لقوائم v-for الطويلة جدًا؛ استخدمه فقط عندما يُظهر القياس الحاجة إليه.',
          'حافظ على قيم :key ثابتة في القوائم، وعلى استقرار الخصائص (مرّر active كقيمة منطقية بدل المعرّف المختار كاملًا لكل صف)، واستخدم العرض الافتراضي (virtualization) للقوائم الضخمة ليُعرض الظاهر فقط.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { shallowRef, ref } from 'vue'

const orders = shallowRef([])           // 5,000 orders from the API
const selectedId = ref(null)

async function load() {
  const res = await fetch('/api/orders')
  orders.value = await res.json()       // replace → triggers update
}
load()
</script>

<template>
  <ul>
    <li
      v-for="o in orders"
      :key="o.id"
      v-memo="[o.id === selectedId]"
      :class="{ active: o.id === selectedId }"
      @click="selectedId = o.id"
    >
      #{{ o.id }} · {{ o.customer }} · {{ o.total }} IQD
    </li>
  </ul>
</template>` },
      sources: [VUE_DOC('guide/best-practices/performance.html', 'Performance'), VUE_DOC('api/built-in-directives.html#v-memo', 'v-memo')],
    },
    {
      id: 'vu8-2', minutes: 7, title: t('Building, deploying and environment variables', 'البناء والنشر ومتغيرات البيئة'),
      points: {
        en: [
          'npm run build runs vite build and writes minified, hashed files to dist/. The production build strips Vue\'s development warnings and is much smaller and faster.',
          'dist/ is static, so any static host works (Netlify, Vercel, Cloudflare Pages, GitHub Pages, Nginx). For history-mode routing, configure a fallback to index.html; for a sub-folder deploy, set base in vite.config.',
          'Vite loads .env files: .env, .env.local, .env.[mode] (e.g. .env.production). Values are read in code via import.meta.env.',
          'Only variables prefixed with VITE_ are exposed to client code (import.meta.env.VITE_API_URL). Built-ins include import.meta.env.MODE, DEV, PROD and BASE_URL.',
          'Everything in import.meta.env.VITE_* is embedded in the public JavaScript bundle, so never put secrets (database passwords, private API keys) there; keep them on a server. *.local files should be git-ignored.',
        ],
        ar: [
          'يشغّل npm run build الأمر vite build ويكتب ملفات مصغّرة بأسماء مجزّأة (hashed) في dist/، ونسخة الإنتاج تزيل تحذيرات التطوير في Vue وهي أصغر وأسرع بكثير.',
          'المجلد dist/ ثابت، لذا يصلح أي مستضيف ثابت (Netlify وVercel وCloudflare Pages وGitHub Pages وNginx). لتوجيه وضع التاريخ اضبط إرجاع index.html، وللنشر في مجلد فرعي اضبط base في vite.config.',
          'يحمّل Vite ملفات .env: .env و.env.local و.env.[mode] (مثل .env.production)، وتُقرأ القيم في الشيفرة عبر import.meta.env.',
          'المتغيرات التي تبدأ بـ VITE_ وحدها تُعرض لشيفرة العميل (import.meta.env.VITE_API_URL)، ومن المتغيرات المدمجة import.meta.env.MODE وDEV وPROD وBASE_URL.',
          'كل ما في import.meta.env.VITE_* يُدمج في حزمة JavaScript العامة، فلا تضع فيه أسرارًا أبدًا (كلمات مرور قواعد البيانات أو مفاتيح API الخاصة) واحفظها على خادم. ويجب تجاهل ملفات *.local في git.',
        ],
      },
      code: { lang: 'js', src: `// .env.production  (key=value lines, read by Vite at build time)
//   VITE_API_URL=https://api.baghdad-bites.iq
//   VITE_APP_NAME=Baghdad Bites
//   DB_PASSWORD=secret   ← NOT exposed (no VITE_ prefix); still keep it out of the repo

// src/api.js
const API = import.meta.env.VITE_API_URL

export async function getMenu() {
  const res = await fetch(API + '/menu')
  if (!res.ok) throw new Error('Menu failed: ' + res.status)
  return res.json()
}

if (import.meta.env.DEV) console.log('Running in', import.meta.env.MODE)

// Terminal:  npm run build && npm run preview` },
      sources: [VITE('guide/env-and-mode.html', 'Env Variables and Modes'), VITE('guide/static-deploy.html', 'Deploying a Static Site')],
    },
    {
      id: 'vu8-3', minutes: 8, title: t('Nuxt basics: pages, layouts and routing', 'أساسيات Nuxt: الصفحات والتخطيطات والتوجيه'),
      points: {
        en: [
          'Nuxt is the full-stack meta-framework built on Vue, Vite and the Nitro server engine. Start a project with npm create nuxt@latest my-app; Nuxt 4 is the current major version.',
          'File-based routing: each .vue file in the pages/ directory becomes a route (app/pages/ in Nuxt 4\'s default structure). pages/index.vue → /, pages/menu.vue → /menu, pages/dish/[id].vue → /dish/:id.',
          'Render pages with <NuxtPage /> in app.vue and link with <NuxtLink to="/menu">, which also prefetches linked pages. Vue Router runs under the hood, so useRoute() still works.',
          'Layouts in layouts/ wrap pages: layouts/default.vue contains a <slot /> and is used automatically; pick another with definePageMeta({ layout: "admin" }) and wrap the app in <NuxtLayout>.',
          'Nuxt auto-imports Vue APIs (ref, computed), your composables/ and your components/, so most files need no import statements.',
        ],
        ar: [
          'Nuxt إطار شامل (meta-framework) مبني على Vue وVite ومحرك الخادم Nitro. ابدأ مشروعًا بـ npm create nuxt@latest my-app، وNuxt 4 هو الإصدار الرئيسي الحالي.',
          'التوجيه المعتمد على الملفات: كل ملف .vue في مجلد pages/ يصبح مسارًا (app/pages/ في البنية الافتراضية لـ Nuxt 4). pages/index.vue ← / وpages/menu.vue ← /menu وpages/dish/[id].vue ← /dish/:id.',
          'اعرض الصفحات بـ <NuxtPage /> في app.vue واربطها بـ <NuxtLink to="/menu"> الذي يجلب الصفحات المرتبطة مسبقًا أيضًا. ويعمل Vue Router في الخلفية فتبقى useRoute() متاحة.',
          'التخطيطات في layouts/ تغلّف الصفحات: يحتوي layouts/default.vue على <slot /> ويُستخدم تلقائيًا، واختر غيره بـ definePageMeta({ layout: "admin" }) وغلّف التطبيق بـ <NuxtLayout>.',
          'يستورد Nuxt تلقائيًا (auto-import) واجهات Vue (ref وcomputed) ومحتويات composables/ وcomponents/، فلا تحتاج معظم الملفات إلى جمل import.',
        ],
      },
      code: { lang: 'vue', src: `<!-- app/app.vue -->
<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<!-- app/layouts/default.vue -->
<template>
  <header><NuxtLink to="/">Home</NuxtLink> · <NuxtLink to="/menu">Menu</NuxtLink></header>
  <main><slot /></main>
</template>

<!-- app/pages/dish/[id].vue  → /dish/:id -->
<script setup>
const route = useRoute()          // auto-imported
</script>
<template>
  <h1>Dish #{{ route.params.id }}</h1>
</template>` },
      sources: [NUXT('getting-started/introduction', 'Introduction'), NUXT('getting-started/routing', 'Routing')],
    },
    {
      id: 'vu8-4', minutes: 8, title: t('Nuxt data fetching, rendering modes and server routes', 'جلب البيانات في Nuxt وأنماط العرض ومسارات الخادم'),
      points: {
        en: [
          'By default Nuxt uses universal rendering (SSR): the server renders full HTML for the first request (fast first paint, good SEO), then the client hydrates it into an interactive SPA.',
          'Set ssr: false in nuxt.config for a client-only SPA, or mix strategies per route with routeRules (e.g. prerender the home page and keep the dashboard client-side).',
          'useFetch("/api/menu") fetches during SSR, transfers the result to the client so it is not fetched twice, and returns refs such as data, status, error and refresh.',
          'Use $fetch for requests triggered by user actions (submitting an order in an event handler); use useFetch or useAsyncData for data the page needs to render.',
          'Server routes live in server/: server/api/menu.get.ts with export default defineEventHandler(() => …) becomes GET /api/menu, so the same project can hold the backend and keep secrets on the server.',
        ],
        ar: [
          'يستخدم Nuxt افتراضيًا العرض الشامل (universal rendering أو SSR): يعرض الخادم HTML كاملًا للطلب الأول (ظهور أول سريع وSEO جيد)، ثم يُنشّطه العميل (hydration) ليصبح SPA تفاعليًا.',
          'اضبط ssr: false في nuxt.config لتطبيق SPA يعمل على العميل فقط، أو امزج الاستراتيجيات لكل مسار بـ routeRules (مثل العرض المسبق prerender للصفحة الرئيسية وإبقاء لوحة التحكم على العميل).',
          'يجلب useFetch("/api/menu") البيانات أثناء SSR وينقل النتيجة إلى العميل كي لا تُجلب مرتين، ويُرجع refs مثل data وstatus وerror وrefresh.',
          'استخدم $fetch للطلبات التي تطلقها أفعال المستخدم (إرسال طلب داخل معالج حدث)، واستخدم useFetch أو useAsyncData للبيانات التي تحتاجها الصفحة لتُعرض.',
          'مسارات الخادم في server/: الملف server/api/menu.get.ts مع export default defineEventHandler(() => …) يصبح GET /api/menu، فيحمل المشروع نفسه الواجهة الخلفية ويُبقي الأسرار على الخادم.',
        ],
      },
      code: { lang: 'ts', src: `// server/api/menu.get.ts  → GET /api/menu
export default defineEventHandler(async () => {
  return [
    { id: 1, name: 'Masgouf', price: 25000 },
    { id: 2, name: 'Tashreeb', price: 7000 },
  ]
})

// app/pages/menu.vue  (<script setup lang="ts">)
// const { data: dishes, status, error, refresh } = await useFetch('/api/menu')
//
// async function order(id: number) {
//   await $fetch('/api/orders', { method: 'POST', body: { dishId: id } })
// }

// nuxt.config.ts
// export default defineNuxtConfig({
//   routeRules: { '/': { prerender: true }, '/admin/**': { ssr: false } },
// })` },
      sources: [NUXT('getting-started/data-fetching', 'Data Fetching'), NUXT('guide/concepts/rendering', 'Rendering Modes')],
    },
    {
      id: 'vu8-5', minutes: 7, title: t('Accessibility in Vue', 'إمكانية الوصول في Vue'),
      points: {
        en: [
          'Start with semantic HTML: <button> for actions (not a clickable <div>), <a>/<RouterLink> for navigation, headings in order, and <label for> or wrapping labels for every input.',
          'In an SPA the page does not reload, so screen readers may not notice navigation. After each route change, move focus to the main heading or a skip link, and update document.title.',
          'Announce dynamic updates (item added, form errors) with an aria-live="polite" region; use role="alert" for urgent errors.',
          'Custom components must be keyboard-usable: focusable, operable with Enter/Space/Escape, with visible focus styles. Modals should trap focus and return it to the trigger when closed.',
          'For Arabic, set <html lang="ar" dir="rtl"> (switch it when the language changes), use CSS logical properties (margin-inline-start), and check colour contrast against WCAG 2.2 AA.',
        ],
        ar: [
          'ابدأ بـ HTML دلالي: <button> للأفعال (لا <div> قابل للنقر)، و<a>/<RouterLink> للتنقّل، وعناوين مرتبة، و<label for> أو تسمية تغلّف كل حقل إدخال.',
          'في تطبيق SPA لا تُعاد الصفحة، فقد لا تلاحظ قارئات الشاشة التنقّل. بعد كل تغيير مسار انقل التركيز إلى العنوان الرئيسي أو رابط التخطي، وحدّث document.title.',
          'أعلن التحديثات الديناميكية (إضافة عنصر أو أخطاء نموذج) بمنطقة aria-live="polite"، واستخدم role="alert" للأخطاء العاجلة.',
          'يجب أن تكون المكوّنات المخصّصة قابلة للاستخدام بلوحة المفاتيح: قابلة للتركيز، وتعمل بـ Enter/Space/Escape، مع أنماط تركيز ظاهرة. والنوافذ المنبثقة يجب أن تحبس التركيز وتعيده إلى الزر الذي فتحها عند الإغلاق.',
          'للعربية اضبط <html lang="ar" dir="rtl"> (وبدّله عند تغيير اللغة)، واستخدم خصائص CSS المنطقية (margin-inline-start)، وافحص تباين الألوان وفق WCAG 2.2 AA.',
        ],
      },
      code: { lang: 'vue', src: `<script setup>
import { ref, watch, nextTick, useTemplateRef } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const heading = useTemplateRef('heading')
const announcement = ref('')

watch(() => route.fullPath, async () => {
  document.title = (route.meta.title || 'Menu') + ' · Baghdad Bites'
  await nextTick()
  heading.value?.focus()          // move focus after navigation
})

function addToCart(dish) {
  // …add to the store…
  announcement.value = dish.name + ' added to cart'
}
</script>

<template>
  <h1 ref="heading" tabindex="-1">{{ route.meta.title }}</h1>
  <div aria-live="polite" class="sr-only">{{ announcement }}</div>
  <button type="button" @click="addToCart({ name: 'Kubba' })">Add Kubba</button>
</template>` },
      sources: [VUE_DOC('guide/best-practices/accessibility.html', 'Accessibility')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which env variable can client code read with Vite?', 'أي متغير بيئة تستطيع شيفرة العميل قراءته مع Vite؟'),
      options: ['API_URL', 'VUE_API_URL', 'VITE_API_URL', 'PUBLIC_API_URL'], answer: 2,
      why: t('Vite exposes only VITE_-prefixed variables (by default) on import.meta.env.', 'يعرض Vite افتراضيًا المتغيرات التي تبدأ بـ VITE_ فقط على import.meta.env.') },
    { type: 'tf', q: t('It is safe to store a private payment API secret in VITE_PAYMENT_SECRET because .env files are not deployed.', 'من الآمن تخزين سر واجهة دفع خاصة في VITE_PAYMENT_SECRET لأن ملفات .env لا تُنشر.'), answer: false,
      why: t('VITE_ values are inlined into the public JS bundle at build time; secrets belong on a server.', 'قيم VITE_ تُدمج في حزمة JS العامة وقت البناء؛ والأسرار مكانها الخادم.') },
    { type: 'mcq', q: t('In Nuxt, which file creates the route /dish/:id?', 'في Nuxt، أي ملف ينشئ المسار /dish/:id؟'),
      options: ['pages/dish/[id].vue', 'pages/dish/:id.vue', 'routes/dish.js', 'pages/dish/{id}.vue'], answer: 0,
      why: t('Square brackets mark a dynamic segment in Nuxt\'s file-based routing.', 'الأقواس المربعة تعلّم مقطعًا ديناميكيًا في توجيه Nuxt المعتمد على الملفات.') },
    { type: 'fill', q: t('Track only replacement of a large list, not deep changes.', 'تتبّع استبدال قائمة كبيرة فقط، لا التغييرات العميقة.'),
      template: 'const orders = ___([])',
      options: ['shallowRef', 'reactive', 'computed', 'readonly'], answer: 0,
      why: t('shallowRef only reacts when .value is replaced, avoiding deep proxies for big data.', 'لا يستجيب shallowRef إلا عند استبدال .value، فيتجنّب الوكلاء العميقة للبيانات الكبيرة.') },
    { type: 'bug', q: t('Which line is the accessibility problem?', 'أي سطر هو مشكلة إمكانية الوصول؟'),
      lines: ['<template>', '  <label for="phone">Phone</label>', '  <input id="phone" v-model="phone" type="tel" />', '  <div class="btn" @click="submit">Send order</div>', '</template>'], answer: 3,
      why: t('A clickable <div> is not focusable or keyboard-operable; use <button type="submit">.', 'عنصر <div> القابل للنقر لا يقبل التركيز ولا يعمل بلوحة المفاتيح؛ استخدم <button type="submit">.') },
    { type: 'order', q: t('Order the steps to ship a Vite + Vue SPA to a static host.', 'رتّب خطوات إطلاق تطبيق Vite + Vue SPA على مستضيف ثابت.'),
      items: t(['Set VITE_ variables in .env.production', 'Run npm run build', 'Check it locally with npm run preview', 'Upload dist/ to the host', 'Refresh a deep link such as /menu on the live site'],
        ['اضبط متغيرات VITE_ في .env.production', 'شغّل npm run build', 'افحصه محليًا بـ npm run preview', 'ارفع المجلد dist/ إلى المستضيف', 'حدّث رابطًا عميقًا مثل /menu على الموقع المنشور']),
      why: t('Configure, build, preview, deploy the static output, then refresh a deep link to confirm the host returns index.html for history-mode routes.', 'اضبط ثم ابنِ ثم عاين ثم انشر المخرجات الثابتة، ثم حدّث رابطًا عميقًا لتتأكد أن المستضيف يُرجع index.html لمسارات وضع التاريخ.') },
    { type: 'mcq', q: t('In Nuxt, which is the best fit to send an order when the user clicks "Confirm"?', 'في Nuxt، ما الأنسب لإرسال طلب عندما ينقر المستخدم "تأكيد"؟'),
      options: t(['useFetch in the template', 'useAsyncData at the top of a layout', 'definePageMeta', '$fetch inside the click handler'], ['useFetch في القالب', 'useAsyncData في أعلى التخطيط', 'definePageMeta', '$fetch داخل معالج النقر']), answer: 3,
      why: t('$fetch is for imperative, event-driven requests; useFetch/useAsyncData are for data needed to render the page.', '$fetch للطلبات المباشرة التي تطلقها الأحداث، وuseFetch/useAsyncData للبيانات اللازمة لعرض الصفحة.') },
    { type: 'tf', q: t('By default Nuxt renders pages on the server and then hydrates them in the browser.', 'افتراضيًا يعرض Nuxt الصفحات على الخادم ثم ينشّطها (hydration) في المتصفح.'), answer: true,
      why: t('Universal rendering (SSR + hydration) is Nuxt\'s default; ssr: false switches to a client-only SPA.', 'العرض الشامل (SSR مع hydration) هو الافتراضي في Nuxt، وssr: false يحوّله إلى SPA على العميل فقط.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: build and deploy "Baghdad Bites", a bilingual (Arabic RTL + English) menu and ordering app for an Iraqi restaurant with Vue 3.5, Vue Router and Pinia (or Nuxt with server/api routes). Customers browse categories, search, open dish pages, build a cart (persisted) and place an order; an owner-only admin area (route guard) lists live orders and toggles dish availability. Use TypeScript, composables for data fetching with loading/error/empty states, lazy-loaded routes, VITE_ environment variables, Vitest + Vue Test Utils tests, and deploy it publicly with working deep links.',
      'المشروع الختامي: ابنِ وانشر "Baghdad Bites"، تطبيق قائمة وطلبات ثنائي اللغة (عربي RTL وإنجليزي) لمطعم عراقي باستخدام Vue 3.5 وVue Router وPinia (أو Nuxt مع مسارات server/api). يتصفح الزبائن الفئات ويبحثون ويفتحون صفحات الأطباق ويبنون سلة (محفوظة) ويرسلون طلبًا، ومنطقة إدارة للمالك فقط (بحارس مسار) تعرض الطلبات الحية وتبدّل توفر الأطباق. استخدم TypeScript ودوال مركّبة لجلب البيانات مع حالات التحميل والخطأ والفارغ، ومسارات كسولة، ومتغيرات بيئة VITE_، واختبارات Vitest وVue Test Utils، وانشره للعامة مع روابط عميقة تعمل.'),
    checklist: t(['Router: nested account/admin routes, a guarded lazy-loaded admin area and a 404 page', 'Pinia setup stores for cart, auth and menu, used via storeToRefs', 'Every data view has loading, error, empty and success states', 'Arabic mode sets lang="ar" dir="rtl" and the layout mirrors correctly', 'Keyboard-only users can browse, add to cart and check out; focus moves on navigation', 'npm run build, vue-tsc and the test suite all pass; no secrets in VITE_ variables', 'The deployed URL works on refresh of a deep link such as /dish/3'],
      ['الموجِّه: مسارات متداخلة للحساب والإدارة، ومنطقة إدارة كسولة ومحمية بحارس، وصفحة 404', 'مخازن Pinia بأسلوب setup للسلة والمصادقة والقائمة تُستخدم عبر storeToRefs', 'لكل عرض بيانات حالات تحميل وخطأ وفارغ ونجاح', 'يضبط الوضع العربي lang="ar" dir="rtl" وينعكس التخطيط بشكل صحيح', 'يستطيع مستخدمو لوحة المفاتيح التصفح والإضافة إلى السلة وإتمام الطلب، وينتقل التركيز عند التنقّل', 'تنجح أوامر npm run build وvue-tsc ومجموعة الاختبارات، ولا أسرار في متغيرات VITE_', 'يعمل الرابط المنشور عند تحديث رابط عميق مثل /dish/3']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS4[u.id] || [] });

export const VUE = {
  id: 'vue',
  title: t('Vue.js', 'Vue.js'),
  subtitle: t('From your first component to Pinia, Vue Router, tests and Nuxt with Vue 3.5', 'من أول مكوّن إلى Pinia و Vue Router والاختبارات و Nuxt مع Vue 3.5'),
  levels: LEVELS,
  units: [vu1, vu2, vu3, vu4, vu5, vu6, vu7, vu8].map(withVideos),
};

export default VUE;
