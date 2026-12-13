# SkillForge — Learn. Practice. Level Up.

**SkillForge** is a Duolingo-style learning app for **UI/UX design** and **programming** (React, JavaScript + TypeScript, C#, Python, Flutter, Vue, SQL), in **English and Arabic** (full RTL). It runs as a PWA and as an Android APK (Capacitor).

**SkillForge** تطبيق تعليمي بأسلوب Duolingo لتعلّم **تصميم UI/UX** و**البرمجة** (React و JS + TS و C# و Python و Flutter و Vue و SQL) باللغتين **العربية والإنجليزية** (مع دعم كامل للاتجاه من اليمين لليسار). يعمل كتطبيق ويب PWA وكتطبيق أندرويد APK عبر Capacitor.

---

## What's inside / ماذا يحتوي

| English | العربية |
|---|---|
| UI/UX path: 12 units, Beginner → Pro | مسار UI/UX: 12 وحدة من مبتدئ إلى محترف |
| 7 programming paths, 8 units each, Beginner → Pro: React, JavaScript + TypeScript, C# / ASP.NET, Python, Flutter (Dart), Vue.js, SQL | 7 مسارات برمجة، 8 وحدات لكل منها من مبتدئ إلى محترف: React و JavaScript + TypeScript و C# / ASP.NET و Python و Flutter (Dart) و Vue.js و SQL |
| Each unit: lessons, 1–3 YouTube videos, a quiz, and a challenge | كل وحدة: دروس، 1–3 فيديوهات يوتيوب، اختبار، وتحدٍّ |
| 5 quiz types: multiple choice, true/false, fill-in, drag-to-order, find-the-bug | 5 أنواع أسئلة: اختيار من متعدد، صح/خطأ، أكمل الفراغ، رتّب بالسحب، اكتشف الخطأ |
| XP, daily goal, streak, badges, daily mix, review mistakes | نقاط XP، هدف يومي، سلسلة أيام، أوسمة، مزيج يومي، مراجعة الأخطاء |
| Clean path list per level (Path · Projects · Quizzes), flat 2D illustrations on a white background | قائمة مسار واضحة لكل مستوى (المسار · المشاريع · الاختبارات) ورسومات ثنائية الأبعاد على خلفية بيضاء |
| Local accounts (SHA-256 + salt), everything stored on the device | حسابات محلية (SHA-256 مع ملح)، وكل البيانات محفوظة على الجهاز |
| Settings: language, theme (light/dark/system), daily reminder, daily goal, sounds, haptics, reset, logout | الإعدادات: اللغة، المظهر، التذكير اليومي، الهدف اليومي، الأصوات، الاهتزاز، إعادة الضبط، تسجيل الخروج |

---

## Run locally / التشغيل محليًا

Requirements: Node.js 20+.  المتطلبات: Node.js 20 أو أحدث.

```bash
npm install
npm run dev          # development server → http://localhost:5173
npm run build        # production PWA → dist/
npm run preview      # serve dist/ locally
npm run build:single # one self-contained HTML file → dist-single/index.html
npm run icons        # regenerate all icons (PWA, Android resources/) from public/icon.svg
npm run verify:videos # check every YouTube video still exists (needs internet)
```

- `dist/` is the installable PWA (manifest + service worker) and the web folder used by Capacitor.
- `dist-single/index.html` is a single file with everything inlined (no service worker) — handy for previews.

- مجلد `dist/` هو نسخة PWA القابلة للتثبيت، وهو نفسه الذي يستخدمه Capacitor لبناء تطبيق أندرويد.
- الملف `dist-single/index.html` ملف واحد يحتوي كل شيء — مناسب للمعاينة.

---

## Build the Android APK with GitHub Actions / بناء APK عبر GitHub Actions

No Android SDK is needed on your computer — GitHub builds the APK for you.

1. Push this project to a GitHub repository (branch `main`).
2. Open the repo → **Actions** tab → **Android APK** workflow. It runs automatically on every push to `main` (or press **Run workflow**).
3. When it finishes (green check), open the run and download the **SkillForge-debug-apk** artifact (a zip containing `SkillForge-debug.apk`).
4. Copy the APK to your phone and install it (allow "Install unknown apps" if Android asks).
5. Optional: push a tag like `v1.0.0` (`git tag v1.0.0 && git push --tags`) and the APK is also attached to a GitHub **Release**.

لا تحتاج Android SDK على جهازك — GitHub يبني الـ APK بدلًا عنك:

1. ارفع المشروع إلى مستودع GitHub على الفرع `main`.
2. افتح تبويب **Actions** ثم سير العمل **Android APK** (يعمل تلقائيًا مع كل push، أو اضغط **Run workflow**).
3. بعد انتهائه بنجاح افتح التشغيل ونزّل الملف **SkillForge-debug-apk** (ملف zip بداخله `SkillForge-debug.apk`).
4. انقل الملف إلى هاتفك وثبّته (اسمح بتثبيت التطبيقات من مصادر غير معروفة إن طُلب منك).
5. اختياري: ادفع وسمًا مثل `v1.0.0` وسيُرفق الـ APK أيضًا في صفحة **Releases**.

A second workflow, **Verify YouTube videos**, runs every Monday and fails if any lesson video disappears.
يوجد سير عمل ثانٍ **Verify YouTube videos** يعمل كل يوم اثنين ويفشل إذا حُذف أي فيديو.

App id: `com.mrhabzbz.skillforge` · `capacitor.config.json` → `webDir: dist`.

---

## Project structure / هيكل المشروع

```
├─ index.html                 # fonts (Plus Jakarta Sans for English, Baloo Bhaijaan 2 for Arabic), manifest
├─ vite.config.js             # normal build + `--mode single` (vite-plugin-singlefile)
├─ capacitor.config.json      # Android app config
├─ public/                    # icon.svg (master app icon), manifest.webmanifest, sw.js, icons/, fonts/BalooBhaijaan2.ttf (bundled Arabic font, works offline in the APK)
├─ resources/                 # Android icon + splash PNGs (used by @capacitor/assets in CI)
├─ scripts/
│  ├─ gen-icons.mjs           # draws the logo as SVG → PNG icons (sharp)
│  └─ verify-videos.mjs       # weekly YouTube video check
├─ .github/workflows/
│  ├─ android.yml             # builds the APK
│  └─ verify-videos.yml       # weekly video check
└─ src/
   ├─ main.jsx, App.jsx       # app shell, stack router, reminder logic
   ├─ store.jsx               # accounts, progress, XP, streak, settings (localStorage)
   ├─ i18n.js                 # every UI string in English + Arabic
   ├─ styles.css              # design tokens (light/dark), glass/clay UI
   ├─ lib/                    # storage, IndexedDB images, crypto, sound, haptics, reminder, tracks helpers
   ├─ components/             # BottomBar, Nav (router), Overlay (dialogs/toasts), VideoCard, CodeBlock, Avatar, Illustrations (flat SVG + background shapes)…
   ├─ screens/                # Splash, Auth, Home, Paths, TrackPath, Languages, Unit, Lesson, Quiz, Challenge,
   │                          # Quizzes, Progress, Profile, Settings
   └─ data/                   # uiux.js, react.js, jsts.js, csharp.js, python.js, flutter.js, vue.js, sql.js, videos*.js,
                              # tracks.js (languages + tracks) + index.js (single import point)
```

## Progress rules / قواعد التقدّم

- Lesson completed → **+10 XP** · إكمال درس ← **+10 نقاط**
- Unit quiz ≥ 70% → **+30 XP** and unlocks the next unit (100% → +10 bonus) · اختبار الوحدة ≥ 70% ← **+30 نقطة** وفتح الوحدة التالية (100% ← +10 إضافية)
- Challenge submitted → **+challenge XP** (usually 50) · تسليم التحدي ← نقاط التحدي (غالبًا 50)
- Daily mix / review mistakes → **+2 XP** per correct answer · المزيج اليومي / مراجعة الأخطاء ← **+2 نقطة** لكل إجابة صحيحة
- Streak = consecutive local days with at least 1 XP · السلسلة = أيام متتالية (بتوقيت جهازك) فيها نقطة واحدة على الأقل
