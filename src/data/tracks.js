// SkillForge — learning tracks and programming languages.
// LANGUAGES: { id, name (string), nameAr?, status: 'active'|'soon', color, icon (lucide-react), desc: {en, ar} }
import { UIUX } from './uiux.js';
import { REACT } from './react.js';
import { JSTS } from './jsts.js';
import { CSHARP } from './csharp.js';
import { PYTHON } from './python.js';
import { SQL } from './sql.js';
import { VUE } from './vue.js';
import { FLUTTER } from './flutter.js';
import { DOCKER } from './docker.js';
import { OPENSHIFT } from './openshift.js';
import { KUBERNETES } from './kubernetes.js';
import { LINUX } from './linux.js';

// Active languages first (selectable), then the "Soon" ones.
export const LANGUAGES = [
  { id: 'react', name: 'React', status: 'active', color: '#61DAFB', icon: 'Atom',
    desc: { en: 'Components, hooks, React 19 and Next.js', ar: 'المكونات والخطافات و React 19 و Next.js' } },
  { id: 'jsts', name: 'JavaScript + TypeScript', status: 'active', color: '#3178C6', icon: 'Braces',
    desc: { en: 'Modern JavaScript and type-safe TypeScript', ar: 'JavaScript الحديثة و TypeScript الآمنة الأنواع' } },
  { id: 'csharp', name: 'C# / ASP.NET', status: 'active', color: '#512BD4', icon: 'Hash',
    desc: { en: 'C#, .NET and ASP.NET Core web APIs', ar: 'لغة C# و .NET وواجهات ASP.NET Core' } },
  { id: 'python', name: 'Python', nameAr: 'بايثون', status: 'active', color: '#3776AB', icon: 'Terminal',
    desc: { en: 'Python basics, Flask and automation', ar: 'أساسيات بايثون و Flask والأتمتة' } },
  { id: 'flutter', name: 'Flutter (Dart)', status: 'active', color: '#02569B', icon: 'Feather',
    desc: { en: 'Cross-platform mobile apps with Dart', ar: 'تطبيقات هاتف متعددة المنصات بلغة Dart' } },
  { id: 'vue', name: 'Vue.js', status: 'active', color: '#42B883', icon: 'Triangle',
    desc: { en: 'Vue 3, Composition API and Nuxt', ar: 'Vue 3 وواجهة Composition API و Nuxt' } },
  { id: 'sql', name: 'SQL', status: 'active', color: '#F29111', icon: 'Database',
    desc: { en: 'Queries, joins, indexes and database design', ar: 'الاستعلامات والربط والفهارس وتصميم قواعد البيانات' } },
];
// DevOps section (third section next to Design and Programming), in the recommended learning order.
// status flips to 'active' once the track's data file is wired into TRACKS below.
export const DEVOPS = [
  { id: 'linux', name: 'Linux & RHCSA', status: 'active', color: '#EE0000', icon: 'Terminal',
    desc: { en: 'The Linux command line up to RHCSA level', ar: 'سطر أوامر Linux حتى مستوى شهادة RHCSA' } },
  { id: 'docker', name: 'Docker', status: 'active', color: '#2496ED', icon: 'Boxes',
    desc: { en: 'Containers, images, Compose and CI', ar: 'الحاويات والصور و Compose والتكامل المستمر' } },
  { id: 'kubernetes', name: 'Kubernetes', status: 'active', color: '#326CE5', icon: 'Network',
    desc: { en: 'Orchestrating containers at scale', ar: 'إدارة الحاويات على نطاق واسع' } },
  { id: 'openshift', name: 'OpenShift', status: 'active', color: '#CC0000', icon: 'Server',
    desc: { en: "Red Hat's enterprise Kubernetes platform", ar: 'منصة Kubernetes للشركات من Red Hat' } },
];

// `name` stays a plain string (data contract); `nameAr` is set only where the Arabic name differs.
// Helper for UIs that want a localized name:
export const langName = (l, lang) => (lang === 'ar' && l.nameAr) || l.name;

export const TRACKS = { uiux: UIUX, react: REACT, jsts: JSTS, csharp: CSHARP, python: PYTHON, sql: SQL, vue: VUE, flutter: FLUTTER, docker: DOCKER, openshift: OPENSHIFT, kubernetes: KUBERNETES, linux: LINUX };

export { UIUX, REACT, JSTS, CSHARP, PYTHON, SQL, VUE, FLUTTER, DOCKER, OPENSHIFT, KUBERNETES, LINUX };
