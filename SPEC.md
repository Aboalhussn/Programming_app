# SkillForge — shared spec (read fully before working)

> **Direction update (supersedes parts of this spec):** the owner dropped 3D entirely. There is **no Three.js / react-three-fiber** in the app or its dependencies. The design is now a calm, simpler **2D** style: white background with soft decorative 2D shapes (blobs, rings, dots) behind content (never covering text or catching taps), flat 2D SVG illustrations, and the path screen is a clean **timeline list** (header card → tabs Path | Projects | Quizzes → level headers → unit cards marked completed / start / locked) instead of a winding stage map. Arabic UI font is now **Baloo Bhaijaan 2** (bundled in `public/fonts/`, Google Fonts fallback); English stays Plus Jakarta Sans. Scope has since grown: UI/UX plus **all 7 programming languages are active** (8 units each), in this order everywhere (3-column picker grid, Paths list): React, JavaScript + TypeScript, C# / ASP.NET · Python, Flutter (Dart), Vue.js · SQL (alone on the last row, centred). There are no "Soon" languages any more; the Paths "Coming soon" section only renders if a language without a track is added. Wherever the text below mentions Three.js, "soft 3D", a stage map, or IBM Plex Sans Arabic, follow this note instead.


Duolingo-style learning app with two sections: **UI/UX** and **Programming**.
Scope of v1: UI/UX full path (beginner → pro) + React full path (beginner → pro). Other languages appear as "Coming soon" tiles only:
C# / ASP.NET, Vue.js, Python, JavaScript + TypeScript, Flutter (Dart), SQL.

Repo root: /home/claude/programming_app (node_modules already installed: react 18, react-dom, three 0.170, @react-three/fiber 8, @react-three/drei 9, lucide-react, framer-motion; dev: vite 5, @vitejs/plugin-react, vite-plugin-singlefile).

## Owner decisions (from the user — do not change)
- Platform: React PWA (Vite) + Android APK via Capacitor (APK built by GitHub Actions, since no Android SDK here).
- Bilingual: English + Arabic (RTL). Language switch in Settings. All UI strings and all lesson/quiz text exist in both languages. Code stays LTR.
- Every launch the Home screen asks "What do you want to learn?" → UI/UX or Programming (like the reference image: blue/white, soft 3D, glassy cards).
- UI/UX → path of stages from beginner to pro: lessons, quizzes, and design challenges (app gives a design brief, user designs it, uploads an image + ticks a self-review checklist).
- Programming → language picker grid (React active, others "Soon") → React path with stages and quizzes.
- Each unit (group of topics) has 1–3 YouTube videos, **English only, from famous channels** (official Google / Grow with Google, Figma official, NN/g, Google Design, Vercel, freeCodeCamp, Programming with Mosh, Fireship, Web Dev Simplified, Traversy Media, Net Ninja, Kevin Powell, DesignCourse, Flux Academy, AJ&Smart, React official/React Conf). Videos must exist (verified).
- Content taken from official sources (react.dev, nextjs.org, m3.material.io, developer.apple.com/design, w3.org WCAG 2.2, nngroup.com, Google UX Design Certificate, help.figma.com). Nothing missing per topic.
- Gamification: XP + daily streak. The path map must look great: winding route with mountains, computers/laptops, clouds etc. rendered with **Three.js** (react-three-fiber). Shapes/illustrations in the app use Three.js.
- Bottom bar: Home • Paths • [Quizzes — featured raised center button] • Progress • Profile. Modern, premium, glassy floating bar, animated active indicator.
- Accounts: LOCAL account (name + username + password, hashed with SHA-256 + salt via SubtleCrypto), everything saved on device (localStorage; images in IndexedDB). Multiple accounts per device allowed; login/logout.
- Profile: photo/avatar + name + username; stats (XP, streak, lessons completed); progress per path; gallery of submitted designs.
- Settings: language AR/EN; theme light/dark/system; daily reminder (time picker; Notification API — real scheduled notifications come in APK via @capacitor/local-notifications, guarded so web works); daily goal (XP target 10/20/30/50); sounds on/off — sounds must be CALM and pleasant (soft WebAudio sine chimes, low volume, no harsh beeps); haptics on/off (navigator.vibrate, guarded). Also: logout, reset progress.
- Quiz question types: MCQ, fill-in (complete code/sentence with blank), drag-and-drop order, true/false, find-the-bug (pick the faulty line).
- Theme: blue + white like the reference image (soft clay/glass, rounded 20–28px, double soft shadows). Primary blue ~#1D5CF5 / #2563EB, deep ink #0B1B3F, background #EEF4FF, white cards, accent for streak warm orange #FF8A3D used sparingly, success green #16A34A. Dark mode: deep navy #070F24 bg, #0F1B3A cards, same blue brighter #4D86FF. Fonts: "Plus Jakarta Sans" (EN) + "IBM Plex Sans Arabic" (AR) from Google Fonts. No emoji as icons — lucide-react icons. Touch targets ≥44px, visible focus, contrast ≥4.5:1, prefers-reduced-motion respected.

