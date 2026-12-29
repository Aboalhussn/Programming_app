// All UI strings (EN + AR). Data text uses tx(obj) => obj[lang] ?? obj.en
const en = {
  appName: 'SkillForge',
  tagline: 'Learn. Practice. Level Up.',
  // auth
  welcome: 'Welcome to SkillForge',
  welcomeSub: 'Your path from beginner to pro in UI/UX and programming.',
  login: 'Log in',
  register: 'Create account',
  fullName: 'Full name',
  username: 'Username',
  password: 'Password',
  confirmPassword: 'Confirm password',
  haveAccount: 'Already have an account?',
  noAccount: 'New here?',
  switchAccount: 'Switch account',
  savedAccounts: 'Accounts on this device',
  useAnother: 'Use another account',
  errName: 'Please enter your name.',
  errUsername: 'Username: 3–20 letters, numbers or _ .',
  errUsernameTaken: 'That username is already taken on this device.',
  errPassword: 'Password must be at least 6 characters.',
  errConfirm: 'Passwords do not match.',
  errLogin: 'Wrong username or password.',
  localNote: 'Your account and progress are saved only on this device.',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  // nav
  tabHome: 'Home',
  tabPaths: 'Paths',
  tabQuizzes: 'Quizzes',
  tabProgress: 'Progress',
  tabProfile: 'Profile',
  back: 'Back',
  // home
  hi: 'Hi, {name}',
  whatLearn: 'What do you want to learn?',
  chooseSub: 'Choose your path and start your journey today.',
  uiuxCardTitle: 'UI/UX Design',
  uiuxCardSub: 'Design better. Create amazing experiences.',
  progCardTitle: 'Programming',
  progCardSub: 'Code. Build. Innovate.',
  devopsCardTitle: 'DevOps',
  devopsCardSub: 'Ship. Scale. Automate.',
  chooseDevops: 'Pick a track. The numbers show the recommended learning order.',
  dailyGoal: 'Daily goal',
  xpOf: '{a}/{b} XP',
  streak: 'Streak',
  days: '{n} days',
  day1: '1 day',
  totalXp: 'Total XP',
  continueTitle: 'Continue where you left off',
  continueEmpty: 'Pick a path above to begin your first lesson.',
  continueBtn: 'Continue',
  keepGoing: 'Keep going!',
  goalDone: 'Daily goal reached. Great work!',
  journey: 'Your learning journey',
  seeAll: 'See all',
  reminderBanner: "You haven't reached today's goal yet — a quick lesson keeps your streak alive.",
  dismiss: 'Dismiss',
  // paths
  pathsTitle: 'Learning paths',
  pathsSub: 'Design and code, beginner to pro.',
  fromBeginnerPro: 'From Beginner to Pro',
  unitsCount: '{n} units',
  lessonsCount: '{n} lessons',
  start: 'Start',
  review: 'Review',
  locked: 'Locked',
  completed: 'Completed',
  current: 'Current',
  unitLockedMsg: 'Pass the previous unit quiz (70%+) to unlock this unit.',
  levelUnit: 'Unit {n}',
  summit: 'Summit reached!',
  summitSub: 'You finished every unit on this path.',
  // languages
  programming: 'Programming',
  chooseLang: 'Choose the language you want to learn',
  soon: 'Soon',
  continue: 'Continue',
  comingSoon: 'Coming soon',
  // unit
  tabPath: 'Path',
  tabProjects: 'Projects',
  tabLessons: 'Lessons',
  tabVideos: 'Videos',
  tabQuiz: 'Quiz',
  tabChallenge: 'Challenge',
  minutes: '{n} min',
  noVideos: 'Videos for this unit are on their way.',
  qCount: '{n} questions',
  quizIntro: '{n} questions · pass with 70% to unlock the next unit',
  bestScore: 'Best score: {n}%',
  startQuiz: 'Start quiz',
  retakeQuiz: 'Retake quiz',
  challengeDone: 'Submitted',
  // lesson
  lessonOf: 'Lesson {a} of {b}',
  example: 'Real-world example',
  code: 'Code',
  copy: 'Copy',
  copied: 'Copied',
  sources: 'Sources',
  markComplete: 'Mark complete +10 XP',
  completedLesson: 'Completed',
  nextLesson: 'Next lesson',
  nextPoint: 'Next',
  allPoints: 'Show all',
  keyPoint: 'Key point {n}',
  // quiz
  question: 'Question {a} of {b}',
  check: 'Check',
  correct: 'Correct!',
  wrong: 'Not quite',
  correctAnswer: 'Correct answer: {a}',
  next: 'Continue',
  true: 'True',
  false: 'False',
  tapLine: 'Tap the line that contains the bug.',
  dragHint: 'Drag the handles (or use the arrows) to put them in order.',
  moveUp: 'Move up',
  moveDown: 'Move down',
  chooseWord: 'Choose the missing part',
  pressBackAgain: 'Press back again to exit',
  quitQuiz: 'Quit quiz?',
  quitQuizMsg: 'Your answers in this attempt will be lost.',
  quit: 'Quit',
  keepPlaying: 'Keep going',
  results: 'Results',
  passed: 'Unit passed!',
  perfect: 'Perfect score!',
  notPassed: 'Almost there',
  notPassedMsg: 'Score 70% or more to unlock the next unit.',
  scoreLine: '{a} of {b} correct',
  xpEarned: '+{n} XP',
  retry: 'Try again',
  done: 'Done',
  nextUnit: 'Next unit',
  backToUnit: 'Back to unit',
  dailyMix: 'Daily mix',
  dailyMixSub: '8 random questions from units you completed',
  reviewMistakes: 'Review mistakes',
  reviewMistakesSub: 'To fix: {n}',
  noMistakes: 'No mistakes to review. Nice!',
  needCompleted: 'Pass a unit quiz first to unlock the daily mix.',
  quizzesTitle: 'Quizzes',
  quizzesSub: 'Practice makes progress.',
  unitQuizzes: 'Unit quizzes',
  noUnlocked: 'No quizzes unlocked yet.',
  // challenge
  designChallenge: 'Design challenge',
  codeChallenge: 'Mini project',
  brief: 'Brief',
  uploadImage: 'Upload your work',
  uploadHint: 'PNG or JPG screenshot of your design or app',
  changeImage: 'Change image',
  checklist: 'Self-review checklist',
  checklistHint: 'Tick every item to submit.',
  submit: 'Submit',
  submitted: 'Submitted to your gallery!',
  needImage: 'Add an image of your work first.',
  processing: 'Processing image…',
  // progress
  progressTitle: 'Progress',
  progressSub: 'Every day counts.',
  xpWeek: 'XP — last 7 days',
  streakCalendar: 'Streak calendar',
  badges: 'Badges',
  perTrack: 'Path progress',
  lessonsDone: 'Lessons',
  quizzesPassed: 'Quizzes passed',
  designs: 'Designs',
  longestStreak: 'Best streak',
  // badges
  b_first_lesson: 'First step',
  b_first_lesson_d: 'Complete your first lesson',
  b_quiz_pass: 'Quiz whiz',
  b_quiz_pass_d: 'Pass a unit quiz',
  b_perfect: 'Flawless',
  b_perfect_d: 'Get 100% on a quiz',
  b_streak3: 'On fire',
  b_streak3_d: 'Reach a 3-day streak',
  b_streak7: 'Unstoppable',
  b_streak7_d: 'Reach a 7-day streak',
  b_xp100: 'Rising star',
  b_xp100_d: 'Earn 100 XP',
  b_xp500: 'Powerhouse',
  b_xp500_d: 'Earn 500 XP',
  b_designer: 'Maker',
  b_designer_d: 'Submit your first challenge',
  b_level: 'Level up',
  b_level_d: 'Finish a whole level',
  b_summit: 'Summit',
  b_summit_d: 'Finish a full path',
  // profile
  profile: 'Profile',
  editProfile: 'Edit profile',
  changePhoto: 'Change photo',
  uploadPhoto: 'Upload photo',
  pickAvatar: 'Or pick an avatar',
  save: 'Save',
  cancel: 'Cancel',
  gallery: 'My designs',
  galleryEmpty: 'Submitted challenges will appear here.',
  settings: 'Settings',
  memberSince: 'Member since {d}',
  deleteImage: 'Delete',
  deleteDesignQ: 'Delete this design?',
  deleteDesignMsg: 'It will be removed from your gallery.',
  // settings
  language: 'Language',
  theme: 'Theme',
  light: 'Light',
  dark: 'Dark',
  system: 'System',
  reminder: 'Daily reminder',
  reminderSub: 'A gentle nudge to keep your streak',
  reminderTime: 'Reminder time',
  notifBlocked: 'Notifications are blocked — you will see an in-app reminder instead.',
  notifTitle: 'Time to practice',
  notifBody: 'A 5-minute lesson keeps your SkillForge streak going.',
  goal: 'Daily goal',
  goalSub: 'XP per day',
  sounds: 'Sounds',
  volume: 'Volume',
  haptics: 'Haptics',
  account: 'Account',
  resetProgress: 'Reset progress',
  resetQ: 'Reset all progress?',
  resetMsg: 'XP, streak, completed lessons, quiz scores and your gallery will be deleted. This cannot be undone.',
  reset: 'Reset',
  logout: 'Log out',
  logoutQ: 'Log out?',
  logoutMsg: 'Your progress stays saved on this device.',
  about: 'About',
  version: 'Version {v}',
  progressReset: 'Progress reset.',
  saved: 'Saved',
  preferences: 'Preferences',
  learning: 'Learning',
  openYoutube: 'Open on YouTube',
  videoError: 'This video can’t be played here. Open it on YouTube instead.',
  playVideo: 'Play video: {t}',
  close: 'Close',
  offline: 'You are offline — saved lessons still work.',
};

const ar = {
  appName: 'SkillForge',
  tagline: 'تعلّم. تدرّب. تطوّر.',
  welcome: 'أهلًا بك في SkillForge',
  welcomeSub: 'طريقك من مبتدئ إلى محترف في UI/UX والبرمجة.',
  login: 'تسجيل الدخول',
  register: 'إنشاء حساب',
  fullName: 'الاسم الكامل',
  username: 'اسم المستخدم',
  password: 'كلمة المرور',
  confirmPassword: 'تأكيد كلمة المرور',
  haveAccount: 'لديك حساب؟',
  noAccount: 'جديد هنا؟',
  switchAccount: 'تبديل الحساب',
  savedAccounts: 'الحسابات على هذا الجهاز',
  useAnother: 'استخدام حساب آخر',
  errName: 'من فضلك اكتب اسمك.',
  errUsername: 'اسم المستخدم: 3–20 حرفًا إنجليزيًا أو أرقامًا أو _ .',
  errUsernameTaken: 'اسم المستخدم مستخدم مسبقًا على هذا الجهاز.',
  errPassword: 'كلمة المرور 6 أحرف على الأقل.',
  errConfirm: 'كلمتا المرور غير متطابقتين.',
  errLogin: 'اسم المستخدم أو كلمة المرور غير صحيحة.',
  localNote: 'حسابك وتقدّمك محفوظان على هذا الجهاز فقط.',
  showPassword: 'إظهار كلمة المرور',
  hidePassword: 'إخفاء كلمة المرور',
  tabHome: 'الرئيسية',
  tabPaths: 'المسارات',
  tabQuizzes: 'الاختبارات',
  tabProgress: 'التقدّم',
  tabProfile: 'حسابي',
  back: 'رجوع',
  hi: 'مرحبًا، {name}',
  whatLearn: 'ماذا تريد أن تتعلّم؟',
  chooseSub: 'اختر مسارك وابدأ رحلتك اليوم.',
  uiuxCardTitle: 'تصميم UI/UX',
  uiuxCardSub: 'صمّم أفضل. اصنع تجارب مذهلة.',
  progCardTitle: 'البرمجة',
  progCardSub: 'اكتب. ابنِ. ابتكر.',
  devopsCardTitle: 'DevOps',
  devopsCardSub: 'انشر. وسّع. أتمت.',
  chooseDevops: 'اختر المسار. الأرقام تبيّن الترتيب المقترح للتعلّم.',
  dailyGoal: 'الهدف اليومي',
  xpOf: '{a}/{b} نقطة',
  streak: 'السلسلة',
  days: '{n} أيام',
  day1: 'يوم واحد',
  totalXp: 'مجموع النقاط',
  continueTitle: 'تابع من حيث توقفت',
  continueEmpty: 'اختر مسارًا بالأعلى لتبدأ أول درس.',
  continueBtn: 'تابِع',
  keepGoing: 'استمر!',
  goalDone: 'حققت هدف اليوم. عمل رائع!',
  journey: 'رحلتك التعليمية',
  seeAll: 'عرض الكل',
  reminderBanner: 'لم تحقق هدف اليوم بعد — درس سريع يحافظ على سلسلتك.',
  dismiss: 'إغلاق',
  pathsTitle: 'مسارات التعلّم',
  pathsSub: 'التصميم والبرمجة، من مبتدئ إلى محترف.',
  fromBeginnerPro: 'من مبتدئ إلى محترف',
  unitsCount: '{n} وحدات',
  lessonsCount: '{n} دروس',
  start: 'ابدأ',
  review: 'مراجعة',
  locked: 'مقفلة',
  completed: 'مكتملة',
  current: 'الحالية',
  unitLockedMsg: 'اجتز اختبار الوحدة السابقة (70% فأكثر) لفتح هذه الوحدة.',
  levelUnit: 'الوحدة {n}',
  summit: 'وصلت إلى القمة!',
  summitSub: 'أنهيت كل وحدات هذا المسار.',
  programming: 'البرمجة',
  chooseLang: 'اختر اللغة التي تريد تعلّمها',
  soon: 'قريبًا',
  continue: 'متابعة',
  comingSoon: 'قريبًا',
  tabPath: 'المسار',
  tabProjects: 'المشاريع',
  tabLessons: 'الدروس',
  tabVideos: 'الفيديوهات',
  tabQuiz: 'الاختبار',
  tabChallenge: 'التحدي',
  minutes: '{n} د',
  noVideos: 'فيديوهات هذه الوحدة في الطريق.',
  qCount: '{n} أسئلة',
  quizIntro: '{n} أسئلة · انجح بنسبة 70% لفتح الوحدة التالية',
  bestScore: 'أفضل نتيجة: {n}%',
  startQuiz: 'ابدأ الاختبار',
  retakeQuiz: 'أعد الاختبار',
  challengeDone: 'تم التسليم',
  lessonOf: 'الدرس {a} من {b}',
  example: 'مثال من الواقع',
  code: 'الكود',
  copy: 'نسخ',
  copied: 'تم النسخ',
  sources: 'المصادر',
  markComplete: 'أكملت الدرس +10 نقاط',
  completedLesson: 'مكتمل',
  nextLesson: 'الدرس التالي',
  nextPoint: 'التالي',
  allPoints: 'عرض الكل',
  keyPoint: 'النقطة {n}',
  question: 'السؤال {a} من {b}',
  check: 'تحقّق',
  correct: 'إجابة صحيحة!',
  wrong: 'ليس تمامًا',
  correctAnswer: 'الإجابة الصحيحة: {a}',
  next: 'متابعة',
  true: 'صح',
  false: 'خطأ',
  tapLine: 'اضغط على السطر الذي فيه الخطأ.',
  dragHint: 'اسحب من المقبض (أو استخدم الأسهم) لترتيبها.',
  moveUp: 'تحريك للأعلى',
  moveDown: 'تحريك للأسفل',
  chooseWord: 'اختر الجزء الناقص',
  pressBackAgain: 'اضغط رجوع مرة ثانية للخروج',
  quitQuiz: 'الخروج من الاختبار؟',
  quitQuizMsg: 'ستضيع إجاباتك في هذه المحاولة.',
  quit: 'خروج',
  keepPlaying: 'أكمل',
  results: 'النتيجة',
  passed: 'اجتزت الوحدة!',
  perfect: 'علامة كاملة!',
  notPassed: 'اقتربت',
  notPassedMsg: 'احصل على 70% أو أكثر لفتح الوحدة التالية.',
  scoreLine: '{a} من {b} صحيحة',
  xpEarned: '+{n} نقطة',
  retry: 'حاول مجددًا',
  done: 'تم',
  nextUnit: 'الوحدة التالية',
  backToUnit: 'العودة للوحدة',
  dailyMix: 'مزيج اليوم',
  dailyMixSub: '8 أسئلة عشوائية من الوحدات التي أكملتها',
  reviewMistakes: 'راجع أخطاءك',
  reviewMistakesSub: 'للتصحيح: {n}',
  noMistakes: 'لا توجد أخطاء للمراجعة. رائع!',
  needCompleted: 'اجتز اختبار وحدة أولًا لفتح مزيج اليوم.',
  quizzesTitle: 'الاختبارات',
  quizzesSub: 'التمرين يصنع التقدّم.',
  unitQuizzes: 'اختبارات الوحدات',
  noUnlocked: 'لا توجد اختبارات مفتوحة بعد.',
  designChallenge: 'تحدي التصميم',
  codeChallenge: 'مشروع صغير',
  brief: 'المطلوب',
  uploadImage: 'ارفع عملك',
  uploadHint: 'صورة PNG أو JPG لتصميمك أو تطبيقك',
  changeImage: 'تغيير الصورة',
  checklist: 'قائمة المراجعة الذاتية',
  checklistHint: 'أشّر على كل البنود لتتمكن من التسليم.',
  submit: 'تسليم',
  submitted: 'أُضيف إلى معرضك!',
  needImage: 'أضف صورة لعملك أولًا.',
  processing: 'جارٍ تجهيز الصورة…',
  progressTitle: 'التقدّم',
  progressSub: 'كل يوم يُحسب.',
  xpWeek: 'النقاط — آخر 7 أيام',
  streakCalendar: 'تقويم السلسلة',
  badges: 'الأوسمة',
  perTrack: 'تقدّم المسارات',
  lessonsDone: 'الدروس',
  quizzesPassed: 'اختبارات ناجحة',
  designs: 'التصاميم',
  longestStreak: 'أطول سلسلة',
  b_first_lesson: 'الخطوة الأولى',
  b_first_lesson_d: 'أكمل أول درس',
  b_quiz_pass: 'بطل الاختبارات',
  b_quiz_pass_d: 'اجتز اختبار وحدة',
  b_perfect: 'بلا أخطاء',
  b_perfect_d: 'احصل على 100% في اختبار',
  b_streak3: 'متحمّس',
  b_streak3_d: 'سلسلة 3 أيام',
  b_streak7: 'لا يتوقف',
  b_streak7_d: 'سلسلة 7 أيام',
  b_xp100: 'نجم صاعد',
  b_xp100_d: 'اجمع 100 نقطة',
  b_xp500: 'طاقة هائلة',
  b_xp500_d: 'اجمع 500 نقطة',
  b_designer: 'صانع',
  b_designer_d: 'سلّم أول تحدٍّ',
  b_level: 'ارتقاء',
  b_level_d: 'أنهِ مستوى كاملًا',
  b_summit: 'القمة',
  b_summit_d: 'أنهِ مسارًا كاملًا',
  profile: 'حسابي',
  editProfile: 'تعديل الحساب',
  changePhoto: 'تغيير الصورة',
  uploadPhoto: 'رفع صورة',
  pickAvatar: 'أو اختر صورة رمزية',
  save: 'حفظ',
  cancel: 'إلغاء',
  gallery: 'تصاميمي',
  galleryEmpty: 'ستظهر التحديات التي تسلّمها هنا.',
  settings: 'الإعدادات',
  memberSince: 'عضو منذ {d}',
  deleteImage: 'حذف',
  deleteDesignQ: 'حذف هذا التصميم؟',
  deleteDesignMsg: 'سيُزال من معرضك.',
  language: 'اللغة',
  theme: 'المظهر',
  light: 'فاتح',
  dark: 'داكن',
  system: 'النظام',
  reminder: 'تذكير يومي',
  reminderSub: 'تنبيه لطيف للحفاظ على سلسلتك',
  reminderTime: 'وقت التذكير',
  notifBlocked: 'الإشعارات محظورة — سيظهر لك تذكير داخل التطبيق بدلًا منها.',
  notifTitle: 'حان وقت التمرين',
  notifBody: 'درس من 5 دقائق يحافظ على سلسلتك في SkillForge.',
  goal: 'الهدف اليومي',
  goalSub: 'نقاط في اليوم',
  sounds: 'الأصوات',
  volume: 'مستوى الصوت',
  haptics: 'الاهتزاز',
  account: 'الحساب',
  resetProgress: 'إعادة ضبط التقدّم',
  resetQ: 'إعادة ضبط كل التقدّم؟',
  resetMsg: 'ستُحذف النقاط والسلسلة والدروس المكتملة ونتائج الاختبارات ومعرضك. لا يمكن التراجع.',
  reset: 'إعادة ضبط',
  logout: 'تسجيل الخروج',
  logoutQ: 'تسجيل الخروج؟',
  logoutMsg: 'يبقى تقدّمك محفوظًا على هذا الجهاز.',
  about: 'حول التطبيق',
  version: 'الإصدار {v}',
  progressReset: 'تمت إعادة ضبط التقدّم.',
  saved: 'تم الحفظ',
  preferences: 'التفضيلات',
  learning: 'التعلّم',
  openYoutube: 'افتح على يوتيوب',
  videoError: 'لا يمكن تشغيل هذا الفيديو هنا. افتحه على يوتيوب.',
  playVideo: 'تشغيل الفيديو: {t}',
  close: 'إغلاق',
  offline: 'أنت غير متصل — الدروس المحفوظة ما زالت تعمل.',
};