## File ownership (agents must only write their own files)
- Video agent → `src/data/videos.js`, `scripts/verify-videos.mjs`, `VIDEOS.md`
- Content agent → `src/data/uiux.js`, `src/data/react.js`, `src/data/tracks.js`
- App agent → everything else (index.html, vite config, src/main.jsx, App, screens, components, three scenes, i18n, store, sound, styles, capacitor config, .github/workflows, README.md, .gitignore)

## Data contract (all agents follow exactly)

```js
// src/data/videos.js
export const VIDEOS = {
  ux1: [{ id: 'YouTubeID', title: 'Exact title', channel: 'Channel', minutes: 12 }],
  ...  // keys = unit ids below; 1–3 videos each, best first
};

// src/data/uiux.js  /  src/data/react.js
import { VIDEOS } from './videos.js';
export const UIUX = {   // REACT has same shape
  id: 'uiux', title: { en, ar }, subtitle: { en, ar },
  levels: [ { id: 'beginner', title: { en:'Beginner', ar:'مبتدئ' } }, intermediate, advanced, pro ],
  units: [
    {
      id: 'ux1', level: 'beginner',
      title: { en, ar }, desc: { en, ar },
      icon: 'Compass',            // lucide-react icon name
      videos: VIDEOS.ux1 || [],
      lessons: [
        { id: 'ux1-1', title: { en, ar }, minutes: 6,
          points: { en: ['...', ...], ar: ['...', ...] },   // 4–6 rich teaching points each, same count both langs
          example?: { en, ar },                              // optional short real-world example
          code?: { lang: 'jsx'|'css'|'text', src: '...' },   // optional
          sources: [ { label: 'react.dev — Your First Component', url: 'https://react.dev/learn/your-first-component' } ] }
      ],
      quiz: [  // 6–8 questions mixing ALL 5 types
        { type:'mcq',   q:{en,ar}, options:{en:[..],ar:[..]} | [..neutral..], answer: 1, why:{en,ar} },
        { type:'tf',    q:{en,ar}, answer: true, why:{en,ar} },
        { type:'fill',  q:{en,ar}, template: 'const [count, ___] = useState(0);' | {en,ar}, options:[..] | {en,ar}, answer: 0, why },
        { type:'order', q:{en,ar}, items: ['a','b','c'] | {en:[..],ar:[..]} /* CORRECT order; UI shuffles */, why },
        { type:'bug',   q:{en,ar}, lines: ['line1','line2',...] | {en:[..],ar:[..]}, answer: 2 /* faulty line index */, why },
      ],
      challenge: {            // UI/UX: design challenge; React: mini project
        kind: 'design' | 'code',
        brief: { en, ar },
        checklist: { en: [..], ar: [..] },   // 4–7 self-review items
        xp: 50 }
    }
  ]
};

// src/data/tracks.js
export const LANGUAGES = [ { id:'react', name:'React', status:'active', color:'#61DAFB', icon:'Atom' },
  { id:'csharp', name:'C# / ASP.NET', status:'soon', ... }, vue, python, jsts, flutter, sql ];
export { UIUX } from './uiux.js'; export { REACT } from './react.js';
```

### Unit ids
UI/UX (12): ux1 UX Foundations · ux2 Research & Empathy · ux3 Visual Design Basics (beginner) · ux4 Usability Heuristics & UX Laws · ux5 Wireframes & Lo-fi Prototypes · ux6 Figma Essentials (intermediate) · ux7 Platforms & UI Patterns (Material 3, Apple HIG, navigation, forms, RTL) · ux8 Accessibility (WCAG 2.2) · ux9 Usability Testing (advanced) · ux10 Design Systems · ux11 Interaction & Motion · ux12 Hi-fi, Handoff & Portfolio (pro)

React (8): re1 Setup & Describing the UI (components, JSX, props, conditional, lists, purity) · re2 Adding Interactivity (events, state, render/commit, snapshot, queueing, objects/arrays) (beginner) · re3 Managing State (reacting to input, structure, lifting, preserve/reset, reducer, context) · re4 Escape Hatches (refs, effects, you might not need an effect, effect lifecycle/useEffectEvent, custom hooks) (intermediate) · re5 Performance & React 19 (memo/useMemo/useCallback, React Compiler, lazy/Suspense, transitions, Actions/useActionState/useFormStatus/useOptimistic, use) · re6 TypeScript, Routing, Data & Testing (TS with React, React Router, TanStack Query, Vitest + React Testing Library) (advanced) · re7 Server Components & Next.js App Router (RSC, 'use client', app router files, server functions, caching/streaming) · re8 Production React (accessibility in React, folder structure/patterns, error boundaries, forms with validation, deploying) (pro)

## Progress rules (app agent implements)
- Units unlock sequentially per track; lesson read → +10 XP; quiz pass ≥70% → +30 XP and unlocks next unit (perfect → +10 bonus); challenge submitted → +challenge.xp.
- Streak = consecutive local days with ≥1 XP. Daily goal ring on Home.
- Quizzes tab: list unlocked unit quizzes per track, "Daily mix" (random 8 from completed units), "Review mistakes" (wrong answers saved).