export const STRINGS = { en, ar };

// In Arabic (RTL) text, "C#" renders as "#C" and ".NET" as "NET." because '#' and '.' are
// direction-neutral. A left-to-right mark (U+200E, invisible) pins them to the Latin word.
const LRM = '\u200E';
const fixOne = (s) =>
  typeof s === 'string' && (s.includes('#') || s.includes('.NET'))
    ? s.replace(/([A-Za-z])#(?!\u200E)/g, '$1#' + LRM).replace(/(^|[^\w\u200E.])\.NET/g, '$1' + LRM + '.NET')
    : s;
// Code fragments inside Arabic sentences (exit(), list(range(2, 10, 3)), *args, @property, -7 // 2, .py,
// ?q=python …) get their neutral characters (brackets, operators, dots) pulled into the RTL flow, so
// "list(range(2, 10, 3))" shows as "((list(range(2, 10, 3". Each Latin/code run is wrapped in a
// left-to-right isolate (LRI … PDI, invisible). Sentence punctuation and brackets that belong to the
// surrounding Arabic text stay outside the isolate.
const LRI = '⁦';
const PDI = '⁩';
// Arabic/Hebrew letters, RLM and the arrows Arabic text uses as RTL separators (a ← b) end a run
const RTL_CH = '֐-ࣿיִ-﷿ﹰ-﻿‏←→';
const HAS_RTL = /[֐-ࣿיִ-﷿ﹰ-﻿]/;
const LATIN_RUN = new RegExp('[^' + RTL_CH + '⁦-⁩]+', 'g');
const OPEN = { '(': ')', '[': ']', '{': '}' };
const CLOSE = { ')': '(', ']': '[', '}': '{' };
function wrapPiece(piece) {
  let [, pre, core, post] = piece.match(/^(\s*)([\s\S]*?)(\s*)$/);
  for (let guard = 0; guard < 12 && core; guard++) {
    let m;
    if ((m = core.match(/^(?:[.,;:!?]+|[—–-])(?:\s+|$)/))) {
      pre += m[0]; core = core.slice(m[0].length); // ": setCount(...)", ". SELECT" — prose punctuation
    } else if ((m = core.match(/(?:\s+[—–-]|[.,!?‎])$/)) && !/\.\.\.$/.test(core)) {
      post = m[0] + post; core = core.slice(0, -m[0].length); // sentence end / dash after the run (';' stays: Arabic prose uses '؛', so a Latin ';' is code)
    } else if (core.endsWith(':') && !/^(?:if|elif|else|for|while|def|class|with|try|except|finally|case|match|async)\b.*[\s(]/.test(core)) {
      post = ':' + post; core = core.slice(0, -1); // "SQL:", "(Hick):" — prose colon (keep it on Python headers like "def f():")
    } else if (core[0] === '"' && (core.split('"').length - 1) % 2) {
      pre += '"'; core = core.slice(1);
    } else if (core.endsWith('"') && (core.split('"').length - 1) % 2) {
      post = '"' + post; core = core.slice(0, -1);
    } else break;
    const ws = core.match(/^(\s*)([\s\S]*?)(\s*)$/);
    pre += ws[1]; core = ws[2]; post = ws[3] + post;
  }
  // plain words / numbers are already fine; a stray quote means we can't tell what belongs together
  if (!/[A-Za-z0-9]/.test(core) || /^[A-Za-z0-9]+(?: [A-Za-z0-9]+)*$/.test(core) || (core.split('"').length - 1) % 2) return pre + core + post;
  return pre + LRI + core + PDI + post;
}
// Operator-only runs between Arabic words ("~/", "??=", "?.", "<=", "=>", "/* */") have no letters, but in
// RTL their characters are reordered and < > mirrored ("~/" shows as "/~"). Each operator token is isolated
// on its own (prose punctuation after it stays outside), so a list like "== != <=" keeps the RTL reading order.
const OP_TOKEN = /[~=<>&|^*\/+%!?.:-]*[~=<>&|^*\/+%][~=<>&|^*\/+%!?.:-]*|\?\./g;
const isolateOps = (seg) =>
  seg.replace(OP_TOKEN, (tok) => {
    if (tok === '?.') return LRI + tok + PDI;
    const m = tok.match(/^(.*[~=<>&|^*\/+%])([.,;:]*)$/);
    return m ? LRI + m[1] + PDI + m[2] : tok;
  });
function isolateRun(seg) {
  if (/_{3,}/.test(seg)) return seg;
  if (!/[A-Za-z0-9]/.test(seg)) return isolateOps(seg);
  // brackets without a partner inside the run belong to the surrounding Arabic, e.g. "(indentation، …)":
  // keep them outside and isolate the pieces between them
  const stack = [];
  const lone = new Set();
  [...seg].forEach((c, i) => {
    if (OPEN[c]) stack.push(i);
    else if (CLOSE[c]) {
      if (stack.length && seg[stack[stack.length - 1]] === CLOSE[c]) stack.pop();
      else lone.add(i);
    }
  });
  stack.forEach((i) => lone.add(i));
  let out = '';
  let buf = '';
  [...seg].forEach((c, i) => {
    if (lone.has(i)) {
      out += wrapPiece(buf) + c;
      buf = '';
    } else buf += c;
  });
  return out + wrapPiece(buf);
}
const isolateCode = (s) => (typeof s === 'string' && HAS_RTL.test(s) ? s.replace(LATIN_RUN, isolateRun) : s);
const fixAr = (s) => isolateCode(fixOne(s));
const bidiFix = (v) => (Array.isArray(v) ? v.map(fixAr) : fixAr(v));
export const _bidiTest = fixAr; // used by scripts/tests only

export function makeT(lang) {
  const dict = STRINGS[lang] || en;
  const t = (key, vars) => {
    let s = dict[key] ?? en[key] ?? key;
    if (vars) for (const k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  };
  // data text helper: strings/arrays pass through, {en,ar} picks language
  t.x = (v) => {
    if (v == null) return '';
    if (typeof v === 'string' || Array.isArray(v) || typeof v === 'number') return v;
    if (typeof v === 'object') return lang === 'ar' && v.ar != null ? bidiFix(v.ar) : v[lang] ?? v.en ?? '';
    return v;
  };
  t.lang = lang;
  t.dir = lang === 'ar' ? 'rtl' : 'ltr';
  t.num = (n) => new Intl.NumberFormat(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-US').format(n);
  return t;
}
