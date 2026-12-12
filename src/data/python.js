// SkillForge — Python learning path (beginner → pro)
// Modern Python 3 (3.12–3.14): basics, data structures, OOP, Pythonic idioms, Flask web apps and production tooling.
import { VIDEOS3 } from './videos3.js';

const t = (en, ar) => ({ en, ar });
const PY = (path, label) => ({ label: `Python Docs — ${label}`, url: `https://docs.python.org/3/${path}` });
const FLASK = (path, label) => ({ label: `Flask Docs — ${label}`, url: `https://flask.palletsprojects.com/en/stable/${path}` });
const PYTEST = (path, label) => ({ label: `pytest Docs — ${label}`, url: `https://docs.pytest.org/en/stable/${path}` });
const PKG = (path, label) => ({ label: `Python Packaging Guide — ${label}`, url: `https://packaging.python.org/en/latest/${path}` });
const UV = (path, label) => ({ label: `uv Docs — ${label}`, url: `https://docs.astral.sh/uv/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== py1 ============================== */
const py1 = {
  id: 'py1', level: 'beginner', icon: 'Terminal',
  title: t('Python Basics', 'أساسيات بايثون'),
  desc: t('What Python is, installing Python 3, the REPL and scripts, variables and dynamic typing, core types, operators, strings and f-strings, input/print and type conversion.',
    'ما هي بايثون، وتثبيت Python 3، والمفسّر التفاعلي (REPL) والسكربتات، والمتغيرات والأنواع الديناميكية، والأنواع الأساسية، والمعاملات، والنصوص وf-strings، والإدخال والطباعة وتحويل الأنواع.'),
  lessons: [
    {
      id: 'py1-1', minutes: 7, title: t('What Python is and how to run it', 'ما هي بايثون وكيف تشغّلها'),
      points: {
        en: [
          'Python is a high-level, general-purpose language famous for readable syntax: blocks are defined by indentation (4 spaces by convention) instead of braces.',
          'Python is used for web backends (Flask, Django, FastAPI), automation scripts, data analysis, AI/ML and teaching; CPython from python.org is the reference implementation.',
          'Install Python 3 from python.org (on Windows tick "Add python.exe to PATH") or with your OS package manager; check it with python --version (python3 --version on macOS/Linux). Python 3.14 is the current release (October 2025).',
          'Typing python (or python3) with no file opens the REPL (Read–Eval–Print Loop): each expression you type is evaluated and its value printed immediately; exit with exit() or Ctrl+D (Ctrl+Z then Enter on Windows).',
          'Since Python 3.13 the default REPL is much friendlier: colored prompts and tracebacks, multi-line editing, history browsing and commands like exit and help without parentheses.',
          'For real programs, save code in a .py file and run it with python app.py; the file is executed top to bottom, and # starts a comment.',
        ],
        ar: [
          'بايثون لغة عالية المستوى ومتعددة الأغراض تشتهر بصياغتها المقروءة: تُحدَّد الكتل بالإزاحة (indentation، وعُرفها 4 مسافات) بدل الأقواس المعقوفة.',
          'تُستخدم بايثون في الواجهات الخلفية للويب (Flask وDjango وFastAPI) وسكربتات الأتمتة وتحليل البيانات والذكاء الاصطناعي والتعليم، وCPython من python.org هي التطبيق المرجعي للغة.',
          'ثبّت Python 3 من python.org (وفي Windows فعّل خيار "Add python.exe to PATH") أو عبر مدير حزم نظامك، وتحقق بالأمر python --version (أو python3 --version في macOS/Linux). الإصدار الحالي هو Python 3.14 (أكتوبر 2025).',
          'كتابة python (أو python3) دون ملف تفتح المفسّر التفاعلي REPL (حلقة اقرأ–قيّم–اطبع): يُقيَّم كل تعبير تكتبه وتُطبع قيمته فورًا، وتخرج منه بـ exit() أو Ctrl+D (أو Ctrl+Z ثم Enter في Windows).',
          'منذ Python 3.13 أصبح الـ REPL الافتراضي أسهل بكثير: محثّات وتتبعات أخطاء ملوّنة، وتحرير متعدد الأسطر، وتصفح السجل، وأوامر مثل exit وhelp دون أقواس.',
          'للبرامج الحقيقية احفظ الشيفرة في ملف .py وشغّله بالأمر python app.py؛ يُنفَّذ الملف من الأعلى إلى الأسفل، والرمز # يبدأ تعليقًا.',
        ],
      },
      example: t('A shop owner in Erbil can write a 10-line Python script that reads the day\'s sales and prints the total, then run it every evening with python sales.py.',
        'يستطيع صاحب متجر في أربيل كتابة سكربت بايثون من 10 أسطر يقرأ مبيعات اليوم ويطبع المجموع، ثم يشغّله كل مساء بالأمر python sales.py.'),
      code: { lang: 'python', src: String.raw`# hello.py  — run with:  python hello.py
print("Hello, Baghdad!")

city = "Basra"
if len(city) > 3:
    print(city, "has more than 3 letters")   # indentation defines the block

# In the REPL you can type expressions directly:
# >>> 2 + 3
# 5` },
      sources: [PY('tutorial/interpreter.html', 'Using the Python Interpreter'), PY('using/index.html', 'Python Setup and Usage')],
    },
    {
      id: 'py1-2', minutes: 7, title: t('Variables, dynamic typing and core types', 'المتغيرات والأنواع الديناميكية والأنواع الأساسية'),
      points: {
        en: [
          'A variable is created by assignment (price = 2500); there is no declaration keyword. Names are case-sensitive and use snake_case by convention (total_price).',
          'Python is dynamically typed: the type belongs to the object, not the name, so the same name can later refer to a value of a different type. It is also strongly typed: "3" + 4 raises a TypeError instead of guessing.',
          'Core built-in types: int (whole numbers of unlimited size), float (decimals, 64-bit), str (text), bool (True/False) and None (the single "no value" object).',
          'type(x) returns the type of a value, and isinstance(x, int) checks it; bool is a subclass of int, so True + True == 2.',
          'Floats are binary approximations: 0.1 + 0.2 gives 0.30000000000000004, so store money as integer units (fils/dinars) or use decimal.Decimal.',
          'You can assign several names at once (x, y = 1, 2) and swap values without a temp variable: x, y = y, x.',
        ],
        ar: [
          'يُنشأ المتغير بالإسناد (price = 2500) دون كلمة تصريح، والأسماء حساسة لحالة الأحرف وتُكتب عُرفًا بصيغة snake_case (مثل total_price).',
          'بايثون ديناميكية الأنواع: النوع ملك للكائن لا للاسم، فيمكن للاسم نفسه أن يشير لاحقًا إلى قيمة من نوع آخر. وهي أيضًا قوية الأنواع (strongly typed): العبارة "3" + 4 ترمي TypeError بدل التخمين.',
          'الأنواع المدمجة الأساسية: int (أعداد صحيحة بلا حد للحجم) وfloat (أعداد عشرية 64 بت) وstr (نصوص) وbool (True/False) وNone (الكائن الوحيد الذي يعني "لا قيمة").',
          'تُرجع type(x) نوع القيمة، وتفحصه isinstance(x, int)؛ وbool صنف فرعي من int، لذا True + True == 2.',
          'الأعداد العشرية تقريبات ثنائية: 0.1 + 0.2 تعطي 0.30000000000000004، لذا خزّن المبالغ كوحدات صحيحة (فلس/دينار) أو استخدم decimal.Decimal.',
          'يمكنك إسناد عدة أسماء دفعة واحدة (x, y = 1, 2) وتبديل القيم دون متغير مؤقت: x, y = y, x.',
        ],
      },
      code: { lang: 'python', src: String.raw`price = 2500            # int
rate = 0.15             # float
name = "Ali"            # str
is_member = True        # bool
discount = None         # no value yet

print(type(price), type(rate), type(name))  # <class 'int'> <class 'float'> <class 'str'>
print(isinstance(is_member, int))           # True (bool is a subclass of int)
print(2 ** 100)                             # ints have no size limit
print(0.1 + 0.2)                            # 0.30000000000000004

x, y = 1, 2
x, y = y, x
print(x, y)                                 # 2 1` },
      sources: [PY('tutorial/introduction.html', 'An Informal Introduction to Python'), PY('library/stdtypes.html', 'Built-in Types')],
    },
    {
      id: 'py1-3', minutes: 7, title: t('Operators: //, %, ** and friends', 'المعاملات: // و% و** وغيرها'),
      points: {
        en: [
          'Arithmetic: + - * and / (true division, always returns a float: 7 / 2 is 3.5).',
          '// is floor division (rounds down toward negative infinity: 7 // 2 is 3, -7 // 2 is -4) and % is the remainder (7 % 2 is 1); divmod(7, 2) returns both as (3, 1).',
          '** is exponentiation (2 ** 10 is 1024); it binds tighter than unary minus, so -2 ** 2 is -4. Augmented assignment (+=, -=, *=, //=) updates a name in place.',
          'Comparison operators (== != < <= > >=) return bool; use is only to compare identity, mainly x is None.',
          'Logical operators are words: and, or, not. They short-circuit and return one of the operands: "" or "guest" evaluates to "guest".',
          'in tests membership ("a" in "Baghdad" is True); round(2.675, 2) gives 2.67 because of float representation, and round(2.5) is 2 (banker\'s rounding).',
        ],
        ar: [
          'العمليات الحسابية: + - * و/ (القسمة الحقيقية التي تُرجع float دائمًا: 7 / 2 تساوي 3.5).',
          'المعامل // هو القسمة الصحيحة بالتقريب للأسفل نحو سالب ما لا نهاية (7 // 2 تساوي 3، و-7 // 2 تساوي -4)، و% هو باقي القسمة (7 % 2 تساوي 1)، وتُرجع divmod(7, 2) الاثنين معًا (3, 1).',
          'المعامل ** هو الرفع للأس (2 ** 10 تساوي 1024)، وأولويته أعلى من السالب الأحادي، لذا -2 ** 2 تساوي -4. والإسناد المركّب (+= و-= و*= و//=) يحدّث الاسم في مكانه.',
          'معاملات المقارنة (== و!= و< و<= و> و>=) تُرجع bool، واستخدم is فقط لمقارنة الهوية، وأشهرها x is None.',
          'المعاملات المنطقية كلمات: and وor وnot، وهي تختصر التقييم (short-circuit) وتُرجع أحد المعاملين: "" or "guest" تُقيَّم إلى "guest".',
          'يفحص in الانتماء ("a" in "Baghdad" تساوي True)، وround(2.675, 2) تعطي 2.67 بسبب تمثيل الأعداد العشرية، وround(2.5) تساوي 2 (تقريب المصرفيين).',
        ],
      },
      example: t('Splitting 125 minutes into hours and minutes: divmod(125, 60) gives (2, 5) — 2 hours and 5 minutes.',
        'تقسيم 125 دقيقة إلى ساعات ودقائق: divmod(125, 60) تعطي (2, 5) أي ساعتان و5 دقائق.'),
      code: { lang: 'python', src: String.raw`print(7 / 2)      # 3.5
print(7 // 2)     # 3
print(-7 // 2)    # -4  (floors toward -infinity)
print(7 % 2)      # 1
print(divmod(125, 60))  # (2, 5)
print(2 ** 10)    # 1024
print(-2 ** 2)    # -4

total = 10000
total -= 1500
print(total)      # 8500

user = ""
print(user or "guest")         # guest
print(1 < 5 <= 10)             # True
print("dad" in "Baghdad")      # True` },
      sources: [PY('library/stdtypes.html#numeric-types-int-float-complex', 'Numeric Types'), PY('reference/expressions.html#operator-precedence', 'Operator precedence')],
    },
    {
      id: 'py1-4', minutes: 8, title: t('Strings, methods and f-strings', 'النصوص ودوالها وf-strings'),
      points: {
        en: [
          'Strings use single or double quotes; triple quotes ("""...""") span multiple lines. Strings are immutable sequences of Unicode characters, so Arabic text works out of the box.',
          'Index and slice with s[0], s[-1] (last character) and s[1:4] (start inclusive, end exclusive); len(s) gives the length.',
          'Useful methods return NEW strings: .upper(), .lower(), .strip(), .replace(old, new), .split(sep), sep.join(list), .startswith(), .find().',
          'f-strings embed expressions: f"{name} owes {amount} IQD"; format specs go after a colon: {price:,} adds thousands separators, {ratio:.2f} gives 2 decimals, {n:>5} right-aligns.',
          'f"{x=}" prints both the expression and its value (handy for debugging), and since Python 3.12 you can reuse the same quote type inside the braces.',
          'Escape sequences like \\n (newline) and \\t (tab) work in normal strings; raw strings r"C:\\new" keep backslashes literally.',
        ],
        ar: [
          'تُكتب النصوص بعلامات تنصيص مفردة أو مزدوجة، والتنصيص الثلاثي ("""...""") يمتد لعدة أسطر. النصوص تسلسلات غير قابلة للتغيير (immutable) من محارف Unicode، لذا يعمل النص العربي مباشرة.',
          'تصل إلى المحارف بالفهرسة والتقطيع: s[0] وs[-1] (آخر محرف) وs[1:4] (البداية مشمولة والنهاية غير مشمولة)، وتعطي len(s) الطول.',
          'الدوال المفيدة تُرجع نصوصًا جديدة: .upper() و.lower() و.strip() و.replace(old, new) و.split(sep) وsep.join(list) و.startswith() و.find().',
          'تدمج f-strings التعابير داخل النص: f"{name} owes {amount} IQD"، وتأتي مواصفات التنسيق بعد النقطتين: {price:,} تضيف فواصل الآلاف و{ratio:.2f} تعطي منزلتين عشريتين و{n:>5} تحاذي لليمين.',
          'تطبع f"{x=}" التعبير وقيمته معًا (مفيدة لتصحيح الأخطاء)، ومنذ Python 3.12 يمكنك استخدام نوع علامة التنصيص نفسه داخل الأقواس.',
          'تعمل محارف الهروب مثل \\n (سطر جديد) و\\t (مسافة جدولة) في النصوص العادية، أما النصوص الخام r"C:\\new" فتُبقي الشرطة المائلة العكسية كما هي.',
        ],
      },
      code: { lang: 'python', src: String.raw`name = "  zainab ali  "
clean = name.strip().title()
print(clean)                      # Zainab Ali
print(clean[0], clean[-1])        # Z i
print(clean[0:6])                 # Zainab

tags = "python,flask,sql".split(",")
print(tags)                       # ['python', 'flask', 'sql']
print(" | ".join(tags))           # python | flask | sql

price = 1250000
ratio = 0.4567
print(f"{clean} pays {price:,} IQD")   # Zainab Ali pays 1,250,000 IQD
print(f"Rate: {ratio:.2%}")            # Rate: 45.67%
print(f"{price=}")                     # price=1250000
print("مرحبا"[::-1])                   # reversed Arabic string` },
      sources: [PY('tutorial/introduction.html#text', 'Text'), PY('library/stdtypes.html#string-methods', 'String Methods')],
    },
    {
      id: 'py1-5', minutes: 6, title: t('input(), print() and type conversion', 'input() وprint() وتحويل الأنواع'),
      points: {
        en: [
          'input(prompt) shows a prompt and always returns a str, even when the user types digits.',
          'Convert explicitly: int("42"), float("3.5"), str(99), bool(x); int("abc") raises ValueError, which you will learn to catch with try/except.',
          'print() accepts many values and separates them with a space; change that with sep="-" and the line ending with end="" (default end is a newline).',
          'bool() of empty or zero values is False: bool(""), bool(0), bool(None), bool([]); everything else is truthy, so bool("0") is True.',
          'int() truncates toward zero (int(3.9) is 3, int(-3.9) is -3); use round() for rounding and float() before int() when the text has a decimal point.',
        ],
        ar: [
          'تعرض input(prompt) رسالة وتُرجع دائمًا نصًا str حتى لو كتب المستخدم أرقامًا.',
          'حوّل الأنواع صراحة: int("42") وfloat("3.5") وstr(99) وbool(x)، والعبارة int("abc") ترمي ValueError، وستتعلم التقاطه بـ try/except.',
          'تقبل print() قيمًا عدة وتفصل بينها بمسافة، ويمكنك تغيير الفاصل بـ sep="-" ونهاية السطر بـ end="" (النهاية الافتراضية سطر جديد).',
          'قيمة bool() للقيم الفارغة أو الصفرية هي False: bool("") وbool(0) وbool(None) وbool([])، وكل ما عداها truthy، لذا bool("0") تساوي True.',
          'تقتطع int() نحو الصفر (int(3.9) تساوي 3 وint(-3.9) تساوي -3)؛ استخدم round() للتقريب، وfloat() قبل int() عندما يحتوي النص على فاصلة عشرية.',
        ],
      },
      code: { lang: 'python', src: String.raw`# fare.py — run with: python fare.py
km_text = input("Distance in km: ")    # e.g. user types 12
km = float(km_text)                     # str -> float
fare = int(km * 750)                    # 750 IQD per km

print("Distance:", km, "km")
print("Fare", fare, "IQD", sep=" | ")
print("Done", end="!\n")

print(int("42") + 8)      # 50
print(str(99) + "%")      # 99%
print(bool("0"), bool(""))  # True False` },
      sources: [PY('library/functions.html#input', 'Built-in Functions: input'), PY('tutorial/inputoutput.html', 'Input and Output')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What does 17 // 5 evaluate to?', 'ما قيمة 17 // 5؟'),
      options: ['3.4', '3', '2', '4'], answer: 1,
      why: t('// is floor division: 17 / 5 is 3.4, floored to 3.', 'المعامل // قسمة صحيحة: 17 / 5 تساوي 3.4 وتُقرَّب للأسفل إلى 3.') },
    { type: 'tf', q: t('input() returns an int when the user types only digits.', 'تُرجع input() عددًا int إذا كتب المستخدم أرقامًا فقط.'), answer: false,
      why: t('input() always returns a str; convert it with int() or float().', 'تُرجع input() دائمًا نصًا str، فحوّله بـ int() أو float().') },
    { type: 'mcq', q: t('What is printed by print(f"{1250000:,}")?', 'ماذا تطبع print(f"{1250000:,}")؟'),
      options: ['1250000', '1.250.000', '1,250,000', '{1250000:,}'], answer: 2,
      why: t('The , format spec inserts a comma as the thousands separator.', 'مواصفة التنسيق , تضيف فاصلة كفاصل للآلاف.') },
    { type: 'fill', q: t('Get the remainder when dividing 125 minutes by 60.', 'احصل على باقي قسمة 125 دقيقة على 60.'),
      template: 'minutes = 125 ___ 60   # 5',
      options: ['%', '//', '/', '**'], answer: 0,
      why: t('% returns the remainder: 125 % 60 is 5.', 'يُرجع % باقي القسمة: 125 % 60 تساوي 5.') },
    { type: 'order', q: t('Order the steps to run your first Python script.', 'رتّب خطوات تشغيل أول سكربت بايثون لك.'),
      items: t(['Install Python 3 from python.org', 'Check it with python --version', 'Create hello.py', 'Write print("Hello")', 'Run: python hello.py'],
        ['ثبّت Python 3 من python.org', 'تحقق بالأمر python --version', 'أنشئ الملف hello.py', 'اكتب print("Hello")', 'شغّل: python hello.py']),
      why: t('Install and verify the interpreter, write the file, then run it.', 'ثبّت المفسّر وتحقق منه، ثم اكتب الملف، ثم شغّله.') },
    { type: 'bug', q: t('Which line raises an error?', 'أي سطر يرمي خطأ؟'),
      lines: ['age_text = "21"', 'years_left = 60', 'total = age_text + years_left', 'print(total)'], answer: 2,
      why: t('You cannot add str and int (TypeError). Use int(age_text) + years_left.', 'لا يمكن جمع str مع int (TypeError)؛ استخدم int(age_text) + years_left.') },
    { type: 'mcq', q: t('Which value is falsy?', 'أي قيمة تُعدّ falsy (خاطئة منطقيًا)؟'),
      options: ['"0"', '" "', '[0]', '0'], answer: 3,
      why: t('The int 0 is falsy; non-empty strings and lists (even "0" or [0]) are truthy.', 'العدد 0 قيمته falsy، أما النصوص والقوائم غير الفارغة (حتى "0" أو [0]) فهي truthy.') },
    { type: 'tf', q: t('In Python, -2 ** 2 evaluates to -4.', 'في بايثون تُقيَّم -2 ** 2 إلى -4.'), answer: true,
      why: t('** binds tighter than unary minus, so it is -(2 ** 2).', 'أولوية ** أعلى من السالب الأحادي، فهي تعني -(2 ** 2).') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write "taxi.py" for a Baghdad taxi app: ask for the distance in km and the waiting minutes, compute the fare (base 2,000 IQD + 750 IQD per km + 100 IQD per waiting minute), round it down to the nearest 250 IQD, and print a neat receipt using f-strings with thousands separators.',
      'اكتب "taxi.py" لتطبيق تكسي في بغداد: اطلب المسافة بالكيلومتر ودقائق الانتظار، واحسب الأجرة (2,000 دينار أساس + 750 دينارًا لكل كيلومتر + 100 دينار لكل دقيقة انتظار)، وقرّبها للأسفل لأقرب 250 دينارًا، واطبع إيصالًا مرتبًا بـ f-strings مع فواصل الآلاف.'),
    checklist: t(['input() values are converted with float()/int() before math', 'Rounding down to 250 uses // (fare // 250 * 250)', 'Names are snake_case and constants are UPPER_CASE', 'f-strings use the :, format spec for IQD amounts', 'The script runs with python taxi.py without errors', 'A comment explains each pricing rule'],
      ['تُحوَّل قيم input() بـ float()/int() قبل الحساب', 'يستخدم التقريب لأقرب 250 المعامل // (fare // 250 * 250)', 'الأسماء بصيغة snake_case والثوابت بأحرف كبيرة UPPER_CASE', 'تستخدم f-strings مواصفة التنسيق :, لمبالغ الدينار', 'يعمل السكربت بالأمر python taxi.py دون أخطاء', 'تعليق يشرح كل قاعدة تسعير']),
    xp: 50,
  },
};

/* ============================== py2 ============================== */
const py2 = {
  id: 'py2', level: 'beginner', icon: 'GitBranch',
  title: t('Control Flow & Functions', 'التحكم بالتدفق والدوال'),
  desc: t('if/elif/else, truthiness and chained comparisons, for and while loops with range, break/continue/else, the match statement, functions with default, keyword, *args and **kwargs parameters, and LEGB scope.',
    'جمل if/elif/else، والقيم الصادقة (truthiness) وسلسلة المقارنات، وحلقات for وwhile مع range، وbreak/continue/else، وجملة match، والدوال بمعاملات افتراضية ومسمّاة و*args و**kwargs، ونطاق LEGB.'),
  lessons: [
    {
      id: 'py2-1', minutes: 7, title: t('if / elif / else and truthiness', 'if / elif / else والقيم الصادقة'),
      points: {
        en: [
          'An if statement ends with a colon and its body is indented; add any number of elif branches and an optional final else. Only the first true branch runs.',
          'Conditions do not need to be bools: empty containers, 0, 0.0, "" and None are falsy, everything else is truthy, so "if items:" means "if the list is not empty".',
          'Comparisons can be chained like in math: 18 <= age < 60 means 18 <= age and age < 60, evaluating age only once.',
          'Use "is None" / "is not None" to test for None, and == for values; never write "if x == True:", just "if x:".',
          'The conditional expression puts a choice on one line: label = "adult" if age >= 18 else "minor".',
        ],
        ar: [
          'تنتهي جملة if بنقطتين ويُزاح جسمها، ويمكنك إضافة أي عدد من فروع elif وفرع else اختياري في النهاية، ولا يُنفَّذ إلا أول فرع صحيح.',
          'لا يلزم أن تكون الشروط من نوع bool: الحاويات الفارغة و0 و0.0 و"" وNone قيم falsy وكل ما عداها truthy، لذا "if items:" تعني "إذا لم تكن القائمة فارغة".',
          'يمكن ربط المقارنات كما في الرياضيات: 18 <= age < 60 تعني 18 <= age and age < 60 مع تقييم age مرة واحدة فقط.',
          'استخدم "is None" و"is not None" لفحص None و== للقيم، ولا تكتب "if x == True:" بل "if x:" فقط.',
          'يضع التعبير الشرطي الاختيار في سطر واحد: label = "adult" if age >= 18 else "minor".',
        ],
      },
      code: { lang: 'python', src: String.raw`def ticket_price(age, is_student=False):
    if age < 6:
        return 0
    elif 6 <= age < 18 or is_student:
        return 5000
    else:
        return 10000

print(ticket_price(4))                  # 0
print(ticket_price(20, is_student=True))  # 5000
print(ticket_price(35))                 # 10000

cart = []
if not cart:
    print("Your cart is empty")

phone = None
print("no phone" if phone is None else phone)   # no phone` },
      sources: [PY('tutorial/controlflow.html#if-statements', 'if Statements'), PY('library/stdtypes.html#truth-value-testing', 'Truth Value Testing')],
    },
    {
      id: 'py2-2', minutes: 8, title: t('for, while, range, break, continue and loop else', 'for وwhile وrange وbreak وcontinue وelse في الحلقات'),
      points: {
        en: [
          'for iterates over any iterable (list, str, dict, file, range): for city in cities: ... There is no C-style counter loop.',
          'range(stop), range(start, stop) and range(start, stop, step) produce integers lazily; stop is excluded, so range(1, 6) gives 1..5. Use enumerate(seq) when you need the index too.',
          'while repeats as long as its condition is truthy; make sure something inside changes the condition, or use while True with break.',
          'break exits the innermost loop immediately; continue skips to the next iteration.',
          'A loop can have an else block that runs only if the loop finished without break — perfect for "search, and report if not found".',
          'zip(a, b) walks two sequences in parallel; since Python 3.10, zip(a, b, strict=True) raises an error if the lengths differ.',
        ],
        ar: [
          'تمرّ for على أي كائن قابل للتكرار (iterable) مثل القائمة والنص والقاموس والملف وrange: for city in cities: ... ولا توجد حلقة عدّاد بأسلوب لغة C.',
          'تُنتج range(stop) وrange(start, stop) وrange(start, stop, step) أعدادًا صحيحة عند الطلب (lazily)، والحد stop غير مشمول، فـ range(1, 6) تعطي 1 إلى 5. واستخدم enumerate(seq) عندما تحتاج الفهرس أيضًا.',
          'تكرر while ما دام شرطها truthy؛ تأكد أن شيئًا في داخلها يغيّر الشرط، أو استخدم while True مع break.',
          'تخرج break من الحلقة الأعمق فورًا، وتنتقل continue إلى الدورة التالية.',
          'يمكن أن يكون للحلقة فرع else يُنفَّذ فقط إذا انتهت الحلقة دون break، وهو مثالي لنمط "ابحث، وأبلغ إن لم تجد".',
          'تمرّ zip(a, b) على تسلسلين بالتوازي، ومنذ Python 3.10 ترمي zip(a, b, strict=True) خطأً إذا اختلف الطولان.',
        ],
      },
      example: t('Searching seat numbers for a free seat on a Baghdad–Basra bus: break when found, and the loop\'s else prints "bus is full".',
        'البحث في أرقام المقاعد عن مقعد فارغ في حافلة بغداد–البصرة: break عند العثور عليه، وفرع else في الحلقة يطبع "الحافلة ممتلئة".'),
      code: { lang: 'python', src: String.raw`seats = {1: "Ali", 2: "Sara", 3: None, 4: "Omar"}

for number, passenger in seats.items():
    if passenger is None:
        print("Free seat:", number)     # Free seat: 3
        break
else:
    print("Bus is full")

for i, city in enumerate(["Baghdad", "Najaf", "Basra"], start=1):
    print(i, city)

total = 0
for n in range(1, 11):
    if n % 2:          # skip odd numbers
        continue
    total += n
print(total)           # 30

attempts = 3
while attempts > 0:
    attempts -= 1
print(attempts)        # 0` },
      sources: [PY('tutorial/controlflow.html#for-statements', 'for Statements'), PY('tutorial/controlflow.html#break-and-continue-statements-and-else-clauses-on-loops', 'break, continue and else on loops')],
    },
    {
      id: 'py2-3', minutes: 7, title: t('The match statement', 'جملة match'),
      points: {
        en: [
          'match (Python 3.10+) compares a subject against case patterns from top to bottom and runs the first one that matches; it is structural pattern matching, not just a switch.',
          'Literal patterns match exact values, and | combines alternatives: case "sat" | "sun":.',
          'case _: is the wildcard that matches anything — use it as the default branch at the end.',
          'Sequence and mapping patterns destructure data: case [x, y]: binds two items; case {"type": "card", "amount": amount}: pulls a value out of a dict.',
          'Add a guard with if: case [x, y] if x == y: matches only when the condition holds. A bare name in a pattern captures the value; it never compares against an existing variable.',
        ],
        ar: [
          'تقارن match (من Python 3.10 فما فوق) موضوعًا مع أنماط case من الأعلى إلى الأسفل وتنفّذ أول نمط مطابق؛ إنها مطابقة أنماط بنيوية (structural pattern matching) وليست مجرد switch.',
          'تطابق الأنماط الحرفية (literal) القيم بالضبط، ويجمع | البدائل: case "sat" | "sun":.',
          'النمط case _: هو المحرف الشامل (wildcard) الذي يطابق أي شيء، فاستخدمه فرعًا افتراضيًا في النهاية.',
          'تفكّك أنماط التسلسلات والقواميس البيانات: case [x, y]: تربط عنصرين، وcase {"type": "card", "amount": amount}: تستخرج قيمة من قاموس.',
          'أضف شرط حماية (guard) بـ if: النمط case [x, y] if x == y: يطابق فقط عندما يتحقق الشرط. والاسم المجرد في النمط يلتقط القيمة ولا يقارنها أبدًا بمتغير موجود.',
        ],
      },
      code: { lang: 'python', src: String.raw`def describe(payment):
    match payment:
        case {"type": "cash"}:
            return "Pay the driver"
        case {"type": "card", "amount": amount} if amount > 100000:
            return f"Card, needs OTP for {amount:,} IQD"
        case {"type": "card" | "wallet"}:
            return "Instant payment"
        case _:
            return "Unknown method"

print(describe({"type": "cash"}))                     # Pay the driver
print(describe({"type": "card", "amount": 250000}))   # Card, needs OTP for 250,000 IQD
print(describe({"type": "wallet", "amount": 5000}))   # Instant payment
print(describe({"type": "gold"}))                     # Unknown method` },
      sources: [PY('tutorial/controlflow.html#match-statements', 'match Statements'), { label: 'PEP 636 — Structural Pattern Matching: Tutorial', url: 'https://peps.python.org/pep-0636/' }],
    },
    {
      id: 'py2-4', minutes: 8, title: t('Functions, return, default and keyword arguments', 'الدوال وreturn والمعاملات الافتراضية والمسمّاة'),
      points: {
        en: [
          'Define a function with def name(params): and an indented body; a function without return (or with a bare return) returns None.',
          'return can send back any object, including a tuple for several values: return total, count — which the caller can unpack.',
          'Default values make parameters optional: def greet(name, lang="en"). Defaults are evaluated ONCE at definition time, so never use a mutable default like [] — use None and create the list inside.',
          'Callers can pass arguments by keyword in any order: book(seats=2, city="Erbil"), which makes calls self-documenting.',
          'A / in the signature marks positional-only parameters and a * marks keyword-only ones: def pay(amount, /, *, currency="IQD").',
          'A string literal as the first line of the body is the docstring; help(func) shows it, and editors use it for tooltips.',
        ],
        ar: [
          'عرّف الدالة بـ def name(params): وجسم مُزاح، والدالة التي لا تحتوي return (أو فيها return مجردة) تُرجع None.',
          'يمكن لـ return أن تُرجع أي كائن، بما في ذلك صف (tuple) لعدة قيم: return total, count، ويستطيع المستدعي تفكيكها.',
          'القيم الافتراضية تجعل المعاملات اختيارية: def greet(name, lang="en"). تُقيَّم القيم الافتراضية مرة واحدة فقط عند التعريف، لذا لا تستخدم قيمة افتراضية قابلة للتغيير مثل []، بل None وأنشئ القائمة في الداخل.',
          'يمكن للمستدعي تمرير المعاملات بالاسم وبأي ترتيب: book(seats=2, city="Erbil")، مما يجعل الاستدعاء يوثّق نفسه.',
          'تشير / في التوقيع إلى معاملات موضعية فقط (positional-only)، وتشير * إلى معاملات مسمّاة فقط (keyword-only): def pay(amount, /, *, currency="IQD").',
          'النص الحرفي في أول سطر من جسم الدالة هو سلسلة التوثيق (docstring)؛ تعرضها help(func) وتستخدمها المحررات في التلميحات.',
        ],
      },
      code: { lang: 'python', src: String.raw`def order_total(prices, delivery=3000, *, discount=0):
    """Return (total, item_count) for a list of prices in IQD."""
    subtotal = sum(prices)
    total = subtotal - subtotal * discount // 100 + delivery
    return total, len(prices)

total, count = order_total([12000, 8000])
print(total, count)                                   # 23000 2
print(order_total([12000, 8000], discount=10))        # (21000, 2)

# Mutable default pitfall and the fix
def add_item(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket

print(add_item("tea"), add_item("sugar"))   # ['tea'] ['sugar']` },
      sources: [PY('tutorial/controlflow.html#defining-functions', 'Defining Functions'), PY('tutorial/controlflow.html#more-on-defining-functions', 'More on Defining Functions')],
    },
    {
      id: 'py2-5', minutes: 8, title: t('*args, **kwargs and scope (LEGB)', '*args و**kwargs والنطاق (LEGB)'),
      points: {
        en: [
          '*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dict. The names are convention — the stars matter.',
          'At the call site, * and ** unpack: f(*[1, 2]) passes two positional arguments and f(**{"city": "Mosul"}) passes city="Mosul".',
          'Python looks up names in LEGB order: Local (inside the function), Enclosing (outer functions), Global (module level), then Built-in (print, len…).',
          'Assigning to a name inside a function makes it local for the whole function; to rebind a module variable use global, and for an enclosing function variable use nonlocal — but prefer returning values.',
          'Inner functions that remember variables from the enclosing scope are closures; they are the basis of decorators you will meet later.',
        ],
        ar: [
          'تجمع *args المعاملات الموضعية الإضافية في صف (tuple)، وتجمع **kwargs المعاملات المسمّاة الإضافية في قاموس (dict)؛ الأسماء مجرد عُرف والنجوم هي المهمة.',
          'عند الاستدعاء تقوم * و** بالتفكيك: f(*[1, 2]) تمرّر معاملين موضعيين، وf(**{"city": "Mosul"}) تمرّر city="Mosul".',
          'تبحث بايثون عن الأسماء بترتيب LEGB: المحلي Local (داخل الدالة)، ثم المحيط Enclosing (الدوال الخارجية)، ثم العام Global (مستوى الوحدة)، ثم المدمج Built-in (مثل print وlen).',
          'الإسناد إلى اسم داخل دالة يجعله محليًا في الدالة كلها؛ لإعادة ربط متغير على مستوى الوحدة استخدم global، ولمتغير في دالة محيطة استخدم nonlocal، لكن الأفضل إرجاع القيم.',
          'الدوال الداخلية التي تتذكر متغيرات من النطاق المحيط تسمى closures (المُغلِّفات)، وهي أساس المزخرِفات (decorators) التي ستتعرف عليها لاحقًا.',
        ],
      },
      code: { lang: 'python', src: String.raw`def log(event, *args, **kwargs):
    print(event, args, kwargs)

log("booking", 2, "VIP", city="Erbil", paid=True)
# booking (2, 'VIP') {'city': 'Erbil', 'paid': True}

opts = {"city": "Mosul", "paid": False}
log("cancel", *[7], **opts)
# cancel (7,) {'city': 'Mosul', 'paid': False}

counter = 0              # Global

def make_counter():
    count = 0            # Enclosing
    def inc():
        nonlocal count
        count += 1       # Local name refers to the enclosing variable
        return count
    return inc

tick = make_counter()
tick(); tick()
print(tick(), counter)   # 3 0` },
      sources: [PY('tutorial/controlflow.html#arbitrary-argument-lists', 'Arbitrary Argument Lists'), PY('tutorial/classes.html#python-scopes-and-namespaces', 'Python Scopes and Namespaces')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What does list(range(2, 10, 3)) produce?', 'ماذا تُنتج list(range(2, 10, 3))؟'),
      options: ['[2, 5, 8]', '[2, 5, 8, 11]', '[3, 6, 9]', '[2, 4, 6, 8]'], answer: 0,
      why: t('Start at 2, step 3, stop before 10: 2, 5, 8.', 'تبدأ من 2 بخطوة 3 وتتوقف قبل 10: 2 و5 و8.') },
    { type: 'tf', q: t('The else block of a for loop runs only if the loop was not ended by break.', 'يُنفَّذ فرع else في حلقة for فقط إذا لم تنتهِ الحلقة بـ break.'), answer: true,
      why: t('Loop else means "completed normally"; break skips it.', 'فرع else في الحلقة يعني "اكتملت بشكل طبيعي"، وbreak تتخطاه.') },
    { type: 'mcq', q: t('Inside def f(*args, **kwargs), what is the type of kwargs?', 'داخل def f(*args, **kwargs) ما نوع kwargs؟'),
      options: ['tuple', 'list', 'set', 'dict'], answer: 3,
      why: t('**kwargs collects extra keyword arguments into a dict; *args is a tuple.', 'تجمع **kwargs المعاملات المسمّاة الإضافية في dict، أما *args فهي tuple.') },
    { type: 'fill', q: t('Complete the default branch of the match statement.', 'أكمل الفرع الافتراضي لجملة match.'),
      template: 'match status:\n    case "paid": ship()\n    case ___: wait()',
      options: ['_', 'default', 'else', '*'], answer: 0,
      why: t('case _: is the wildcard pattern that matches anything.', 'النمط case _: هو المحرف الشامل الذي يطابق أي شيء.') },
    { type: 'bug', q: t('Calling add("tea") then add("sugar") returns [\'tea\', \'sugar\'] the second time. Which line causes it?', 'استدعاء add("tea") ثم add("sugar") يُرجع [\'tea\', \'sugar\'] في المرة الثانية. أي سطر يسبب ذلك؟'),
      lines: ['def add(item, basket=[]):', '    basket.append(item)', '    return basket', 'print(add("tea"))', 'print(add("sugar"))'], answer: 0,
      why: t('The default list is created once and shared between calls; use basket=None and create a new list inside.', 'تُنشأ القائمة الافتراضية مرة واحدة وتُشارك بين الاستدعاءات؛ استخدم basket=None وأنشئ قائمة جديدة في الداخل.') },
    { type: 'order', q: t('Order the LEGB scopes in the order Python searches a name.', 'رتّب نطاقات LEGB بالترتيب الذي تبحث به بايثون عن الاسم.'),
      items: t(['Local', 'Enclosing', 'Global', 'Built-in'], ['المحلي (Local)', 'المحيط (Enclosing)', 'العام (Global)', 'المدمج (Built-in)']),
      why: t('Innermost first: the function itself, outer functions, the module, then built-ins.', 'من الأعمق أولًا: الدالة نفسها، ثم الدوال الخارجية، ثم الوحدة، ثم المدمجات.') },
    { type: 'mcq', q: t('What does 1 < x < 5 mean when x = 7?', 'ماذا تعني 1 < x < 5 عندما x = 7؟'),
      options: t(['True, because 1 < 7', 'False, because it means 1 < x and x < 5', 'TypeError', '(True) < 5, which is True'],
        ['True، لأن 1 < 7', 'False، لأنها تعني 1 < x and x < 5', 'TypeError', '(True) < 5، وهي True']), answer: 1,
      why: t('Chained comparisons combine with and: 1 < 7 is True but 7 < 5 is False.', 'المقارنات المتسلسلة تُربط بـ and: 1 < 7 صحيحة لكن 7 < 5 خاطئة.') },
    { type: 'tf', q: t('A function with no return statement returns 0.', 'الدالة التي لا تحتوي على return تُرجع 0.'), answer: false,
      why: t('It returns None.', 'إنها تُرجع None.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write "grades.py" for a Mosul school: a function grade(score) that uses match or if/elif to return A–F, a function report(*scores, name, passing=50) that prints each score with its grade, the average, and whether the student passed. Keep asking for scores with a while loop until the user types "done".',
      'اكتب "grades.py" لمدرسة في الموصل: دالة grade(score) تستخدم match أو if/elif لتُرجع A–F، ودالة report(*scores, name, passing=50) تطبع كل درجة مع تقديرها والمعدل وهل نجح الطالب. استمر بطلب الدرجات بحلقة while حتى يكتب المستخدم "done".'),
    checklist: t(['grade() handles out-of-range scores (below 0 or above 100)', 'report() uses *scores and a keyword-only name parameter', 'The while loop stops on "done" with break', 'No mutable default arguments', 'Every function has a docstring', 'Output uses f-strings with 1 decimal for the average'],
      ['تعالج grade() الدرجات خارج المدى (أقل من 0 أو أكثر من 100)', 'تستخدم report() المعامل *scores ومعاملًا مسمّى فقط باسم name', 'تتوقف حلقة while عند "done" باستخدام break', 'لا توجد قيم افتراضية قابلة للتغيير', 'لكل دالة سلسلة توثيق (docstring)', 'يستخدم الإخراج f-strings مع منزلة عشرية واحدة للمعدل']),
    xp: 50,
  },
};

/* ============================== py3 ============================== */
const py3 = {
  id: 'py3', level: 'intermediate', icon: 'Layers',
  title: t('Data Structures', 'هياكل البيانات'),
  desc: t('Lists and their methods, slicing, tuples and unpacking, dicts, sets, list/dict/set comprehensions, mutability and copying, and sorting with key functions.',
    'القوائم ودوالها، والتقطيع، والصفوف (tuples) والتفكيك، والقواميس، والمجموعات، وصيغ الإنشاء المختصرة (comprehensions)، وقابلية التغيير والنسخ، والترتيب بدوال المفتاح.'),
  lessons: [
    {
      id: 'py3-1', minutes: 8, title: t('Lists and slicing', 'القوائم والتقطيع'),
      points: {
        en: [
          'A list is an ordered, mutable sequence: prices = [1500, 2500, 4000]. It can hold mixed types, but in practice keep one kind of item per list.',
          'Main methods change the list in place and return None: append(x), extend(iterable), insert(i, x), remove(x), pop(i) (returns the removed item), sort(), reverse(), clear().',
          'Slicing seq[start:stop:step] returns a NEW list: items[:3] (first three), items[-2:] (last two), items[::-1] (reversed copy), items[:] (shallow copy).',
          'Out-of-range indexes raise IndexError, but slices never do: [1, 2][5:] is simply [].',
          'Built-ins work on any list: len(), sum(), min(), max(), sorted(), and x in items for membership (linear time — use a set for fast lookups).',
        ],
        ar: [
          'القائمة (list) تسلسل مرتّب وقابل للتغيير: prices = [1500, 2500, 4000]. يمكنها حمل أنواع مختلطة، لكن عمليًا اجعل كل قائمة لنوع واحد من العناصر.',
          'الدوال الرئيسية تغيّر القائمة في مكانها وتُرجع None: append(x) وextend(iterable) وinsert(i, x) وremove(x) وpop(i) (تُرجع العنصر المحذوف) وsort() وreverse() وclear().',
          'يُرجع التقطيع seq[start:stop:step] قائمة جديدة: items[:3] (أول ثلاثة) وitems[-2:] (آخر اثنين) وitems[::-1] (نسخة معكوسة) وitems[:] (نسخة سطحية).',
          'الفهارس خارج المدى ترمي IndexError، أما التقطيع فلا يفعل أبدًا: [1, 2][5:] تساوي [] ببساطة.',
          'تعمل الدوال المدمجة على أي قائمة: len() وsum() وmin() وmax() وsorted()، وx in items لفحص الانتماء (زمن خطي، فاستخدم set للبحث السريع).',
        ],
      },
      code: { lang: 'python', src: String.raw`orders = [12000, 4500, 30000, 8000]
orders.append(15000)
orders.insert(0, 1000)
last = orders.pop()
print(orders, last)      # [1000, 12000, 4500, 30000, 8000] 15000

print(orders[:3])        # [1000, 12000, 4500]
print(orders[-2:])       # [30000, 8000]
print(orders[::2])       # [1000, 4500, 8000]
print(orders[::-1])      # [8000, 30000, 4500, 12000, 1000]

result = orders.sort()
print(result)            # None — sort() works in place
print(orders)            # [1000, 4500, 8000, 12000, 30000]
print(sum(orders), max(orders))  # 55500 30000` },
      sources: [PY('tutorial/datastructures.html#more-on-lists', 'More on Lists'), PY('tutorial/introduction.html#lists', 'Lists')],
    },
    {
      id: 'py3-2', minutes: 7, title: t('Tuples and unpacking', 'الصفوف (tuples) والتفكيك'),
      points: {
        en: [
          'A tuple is an ordered, immutable sequence: point = (33.31, 44.36). The comma makes the tuple, so a one-item tuple needs a trailing comma: (5,).',
          'Use tuples for fixed records (coordinates, RGB colors, rows from a database) and lists for collections that grow or change.',
          'Unpacking assigns items to names: lat, lng = point. A starred name collects the rest: first, *rest = [1, 2, 3] gives rest == [2, 3].',
          'Tuples of hashable values are hashable, so they can be dict keys or set members: {("Baghdad", "Basra"): 545}.',
          'collections.namedtuple and typing.NamedTuple give tuple fields names (p.lat) while keeping tuple behavior.',
        ],
        ar: [
          'الصف (tuple) تسلسل مرتّب وغير قابل للتغيير: point = (33.31, 44.36). الفاصلة هي التي تصنع الصف، لذا يحتاج الصف ذو العنصر الواحد فاصلة في آخره: (5,).',
          'استخدم الصفوف للسجلات الثابتة (الإحداثيات وألوان RGB وصفوف قاعدة البيانات) والقوائم للمجموعات التي تنمو أو تتغير.',
          'يُسند التفكيك (unpacking) العناصر إلى أسماء: lat, lng = point. والاسم ذو النجمة يجمع الباقي: first, *rest = [1, 2, 3] تعطي rest == [2, 3].',
          'الصفوف المكوّنة من قيم قابلة للتجزئة (hashable) قابلة للتجزئة أيضًا، فيمكن أن تكون مفاتيح قاموس أو عناصر مجموعة: {("Baghdad", "Basra"): 545}.',
          'تمنح collections.namedtuple وtyping.NamedTuple حقول الصف أسماءً (p.lat) مع الإبقاء على سلوك الصف.',
        ],
      },
      code: { lang: 'python', src: String.raw`from typing import NamedTuple

baghdad = (33.31, 44.36)
lat, lng = baghdad
print(lat, lng)                 # 33.31 44.36

single = (5,)
print(type(single), type((5)))  # <class 'tuple'> <class 'int'>

first, *middle, last = ["Baghdad", "Hilla", "Diwaniya", "Basra"]
print(first, middle, last)      # Baghdad ['Hilla', 'Diwaniya'] Basra

distances = {("Baghdad", "Basra"): 545, ("Baghdad", "Erbil"): 350}
print(distances[("Baghdad", "Erbil")])   # 350

class City(NamedTuple):
    name: str
    population: int

c = City("Najaf", 1_500_000)
print(c.name, c[1])             # Najaf 1500000` },
      sources: [PY('tutorial/datastructures.html#tuples-and-sequences', 'Tuples and Sequences'), PY('library/collections.html#collections.namedtuple', 'collections.namedtuple')],
    },
    {
      id: 'py3-3', minutes: 8, title: t('Dictionaries and sets', 'القواميس والمجموعات'),
      points: {
        en: [
          'A dict maps unique, hashable keys to values: stock = {"tea": 40, "sugar": 12}. Since Python 3.7 dicts keep insertion order.',
          'd[key] raises KeyError for a missing key; d.get(key, default) returns a default instead, and d.setdefault(key, []) inserts one if missing.',
          'Iterate with d.keys(), d.values() and d.items() (key/value pairs); update with d.update(other) or merge into a new dict with d1 | d2 (3.9+).',
          'A set is an unordered collection of unique, hashable items: {"python", "sql"}. An empty set is set() — {} is an empty dict.',
          'Sets give fast membership tests and math operations: a | b (union), a & b (intersection), a - b (difference), a ^ b (symmetric difference).',
          'Deleting: del d[key] or d.pop(key, None) for dicts; s.discard(x) removes from a set without an error if missing.',
        ],
        ar: [
          'القاموس (dict) يربط مفاتيح فريدة قابلة للتجزئة بقيم: stock = {"tea": 40, "sugar": 12}. ومنذ Python 3.7 تحافظ القواميس على ترتيب الإدراج.',
          'ترمي d[key] الخطأ KeyError عند غياب المفتاح، بينما تُرجع d.get(key, default) قيمة افتراضية، وتُدرج d.setdefault(key, []) قيمة إن لم تكن موجودة.',
          'كرّر عبر d.keys() وd.values() وd.items() (أزواج المفتاح/القيمة)، وحدّث بـ d.update(other) أو ادمج في قاموس جديد بـ d1 | d2 (من 3.9).',
          'المجموعة (set) تجمع عناصر فريدة قابلة للتجزئة دون ترتيب: {"python", "sql"}. والمجموعة الفارغة هي set()، أما {} فهو قاموس فارغ.',
          'توفر المجموعات فحص انتماء سريعًا وعمليات رياضية: a | b (الاتحاد) وa & b (التقاطع) وa - b (الفرق) وa ^ b (الفرق التماثلي).',
          'الحذف: del d[key] أو d.pop(key, None) للقواميس، وتحذف s.discard(x) من المجموعة دون خطأ إن لم يكن العنصر موجودًا.',
        ],
      },
      code: { lang: 'python', src: String.raw`stock = {"tea": 40, "sugar": 12}
stock["rice"] = 25
print(stock.get("coffee", 0))     # 0
stock["tea"] -= 5

for item, qty in stock.items():
    print(f"{item:<6}{qty:>4}")

prices = {"tea": 3000} | {"sugar": 1500}
print(prices)                     # {'tea': 3000, 'sugar': 1500}

ali = {"python", "sql", "figma"}
sara = {"python", "flask"}
print(sorted(ali & sara))         # ['python']
print(sorted(ali | sara))         # ['figma', 'flask', 'python', 'sql']
print(sorted(ali - sara))         # ['figma', 'sql']
print(type({}), type(set()))      # <class 'dict'> <class 'set'>` },
      sources: [PY('tutorial/datastructures.html#dictionaries', 'Dictionaries'), PY('tutorial/datastructures.html#sets', 'Sets')],
    },
    {
      id: 'py3-4', minutes: 8, title: t('Comprehensions', 'صيغ الإنشاء المختصرة (Comprehensions)'),
      points: {
        en: [
          'A list comprehension builds a list in one expression: [expr for item in iterable if condition] — clearer and usually faster than append in a loop.',
          'Dict comprehensions use key: value pairs — {name: len(name) for name in names} — and set comprehensions use braces without a colon: {w.lower() for w in words}.',
          'A conditional expression in the output part transforms every item: ["even" if n % 2 == 0 else "odd" for n in nums]; an if at the end filters.',
          'Nested for clauses read left to right like nested loops: [(r, c) for r in range(2) for c in range(3)].',
          'Using parentheses instead of brackets makes a generator expression, which yields items lazily: sum(p * q for p, q in cart) uses almost no memory.',
          'Keep comprehensions short; if you need several conditions or side effects (printing, writing files), a normal for loop is more readable.',
        ],
        ar: [
          'تبني صيغة إنشاء القائمة (list comprehension) قائمة في تعبير واحد: [expr for item in iterable if condition]، وهي أوضح وغالبًا أسرع من append داخل حلقة.',
          'تستخدم صيغة إنشاء القاموس أزواج key: value مثل {name: len(name) for name in names}، وتستخدم صيغة إنشاء المجموعة أقواسًا معقوفة دون نقطتين: {w.lower() for w in words}.',
          'التعبير الشرطي في جزء الإخراج يحوّل كل عنصر: ["even" if n % 2 == 0 else "odd" for n in nums]، أما if في النهاية فتُرشّح.',
          'تُقرأ عبارات for المتداخلة من اليسار إلى اليمين مثل الحلقات المتداخلة: [(r, c) for r in range(2) for c in range(3)].',
          'استخدام الأقواس العادية بدل المربعة يُنشئ تعبيرًا مولِّدًا (generator expression) يُنتج العناصر عند الطلب: sum(p * q for p, q in cart) لا يستهلك ذاكرة تقريبًا.',
          'اجعل صيغ الإنشاء قصيرة؛ إذا احتجت عدة شروط أو آثارًا جانبية (طباعة أو كتابة ملفات) فالحلقة العادية أوضح.',
        ],
      },
      code: { lang: 'python', src: String.raw`prices = [1500, 22000, 8000, 45000, 3000]

cheap = [p for p in prices if p < 10000]
print(cheap)                         # [1500, 8000, 3000]

with_tax = [round(p * 1.15) for p in prices]
print(with_tax)                      # [1725, 25300, 9200, 51750, 3450]

names = ["Ali", "Zainab", "Omar"]
lengths = {n: len(n) for n in names}
print(lengths)                       # {'Ali': 3, 'Zainab': 6, 'Omar': 4}

words = ["Flask", "flask", "SQL", "sql", "Python"]
print(sorted({w.lower() for w in words}))   # ['flask', 'python', 'sql']

cart = [("tea", 2, 3000), ("sugar", 1, 1500)]
print(sum(qty * price for _, qty, price in cart))   # 7500` },
      sources: [PY('tutorial/datastructures.html#list-comprehensions', 'List Comprehensions'), PY('howto/functional.html#generator-expressions-and-list-comprehensions', 'Functional Programming HOWTO')],
    },
    {
      id: 'py3-5', minutes: 8, title: t('Mutability, copying and sorting with key', 'قابلية التغيير والنسخ والترتيب بالمفتاح'),
      points: {
        en: [
          'Assignment never copies: b = a makes b another name for the SAME object, so mutating b (b.append(1)) also changes a. Check identity with a is b.',
          'Immutable types: int, float, str, bool, tuple, frozenset, None. Mutable types: list, dict, set and most objects you create.',
          'A shallow copy (a.copy(), list(a), a[:], dict(d)) copies the outer container only; nested lists are still shared. Use copy.deepcopy() for a fully independent copy.',
          'sorted(iterable) returns a new list; list.sort() sorts in place. Both accept key= (a function computing the sort value) and reverse=True.',
          'Common keys: key=len, key=str.lower, key=lambda o: o["price"], or operator.itemgetter("price"). Python\'s sort is stable, so you can sort by a secondary key first, then the primary key.',
        ],
        ar: [
          'الإسناد لا ينسخ أبدًا: b = a تجعل b اسمًا آخر للكائن نفسه، فتعديل b (b.append(1)) يغيّر a أيضًا. افحص الهوية بـ a is b.',
          'الأنواع غير القابلة للتغيير: int وfloat وstr وbool وtuple وfrozenset وNone. والقابلة للتغيير: list وdict وset ومعظم الكائنات التي تنشئها.',
          'النسخة السطحية (a.copy() أو list(a) أو a[:] أو dict(d)) تنسخ الحاوية الخارجية فقط، وتبقى القوائم المتداخلة مشتركة؛ استخدم copy.deepcopy() لنسخة مستقلة تمامًا.',
          'تُرجع sorted(iterable) قائمة جديدة، بينما ترتّب list.sort() في المكان نفسه، وكلاهما يقبل key= (دالة تحسب قيمة الترتيب) وreverse=True.',
          'مفاتيح شائعة: key=len وkey=str.lower وkey=lambda o: o["price"] أو operator.itemgetter("price"). الترتيب في بايثون مستقر (stable)، فيمكنك الترتيب بالمفتاح الثانوي أولًا ثم بالمفتاح الرئيسي.',
        ],
      },
      code: { lang: 'python', src: String.raw`import copy

a = [[1, 2], [3]]
b = a                 # same object
c = a.copy()          # shallow copy
d = copy.deepcopy(a)  # independent copy
a[0].append(99)
print(b is a, c[0], d[0])     # True [1, 2, 99] [1, 2]

books = [
    {"title": "Python Basics", "price": 18000},
    {"title": "Flask Web", "price": 25000},
    {"title": "SQL", "price": 18000},
]
by_price = sorted(books, key=lambda b: (b["price"], b["title"]))
print([b["title"] for b in by_price])   # ['Python Basics', 'SQL', 'Flask Web']

names = ["banan", "Zaid", "ali"]
print(sorted(names))                  # ['Zaid', 'ali', 'banan'] (uppercase first)
print(sorted(names, key=str.lower))   # ['ali', 'banan', 'Zaid']
print(sorted(names, key=len, reverse=True))  # ['banan', 'Zaid', 'ali']` },
      sources: [PY('howto/sorting.html', 'Sorting Techniques'), PY('library/copy.html', 'copy — Shallow and deep copy operations')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What does [10, 20, 30, 40, 50][1:4] return?', 'ماذا يُرجع [10, 20, 30, 40, 50][1:4]؟'),
      options: ['[10, 20, 30, 40]', '[20, 30, 40, 50]', '[20, 30, 40]', '[20, 30]'], answer: 2,
      why: t('Start index 1 is included and stop index 4 is excluded.', 'الفهرس 1 مشمول والفهرس 4 غير مشمول.') },
    { type: 'tf', q: t('{} creates an empty set.', 'العبارة {} تُنشئ مجموعة (set) فارغة.'), answer: false,
      why: t('{} is an empty dict; use set() for an empty set.', 'العبارة {} قاموس فارغ؛ استخدم set() لمجموعة فارغة.') },
    { type: 'fill', q: t('Build a dict mapping each name to its length.', 'ابنِ قاموسًا يربط كل اسم بطوله.'),
      template: 'lengths = {n___len(n) for n in names}',
      options: [': ', ', ', ' = ', ' -> '], answer: 0,
      why: t('Dict comprehensions use key: value.', 'تستخدم صيغة إنشاء القاموس الصيغة key: value.') },
    { type: 'mcq', q: t('a = [1, 2]; b = a; b.append(3). What is a?', 'a = [1, 2]; b = a; b.append(3). ما قيمة a؟'),
      options: t(['[1, 2, 3]', '[1, 2]', '[3]', 'Error'], ['[1, 2, 3]', '[1, 2]', '[3]', 'خطأ']), answer: 0,
      why: t('b is another name for the same list; assignment does not copy.', 'b اسم آخر للقائمة نفسها؛ الإسناد لا ينسخ.') },
    { type: 'bug', q: t('This should print the sorted prices. Which line is wrong?', 'يجب أن يطبع هذا الأسعار مرتبة. أي سطر خاطئ؟'),
      lines: ['prices = [4500, 1200, 3000]', 'prices = prices.sort()', 'for p in prices:', '    print(p)'], answer: 1,
      why: t('list.sort() sorts in place and returns None, so prices becomes None. Call prices.sort() alone or use sorted(prices).', 'تُرتّب list.sort() في المكان وتُرجع None، فتصبح prices تساوي None. استدعِ prices.sort() وحدها أو استخدم sorted(prices).') },
    { type: 'order', q: t('Order the parts of a filtered list comprehension.', 'رتّب أجزاء صيغة إنشاء قائمة مع ترشيح.'),
      items: ['[p * 2', 'for p in prices', 'if p > 1000]'],
      why: t('Output expression, then the for clause, then the filtering if.', 'تعبير الإخراج أولًا، ثم عبارة for، ثم if للترشيح.') },
    { type: 'mcq', q: t('Which expression returns the items in both sets a and b?', 'أي تعبير يُرجع العناصر الموجودة في المجموعتين a وb معًا؟'),
      options: ['a | b', 'a - b', 'a ^ b', 'a & b'], answer: 3,
      why: t('& is intersection; | is union, - is difference, ^ is symmetric difference.', 'المعامل & هو التقاطع، و| الاتحاد، و- الفرق، و^ الفرق التماثلي.') },
    { type: 'tf', q: t('A tuple containing only hashable values can be used as a dict key.', 'يمكن استخدام صف (tuple) يحتوي قيمًا قابلة للتجزئة فقط كمفتاح في قاموس.'), answer: true,
      why: t('Such tuples are immutable and hashable.', 'هذه الصفوف غير قابلة للتغيير وقابلة للتجزئة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write "inventory.py" for a Karrada electronics shop: store products as a list of dicts (name, category, price, qty). Print the total stock value, a dict of category → item count (comprehension or loop), the set of categories, the 3 most expensive items with sorted(key=...), and a deep-copied "sale" version with 10% off that leaves the original untouched.',
      'اكتب "inventory.py" لمحل إلكترونيات في الكرادة: خزّن المنتجات كقائمة قواميس (الاسم، الفئة، السعر، الكمية). اطبع القيمة الكلية للمخزون، وقاموس الفئة ← عدد المنتجات (بصيغة إنشاء أو حلقة)، ومجموعة الفئات، وأغلى 3 منتجات باستخدام sorted(key=...)، ونسخة "تخفيضات" منسوخة نسخًا عميقًا بخصم 10% دون المساس بالأصل.'),
    checklist: t(['Uses at least one list, dict and set comprehension', 'Sorting uses key= and does not mutate the original list unintentionally', 'The sale copy uses copy.deepcopy() and the original prices are unchanged', 'dict.get() or setdefault() avoids KeyError when counting', 'Tuple unpacking is used in at least one loop', 'Prices stay integers in IQD'],
      ['يستخدم صيغة إنشاء واحدة على الأقل لكل من القائمة والقاموس والمجموعة', 'يستخدم الترتيب key= ولا يغيّر القائمة الأصلية دون قصد', 'تستخدم نسخة التخفيضات copy.deepcopy() وتبقى الأسعار الأصلية دون تغيير', 'تمنع dict.get() أو setdefault() الخطأ KeyError عند العد', 'يُستخدم تفكيك الصفوف في حلقة واحدة على الأقل', 'تبقى الأسعار أعدادًا صحيحة بالدينار']),
    xp: 50,
  },
};

/* ============================== py4 ============================== */
const py4 = {
  id: 'py4', level: 'intermediate', icon: 'FolderTree',
  title: t('Files, Errors & Modules', 'الملفات والأخطاء والوحدات'),
  desc: t('Reading and writing text, CSV and JSON files with with open(), pathlib, exceptions with try/except/else/finally, raising and custom exceptions, modules, packages, if __name__ == "__main__", pip and venv.',
    'قراءة الملفات النصية وCSV وJSON وكتابتها باستخدام with open()، وpathlib، والاستثناءات مع try/except/else/finally، ورمي الاستثناءات وإنشاء استثناءات مخصصة، والوحدات والحزم، وif __name__ == "__main__"، وpip وvenv.'),
  lessons: [
    {
      id: 'py4-1', minutes: 7, title: t('Reading and writing text files', 'قراءة الملفات النصية وكتابتها'),
      points: {
        en: [
          'open(path, mode, encoding=...) returns a file object; modes: "r" read (default), "w" write (truncates!), "a" append, "x" create-only, plus "b" for binary.',
          'Always use with open(...) as f: — the with statement closes the file automatically, even if an error happens inside the block.',
          'Pass encoding="utf-8" explicitly for text files: the default depends on the OS (on Windows it may not be UTF-8), which breaks Arabic text.',
          'f.read() returns the whole content, f.readlines() a list of lines, and iterating "for line in f" streams one line at a time — best for big files. Lines keep their trailing "\\n"; use line.rstrip("\\n") or .strip().',
          'f.write(text) writes a string and returns the number of characters; it does not add newlines for you. print(..., file=f) is another convenient option.',
        ],
        ar: [
          'تُرجع open(path, mode, encoding=...) كائن ملف، والأوضاع: "r" للقراءة (الافتراضي) و"w" للكتابة (يمسح المحتوى!) و"a" للإلحاق و"x" للإنشاء فقط، مع "b" للملفات الثنائية.',
          'استخدم دائمًا with open(...) as f: لأن جملة with تغلق الملف تلقائيًا حتى لو حدث خطأ داخل الكتلة.',
          'مرّر encoding="utf-8" صراحة للملفات النصية: الترميز الافتراضي يعتمد على نظام التشغيل (وقد لا يكون UTF-8 في Windows)، مما يُفسد النص العربي.',
          'تُرجع f.read() المحتوى كله، وf.readlines() قائمة بالأسطر، والتكرار "for line in f" يقرأ سطرًا سطرًا وهو الأفضل للملفات الكبيرة. تحتفظ الأسطر بـ "\\n" في نهايتها، فاستخدم line.rstrip("\\n") أو .strip().',
          'تكتب f.write(text) نصًا وتُرجع عدد المحارف، ولا تضيف أسطرًا جديدة بنفسها. وprint(..., file=f) خيار مريح آخر.',
        ],
      },
      code: { lang: 'python', src: String.raw`with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Baghdad\n")
    f.write("بغداد\n")
    print("Basra", file=f)

with open("notes.txt", "a", encoding="utf-8") as f:
    f.write("Erbil\n")

with open("notes.txt", encoding="utf-8") as f:
    for number, line in enumerate(f, start=1):
        print(number, line.rstrip("\n"))
# 1 Baghdad
# 2 بغداد
# 3 Basra
# 4 Erbil` },
      sources: [PY('tutorial/inputoutput.html#reading-and-writing-files', 'Reading and Writing Files'), PY('library/functions.html#open', 'Built-in Functions: open')],
    },
    {
      id: 'py4-2', minutes: 8, title: t('CSV and JSON', 'ملفات CSV وJSON'),
      points: {
        en: [
          'The csv module handles quoting and commas inside values for you; open CSV files with newline="" as the csv docs recommend.',
          'csv.DictReader yields each row as a dict keyed by the header row; csv.DictWriter(f, fieldnames=[...]) writes dicts, starting with writeheader().',
          'CSV values are always read as strings — convert numbers yourself (int(row["qty"])).',
          'The json module converts between Python and JSON: json.dumps(obj) / json.loads(text) for strings, json.dump(obj, f) / json.load(f) for files.',
          'JSON maps dict ↔ object, list ↔ array, str, int/float, True/False ↔ true/false and None ↔ null; tuples become arrays and sets are not serializable.',
          'Use json.dump(data, f, ensure_ascii=False, indent=2) to keep Arabic readable instead of \\uXXXX escapes and to pretty-print.',
        ],
        ar: [
          'تتولى وحدة csv علامات التنصيص والفواصل داخل القيم عنك، وافتح ملفات CSV مع newline="" كما توصي توثيقات csv.',
          'تُنتج csv.DictReader كل صف كقاموس مفاتيحه من صف العناوين، وتكتب csv.DictWriter(f, fieldnames=[...]) القواميس بدءًا بـ writeheader().',
          'قيم CSV تُقرأ دائمًا كنصوص، فحوّل الأرقام بنفسك (int(row["qty"])).',
          'تحوّل وحدة json بين بايثون وJSON: json.dumps(obj) وjson.loads(text) للنصوص، وjson.dump(obj, f) وjson.load(f) للملفات.',
          'يقابل JSON القاموسَ بالكائن (object)، والقائمة بالمصفوفة (array)، وstr وint/float، وTrue/False بـ true/false، وNone بـ null؛ وتصبح الصفوف مصفوفات، أما المجموعات فلا يمكن تحويلها.',
          'استخدم json.dump(data, f, ensure_ascii=False, indent=2) لإبقاء العربية مقروءة بدل رموز \\uXXXX وللتنسيق الجميل.',
        ],
      },
      code: { lang: 'python', src: String.raw`import csv
import json

rows = [{"item": "شاي", "qty": 3, "price": 3000}, {"item": "sugar", "qty": 1, "price": 1500}]

with open("sales.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["item", "qty", "price"])
    writer.writeheader()
    writer.writerows(rows)

total = 0
with open("sales.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        total += int(row["qty"]) * int(row["price"])   # CSV gives strings
print(total)        # 10500

with open("sales.json", "w", encoding="utf-8") as f:
    json.dump({"total": total, "rows": rows}, f, ensure_ascii=False, indent=2)

with open("sales.json", encoding="utf-8") as f:
    data = json.load(f)
print(data["rows"][0]["item"])   # شاي
print(json.dumps({"ok": True, "note": None}))   # {"ok": true, "note": null}` },
      sources: [PY('library/csv.html', 'csv — CSV File Reading and Writing'), PY('library/json.html', 'json — JSON encoder and decoder')],
    },
    {
      id: 'py4-3', minutes: 6, title: t('Paths with pathlib', 'المسارات باستخدام pathlib'),
      points: {
        en: [
          'pathlib.Path represents file-system paths as objects and works on Windows, macOS and Linux; join parts with the / operator: Path("data") / "sales.csv".',
          'Useful attributes: p.name, p.stem, p.suffix, p.parent; and checks: p.exists(), p.is_file(), p.is_dir().',
          'Quick I/O helpers: p.read_text(encoding="utf-8"), p.write_text(text, encoding="utf-8"), plus read_bytes/write_bytes.',
          'Create folders with p.mkdir(parents=True, exist_ok=True) and list files with p.iterdir() or patterns: p.glob("*.csv"), p.rglob("*.py") (recursive).',
          'Path(__file__).parent gives the folder of the current script — use it to load files next to your code regardless of where the script is run from.',
        ],
        ar: [
          'تمثّل pathlib.Path مسارات نظام الملفات ككائنات وتعمل على Windows وmacOS وLinux، وتُجمع الأجزاء بالمعامل /: Path("data") / "sales.csv".',
          'خصائص مفيدة: p.name وp.stem وp.suffix وp.parent، وفحوص: p.exists() وp.is_file() وp.is_dir().',
          'دوال سريعة للقراءة والكتابة: p.read_text(encoding="utf-8") وp.write_text(text, encoding="utf-8")، إضافة إلى read_bytes/write_bytes.',
          'أنشئ المجلدات بـ p.mkdir(parents=True, exist_ok=True) واعرض الملفات بـ p.iterdir() أو بالأنماط: p.glob("*.csv") وp.rglob("*.py") (بشكل متكرر).',
          'تعطي Path(__file__).parent مجلد السكربت الحالي؛ استخدمها لتحميل الملفات المجاورة لشيفرتك أيًّا كان مكان تشغيل السكربت.',
        ],
      },
      code: { lang: 'python', src: String.raw`from pathlib import Path

reports = Path("reports") / "2026"
reports.mkdir(parents=True, exist_ok=True)

for month in ["jan", "feb"]:
    (reports / f"{month}.txt").write_text(f"Sales for {month}\n", encoding="utf-8")

for p in sorted(reports.glob("*.txt")):
    print(p.name, p.stem, p.suffix, p.read_text(encoding="utf-8").strip())
# feb.txt feb .txt Sales for feb
# jan.txt jan .txt Sales for jan

print((reports / "mar.txt").exists())   # False` },
      sources: [PY('library/pathlib.html', 'pathlib — Object-oriented filesystem paths')],
    },
    {
      id: 'py4-4', minutes: 9, title: t('Exceptions: try, except, else, finally, raise', 'الاستثناءات: try وexcept وelse وfinally وraise'),
      points: {
        en: [
          'Errors at runtime are exceptions (ValueError, KeyError, FileNotFoundError, ZeroDivisionError…); unhandled ones stop the program and print a traceback — read it from the bottom up.',
          'try/except catches specific exceptions: except ValueError as e:. Catch the narrowest type you can handle; a bare except: also swallows Ctrl+C and real bugs.',
          'else runs only if the try block raised nothing (put the "success" code there); finally always runs — for cleanup like closing connections.',
          'raise ValueError("price must be positive") signals an error from your own code; a bare raise inside except re-raises the current exception, and raise NewError(...) from e chains them.',
          'Create custom exceptions by subclassing Exception: class OutOfStockError(Exception): pass — callers can then catch your domain errors precisely.',
          'Python style is EAFP ("easier to ask forgiveness than permission"): try the operation and handle the exception, rather than checking every condition first.',
        ],
        ar: [
          'الأخطاء أثناء التشغيل استثناءات (مثل ValueError وKeyError وFileNotFoundError وZeroDivisionError)، وغير المعالَج منها يوقف البرنامج ويطبع تتبعًا (traceback)، فاقرأه من الأسفل إلى الأعلى.',
          'تلتقط try/except استثناءات محددة: except ValueError as e:. التقط أضيق نوع تستطيع معالجته، لأن except: المجردة تبتلع أيضًا Ctrl+C والأخطاء البرمجية الحقيقية.',
          'يُنفَّذ else فقط إذا لم ترمِ كتلة try شيئًا (ضع فيه شيفرة "النجاح")، ويُنفَّذ finally دائمًا للتنظيف مثل إغلاق الاتصالات.',
          'تُعلن raise ValueError("price must be positive") عن خطأ من شيفرتك، وraise المجردة داخل except تعيد رمي الاستثناء الحالي، وraise NewError(...) from e تربط الاستثناءين.',
          'أنشئ استثناءات مخصصة بالوراثة من Exception: class OutOfStockError(Exception): pass، ليتمكن المستدعون من التقاط أخطاء مجالك بدقة.',
          'أسلوب بايثون هو EAFP ("طلب المغفرة أسهل من طلب الإذن"): جرّب العملية وعالج الاستثناء بدل فحص كل شرط مسبقًا.',
        ],
      },
      code: { lang: 'python', src: String.raw`class OutOfStockError(Exception):
    """Raised when an order asks for more than we have."""

stock = {"tea": 2}

def buy(item, qty_text):
    try:
        qty = int(qty_text)
        if qty > stock[item]:
            raise OutOfStockError(f"only {stock[item]} {item} left")
    except ValueError:
        return "quantity must be a number"
    except KeyError:
        return f"unknown item: {item}"
    except OutOfStockError as e:
        return f"sorry, {e}"
    else:
        stock[item] -= qty
        return f"bought {qty} {item}"
    finally:
        print("checked", item)

print(buy("tea", "1"))     # checked tea / bought 1 tea
print(buy("tea", "five"))  # checked tea / quantity must be a number
print(buy("milk", "1"))    # checked milk / unknown item: milk
print(buy("tea", "5"))     # checked tea / sorry, only 1 tea left` },
      sources: [PY('tutorial/errors.html', 'Errors and Exceptions'), PY('library/exceptions.html', 'Built-in Exceptions')],
    },
    {
      id: 'py4-5', minutes: 7, title: t('Modules, packages and __name__', 'الوحدات والحزم و__name__'),
      points: {
        en: [
          'Every .py file is a module; import it by file name: import pricing, then pricing.fare(10). from pricing import fare imports one name; import numpy as np sets an alias.',
          'A package is a folder of modules, usually with an __init__.py; import with dots: from shop.payments import pay. Relative imports inside a package use from .utils import x.',
          'Python searches sys.path: the script\'s folder first, then the standard library, then installed site-packages — so never name your file json.py or random.py.',
          'A module\'s top-level code runs once, on first import. __name__ is "__main__" when the file is run directly and the module name when imported.',
          'Guard script-only code with if __name__ == "__main__": main() so the file can be both imported (by tests or other modules) and run as a script.',
          'python -m package.module runs a module as a script using the package context; the standard library has many ready-made: python -m http.server, python -m json.tool.',
        ],
        ar: [
          'كل ملف .py وحدة (module)، تستوردها باسم الملف: import pricing ثم pricing.fare(10). وتستورد from pricing import fare اسمًا واحدًا، وتضع import numpy as np اسمًا مستعارًا.',
          'الحزمة (package) مجلد من الوحدات يحتوي غالبًا على __init__.py، وتُستورد بالنقاط: from shop.payments import pay. والاستيراد النسبي داخل الحزمة يكون بـ from .utils import x.',
          'تبحث بايثون في sys.path: مجلد السكربت أولًا، ثم المكتبة القياسية، ثم الحزم المثبتة site-packages، لذا لا تسمِّ ملفك json.py أو random.py.',
          'تُنفَّذ الشيفرة في المستوى الأعلى للوحدة مرة واحدة عند أول استيراد. وقيمة __name__ هي "__main__" عند تشغيل الملف مباشرة، واسم الوحدة عند استيراده.',
          'احمِ الشيفرة الخاصة بالتشغيل المباشر بـ if __name__ == "__main__": main() ليمكن استيراد الملف (من الاختبارات أو وحدات أخرى) وتشغيله كسكربت معًا.',
          'يشغّل python -m package.module وحدةً كسكربت ضمن سياق الحزمة، وفي المكتبة القياسية وحدات جاهزة كثيرة مثل python -m http.server وpython -m json.tool.',
        ],
      },
      code: { lang: 'text', src: String.raw`shop/
├── __init__.py
├── pricing.py
└── main.py

# shop/pricing.py
PRICE_PER_KM = 750

def fare(km: float) -> int:
    return round(km * PRICE_PER_KM)

if __name__ == "__main__":        # only when run directly
    print(fare(12))               # python -m shop.pricing -> 9000

# shop/main.py
from shop.pricing import fare
from . import pricing             # relative import inside the package

print(fare(4), pricing.PRICE_PER_KM)   # python -m shop.main -> 3000 750` },
      sources: [PY('tutorial/modules.html', 'Modules'), PY('library/__main__.html', '__main__ — Top-level code environment')],
    },
    {
      id: 'py4-6', minutes: 7, title: t('pip and virtual environments', 'pip والبيئات الافتراضية'),
      points: {
        en: [
          'A virtual environment (venv) is an isolated folder with its own Python and packages, so each project can use different library versions without conflicts.',
          'Create one in the project folder with python -m venv .venv, then activate it: source .venv/bin/activate (macOS/Linux) or .venv\\Scripts\\activate (Windows). deactivate leaves it.',
          'Install packages with python -m pip install flask (using python -m pip guarantees you use the pip of the active interpreter); pip uninstall and pip list manage them.',
          'Freeze exact versions with python -m pip freeze > requirements.txt and recreate the environment elsewhere with pip install -r requirements.txt.',
          'Never commit .venv to Git (add it to .gitignore); commit requirements.txt (or pyproject.toml) instead. Many systems block pip installs into the system Python, another reason to use a venv.',
        ],
        ar: [
          'البيئة الافتراضية (venv) مجلد معزول له بايثون وحزم خاصة به، فيمكن لكل مشروع استخدام إصدارات مكتبات مختلفة دون تعارض.',
          'أنشئ بيئة في مجلد المشروع بـ python -m venv .venv ثم فعّلها: source .venv/bin/activate (في macOS/Linux) أو .venv\\Scripts\\activate (في Windows)، ويُخرجك منها الأمر deactivate.',
          'ثبّت الحزم بـ python -m pip install flask (استخدام python -m pip يضمن استعمال pip الخاص بالمفسّر النشط)، وتدير pip uninstall وpip list الحزم.',
          'ثبّت الإصدارات الدقيقة بـ python -m pip freeze > requirements.txt وأعد إنشاء البيئة في مكان آخر بـ pip install -r requirements.txt.',
          'لا ترفع .venv إلى Git أبدًا (أضفه إلى .gitignore) وارفع requirements.txt (أو pyproject.toml) بدلًا منه. كثير من الأنظمة تمنع التثبيت بـ pip في بايثون النظام، وهذا سبب آخر لاستخدام venv.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# create and activate (macOS / Linux)
python3 -m venv .venv
source .venv/bin/activate
# Windows PowerShell:  .venv\Scripts\Activate.ps1

python -m pip install --upgrade pip
python -m pip install flask requests
python -m pip list
python -m pip freeze > requirements.txt

# on another machine
python -m venv .venv && source .venv/bin/activate
python -m pip install -r requirements.txt
deactivate` },
      sources: [PY('tutorial/venv.html', 'Virtual Environments and Packages'), PKG('guides/installing-using-pip-and-virtual-environments/', 'Install packages in a virtual environment using pip and venv')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which mode opens a file for adding text to its end without erasing it?', 'أي وضع يفتح ملفًا لإضافة نص إلى نهايته دون مسحه؟'),
      options: ['"w"', '"r"', '"a"', '"x"'], answer: 2,
      why: t('"a" appends; "w" truncates the file first.', 'الوضع "a" يُلحق، أما "w" فيمسح الملف أولًا.') },
    { type: 'tf', q: t('The finally block runs even when an exception was raised and caught.', 'تُنفَّذ كتلة finally حتى عندما يُرمى استثناء ويُلتقط.'), answer: true,
      why: t('finally always runs, whether the try succeeded or failed.', 'تُنفَّذ finally دائمًا سواء نجحت try أم فشلت.') },
    { type: 'fill', q: t('Run main() only when the file is executed directly.', 'شغّل main() فقط عند تنفيذ الملف مباشرة.'),
      template: 'if __name__ == ___:\n    main()',
      options: ['"__main__"', '"main"', '__file__', 'True'], answer: 0,
      why: t('__name__ is "__main__" for the script being run directly.', 'قيمة __name__ هي "__main__" للسكربت الذي يُشغَّل مباشرة.') },
    { type: 'mcq', q: t('What does json.loads(\'{"paid": false, "note": null}\') return?', 'ماذا تُرجع json.loads(\'{"paid": false, "note": null}\')؟'),
      options: t(["{'paid': 'false', 'note': 'null'}", "{'paid': False, 'note': None}", '[False, None]', 'A JSON string'],
        ["{'paid': 'false', 'note': 'null'}", "{'paid': False, 'note': None}", '[False, None]', 'نص JSON']), answer: 1,
      why: t('false becomes False and null becomes None.', 'تصبح false القيمة False وتصبح null القيمة None.') },
    { type: 'order', q: t('Order the steps to start a new project with an isolated environment.', 'رتّب خطوات بدء مشروع جديد ببيئة معزولة.'),
      items: ['python -m venv .venv', 'source .venv/bin/activate', 'python -m pip install flask', 'python -m pip freeze > requirements.txt'],
      why: t('Create, activate, install, then record the exact versions.', 'أنشئ البيئة، ثم فعّلها، ثم ثبّت الحزم، ثم سجّل الإصدارات الدقيقة.') },
    { type: 'bug', q: t('This reads quantities from a CSV and sums them. Which line causes a wrong result or error?', 'يقرأ هذا الكميات من ملف CSV ويجمعها. أي سطر يسبب نتيجة خاطئة أو خطأ؟'),
      lines: ['total = 0', 'with open("sales.csv", newline="", encoding="utf-8") as f:', '    for row in csv.DictReader(f):', '        total += row["qty"]', 'print(total)'], answer: 3,
      why: t('CSV values are strings; 0 + "3" raises TypeError. Use int(row["qty"]).', 'قيم CSV نصوص، و0 + "3" ترمي TypeError؛ استخدم int(row["qty"]).') },
    { type: 'mcq', q: t('Why should you avoid a bare except: clause?', 'لماذا يجب تجنب عبارة except: المجردة؟'),
      options: t(['It is a syntax error in Python 3', 'It runs slower', 'It only catches KeyError', 'It also catches unexpected errors and Ctrl+C, hiding bugs'],
        ['إنها خطأ صياغي في Python 3', 'إنها تعمل أبطأ', 'إنها تلتقط KeyError فقط', 'إنها تلتقط أيضًا الأخطاء غير المتوقعة وCtrl+C فتُخفي العلل']), answer: 3,
      why: t('Catch specific exceptions you can handle; let unexpected ones surface.', 'التقط الاستثناءات المحددة التي تستطيع معالجتها، ودع غير المتوقعة تظهر.') },
    { type: 'tf', q: t('pathlib lets you join paths with the / operator.', 'تسمح pathlib بربط المسارات باستخدام المعامل /.'), answer: true,
      why: t('Path("data") / "file.csv" builds a new Path.', 'العبارة Path("data") / "file.csv" تبني مسارًا جديدًا.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a small "expenses" package for a family in Najaf: expenses/storage.py loads and saves a list of expenses (date, category, amount IQD) to expenses.json with pathlib, expenses/report.py reads an imported bank CSV, merges it, and prints totals per category. Bad rows must be skipped with a clear message, and a custom InvalidExpenseError is raised for negative amounts.',
      'ابنِ حزمة صغيرة باسم "expenses" لعائلة في النجف: يحمّل الملف expenses/storage.py قائمة المصاريف (التاريخ، الفئة، المبلغ بالدينار) ويحفظها في expenses.json باستخدام pathlib، ويقرأ الملف expenses/report.py ملف CSV مستوردًا من المصرف ويدمجه ويطبع المجاميع لكل فئة. يجب تخطي الصفوف التالفة برسالة واضحة، ورمي استثناء مخصص InvalidExpenseError للمبالغ السالبة.'),
    checklist: t(['Every file is opened with with and encoding="utf-8"', 'CSV uses DictReader and JSON is saved with ensure_ascii=False, indent=2', 'try/except catches specific exceptions (ValueError, FileNotFoundError, InvalidExpenseError)', 'report.py has an if __name__ == "__main__": guard', 'Paths are built with pathlib relative to Path(__file__).parent', 'requirements.txt exists (even if empty) and .venv is in .gitignore'],
      ['يُفتح كل ملف باستخدام with وencoding="utf-8"', 'يستخدم CSV الصنف DictReader ويُحفظ JSON مع ensure_ascii=False وindent=2', 'تلتقط try/except استثناءات محددة (ValueError وFileNotFoundError وInvalidExpenseError)', 'يحتوي report.py على حارس if __name__ == "__main__":', 'تُبنى المسارات بـ pathlib نسبةً إلى Path(__file__).parent', 'يوجد requirements.txt (ولو فارغًا) و.venv مضاف إلى .gitignore']),
    xp: 50,
  },
};

/* ============================== py5 ============================== */
const py5 = {
  id: 'py5', level: 'advanced', icon: 'Shapes',
  title: t('Object-Oriented Python', 'البرمجة كائنية التوجه في بايثون'),
  desc: t('Classes and objects, __init__ and self, instance vs class attributes, methods, @property, inheritance and super(), dunder methods, dataclasses and a short look at abstract base classes.',
    'الأصناف والكائنات، و__init__ وself، وخصائص الكائن مقابل خصائص الصنف، والدوال (methods)، و@property، والوراثة وsuper()، والدوال الخاصة (dunder)، وdataclasses، ولمحة عن الأصناف الأساسية المجردة.'),
  lessons: [
    {
      id: 'py5-1', minutes: 8, title: t('Classes, objects, __init__ and self', 'الأصناف والكائنات و__init__ وself'),
      points: {
        en: [
          'A class is a blueprint; calling it (Account("Ali")) creates an object (instance). Class names use CapWords: BankAccount.',
          '__init__ initializes a new object; its first parameter, self, is the instance being created, and you attach data with self.owner = owner.',
          'Methods are functions defined in the class; Python passes the instance automatically, so acc.deposit(500) is really Account.deposit(acc, 500).',
          'Instance attributes (self.balance) belong to one object; class attributes (defined in the class body) are shared by all instances — good for constants, dangerous for mutable lists.',
          'A leading underscore (_balance) means "internal, please don\'t touch" by convention; Python has no truly private attributes (double underscore only mangles the name).',
          'Use @classmethod for alternative constructors (receives cls) and @staticmethod for helpers that need neither the instance nor the class.',
        ],
        ar: [
          'الصنف (class) مخطط، واستدعاؤه (Account("Ali")) يُنشئ كائنًا (instance). وتُكتب أسماء الأصناف بصيغة CapWords مثل BankAccount.',
          'تهيّئ __init__ الكائن الجديد، ومعاملها الأول self هو الكائن الجاري إنشاؤه، وتُلحق البيانات به عبر self.owner = owner.',
          'الدوال (methods) دوال معرّفة داخل الصنف، وتمرّر بايثون الكائن تلقائيًا، فـ acc.deposit(500) هي في الحقيقة Account.deposit(acc, 500).',
          'خصائص الكائن (self.balance) تخص كائنًا واحدًا، أما خصائص الصنف (المعرّفة في جسم الصنف) فمشتركة بين كل الكائنات؛ وهي جيدة للثوابت وخطيرة مع القوائم القابلة للتغيير.',
          'الشرطة السفلية في البداية (_balance) تعني عُرفًا "داخلي، لا تلمسه"، فلا توجد في بايثون خصائص خاصة حقًا (والشرطتان السفليتان تغيّران الاسم فقط name mangling).',
          'استخدم @classmethod للمنشئات البديلة (تستقبل cls)، و@staticmethod للدوال المساعدة التي لا تحتاج الكائن ولا الصنف.',
        ],
      },
      code: { lang: 'python', src: String.raw`class Account:
    currency = "IQD"                 # class attribute (shared)

    def __init__(self, owner, balance=0):
        self.owner = owner           # instance attributes
        self._balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self._balance += amount
        return self._balance

    @classmethod
    def from_text(cls, text):        # "Ali:5000"
        owner, balance = text.split(":")
        return cls(owner, int(balance))

ali = Account("Ali")
sara = Account.from_text("Sara:5000")
ali.deposit(2500)
print(ali.owner, ali._balance, ali.currency)    # Ali 2500 IQD
print(sara.owner, sara._balance)                # Sara 5000
print(Account.currency is sara.currency)        # True` },
      sources: [PY('tutorial/classes.html#a-first-look-at-classes', 'A First Look at Classes'), PY('tutorial/classes.html#class-and-instance-variables', 'Class and Instance Variables')],
    },
    {
      id: 'py5-2', minutes: 7, title: t('@property: computed and validated attributes', '@property: خصائص محسوبة ومتحقَّق منها'),
      points: {
        en: [
          '@property turns a method into a read-only attribute: obj.total instead of obj.total() — ideal for values computed from other attributes.',
          'Add a setter with @name.setter to validate assignments (reject negative prices) while callers still use plain attribute syntax.',
          'Store the real value in an underscored attribute (self._price) to avoid infinite recursion inside the property.',
          'Start with plain public attributes; switch to a property later without changing any calling code — that is why Python does not need getX()/setX() methods.',
          'Keep properties cheap and side-effect free; if something is slow (a database query), make it an explicit method.',
        ],
        ar: [
          'يحوّل @property الدالة إلى خاصية للقراءة فقط: obj.total بدل obj.total()، وهو مثالي للقيم المحسوبة من خصائص أخرى.',
          'أضف دالة إسناد (setter) بـ @name.setter للتحقق من القيم المُسندة (رفض الأسعار السالبة) مع بقاء المستدعين على صيغة الخاصية العادية.',
          'خزّن القيمة الحقيقية في خاصية تبدأ بشرطة سفلية (self._price) لتجنب الاستدعاء الذاتي اللانهائي داخل الـ property.',
          'ابدأ بخصائص عامة عادية، ثم حوّلها إلى property لاحقًا دون تغيير أي شيفرة مستدعية؛ ولهذا لا تحتاج بايثون إلى دوال getX()/setX().',
          'اجعل الـ properties خفيفة وبلا آثار جانبية؛ وإذا كان الشيء بطيئًا (استعلام قاعدة بيانات) فاجعله دالة صريحة.',
        ],
      },
      code: { lang: 'python', src: String.raw`class Product:
    def __init__(self, name, price, qty=1):
        self.name = name
        self.price = price       # goes through the setter
        self.qty = qty

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("price cannot be negative")
        self._price = value

    @property
    def total(self):
        return self.price * self.qty

phone = Product("Phone case", 7500, qty=2)
print(phone.total)          # 15000
phone.price = 6000
print(phone.total)          # 12000
try:
    phone.price = -1
except ValueError as e:
    print(e)                # price cannot be negative` },
      sources: [PY('library/functions.html#property', 'Built-in Functions: property'), PY('howto/descriptor.html#properties', 'Descriptor HowTo: Properties')],
    },
    {
      id: 'py5-3', minutes: 8, title: t('Inheritance and super()', 'الوراثة وsuper()'),
      points: {
        en: [
          'class Child(Parent): inherits all attributes and methods of Parent; the child can add new ones or override existing ones.',
          'super().__init__(...) calls the parent\'s initializer so shared setup is not duplicated; super().method() extends rather than replaces behavior.',
          'isinstance(obj, Parent) is True for child instances, and issubclass(Child, Parent) checks classes. Every class ultimately inherits from object.',
          'Polymorphism: code that calls shape.area() works with any subclass that implements area() — you add new types without editing the caller.',
          'Python supports multiple inheritance and resolves methods by the MRO (Class.__mro__); keep hierarchies shallow and prefer composition (an object that HAS another) when "is-a" does not really fit.',
        ],
        ar: [
          'يرث class Child(Parent): كل خصائص Parent ودواله، ويستطيع الصنف الابن إضافة جديد أو إعادة تعريف (override) الموجود.',
          'تستدعي super().__init__(...) منشئ الأب حتى لا تتكرر التهيئة المشتركة، وsuper().method() توسّع السلوك بدل استبداله.',
          'تكون isinstance(obj, Parent) صحيحة لكائنات الأبناء، وتفحص issubclass(Child, Parent) الأصناف، وكل صنف يرث في النهاية من object.',
          'تعدد الأشكال (polymorphism): الشيفرة التي تستدعي shape.area() تعمل مع أي صنف فرعي يطبّق area()، فتضيف أنواعًا جديدة دون تعديل المستدعي.',
          'تدعم بايثون الوراثة المتعددة وتحدد الدالة المستدعاة حسب ترتيب حلّ الدوال MRO (Class.__mro__)؛ اجعل التسلسل الهرمي قصيرًا، وفضّل التركيب (composition، كائن "يملك" آخر) عندما لا تنطبق علاقة "هو نوع من".',
        ],
      },
      code: { lang: 'python', src: String.raw`class Vehicle:
    def __init__(self, plate, seats):
        self.plate = plate
        self.seats = seats

    def fare(self, km):
        return 2000 + km * 500

    def describe(self):
        return f"{self.plate} ({self.seats} seats)"

class Taxi(Vehicle):
    def __init__(self, plate, driver):
        super().__init__(plate, seats=4)
        self.driver = driver

    def fare(self, km):                      # override + extend
        return super().fare(km) + 1000

class Bus(Vehicle):
    def fare(self, km):
        return 1500                          # flat price

for v in [Taxi("BGD-123", "Hassan"), Bus("BSR-77", 40)]:
    print(v.describe(), v.fare(10))
# BGD-123 (4 seats) 8000
# BSR-77 (40 seats) 1500
print(isinstance(Taxi("X", "Y"), Vehicle))   # True` },
      sources: [PY('tutorial/classes.html#inheritance', 'Inheritance'), PY('library/functions.html#super', 'Built-in Functions: super')],
    },
    {
      id: 'py5-4', minutes: 8, title: t('Dunder methods: __repr__, __str__, __eq__, __len__', 'الدوال الخاصة: __repr__ و__str__ و__eq__ و__len__'),
      points: {
        en: [
          'Dunder ("double underscore") methods let your objects work with Python syntax and built-ins; Python calls them for you — you rarely call them directly.',
          '__repr__ returns an unambiguous developer view (ideally valid Python like Book(\'SQL\', 18000)) used by the REPL, lists and debuggers; __str__ is the friendly text used by print() and f-strings, falling back to __repr__.',
          '__eq__ defines ==; without it, two objects are equal only if they are the same object. Return NotImplemented for types you do not support.',
          '__len__ makes len(obj) work and also controls truthiness (an object with length 0 is falsy); __contains__ powers in, __iter__ powers for loops, __getitem__ powers obj[i].',
          'Operators map to dunders too: __add__ for +, __lt__ for < (which sorted() uses). Defining __eq__ without __hash__ makes instances unhashable, which is correct for mutable objects.',
        ],
        ar: [
          'تسمح الدوال الخاصة dunder ("الشرطتان السفليتان المزدوجتان") لكائناتك بالعمل مع صياغة بايثون ودوالها المدمجة، وبايثون تستدعيها نيابة عنك فنادرًا ما تستدعيها مباشرة.',
          'تُرجع __repr__ عرضًا واضحًا للمطور (ويفضّل أن يكون بايثون صالحًا مثل Book(\'SQL\', 18000)) يستخدمه الـ REPL والقوائم ومصححات الأخطاء، أما __str__ فهي النص الودّي الذي تستخدمه print() وf-strings، وترجع إلى __repr__ عند غيابها.',
          'تعرّف __eq__ المعامل ==، وبدونها لا يتساوى كائنان إلا إذا كانا الكائن نفسه. أرجِع NotImplemented للأنواع التي لا تدعمها.',
          'تجعل __len__ الدالة len(obj) تعمل وتتحكم أيضًا بالقيمة المنطقية (الكائن الذي طوله 0 يعدّ falsy)، وتدعم __contains__ المعامل in، و__iter__ حلقات for، و__getitem__ الصيغة obj[i].',
          'المعاملات أيضًا تقابل دوال dunder: __add__ لـ + و__lt__ لـ < (التي تستخدمها sorted()). وتعريف __eq__ دون __hash__ يجعل الكائنات غير قابلة للتجزئة، وهذا صحيح للكائنات القابلة للتغيير.',
        ],
      },
      code: { lang: 'python', src: String.raw`class Book:
    def __init__(self, title, price):
        self.title, self.price = title, price

    def __repr__(self):
        return f"Book({self.title!r}, {self.price})"

    def __str__(self):
        return f"{self.title} — {self.price:,} IQD"

    def __eq__(self, other):
        if not isinstance(other, Book):
            return NotImplemented
        return (self.title, self.price) == (other.title, other.price)

class Cart:
    def __init__(self):
        self.items = []
    def add(self, book):
        self.items.append(book)
    def __len__(self):
        return len(self.items)
    def __contains__(self, book):
        return book in self.items

b = Book("Flask Web", 25000)
print(b)                       # Flask Web — 25,000 IQD
print([b])                     # [Book('Flask Web', 25000)]
print(b == Book("Flask Web", 25000))   # True
cart = Cart()
print(bool(cart))              # False (len is 0)
cart.add(b)
print(len(cart), Book("Flask Web", 25000) in cart)   # 1 True` },
      sources: [PY('reference/datamodel.html#special-method-names', 'Data model: Special method names')],
    },
    {
      id: 'py5-5', minutes: 8, title: t('Dataclasses and abstract base classes', 'الأصناف البيانية (dataclasses) والأصناف الأساسية المجردة'),
      points: {
        en: [
          '@dataclass generates __init__, __repr__ and __eq__ from annotated fields, removing boilerplate for classes that mainly hold data.',
          'Use field(default_factory=list) for mutable defaults; frozen=True makes instances immutable (and hashable); order=True adds comparison methods.',
          '__post_init__ runs after the generated __init__ — a good place for validation or derived fields. slots=True (3.10+) saves memory and blocks typos in attribute names.',
          'An abstract base class (from abc import ABC, abstractmethod) defines an interface: subclasses must implement every @abstractmethod, and the ABC itself cannot be instantiated.',
          'ABCs are useful for plug-in style code (several payment gateways sharing one interface); for lighter "duck typing" contracts, typing.Protocol is an alternative.',
        ],
        ar: [
          'يولّد @dataclass الدوال __init__ و__repr__ و__eq__ من الحقول المعلَّن عن أنواعها، فيزيل الشيفرة المتكررة من الأصناف التي تحمل البيانات أساسًا.',
          'استخدم field(default_factory=list) للقيم الافتراضية القابلة للتغيير، وfrozen=True يجعل الكائنات غير قابلة للتغيير (وقابلة للتجزئة)، وorder=True يضيف دوال المقارنة.',
          'تُنفَّذ __post_init__ بعد __init__ المولَّدة، وهي مكان جيد للتحقق أو للحقول المشتقة. وslots=True (من 3.10) توفر الذاكرة وتمنع الأخطاء الإملائية في أسماء الخصائص.',
          'يعرّف الصنف الأساسي المجرد (from abc import ABC, abstractmethod) واجهةً: يجب على الأصناف الفرعية تطبيق كل @abstractmethod، ولا يمكن إنشاء كائن من الصنف المجرد نفسه.',
          'تفيد الأصناف المجردة في الشيفرة القابلة للإضافة (عدة بوابات دفع تتشارك واجهة واحدة)، وللعقود الأخف بأسلوب "duck typing" فإن typing.Protocol بديل مناسب.',
        ],
      },
      example: t('A booking app can define an abstract PaymentGateway with pay(amount) and implement ZainCashGateway and CardGateway; checkout code only knows PaymentGateway.',
        'يمكن لتطبيق حجز تعريف صنف مجرد PaymentGateway فيه pay(amount)، ثم تطبيق ZainCashGateway وCardGateway، بينما لا تعرف شيفرة الدفع إلا PaymentGateway.'),
      code: { lang: 'python', src: String.raw`from abc import ABC, abstractmethod
from dataclasses import dataclass, field

@dataclass
class Order:
    customer: str
    items: list[str] = field(default_factory=list)
    total: int = 0

    def __post_init__(self):
        if self.total < 0:
            raise ValueError("total cannot be negative")

@dataclass(frozen=True)
class Seat:
    row: int
    letter: str

o = Order("Zainab", ["tea"], 3000)
print(o)                              # Order(customer='Zainab', items=['tea'], total=3000)
print(o == Order("Zainab", ["tea"], 3000))   # True
print({Seat(1, "A"), Seat(1, "A")})   # {Seat(row=1, letter='A')}

class PaymentGateway(ABC):
    @abstractmethod
    def pay(self, amount: int) -> str: ...

class CashGateway(PaymentGateway):
    def pay(self, amount):
        return f"collect {amount:,} IQD on delivery"

print(CashGateway().pay(12000))       # collect 12,000 IQD on delivery
try:
    PaymentGateway()
except TypeError:
    print("cannot instantiate an ABC")` },
      sources: [PY('library/dataclasses.html', 'dataclasses — Data Classes'), PY('library/abc.html', 'abc — Abstract Base Classes')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which method does print(obj) use first?', 'أي دالة تستخدمها print(obj) أولًا؟'),
      options: t(['__repr__', '__str__', '__print__', '__format__ only'], ['__repr__', '__str__', '__print__', '__format__ فقط']), answer: 1,
      why: t('print() calls str(obj), which uses __str__ and falls back to __repr__.', 'تستدعي print() الدالة str(obj) التي تستخدم __str__ وترجع إلى __repr__ عند غيابها.') },
    { type: 'tf', q: t('A class attribute defined in the class body is shared by all instances.', 'خاصية الصنف المعرّفة في جسم الصنف مشتركة بين جميع الكائنات.'), answer: true,
      why: t('It lives on the class; instances read it unless they shadow it with their own attribute.', 'إنها موجودة على الصنف، وتقرؤها الكائنات ما لم تحجبها بخاصية خاصة بها.') },
    { type: 'fill', q: t('Call the parent initializer from a subclass.', 'استدعِ منشئ الأب من صنف فرعي.'),
      template: '    def __init__(self, plate, driver):\n        ___.__init__(plate, seats=4)',
      options: ['super()', 'self', 'parent', 'Vehicle()'], answer: 0,
      why: t('super() returns a proxy to the parent class bound to the current instance.', 'تُرجع super() وسيطًا إلى الصنف الأب مرتبطًا بالكائن الحالي.') },
    { type: 'bug', q: t('Each order should get its own empty items list, but this dataclass fails when the class is defined. Which line is the problem?', 'يجب أن يحصل كل طلب على قائمة items فارغة خاصة به، لكن هذا الصنف البياني يفشل عند تعريفه. أي سطر هو المشكلة؟'),
      lines: ['@dataclass', 'class Order:', '    customer: str', '    items: list = []'], answer: 3,
      why: t('Mutable defaults are not allowed in dataclasses (ValueError); use field(default_factory=list).', 'القيم الافتراضية القابلة للتغيير غير مسموحة في dataclasses (ValueError)؛ استخدم field(default_factory=list).') },
    { type: 'mcq', q: t('What happens when you call PaymentGateway() where PaymentGateway(ABC) has an @abstractmethod?', 'ماذا يحدث عند استدعاء PaymentGateway() حيث PaymentGateway(ABC) فيه @abstractmethod؟'),
      options: t(['It returns None', 'It creates an empty object', 'TypeError: cannot instantiate abstract class', 'It works but pay() returns None'],
        ['يُرجع None', 'يُنشئ كائنًا فارغًا', 'TypeError: cannot instantiate abstract class', 'يعمل لكن pay() تُرجع None']), answer: 2,
      why: t('Abstract classes with unimplemented abstract methods cannot be instantiated.', 'لا يمكن إنشاء كائنات من الأصناف المجردة التي فيها دوال مجردة غير مطبَّقة.') },
    { type: 'order', q: t('Order the lines to define a validated property.', 'رتّب الأسطر لتعريف خاصية متحقَّق منها.'),
      items: ['@property', 'def price(self): return self._price', '@price.setter', 'def price(self, value): self._price = value'],
      why: t('Define the getter with @property first; the setter decorator comes from it.', 'عرّف دالة القراءة بـ @property أولًا، فمزخرِف الإسناد يأتي منها.') },
    { type: 'tf', q: t('Without __eq__, two different objects with the same data compare equal with ==.', 'دون __eq__ يتساوى كائنان مختلفان بالبيانات نفسها عند المقارنة بـ ==.'), answer: false,
      why: t('The default == compares identity, so different objects are not equal.', 'المقارنة == الافتراضية تقارن الهوية، فالكائنات المختلفة غير متساوية.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Model a small Iraqi bus-booking system: an abstract Vehicle(ABC) with fare(km), subclasses Minibus and Coach, a frozen @dataclass Seat, a Trip class with a validated @property for price and __len__ (booked seats), __contains__ and __repr__, and a Booking dataclass. Write a short script that books seats Baghdad → Karbala and prints a manifest.',
      'صمّم نظام حجز حافلات عراقي صغير: صنف مجرد Vehicle(ABC) فيه fare(km)، وصنفان فرعيان Minibus وCoach، وصنف بياني مجمّد @dataclass باسم Seat، وصنف Trip فيه @property متحقَّق منه للسعر و__len__ (المقاعد المحجوزة) و__contains__ و__repr__، وصنف بياني Booking. اكتب سكربتًا قصيرًا يحجز مقاعد من بغداد إلى كربلاء ويطبع قائمة الركاب.'),
    checklist: t(['Vehicle cannot be instantiated and both subclasses implement fare()', 'Subclasses call super().__init__()', 'Seat is frozen and used inside a set to prevent double booking', 'Price setter rejects negative values with ValueError', '__repr__ output looks like valid Python', 'No mutable class attributes shared by accident'],
      ['لا يمكن إنشاء كائن من Vehicle وكلا الصنفين الفرعيين يطبّقان fare()', 'تستدعي الأصناف الفرعية super().__init__()', 'Seat مجمّد ويُستخدم داخل set لمنع الحجز المزدوج', 'ترفض دالة إسناد السعر القيم السالبة بـ ValueError', 'مخرجات __repr__ تشبه بايثون صالحًا', 'لا خصائص صنف قابلة للتغيير مشتركة عن طريق الخطأ']),
    xp: 50,
  },
};

/* ============================== py6 ============================== */
const py6 = {
  id: 'py6', level: 'advanced', icon: 'Wand2',
  title: t('Pythonic Python', 'بايثون بالأسلوب البايثوني'),
  desc: t('Iterators and generators with yield, decorators, lambda/map/filter vs comprehensions, type hints, context managers and the standard-library tools every Python developer uses: collections, itertools, datetime and json.',
    'المكرِّرات والمولِّدات مع yield، والمزخرِفات (decorators)، وlambda/map/filter مقابل صيغ الإنشاء، وتلميحات الأنواع، ومديرو السياق، وأدوات المكتبة القياسية التي يستخدمها كل مطوّر بايثون: collections وitertools وdatetime وjson.'),
  lessons: [
    {
      id: 'py6-1', minutes: 8, title: t('Iterators, generators and yield', 'المكرِّرات والمولِّدات وyield'),
      points: {
        en: [
          'An iterable is anything you can loop over; iter(x) gets an iterator, and next(it) returns the next item until StopIteration is raised — that is how for works under the hood.',
          'A generator function contains yield: calling it returns a generator object, and each next() resumes the function until the next yield, keeping local state between calls.',
          'Generators are lazy: they produce one item at a time, so you can process a 2 GB log file or an infinite sequence with constant memory.',
          'A generator can be consumed only once; after it is exhausted, looping again yields nothing. Wrap with list() if you need the values twice.',
          'yield from other_iterable delegates to another generator, and generators chain nicely into pipelines: read lines → parse → filter → sum.',
        ],
        ar: [
          'الكائن القابل للتكرار (iterable) هو أي شيء يمكنك المرور عليه بحلقة؛ تعطيك iter(x) مكرِّرًا (iterator)، وتُرجع next(it) العنصر التالي إلى أن يُرمى StopIteration، وهكذا تعمل for في الخفاء.',
          'دالة المولِّد (generator) تحتوي على yield: استدعاؤها يُرجع كائن مولِّد، وكل next() تستأنف الدالة حتى yield التالية مع الاحتفاظ بالحالة المحلية بين الاستدعاءات.',
          'المولِّدات كسولة (lazy): تُنتج عنصرًا واحدًا في كل مرة، فتستطيع معالجة ملف سجل بحجم 2 جيجابايت أو تسلسل لا نهائي بذاكرة ثابتة.',
          'لا يُستهلك المولِّد إلا مرة واحدة، وبعد نفاده لا تُنتج الحلقة الثانية شيئًا؛ غلّفه بـ list() إذا احتجت القيم مرتين.',
          'تفوّض yield from other_iterable إلى مولِّد آخر، وتترابط المولِّدات في خطوط معالجة (pipelines) بسلاسة: قراءة الأسطر ← التحليل ← الترشيح ← الجمع.',
        ],
      },
      code: { lang: 'python', src: String.raw`def countdown(n):
    while n > 0:
        yield n
        n -= 1

gen = countdown(3)
print(next(gen), next(gen), next(gen))   # 3 2 1
print(list(gen))                         # [] — exhausted

def read_orders(lines):
    for line in lines:
        name, amount = line.split(",")
        yield name.strip(), int(amount)

def big_orders(orders, minimum):
    for name, amount in orders:
        if amount >= minimum:
            yield name, amount

raw = ["Ali, 12000", "Sara, 55000", "Omar, 80000"]
pipeline = big_orders(read_orders(raw), 50000)
print(sum(amount for _, amount in pipeline))   # 135000

it = iter([10, 20])
print(next(it), next(it), next(it, "done"))    # 10 20 done` },
      sources: [PY('tutorial/classes.html#generators', 'Generators'), PY('howto/functional.html#generators', 'Functional Programming HOWTO: Generators')],
    },
    {
      id: 'py6-2', minutes: 9, title: t('Decorators', 'المزخرِفات (Decorators)'),
      points: {
        en: [
          'Functions are objects: you can pass them as arguments, return them and store them. A decorator is a function that takes a function and returns a new (wrapped) function.',
          '@timer above def f(): is shorthand for f = timer(f). The wrapper usually accepts *args, **kwargs and calls the original.',
          'Always apply functools.wraps(func) to the wrapper so the decorated function keeps its __name__ and docstring (important for Flask routes and debugging).',
          'A decorator that takes arguments (@retry(times=3)) is a function that returns a decorator — three levels of nesting.',
          'You already use decorators from libraries: @property, @dataclass, @app.route in Flask, @pytest.fixture and @functools.cache for memoization.',
        ],
        ar: [
          'الدوال كائنات: يمكنك تمريرها كمعاملات وإرجاعها وتخزينها. والمزخرِف (decorator) دالة تأخذ دالة وتُرجع دالة جديدة مغلَّفة.',
          'كتابة @timer فوق def f(): اختصار لـ f = timer(f)، والدالة المغلِّفة تقبل عادةً *args و**kwargs وتستدعي الدالة الأصلية.',
          'طبّق دائمًا functools.wraps(func) على الدالة المغلِّفة لتحتفظ الدالة المزخرفة باسمها __name__ وسلسلة توثيقها (مهم لمسارات Flask ولتصحيح الأخطاء).',
          'المزخرِف الذي يأخذ معاملات (@retry(times=3)) دالةٌ تُرجع مزخرِفًا، أي ثلاثة مستويات من التداخل.',
          'أنت تستخدم مزخرِفات المكتبات بالفعل: @property و@dataclass و@app.route في Flask و@pytest.fixture و@functools.cache للتخزين المؤقت للنتائج (memoization).',
        ],
      },
      code: { lang: 'python', src: String.raw`import functools
import time

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.perf_counter() - start:.4f}s")
        return result
    return wrapper

def repeat(times):                 # decorator with arguments
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            return [func(*args, **kwargs) for _ in range(times)]
        return wrapper
    return decorator

@timer
def total(prices):
    """Sum a list of prices."""
    return sum(prices)

@repeat(times=2)
def greet(name):
    return f"Hi {name}"

print(total([1000, 2500]))         # total took 0.0000s / 3500
print(total.__name__, total.__doc__)   # total Sum a list of prices.
print(greet("Huda"))               # ['Hi Huda', 'Hi Huda']

@functools.cache
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print(fib(80))                     # 23416728348467685` },
      sources: [PY('glossary.html#term-decorator', 'Glossary: decorator'), PY('library/functools.html', 'functools — Higher-order functions')],
    },
    {
      id: 'py6-3', minutes: 6, title: t('lambda, map and filter vs comprehensions', 'lambda وmap وfilter مقابل صيغ الإنشاء'),
      points: {
        en: [
          'lambda args: expression creates a small anonymous function; it can only contain one expression, no statements.',
          'The best place for a lambda is a key or callback argument: sorted(users, key=lambda u: u["age"]), max(items, key=...).',
          'map(func, iterable) applies a function to every item and filter(func, iterable) keeps items where func returns truthy; both return lazy iterators.',
          'Comprehensions are usually more readable: [p * 2 for p in prices if p > 0] beats list(map(lambda p: p * 2, filter(lambda p: p > 0, prices))).',
          'map with an existing named function is fine and clear: list(map(int, "3 4 5".split())). Do not assign lambdas to names — use def instead (PEP 8).',
        ],
        ar: [
          'تُنشئ lambda args: expression دالة صغيرة مجهولة الاسم، ولا يمكن أن تحتوي إلا على تعبير واحد دون جمل.',
          'أفضل مكان لـ lambda هو معامل المفتاح أو دالة الاستدعاء الراجع: sorted(users, key=lambda u: u["age"]) وmax(items, key=...).',
          'تطبّق map(func, iterable) دالة على كل عنصر، وتُبقي filter(func, iterable) العناصر التي تُرجع لها func قيمة truthy، وكلاهما يُرجع مكرِّرًا كسولًا.',
          'صيغ الإنشاء أوضح غالبًا: [p * 2 for p in prices if p > 0] أفضل من list(map(lambda p: p * 2, filter(lambda p: p > 0, prices))).',
          'استخدام map مع دالة مسمّاة موجودة جيد وواضح: list(map(int, "3 4 5".split())). ولا تُسند lambda إلى اسم، بل استخدم def بدلًا منها (حسب PEP 8).',
        ],
      },
      code: { lang: 'python', src: String.raw`users = [{"name": "Ali", "age": 31}, {"name": "Noor", "age": 24}, {"name": "Saif", "age": 40}]

youngest = min(users, key=lambda u: u["age"])
print(youngest["name"])                       # Noor

nums = list(map(int, "3 4 5".split()))
print(nums)                                   # [3, 4, 5]

adults_30 = list(filter(lambda u: u["age"] >= 30, users))
print([u["name"] for u in adults_30])         # ['Ali', 'Saif']

# Same result, more readable:
print([u["name"] for u in users if u["age"] >= 30])   # ['Ali', 'Saif']` },
      sources: [PY('tutorial/controlflow.html#lambda-expressions', 'Lambda Expressions'), PY('library/functions.html#map', 'Built-in Functions: map')],
    },
    {
      id: 'py6-4', minutes: 8, title: t('Type hints', 'تلميحات الأنواع (Type hints)'),
      points: {
        en: [
          'Type hints annotate parameters, return values and variables: def fare(km: float) -> int:. Python does NOT enforce them at runtime; tools like mypy, pyright and your editor check them.',
          'Use built-in generics directly (3.9+): list[int], dict[str, float], tuple[int, int], set[str] — no need to import List or Dict from typing.',
          'Write optional values as X | None (3.10+): def find(id: int) -> User | None:, and unions as int | str.',
          'TypedDict describes the shape of a dict (handy for JSON): class BookDict(TypedDict): title: str; price: int. Callable[[int], str] describes functions.',
          'Since Python 3.12 you can write generic functions and aliases with the new syntax: def first[T](items: list[T]) -> T: and type Pair = tuple[int, int].',
          'Hints double as documentation and enable autocomplete; libraries like Pydantic, dataclasses and FastAPI read them at runtime.',
        ],
        ar: [
          'تشرح تلميحات الأنواع المعاملات والقيم المُرجعة والمتغيرات: def fare(km: float) -> int:. لا تفرضها بايثون أثناء التشغيل، بل تفحصها أدوات مثل mypy وpyright ومحررك.',
          'استخدم الأنواع العامة المدمجة مباشرة (من 3.9): list[int] وdict[str, float] وtuple[int, int] وset[str]، دون حاجة لاستيراد List أو Dict من typing.',
          'اكتب القيم الاختيارية بالصيغة X | None (من 3.10): def find(id: int) -> User | None:، والاتحادات بالصيغة int | str.',
          'يصف TypedDict شكل القاموس (مفيد مع JSON): class BookDict(TypedDict): title: str; price: int، ويصف Callable[[int], str] الدوال.',
          'منذ Python 3.12 يمكنك كتابة الدوال العامة والأسماء المستعارة بالصياغة الجديدة: def first[T](items: list[T]) -> T: وtype Pair = tuple[int, int].',
          'تعمل التلميحات كتوثيق وتمكّن الإكمال التلقائي، وتقرؤها مكتبات مثل Pydantic وdataclasses وFastAPI أثناء التشغيل.',
        ],
      },
      code: { lang: 'python', src: String.raw`from typing import TypedDict

class BookDict(TypedDict):
    title: str
    price: int

def cheapest(books: list[BookDict]) -> BookDict | None:
    if not books:
        return None
    return min(books, key=lambda b: b["price"])

def first[T](items: list[T]) -> T:      # Python 3.12+ generic syntax
    return items[0]

stock: dict[str, int] = {"tea": 40}
catalog: list[BookDict] = [{"title": "SQL", "price": 18000}, {"title": "Flask", "price": 25000}]

print(cheapest(catalog))     # {'title': 'SQL', 'price': 18000}
print(cheapest([]))          # None
print(first(["a", "b"]))     # a

def fare(km: float) -> int:
    return round(km * 750)
print(fare(2))               # 1500
# fare("2") is flagged by mypy, but Python itself never checks the hint:
# it only fails later, when round() receives the string "2" * 750` },
      sources: [PY('library/typing.html', 'typing — Support for type hints'), { label: 'mypy — Type hints cheat sheet', url: 'https://mypy.readthedocs.io/en/stable/cheat_sheet_py3.html' }],
    },
    {
      id: 'py6-5', minutes: 7, title: t('Context managers', 'مديرو السياق (Context managers)'),
      points: {
        en: [
          'A context manager sets something up and guarantees cleanup: with open(...), with lock:, with conn: (a database transaction).',
          'The with statement calls __enter__ at the start (its return value goes to "as name") and __exit__ at the end — even if an exception is raised inside.',
          'The easiest way to write one is @contextlib.contextmanager: a generator that yields once; code before yield is setup, code in finally after yield is cleanup.',
          'Combine several managers in one with statement, using parentheses across lines (official since 3.10): with (open(a) as src, open(b, "w") as dst):.',
          'contextlib also offers suppress(FileNotFoundError) to ignore a specific error and ExitStack for a dynamic number of resources.',
        ],
        ar: [
          'يهيّئ مدير السياق شيئًا ويضمن تنظيفه: with open(...) وwith lock: وwith conn: (معاملة قاعدة بيانات).',
          'تستدعي جملة with الدالة __enter__ في البداية (وقيمتها المُرجعة تذهب إلى "as name") و__exit__ في النهاية، حتى لو رُمي استثناء داخل الكتلة.',
          'أسهل طريقة لكتابة مدير سياق هي @contextlib.contextmanager: مولِّد يُنفّذ yield مرة واحدة؛ ما قبل yield للتهيئة، وما في finally بعدها للتنظيف.',
          'اجمع عدة مديرين في جملة with واحدة باستخدام الأقواس عبر الأسطر (رسميًا منذ 3.10): with (open(a) as src, open(b, "w") as dst):.',
          'توفر contextlib أيضًا suppress(FileNotFoundError) لتجاهل خطأ محدد، وExitStack لعدد متغير من الموارد.',
        ],
      },
      code: { lang: 'python', src: String.raw`import time
from contextlib import contextmanager, suppress
from pathlib import Path

@contextmanager
def timed(label):
    start = time.perf_counter()
    try:
        yield start
    finally:
        print(f"{label}: {time.perf_counter() - start:.3f}s")

with timed("report"):
    total = sum(range(1_000_000))
print(total)                    # 499999500000

class Transaction:
    def __enter__(self):
        print("BEGIN")
        return self
    def __exit__(self, exc_type, exc, tb):
        print("ROLLBACK" if exc_type else "COMMIT")
        return False            # don't swallow exceptions

with Transaction():
    print("insert order")       # BEGIN / insert order / COMMIT

with suppress(FileNotFoundError):
    Path("missing.txt").unlink()
print("still running")` },
      sources: [PY('library/contextlib.html', 'contextlib — Utilities for with-statement contexts'), PY('reference/datamodel.html#context-managers', 'Data model: With Statement Context Managers')],
    },
    {
      id: 'py6-6', minutes: 9, title: t('Standard library essentials', 'أساسيات المكتبة القياسية'),
      points: {
        en: [
          'collections.Counter counts hashable items: Counter(words).most_common(3). defaultdict(list) creates missing keys automatically — perfect for grouping.',
          'itertools provides fast iterator building blocks: chain (join iterables), islice (slice any iterator), groupby (group consecutive items — sort first!), product, combinations and batched (3.12+).',
          'datetime handles dates and times: date.today(), datetime.now(), timedelta(days=7) for arithmetic, strftime("%Y-%m-%d") to format and strptime / fromisoformat to parse.',
          'Use timezone-aware datetimes for anything stored or compared across systems: datetime.now(ZoneInfo("Asia/Baghdad")) or datetime.now(timezone.utc).',
          'json (from the files unit) plus default=str lets you serialize objects like datetimes; other daily helpers: random, math, statistics, re, os, sys, shutil, uuid.',
          '"Batteries included": before installing a package, check the standard library docs — the module you need is often already there.',
        ],
        ar: [
          'تَعُدّ collections.Counter العناصر القابلة للتجزئة: Counter(words).most_common(3)، وتنشئ defaultdict(list) المفاتيح الغائبة تلقائيًا، وهي مثالية للتجميع.',
          'توفر itertools لبنات سريعة للمكرِّرات: chain (وصل الكائنات القابلة للتكرار) وislice (تقطيع أي مكرِّر) وgroupby (تجميع العناصر المتتالية، فرتّب أولًا!) وproduct وcombinations وbatched (من 3.12).',
          'تتعامل datetime مع التواريخ والأوقات: date.today() وdatetime.now() وtimedelta(days=7) للحساب، وstrftime("%Y-%m-%d") للتنسيق، وstrptime / fromisoformat للتحليل.',
          'استخدم أوقاتًا مدركة للمنطقة الزمنية لكل ما يُخزَّن أو يُقارن بين الأنظمة: datetime.now(ZoneInfo("Asia/Baghdad")) أو datetime.now(timezone.utc).',
          'تسمح json (من وحدة الملفات) مع default=str بتحويل كائنات مثل التواريخ، ومن الأدوات اليومية الأخرى: random وmath وstatistics وre وos وsys وshutil وuuid.',
          '"البطاريات مرفقة" (Batteries included): قبل تثبيت حزمة راجع توثيق المكتبة القياسية، فالوحدة التي تحتاجها غالبًا موجودة بالفعل.',
        ],
      },
      code: { lang: 'python', src: String.raw`import json
from collections import Counter, defaultdict
from datetime import date, datetime, timedelta, timezone
from itertools import batched, chain, groupby

orders = [("Baghdad", 12000), ("Basra", 8000), ("Baghdad", 30000), ("Erbil", 5000)]

cities = Counter(city for city, _ in orders)
print(cities.most_common(1))            # [('Baghdad', 2)]

by_city = defaultdict(list)
for city, amount in orders:
    by_city[city].append(amount)
print(dict(by_city))                    # {'Baghdad': [12000, 30000], 'Basra': [8000], 'Erbil': [5000]}

for city, group in groupby(sorted(orders), key=lambda o: o[0]):
    print(city, sum(a for _, a in group))
print(list(batched(range(7), 3)))       # [(0, 1, 2), (3, 4, 5), (6,)]
print(list(chain([1, 2], (3,))))        # [1, 2, 3]

due = date(2026, 12, 12) + timedelta(days=30)
print(due.isoformat(), due.strftime("%d/%m/%Y"))   # 2027-01-11 11/01/2027
stamp = datetime(2026, 12, 12, 9, 30, tzinfo=timezone.utc)
print(json.dumps({"at": stamp}, default=str))      # {"at": "2026-12-12 09:30:00+00:00"}` },
      sources: [PY('library/collections.html', 'collections — Container datatypes'), PY('library/itertools.html', 'itertools — Functions creating iterators')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What does calling a function that contains yield return?', 'ماذا يُرجع استدعاء دالة تحتوي على yield؟'),
      options: t(['The first yielded value', 'A list of all values', 'None', 'A generator object'], ['أول قيمة تُعطيها yield', 'قائمة بكل القيم', 'None', 'كائن مولِّد (generator)']), answer: 3,
      why: t('The body does not run until you iterate; you get a generator object.', 'لا يُنفَّذ الجسم حتى تكرر عليه، وتحصل على كائن مولِّد.') },
    { type: 'tf', q: t('Python raises an error at runtime if you pass a str to a parameter annotated as int.', 'ترمي بايثون خطأً أثناء التشغيل إذا مرّرت str لمعامل مُلمَّح بأنه int.'), answer: false,
      why: t('Type hints are not enforced at runtime; static checkers like mypy report it.', 'لا تُفرض تلميحات الأنواع أثناء التشغيل؛ تبلّغ عنها أدوات الفحص الساكن مثل mypy.') },
    { type: 'fill', q: t('Keep the wrapped function\'s name and docstring.', 'حافظ على اسم الدالة المغلَّفة وسلسلة توثيقها.'),
      template: 'def timer(func):\n    @functools.___(func)\n    def wrapper(*args, **kwargs): ...',
      options: ['wraps', 'cache', 'partial', 'reduce'], answer: 0,
      why: t('functools.wraps copies __name__, __doc__ and other metadata to the wrapper.', 'تنسخ functools.wraps الاسم __name__ والتوثيق __doc__ وبيانات وصفية أخرى إلى الدالة المغلِّفة.') },
    { type: 'mcq', q: t('Which type hint means "an int or nothing" in modern Python?', 'أي تلميح نوع يعني "عدد صحيح أو لا شيء" في بايثون الحديثة؟'),
      options: ['int?', 'int | None', 'Optional(int)', 'int or None'], answer: 1,
      why: t('Since 3.10 unions use |, so int | None (equivalent to Optional[int]).', 'منذ 3.10 تستخدم الاتحادات |، لذا int | None (تكافئ Optional[int]).') },
    { type: 'bug', q: t('This should print each city with its order count, but some cities appear twice. Which line is wrong?', 'يجب أن يطبع هذا كل مدينة مع عدد طلباتها، لكن بعض المدن تظهر مرتين. أي سطر خاطئ؟'),
      lines: ['from itertools import groupby', 'cities = ["Basra", "Erbil", "Basra"]', 'for city, grp in groupby(cities):', '    print(city, len(list(grp)))'], answer: 2,
      why: t('groupby only groups consecutive items; iterate groupby(sorted(cities)) — or use Counter.', 'تجمع groupby العناصر المتتالية فقط؛ كرّر على groupby(sorted(cities)) أو استخدم Counter.') },
    { type: 'order', q: t('Order the parts of a @contextmanager function.', 'رتّب أجزاء دالة @contextmanager.'),
      items: t(['Setup code (acquire the resource)', 'try: yield the resource', 'finally: cleanup code'], ['شيفرة التهيئة (الحصول على المورد)', 'try: yield للمورد', 'finally: شيفرة التنظيف']),
      why: t('Setup runs before yield, the with-block runs at yield, cleanup runs in finally.', 'تُنفَّذ التهيئة قبل yield، وكتلة with عند yield، والتنظيف في finally.') },
    { type: 'mcq', q: t('Counter("banana").most_common(1) returns…', 'تُرجع Counter("banana").most_common(1)…'),
      options: ["[('b', 1)]", "[('n', 2)]", "[('a', 3)]", "{'a': 3}"], answer: 2,
      why: t('"a" appears 3 times, the most frequent letter.', 'يظهر "a" ثلاث مرات، وهو الحرف الأكثر تكرارًا.') },
    { type: 'tf', q: t('A generator can be iterated again from the start after it is exhausted.', 'يمكن التكرار على المولِّد من البداية مجددًا بعد نفاده.'), answer: false,
      why: t('Generators are single-use; create a new one or store the values in a list.', 'المولِّدات تُستخدم مرة واحدة؛ أنشئ مولِّدًا جديدًا أو خزّن القيم في قائمة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build "logstats.py" that analyses a large web-server log for an Iraqi e-commerce site: a generator pipeline reads lines lazily, parses them into a TypedDict, filters errors, and yields results; a @timer decorator measures the run; a context manager writes the JSON report atomically; Counter/defaultdict produce top URLs, status codes and orders per hour (datetime). Fully type-hinted.',
      'ابنِ "logstats.py" لتحليل سجل خادم ويب كبير لموقع تجارة إلكترونية عراقي: خط معالجة من المولِّدات يقرأ الأسطر بكسل ويحلّلها إلى TypedDict ويرشّح الأخطاء ويُنتج النتائج، ومزخرِف @timer يقيس زمن التشغيل، ومدير سياق يكتب تقرير JSON بشكل ذري، وتنتج Counter/defaultdict أكثر الروابط طلبًا ورموز الحالة والطلبات في كل ساعة (datetime). مع تلميحات أنواع كاملة.'),
    checklist: t(['The file is never fully loaded into memory (generators only)', '@timer uses functools.wraps', 'Report writing uses a custom context manager (with)', 'Counter, defaultdict and at least one itertools function are used', 'Every function has type hints using list[...] / X | None syntax', 'Datetimes are parsed and timezone-aware'],
      ['لا يُحمَّل الملف كاملًا في الذاكرة أبدًا (مولِّدات فقط)', 'يستخدم @timer الدالة functools.wraps', 'تستخدم كتابة التقرير مدير سياق مخصصًا (with)', 'تُستخدم Counter وdefaultdict ودالة واحدة على الأقل من itertools', 'لكل دالة تلميحات أنواع بصيغة list[...] / X | None', 'تُحلَّل التواريخ وتكون مدركة للمنطقة الزمنية']),
    xp: 50,
  },
};

/* ============================== py7 ============================== */
const py7 = {
  id: 'py7', level: 'pro', icon: 'FlaskConical',
  title: t('Web with Flask', 'الويب باستخدام Flask'),
  desc: t('Build web apps and JSON APIs with Flask 3: the app object and routes, dynamic URLs, request and response, Jinja templates, forms and POST, jsonify, Blueprints, Flask-SQLAlchemy and configuration with environment variables.',
    'ابنِ تطبيقات ويب وواجهات JSON باستخدام Flask 3: كائن التطبيق والمسارات، والروابط الديناميكية، والطلب والاستجابة، وقوالب Jinja، والنماذج وPOST، وjsonify، والـ Blueprints، وFlask-SQLAlchemy، والإعداد عبر متغيرات البيئة.'),
  lessons: [
    {
      id: 'py7-1', minutes: 7, title: t('Your first Flask app and routes', 'أول تطبيق Flask والمسارات'),
      points: {
        en: [
          'Flask is a lightweight WSGI web framework: install it in a venv with python -m pip install flask (Flask 3.x supports current Python 3 versions).',
          'app = Flask(__name__) creates the application; __name__ tells Flask where to find templates and static files.',
          'The @app.route("/path") decorator maps a URL to a view function; whatever the function returns (a string, dict, tuple or Response) becomes the HTTP response.',
          'Run the development server with flask --app app run --debug: debug mode reloads on code changes and shows an interactive traceback — never enable it in production.',
          'Routes accept only GET by default; use methods=["GET", "POST"] or the shortcuts @app.get and @app.post. Visiting an unknown URL returns 404 automatically.',
        ],
        ar: [
          'Flask إطار ويب خفيف مبني على WSGI: ثبّته داخل venv بالأمر python -m pip install flask (ويدعم Flask 3.x إصدارات Python 3 الحالية).',
          'يُنشئ app = Flask(__name__) التطبيق، ويخبر __name__ إطار Flask بمكان القوالب والملفات الثابتة.',
          'يربط المزخرِف @app.route("/path") رابطًا بدالة عرض (view function)، وكل ما تُرجعه الدالة (نص أو قاموس أو صف أو Response) يصبح استجابة HTTP.',
          'شغّل خادم التطوير بـ flask --app app run --debug: وضع التصحيح يعيد التحميل عند تغيير الشيفرة ويعرض تتبع أخطاء تفاعليًا، ولا تفعّله أبدًا في بيئة الإنتاج.',
          'تقبل المسارات GET فقط افتراضيًا؛ استخدم methods=["GET", "POST"] أو الاختصارين @app.get و@app.post. وزيارة رابط غير معروف تُرجع 404 تلقائيًا.',
        ],
      },
      code: { lang: 'python', src: String.raw`# app.py — run with:  flask --app app run --debug
from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return "<h1>Welcome to Dar Al-Kutub</h1>"

@app.get("/about")
def about():
    return {"shop": "Dar Al-Kutub", "city": "Baghdad"}   # dict -> JSON

@app.route("/contact", methods=["GET", "POST"])
def contact():
    return "Contact page"

if __name__ == "__main__":
    with app.test_client() as client:          # quick check without a browser
        print(client.get("/about").get_json()) # {'city': 'Baghdad', 'shop': 'Dar Al-Kutub'}
        print(client.get("/nope").status_code) # 404` },
      sources: [FLASK('quickstart/', 'Quickstart'), FLASK('installation/', 'Installation')],
    },
    {
      id: 'py7-2', minutes: 8, title: t('Dynamic routes, request and response', 'المسارات الديناميكية والطلب والاستجابة'),
      points: {
        en: [
          'Variable URL parts use angle brackets: @app.route("/books/<int:book_id>"); converters include string (default), int, float, path and uuid, and the value arrives as a function argument.',
          'url_for("view_name", book_id=3) builds URLs from function names, so links do not break when you change a path; redirect(url_for(...)) sends the browser elsewhere.',
          'The request object (from flask import request) exposes the current request: request.args (query string), request.form, request.get_json(), request.headers, request.method.',
          'Return a tuple to set status and headers: return {"error": "not found"}, 404. abort(404) stops the view immediately with an HTTP error.',
          'make_response() gives full control (cookies, headers); for most views returning a string, dict or (body, status) is enough.',
        ],
        ar: [
          'تُكتب أجزاء الرابط المتغيرة بين قوسين زاويين: @app.route("/books/<int:book_id>")، والمحوّلات تشمل string (الافتراضي) وint وfloat وpath وuuid، وتصل القيمة كمعامل للدالة.',
          'تبني url_for("view_name", book_id=3) الروابط من أسماء الدوال فلا تنكسر الروابط عند تغيير المسار، وترسل redirect(url_for(...)) المتصفح إلى مكان آخر.',
          'يكشف كائن الطلب (from flask import request) تفاصيل الطلب الحالي: request.args (سلسلة الاستعلام) وrequest.form وrequest.get_json() وrequest.headers وrequest.method.',
          'أرجِع صفًا لتحديد الحالة والترويسات: return {"error": "not found"}, 404، وتوقف abort(404) دالة العرض فورًا بخطأ HTTP.',
          'تمنحك make_response() تحكمًا كاملًا (ملفات تعريف الارتباط والترويسات)، وفي معظم دوال العرض يكفي إرجاع نص أو قاموس أو (المحتوى، الحالة).',
        ],
      },
      code: { lang: 'python', src: String.raw`from flask import Flask, abort, redirect, request, url_for

app = Flask(__name__)
BOOKS = {1: "The Arabian Nights", 2: "Learning Python"}

@app.get("/books/<int:book_id>")
def book_detail(book_id):
    if book_id not in BOOKS:
        abort(404)
    return {"id": book_id, "title": BOOKS[book_id]}

@app.get("/search")
def search():
    q = request.args.get("q", "").lower()          # /search?q=python
    hits = [t for t in BOOKS.values() if q in t.lower()]
    return {"query": q, "results": hits}

@app.get("/latest")
def latest():
    return redirect(url_for("book_detail", book_id=max(BOOKS)))

if __name__ == "__main__":
    c = app.test_client()
    print(c.get("/books/1").get_json())         # {'id': 1, 'title': 'The Arabian Nights'}
    print(c.get("/books/9").status_code)        # 404
    print(c.get("/search?q=python").get_json()["results"])  # ['Learning Python']
    print(c.get("/latest").headers["Location"]) # /books/2` },
      sources: [FLASK('quickstart/#variable-rules', 'Variable Rules'), FLASK('quickstart/#accessing-request-data', 'Accessing Request Data')],
    },
    {
      id: 'py7-3', minutes: 8, title: t('Jinja templates', 'قوالب Jinja'),
      points: {
        en: [
          'render_template("books.html", books=books) renders a Jinja file from the templates/ folder, passing variables by keyword.',
          '{{ expression }} outputs a value and {% statement %} runs logic: {% for b in books %} … {% endfor %}, {% if user %} … {% else %} … {% endif %}.',
          'Flask enables autoescaping for .html templates, so user input like <script> is shown as text — this protects you from XSS. Only use |safe for HTML you trust.',
          'Template inheritance avoids repetition: base.html defines {% block content %}{% endblock %}, and child pages use {% extends "base.html" %} and fill the block.',
          'Filters transform values: {{ name|title }}, {{ price|round }}, {{ items|length }}; url_for() and static files work inside templates: url_for("static", filename="style.css").',
        ],
        ar: [
          'تعرض render_template("books.html", books=books) ملف Jinja من مجلد templates/ وتمرر المتغيرات كمعاملات مسمّاة.',
          'يطبع {{ expression }} قيمة، وينفّذ {% statement %} منطقًا: {% for b in books %} … {% endfor %} و{% if user %} … {% else %} … {% endif %}.',
          'يفعّل Flask الهروب التلقائي (autoescaping) لقوالب .html، فيظهر إدخال المستخدم مثل <script> كنص، وهذا يحميك من هجمات XSS. لا تستخدم |safe إلا لـ HTML تثق به.',
          'وراثة القوالب تمنع التكرار: يعرّف base.html الكتلة {% block content %}{% endblock %}، وتستخدم الصفحات الفرعية {% extends "base.html" %} وتملأ الكتلة.',
          'تحوّل المرشحات (filters) القيم: {{ name|title }} و{{ price|round }} و{{ items|length }}، وتعمل url_for() والملفات الثابتة داخل القوالب: url_for("static", filename="style.css").',
        ],
      },
      code: { lang: 'html', src: String.raw`<!-- templates/base.html -->
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <title>{% block title %}مكتبتي{% endblock %}</title>
    <link rel="stylesheet" href="{{ url_for('static', filename='style.css') }}">
  </head>
  <body>
    <main>{% block content %}{% endblock %}</main>
  </body>
</html>

<!-- templates/books.html -->
{% extends "base.html" %}
{% block title %}Books ({{ books|length }}){% endblock %}
{% block content %}
  {% for b in books %}
    <article>
      <h2>{{ b.title }}</h2>          {# autoescaped #}
      <p>{{ "{:,}".format(b.price) }} IQD</p>
    </article>
  {% else %}
    <p>No books yet.</p>
  {% endfor %}
{% endblock %}

<!-- app.py:  return render_template("books.html", books=books) -->` },
      sources: [FLASK('templating/', 'Templates'), FLASK('tutorial/templates/', 'Tutorial: Templates')],
    },
    {
      id: 'py7-4', minutes: 8, title: t('Forms and POST', 'النماذج وطلبات POST'),
      points: {
        en: [
          'An HTML <form method="post"> sends fields to a view that allows POST; read them with request.form["title"] (KeyError → 400 Bad Request) or request.form.get("title", "").',
          'Always validate on the server: strip text, convert numbers with try/except, check required fields and ranges; never trust client-side checks alone.',
          'Use the Post/Redirect/Get pattern: after a successful POST, return redirect(url_for(...)) so refreshing the page does not resubmit the form.',
          'flash("Book added") stores a one-time message in the session; templates show it with get_flashed_messages(). Sessions need app.secret_key (from config, never hard-coded in production).',
          'For bigger forms and CSRF protection, the Flask-WTF extension adds form classes, validators and CSRF tokens.',
        ],
        ar: [
          'يرسل نموذج HTML <form method="post"> الحقول إلى دالة عرض تسمح بـ POST، وتقرؤها بـ request.form["title"] (يؤدي KeyError إلى 400 Bad Request) أو request.form.get("title", "").',
          'تحقق دائمًا في الخادم: نظّف النصوص، وحوّل الأرقام داخل try/except، وافحص الحقول المطلوبة والمدى؛ ولا تثق بفحوص جهة العميل وحدها.',
          'استخدم نمط Post/Redirect/Get: بعد POST ناجح أرجِع redirect(url_for(...)) كي لا يؤدي تحديث الصفحة إلى إعادة إرسال النموذج.',
          'تخزّن flash("Book added") رسالة لمرة واحدة في الجلسة، وتعرضها القوالب عبر get_flashed_messages(). وتحتاج الجلسات إلى app.secret_key (من الإعدادات، ولا تُكتب مباشرة في الشيفرة في الإنتاج).',
          'للنماذج الأكبر وحماية CSRF تضيف إضافة Flask-WTF أصناف النماذج والمتحققات ورموز CSRF.',
        ],
      },
      code: { lang: 'python', src: String.raw`from flask import Flask, flash, redirect, render_template_string, request, url_for

app = Flask(__name__)
app.secret_key = "dev-only-change-me"
BOOKS = []

FORM = """
{% for m in get_flashed_messages() %}<p>{{ m }}</p>{% endfor %}
<form method="post">
  <input name="title" required> <input name="price" type="number">
  <button>Add</button>
</form>
<ul>{% for b in books %}<li>{{ b.title }} — {{ b.price }}</li>{% endfor %}</ul>
"""

@app.route("/books/new", methods=["GET", "POST"])
def new_book():
    if request.method == "POST":
        title = request.form.get("title", "").strip()
        try:
            price = int(request.form.get("price", ""))
        except ValueError:
            price = -1
        if not title or price < 0:
            flash("Title and a valid price are required")
        else:
            BOOKS.append({"title": title, "price": price})
            flash(f"Added {title}")
            return redirect(url_for("new_book"))     # Post/Redirect/Get
    return render_template_string(FORM, books=BOOKS)

if __name__ == "__main__":
    c = app.test_client()
    r = c.post("/books/new", data={"title": "Python 101", "price": "15000"})
    print(r.status_code)                             # 302
    print("Added Python 101" in c.get("/books/new").text)   # True
    print(c.post("/books/new", data={"title": ""}).status_code)  # 200 (form shown again)` },
      sources: [FLASK('quickstart/#the-request-object', 'The Request Object'), FLASK('patterns/flashing/', 'Message Flashing')],
    },
    {
      id: 'py7-5', minutes: 8, title: t('JSON APIs and Blueprints', 'واجهات JSON والـ Blueprints'),
      points: {
        en: [
          'Returning a dict or list from a view produces a JSON response automatically; jsonify(...) does the same explicitly and works with any JSON-serializable value.',
          'Read JSON bodies with request.get_json(); validate the fields and return clear errors with proper status codes: 400 bad input, 404 missing, 201 created.',
          'Register error handlers (@app.errorhandler(404)) to return JSON errors for API clients instead of HTML pages.',
          'A Blueprint groups related routes (books, auth, admin) in their own module: bp = Blueprint("books", __name__, url_prefix="/api/books"), then app.register_blueprint(bp).',
          'Combine Blueprints with an application factory (def create_app(): ... return app) so tests and production can build apps with different configs.',
        ],
        ar: [
          'إرجاع قاموس أو قائمة من دالة العرض يُنتج استجابة JSON تلقائيًا، وتفعل jsonify(...) الشيء نفسه صراحةً وتعمل مع أي قيمة قابلة للتحويل إلى JSON.',
          'اقرأ أجسام JSON بـ request.get_json()، وتحقق من الحقول وأرجِع أخطاء واضحة برموز الحالة الصحيحة: 400 لإدخال خاطئ و404 لغير الموجود و201 لما أُنشئ.',
          'سجّل معالجات الأخطاء (@app.errorhandler(404)) لإرجاع أخطاء بصيغة JSON لعملاء الواجهة بدل صفحات HTML.',
          'يجمع الـ Blueprint المسارات المترابطة (الكتب، المصادقة، الإدارة) في وحدة خاصة بها: bp = Blueprint("books", __name__, url_prefix="/api/books") ثم app.register_blueprint(bp).',
          'اجمع الـ Blueprints مع مصنع التطبيق (application factory) def create_app(): ... return app، لتتمكن الاختبارات وبيئة الإنتاج من بناء تطبيقات بإعدادات مختلفة.',
        ],
      },
      code: { lang: 'python', src: String.raw`from flask import Blueprint, Flask, jsonify, request

bp = Blueprint("books", __name__, url_prefix="/api/books")
BOOKS = [{"id": 1, "title": "Baghdad Diaries", "price": 20000}]

@bp.get("/")
def list_books():
    return jsonify(BOOKS)

@bp.post("/")
def create_book():
    data = request.get_json(silent=True) or {}
    if not isinstance(data.get("title"), str) or not isinstance(data.get("price"), int):
        return {"error": "title (str) and price (int) are required"}, 400
    book = {"id": len(BOOKS) + 1, "title": data["title"], "price": data["price"]}
    BOOKS.append(book)
    return book, 201

def create_app():
    app = Flask(__name__)
    app.register_blueprint(bp)

    @app.errorhandler(404)
    def not_found(e):
        return {"error": "not found"}, 404

    return app

if __name__ == "__main__":
    c = create_app().test_client()
    print(c.post("/api/books/", json={"title": "Flask", "price": 25000}).status_code)  # 201
    print(c.post("/api/books/", json={"title": "No price"}).status_code)              # 400
    print(len(c.get("/api/books/").get_json()))                                       # 2
    print(c.get("/api/nothing").get_json())                                           # {'error': 'not found'}` },
      sources: [FLASK('blueprints/', 'Modular Applications with Blueprints'), FLASK('patterns/appfactories/', 'Application Factories')],
    },
    {
      id: 'py7-6', minutes: 9, title: t('Flask-SQLAlchemy, config and environment variables', 'Flask-SQLAlchemy والإعدادات ومتغيرات البيئة'),
      points: {
        en: [
          'Flask-SQLAlchemy integrates the SQLAlchemy ORM: install flask-sqlalchemy, create db = SQLAlchemy(model_class=Base), and call db.init_app(app).',
          'Models are classes with typed columns: id: Mapped[int] = mapped_column(primary_key=True). db.create_all() (inside app.app_context()) creates the tables; use Flask-Migrate/Alembic for schema changes later.',
          'Query with db.session.execute(db.select(Book).order_by(Book.title)).scalars(), fetch one with db.get_or_404(Book, id), add with db.session.add(obj) and save with db.session.commit().',
          'The ORM uses parameterized SQL, which prevents SQL injection — never build SQL strings with f-strings from user input.',
          'Configuration lives in app.config: SECRET_KEY, SQLALCHEMY_DATABASE_URI ("sqlite:///shop.db" locally, PostgreSQL in production) and your own keys.',
          'Read secrets from environment variables, not code: app.config.from_prefixed_env() loads every FLASK_* variable (FLASK_SECRET_KEY → SECRET_KEY), or use os.environ["DATABASE_URL"]; keep a .env file out of Git.',
        ],
        ar: [
          'تدمج Flask-SQLAlchemy مكتبة SQLAlchemy ORM: ثبّت flask-sqlalchemy، وأنشئ db = SQLAlchemy(model_class=Base)، واستدعِ db.init_app(app).',
          'النماذج أصناف بأعمدة ذات أنواع: id: Mapped[int] = mapped_column(primary_key=True). وتنشئ db.create_all() (داخل app.app_context()) الجداول، واستخدم Flask-Migrate/Alembic لتغييرات المخطط لاحقًا.',
          'استعلم بـ db.session.execute(db.select(Book).order_by(Book.title)).scalars()، واجلب سجلًا واحدًا بـ db.get_or_404(Book, id)، وأضف بـ db.session.add(obj) واحفظ بـ db.session.commit().',
          'يستخدم الـ ORM استعلامات SQL ذات معاملات (parameterized)، مما يمنع حقن SQL؛ ولا تبنِ نصوص SQL بـ f-strings من إدخال المستخدم أبدًا.',
          'تعيش الإعدادات في app.config: مثل SECRET_KEY وSQLALCHEMY_DATABASE_URI ("sqlite:///shop.db" محليًا وPostgreSQL في الإنتاج) ومفاتيحك الخاصة.',
          'اقرأ الأسرار من متغيرات البيئة لا من الشيفرة: تحمّل app.config.from_prefixed_env() كل متغير FLASK_* (فيصبح FLASK_SECRET_KEY هو SECRET_KEY)، أو استخدم os.environ["DATABASE_URL"]، وأبقِ ملف .env خارج Git.',
        ],
      },
      code: { lang: 'python', src: String.raw`import os
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

class Base(DeclarativeBase):
    pass

db = SQLAlchemy(model_class=Base)

class Book(db.Model):
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))
    price: Mapped[int]

def create_app():
    app = Flask(__name__)
    app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL", "sqlite:///:memory:")
    app.config["SECRET_KEY"] = "dev"
    app.config.from_prefixed_env()           # FLASK_SECRET_KEY overrides SECRET_KEY
    db.init_app(app)

    @app.get("/books/<int:book_id>")
    def get_book(book_id):
        book = db.get_or_404(Book, book_id)
        return {"id": book.id, "title": book.title, "price": book.price}

    with app.app_context():
        db.create_all()
    return app

if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        db.session.add_all([Book(title="Mesopotamia", price=30000), Book(title="Flask", price=25000)])
        db.session.commit()
        titles = db.session.execute(db.select(Book.title).order_by(Book.title)).scalars().all()
        print(titles)                                         # ['Flask', 'Mesopotamia']
    print(app.test_client().get("/books/1").get_json())       # {'id': 1, 'price': 30000, 'title': 'Mesopotamia'}
    print(app.test_client().get("/books/99").status_code)     # 404` },
      sources: [{ label: 'Flask-SQLAlchemy — Quick Start', url: 'https://flask-sqlalchemy.readthedocs.io/en/stable/quickstart/' }, FLASK('config/', 'Configuration Handling')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which route matches /books/42 and passes 42 as an int?', 'أي مسار يطابق /books/42 ويمرر 42 كعدد int؟'),
      options: ['@app.route("/books/{id}")', '@app.route("/books/:id")', '@app.route("/books/<int:book_id>")', '@app.route("/books/int(id)")'], answer: 2,
      why: t('Flask uses <converter:name> in angle brackets.', 'يستخدم Flask الصيغة <converter:name> بين قوسين زاويين.') },
    { type: 'tf', q: t('Jinja templates rendered by Flask autoescape HTML in .html files by default.', 'تقوم قوالب Jinja التي يعرضها Flask بالهروب التلقائي لـ HTML في ملفات .html افتراضيًا.'), answer: true,
      why: t('Autoescaping protects against XSS; |safe disables it for trusted content.', 'الهروب التلقائي يحمي من XSS، و|safe تعطّله للمحتوى الموثوق.') },
    { type: 'fill', q: t('Return a created resource with the right status code.', 'أرجِع موردًا جديدًا برمز الحالة الصحيح.'),
      template: 'return book, ___',
      options: ['201', '200', '302', '404'], answer: 0,
      why: t('201 Created is the standard response for a successful POST that creates something.', 'الرمز 201 Created هو الاستجابة القياسية لطلب POST ناجح أنشأ شيئًا.') },
    { type: 'mcq', q: t('After a successful form POST, what should the view usually return?', 'بعد إرسال نموذج POST بنجاح، ماذا يجب أن تُرجع دالة العرض عادةً؟'),
      options: t(['The same template again', 'A redirect (Post/Redirect/Get)', 'An empty string', 'abort(200)'], ['القالب نفسه مرة أخرى', 'إعادة توجيه (Post/Redirect/Get)', 'نصًا فارغًا', 'abort(200)']), answer: 1,
      why: t('Redirecting prevents duplicate submissions when the user refreshes.', 'إعادة التوجيه تمنع الإرسال المكرر عندما يحدّث المستخدم الصفحة.') },
    { type: 'bug', q: t('This search endpoint is vulnerable. Which line?', 'نقطة البحث هذه معرّضة للاختراق. أي سطر؟'),
      lines: ['@app.get("/search")', 'def search():', '    q = request.args.get("q", "")', '    rows = db.session.execute(text(f"SELECT * FROM book WHERE title = \'{q}\'"))', '    return [dict(r._mapping) for r in rows]'], answer: 3,
      why: t('Building SQL with an f-string allows SQL injection; use db.select(...) or bound parameters.', 'بناء SQL بـ f-string يسمح بحقن SQL؛ استخدم db.select(...) أو المعاملات المربوطة.') },
    { type: 'order', q: t('Order the steps to add a books Blueprint to an app.', 'رتّب خطوات إضافة Blueprint للكتب إلى تطبيق.'),
      items: ['bp = Blueprint("books", __name__, url_prefix="/api/books")', '@bp.get("/") def list_books(): ...', 'app = Flask(__name__)', 'app.register_blueprint(bp)'],
      why: t('Create the blueprint, attach routes to it, create the app, then register it.', 'أنشئ الـ Blueprint، ثم اربط به المسارات، ثم أنشئ التطبيق، ثم سجّله.') },
    { type: 'tf', q: t('It is fine to hard-code SECRET_KEY and the production database password in app.py.', 'لا بأس بكتابة SECRET_KEY وكلمة مرور قاعدة بيانات الإنتاج مباشرة في app.py.'), answer: false,
      why: t('Secrets belong in environment variables (e.g. from_prefixed_env) and must stay out of Git.', 'مكان الأسرار متغيرات البيئة (مثل from_prefixed_env) ويجب إبقاؤها خارج Git.') },
    { type: 'mcq', q: t('Which object gives you the query string ?q=python in a view?', 'أي كائن يعطيك سلسلة الاستعلام ?q=python داخل دالة العرض؟'),
      options: ['request.form', 'request.json', 'session', 'request.args'], answer: 3,
      why: t('request.args holds URL query parameters; request.form holds POSTed form fields.', 'يحمل request.args معاملات الاستعلام في الرابط، ويحمل request.form حقول النماذج المرسلة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build "Souq Books", a Flask app for a Mutanabbi Street bookshop: an application factory, a books Blueprint with HTML pages (Jinja base layout, list, detail, add form with Post/Redirect/Get and flash) and a JSON API under /api/books (GET list with ?q= search, GET one, POST create). Store books with Flask-SQLAlchemy in SQLite and read SECRET_KEY and DATABASE_URL from the environment.',
      'ابنِ "سوق الكتب"، تطبيق Flask لمكتبة في شارع المتنبي: مصنع تطبيق، وBlueprint للكتب فيه صفحات HTML (قالب Jinja أساسي، وقائمة، وصفحة تفاصيل، ونموذج إضافة بنمط Post/Redirect/Get مع flash)، وواجهة JSON تحت /api/books (GET للقائمة مع بحث ?q=، وGET لكتاب واحد، وPOST للإنشاء). خزّن الكتب بـ Flask-SQLAlchemy في SQLite، واقرأ SECRET_KEY وDATABASE_URL من البيئة.'),
    checklist: t(['create_app() factory registers the Blueprint and error handlers', 'Templates extend base.html and nothing uses |safe on user data', 'Form and JSON input are validated with clear 400 errors', 'POST endpoints return 201 / redirect correctly', 'All queries use the ORM (no f-string SQL)', 'Secrets come from environment variables; .env is in .gitignore', 'App runs with flask --app souq run --debug'],
      ['يسجّل المصنع create_app() الـ Blueprint ومعالجات الأخطاء', 'ترث القوالب من base.html ولا يُستخدم |safe على بيانات المستخدم', 'يُتحقق من مدخلات النموذج وJSON مع أخطاء 400 واضحة', 'تُرجع نقاط POST الرمز 201 أو إعادة توجيه بشكل صحيح', 'كل الاستعلامات عبر الـ ORM (لا SQL بـ f-string)', 'الأسرار من متغيرات البيئة و.env مضاف إلى .gitignore', 'يعمل التطبيق بالأمر flask --app souq run --debug']),
    xp: 50,
  },
};

/* ============================== py8 ============================== */
const py8 = {
  id: 'py8', level: 'pro', icon: 'Rocket',
  title: t('Production Python', 'بايثون في بيئة الإنتاج'),
  desc: t('Testing with pytest (asserts, fixtures, parametrize), dependency management with pip/requirements.txt and uv, project structure and pyproject.toml, logging, asyncio basics, and deploying a Flask app with gunicorn, environment variables and Docker.',
    'الاختبار بـ pytest (assert والـ fixtures وparametrize)، وإدارة الاعتماديات بـ pip/requirements.txt وuv، وهيكلة المشروع وpyproject.toml، والتسجيل (logging)، وأساسيات asyncio، ونشر تطبيق Flask باستخدام gunicorn ومتغيرات البيئة وDocker.'),
  lessons: [
    {
      id: 'py8-1', minutes: 8, title: t('Testing with pytest', 'الاختبار باستخدام pytest'),
      points: {
        en: [
          'pytest discovers files named test_*.py (or *_test.py) and runs every function whose name starts with test_; run it with python -m pytest (add -q for quiet, -x to stop on first failure, -k name to filter).',
          'Tests use the plain assert statement; pytest rewrites it to show both sides of a failed comparison, so you do not need assertEqual-style methods.',
          'Check that code raises with: with pytest.raises(ValueError, match="positive"): ... — the match argument is a regex checked against the message.',
          'Follow Arrange–Act–Assert: set up data, call the code under test once, then assert on the result. Keep each test small and independent.',
          'Compare floats with pytest.approx(0.3); for money, prefer integers in IQD so exact asserts work.',
        ],
        ar: [
          'يكتشف pytest الملفات المسمّاة test_*.py (أو *_test.py) ويشغّل كل دالة يبدأ اسمها بـ test_، وتشغّله بـ python -m pytest (أضف -q للإخراج المختصر و-x للتوقف عند أول فشل و-k name للترشيح).',
          'تستخدم الاختبارات جملة assert العادية، ويعيد pytest كتابتها ليعرض طرفي المقارنة الفاشلة، فلا تحتاج إلى دوال مثل assertEqual.',
          'تحقق من أن الشيفرة ترمي استثناءً بـ: with pytest.raises(ValueError, match="positive"): ...، والمعامل match تعبير نمطي (regex) يُطابق مع رسالة الخطأ.',
          'اتبع نمط Arrange–Act–Assert (هيّئ ثم نفّذ ثم تحقق): جهّز البيانات، واستدعِ الشيفرة المختبرة مرة واحدة، ثم تحقق من النتيجة، واجعل كل اختبار صغيرًا ومستقلًا.',
          'قارن الأعداد العشرية بـ pytest.approx(0.3)، وللمبالغ فضّل الأعداد الصحيحة بالدينار لتعمل المقارنات الدقيقة.',
        ],
      },
      code: { lang: 'python', src: String.raw`# pricing.py
def apply_discount(price: int, percent: int) -> int:
    if not 0 <= percent <= 100:
        raise ValueError("percent must be between 0 and 100")
    return price - price * percent // 100

# test_pricing.py   — run with: python -m pytest -q
import pytest
from pricing import apply_discount

def test_ten_percent_off():
    assert apply_discount(20000, 10) == 18000

def test_zero_discount_keeps_price():
    assert apply_discount(5000, 0) == 5000

def test_invalid_percent_raises():
    with pytest.raises(ValueError, match="between 0 and 100"):
        apply_discount(5000, 150)

def test_float_math():
    assert 0.1 + 0.2 == pytest.approx(0.3)` },
      sources: [PYTEST('getting-started.html', 'Get Started'), PYTEST('how-to/assert.html', 'How to write and report assertions in tests')],
    },
    {
      id: 'py8-2', minutes: 9, title: t('Fixtures and parametrize', 'الـ Fixtures وparametrize'),
      points: {
        en: [
          'A fixture is a function decorated with @pytest.fixture that prepares something a test needs; a test requests it simply by naming it as a parameter.',
          'Code after yield in a fixture is teardown (close a DB, delete files). The scope argument ("function" default, "module", "session") controls how often it is created.',
          'Put shared fixtures in conftest.py — pytest loads it automatically for all tests in that folder. Built-in fixtures include tmp_path (a temp directory) and monkeypatch (set env vars, replace functions).',
          '@pytest.mark.parametrize("price, percent, expected", [...]) runs the same test with many inputs, each reported as a separate test case.',
          'For Flask, a fixture builds the app with test config via create_app() and returns app.test_client(); tests then call client.get()/post() and assert on status codes and JSON.',
        ],
        ar: [
          'الـ fixture دالة مزخرفة بـ @pytest.fixture تجهّز شيئًا يحتاجه الاختبار، ويطلبها الاختبار ببساطة بذكر اسمها كمعامل.',
          'الشيفرة بعد yield في الـ fixture هي للتفكيك والتنظيف (إغلاق قاعدة بيانات، حذف ملفات)، ويتحكم المعامل scope ("function" افتراضيًا و"module" و"session") بعدد مرات إنشائها.',
          'ضع الـ fixtures المشتركة في conftest.py، فيحمّله pytest تلقائيًا لكل الاختبارات في ذلك المجلد. ومن الـ fixtures المدمجة tmp_path (مجلد مؤقت) وmonkeypatch (لضبط متغيرات البيئة واستبدال الدوال).',
          'يشغّل @pytest.mark.parametrize("price, percent, expected", [...]) الاختبار نفسه بمدخلات كثيرة، وتُعرض كل حالة كاختبار مستقل.',
          'في Flask تبني الـ fixture التطبيق بإعدادات الاختبار عبر create_app() وتُرجع app.test_client()، ثم تستدعي الاختبارات client.get()/post() وتتحقق من رموز الحالة وJSON.',
        ],
      },
      code: { lang: 'python', src: String.raw`# test_api.py — run with: python -m pytest -q
import pytest
from flask import Flask, request

def create_app(config=None):
    app = Flask(__name__)
    app.config.update(config or {})
    books = []

    @app.post("/api/books")
    def add():
        data = request.get_json()
        if not data.get("title"):
            return {"error": "title required"}, 400
        books.append(data)
        return data, 201

    @app.get("/api/books")
    def list_books():
        return books

    return app

@pytest.fixture
def client():
    app = create_app({"TESTING": True})
    with app.test_client() as client:
        yield client                      # teardown would go after yield

@pytest.mark.parametrize("payload, status", [
    ({"title": "Gilgamesh"}, 201),
    ({"title": ""}, 400),
    ({}, 400),
])
def test_create_book(client, payload, status):
    assert client.post("/api/books", json=payload).status_code == status

def test_list_starts_empty(client):
    assert client.get("/api/books").get_json() == []

def test_env(monkeypatch):
    monkeypatch.setenv("APP_MODE", "test")
    import os
    assert os.environ["APP_MODE"] == "test"` },
      sources: [PYTEST('how-to/fixtures.html', 'How to use fixtures'), PYTEST('how-to/parametrize.html', 'How to parametrize fixtures and test functions')],
    },
    {
      id: 'py8-3', minutes: 9, title: t('Dependencies, project structure and pyproject.toml (pip and uv)', 'الاعتماديات وهيكلة المشروع وpyproject.toml (pip وuv)'),
      points: {
        en: [
          'Classic workflow: a venv plus pip, with requirements.txt listing pinned versions (flask==3.1.2) generated by pip freeze; simple and universal, but it mixes direct and indirect dependencies.',
          'pyproject.toml is the standard project file: the [project] table holds name, version, requires-python and dependencies; tools keep their settings in [tool.*] tables (e.g. [tool.pytest.ini_options]).',
          'uv (by Astral) is a very fast all-in-one tool: uv init creates a project, uv add flask records the dependency in pyproject.toml and pins everything in uv.lock, uv run executes inside the project environment, and uv sync recreates it exactly.',
          'uv also manages Python itself (uv python install 3.14) and offers a pip-compatible interface (uv pip install -r requirements.txt) for existing projects.',
          'A common layout keeps code in src/<package>/, tests in tests/, plus pyproject.toml, README.md and .gitignore; dev-only tools (pytest, ruff) go in a dev dependency group (uv add --dev pytest).',
          'Commit the lock file (uv.lock or a pinned requirements.txt) so every machine and the server install identical versions.',
        ],
        ar: [
          'سير العمل الكلاسيكي: بيئة venv مع pip، وملف requirements.txt يسرد إصدارات مثبّتة (flask==3.1.2) يولّدها pip freeze؛ وهو بسيط وعام لكنه يخلط الاعتماديات المباشرة بغير المباشرة.',
          'الملف pyproject.toml هو ملف المشروع القياسي: يحمل الجدول [project] الاسم والإصدار وrequires-python والاعتماديات، وتحفظ الأدوات إعداداتها في جداول [tool.*] (مثل [tool.pytest.ini_options]).',
          'أداة uv (من Astral) سريعة جدًا وشاملة: ينشئ uv init مشروعًا، ويسجّل uv add flask الاعتمادية في pyproject.toml ويثبّت كل الإصدارات في uv.lock، وينفّذ uv run داخل بيئة المشروع، ويعيد uv sync إنشاءها بدقة.',
          'تدير uv أيضًا بايثون نفسها (uv python install 3.14) وتوفر واجهة متوافقة مع pip (uv pip install -r requirements.txt) للمشاريع الموجودة.',
          'هيكلية شائعة تضع الشيفرة في src/<package>/ والاختبارات في tests/ مع pyproject.toml وREADME.md و.gitignore، وتوضع أدوات التطوير فقط (pytest وruff) في مجموعة اعتماديات التطوير (uv add --dev pytest).',
          'ارفع ملف القفل (uv.lock أو requirements.txt مثبّت الإصدارات) إلى Git لتثبّت كل الأجهزة والخادم الإصدارات نفسها تمامًا.',
        ],
      },
      code: { lang: 'text', src: String.raw`souq-books/
├── pyproject.toml
├── uv.lock
├── README.md
├── src/souq/
│   ├── __init__.py        # create_app()
│   ├── books.py           # Blueprint
│   └── models.py
└── tests/
    ├── conftest.py
    └── test_books.py

# pyproject.toml
[project]
name = "souq-books"
version = "0.1.0"
requires-python = ">=3.12"
dependencies = ["flask>=3.1", "flask-sqlalchemy>=3.1", "gunicorn>=23"]

[dependency-groups]
dev = ["pytest>=8"]

[tool.pytest.ini_options]
testpaths = ["tests"]

# Terminal (uv):
#   uv init souq-books && cd souq-books
#   uv add flask flask-sqlalchemy gunicorn
#   uv add --dev pytest
#   uv run pytest
#   uv sync            # recreate the exact environment from uv.lock` },
      sources: [PKG('guides/writing-pyproject-toml/', 'Writing your pyproject.toml'), UV('guides/projects/', 'Working on projects')],
    },
    {
      id: 'py8-4', minutes: 7, title: t('Logging', 'التسجيل (Logging)'),
      points: {
        en: [
          'Use the logging module instead of print() in real apps: messages have levels (DEBUG, INFO, WARNING, ERROR, CRITICAL), timestamps and can go to files or monitoring services.',
          'In each module create logger = logging.getLogger(__name__); configure handlers and format ONCE at program start with logging.basicConfig(level=..., format=...).',
          'Pass values as arguments, not f-strings: logger.info("order %s paid", order_id) — formatting happens only if the message is actually emitted.',
          'Inside except blocks use logger.exception("payment failed") to log the message at ERROR level together with the full traceback.',
          'Never log secrets or personal data (passwords, card numbers, tokens). In production, log to stdout/stderr and let the platform (Docker, systemd) collect the logs.',
        ],
        ar: [
          'استخدم وحدة logging بدل print() في التطبيقات الحقيقية: للرسائل مستويات (DEBUG وINFO وWARNING وERROR وCRITICAL) وطوابع زمنية، ويمكن إرسالها إلى ملفات أو خدمات مراقبة.',
          'أنشئ في كل وحدة logger = logging.getLogger(__name__)، واضبط المعالجات والتنسيق مرة واحدة فقط عند بدء البرنامج بـ logging.basicConfig(level=..., format=...).',
          'مرّر القيم كمعاملات لا كـ f-strings: logger.info("order %s paid", order_id)، فيحدث التنسيق فقط إذا أُخرجت الرسالة فعلًا.',
          'داخل كتل except استخدم logger.exception("payment failed") لتسجيل الرسالة بمستوى ERROR مع تتبع الخطأ الكامل.',
          'لا تسجّل الأسرار أو البيانات الشخصية أبدًا (كلمات المرور وأرقام البطاقات والرموز). وفي الإنتاج سجّل إلى stdout/stderr ودع المنصة (Docker أو systemd) تجمع السجلات.',
        ],
      },
      code: { lang: 'python', src: String.raw`import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger("souq.orders")

def pay(order_id: int, amount: int) -> bool:
    logger.debug("not shown at INFO level")
    logger.info("paying order %s for %s IQD", order_id, amount)
    try:
        if amount <= 0:
            raise ValueError("amount must be positive")
    except ValueError:
        logger.exception("payment failed for order %s", order_id)
        return False
    if amount > 1_000_000:
        logger.warning("order %s is above the daily limit", order_id)
    return True

pay(17, 25000)
pay(18, 0)` },
      sources: [PY('howto/logging.html', 'Logging HOWTO'), PY('library/logging.html', 'logging — Logging facility for Python')],
    },
    {
      id: 'py8-5', minutes: 8, title: t('asyncio basics', 'أساسيات asyncio'),
      points: {
        en: [
          'asyncio runs many I/O-bound tasks concurrently on one thread: while one task waits for the network, others continue. It does not speed up CPU-heavy work.',
          'async def defines a coroutine function; calling it returns a coroutine object that does nothing until awaited or scheduled.',
          'await pauses the current coroutine until the awaited thing (another coroutine, a task, asyncio.sleep) finishes, giving control back to the event loop.',
          'asyncio.run(main()) starts the event loop and runs your top-level coroutine; asyncio.gather(a(), b(), c()) runs several concurrently and returns their results in order.',
          'Never call blocking functions (time.sleep, requests.get) inside async code — use asyncio.sleep and async libraries (httpx, aiohttp), or asyncio.to_thread() for blocking calls.',
          'asyncio.TaskGroup (3.11+) is the structured way to start tasks: if one fails, the others are cancelled and the error is raised.',
        ],
        ar: [
          'تشغّل asyncio مهام كثيرة مقيّدة بالإدخال/الإخراج (I/O-bound) بالتزامن على خيط واحد: بينما تنتظر مهمة الشبكة تستمر غيرها. ولا تسرّع الأعمال الثقيلة على المعالج.',
          'تعرّف async def دالة روتين مشترك (coroutine)، واستدعاؤها يُرجع كائن coroutine لا يفعل شيئًا حتى يُنتظر بـ await أو يُجدوَل.',
          'توقف await الروتين الحالي حتى ينتهي ما يُنتظر (روتين آخر أو مهمة أو asyncio.sleep)، وتعيد التحكم إلى حلقة الأحداث (event loop).',
          'تبدأ asyncio.run(main()) حلقة الأحداث وتشغّل الروتين الأعلى، وتشغّل asyncio.gather(a(), b(), c()) عدة روتينات بالتزامن وتُرجع نتائجها بالترتيب.',
          'لا تستدعِ دوالًا حاجبة (blocking) مثل time.sleep وrequests.get داخل الشيفرة غير المتزامنة، بل استخدم asyncio.sleep ومكتبات غير متزامنة (httpx وaiohttp)، أو asyncio.to_thread() للاستدعاءات الحاجبة.',
          'تُعد asyncio.TaskGroup (من 3.11) الطريقة المنظّمة لبدء المهام: إذا فشلت إحداها تُلغى البقية ويُرمى الخطأ.',
        ],
      },
      code: { lang: 'python', src: String.raw`import asyncio
import time

async def fetch_price(shop: str, delay: float) -> tuple[str, int]:
    await asyncio.sleep(delay)          # stands in for a network call
    return shop, int(delay * 10000)

async def main():
    start = time.perf_counter()
    results = await asyncio.gather(
        fetch_price("Baghdad", 1.0),
        fetch_price("Basra", 0.5),
        fetch_price("Erbil", 0.8),
    )
    print(results)   # [('Baghdad', 10000), ('Basra', 5000), ('Erbil', 8000)]
    print(f"took {time.perf_counter() - start:.1f}s")   # took 1.0s, not 2.3s

    async with asyncio.TaskGroup() as tg:
        task = tg.create_task(fetch_price("Najaf", 0.2))
    print(task.result())  # ('Najaf', 2000)

asyncio.run(main())` },
      sources: [PY('library/asyncio-task.html', 'Coroutines and Tasks'), PY('library/asyncio.html', 'asyncio — Asynchronous I/O')],
    },
    {
      id: 'py8-6', minutes: 9, title: t('Deploying a Flask app: gunicorn, env vars and Docker', 'نشر تطبيق Flask: gunicorn ومتغيرات البيئة وDocker'),
      points: {
        en: [
          'flask run is only a development server; in production run a WSGI server such as gunicorn (Linux/macOS): gunicorn -w 4 -b 0.0.0.0:8000 "souq:create_app()".',
          'A typical setup puts a reverse proxy (Nginx or the hosting platform\'s load balancer) in front of gunicorn to handle HTTPS, static files and slow clients.',
          'All configuration that differs between environments comes from environment variables: SECRET_KEY, DATABASE_URL, log level. Debug mode must be off in production.',
          'Docker packages the app with its Python version and dependencies: start FROM a slim Python image, install dependencies first (for layer caching), copy the code, then set the CMD to gunicorn.',
          'Pass secrets at runtime (docker run -e SECRET_KEY=... or the platform\'s secret settings), never bake them into the image, and add .venv, .env and __pycache__ to .dockerignore.',
          'Before deploying: run the test suite, apply database migrations, check logs after release, and keep a way to roll back to the previous image.',
        ],
        ar: [
          'flask run خادم تطوير فقط؛ في الإنتاج شغّل خادم WSGI مثل gunicorn (على Linux/macOS): gunicorn -w 4 -b 0.0.0.0:8000 "souq:create_app()".',
          'يضع الإعداد النموذجي وكيلًا عكسيًا (reverse proxy، مثل Nginx أو موازن الأحمال في منصة الاستضافة) أمام gunicorn ليتولى HTTPS والملفات الثابتة والعملاء البطيئين.',
          'كل إعداد يختلف بين البيئات يأتي من متغيرات البيئة: SECRET_KEY وDATABASE_URL ومستوى السجلات، ويجب أن يكون وضع التصحيح معطّلًا في الإنتاج.',
          'يحزم Docker التطبيق مع إصدار بايثون والاعتماديات: ابدأ بـ FROM صورة Python مصغّرة (slim)، وثبّت الاعتماديات أولًا (للاستفادة من التخزين المؤقت للطبقات)، ثم انسخ الشيفرة، ثم اجعل CMD هو gunicorn.',
          'مرّر الأسرار وقت التشغيل (docker run -e SECRET_KEY=... أو إعدادات الأسرار في المنصة) ولا تضمّنها في الصورة أبدًا، وأضف .venv و.env و__pycache__ إلى .dockerignore.',
          'قبل النشر: شغّل مجموعة الاختبارات، وطبّق ترحيلات قاعدة البيانات، وراجع السجلات بعد الإطلاق، واحتفظ بطريقة للرجوع إلى الصورة السابقة.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# --- Dockerfile ---
# FROM python:3.13-slim
# WORKDIR /app
# ENV PYTHONUNBUFFERED=1
# COPY requirements.txt .
# RUN pip install --no-cache-dir -r requirements.txt
# COPY . .
# RUN useradd --create-home appuser
# USER appuser
# EXPOSE 8000
# CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8000", "souq:create_app()"]

# run locally without Docker
export SECRET_KEY="change-me" DATABASE_URL="sqlite:///souq.db"
gunicorn -w 4 -b 0.0.0.0:8000 "souq:create_app()"

# build and run the container
docker build -t souq-books .
docker run -p 8000:8000 \
  -e SECRET_KEY="$(python -c 'import secrets; print(secrets.token_hex(32))')" \
  -e DATABASE_URL="sqlite:////app/data/souq.db" \
  souq-books` },
      sources: [FLASK('deploying/gunicorn/', 'Deploying: Gunicorn'), FLASK('deploying/', 'Deploying to Production')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('How does a pytest test request a fixture named client?', 'كيف يطلب اختبار pytest الـ fixture المسمّاة client؟'),
      options: t(['By calling client() inside the test', 'By importing it from pytest', 'By naming it as a parameter: def test_x(client):', 'With @pytest.use("client")'],
        ['باستدعاء client() داخل الاختبار', 'باستيرادها من pytest', 'بذكر اسمها كمعامل: def test_x(client):', 'بـ @pytest.use("client")']), answer: 2,
      why: t('pytest injects fixtures by matching parameter names.', 'يحقن pytest الـ fixtures بمطابقة أسماء المعاملات.') },
    { type: 'tf', q: t('flask run --debug is fine for serving real users in production.', 'الأمر flask run --debug مناسب لخدمة المستخدمين الحقيقيين في الإنتاج.'), answer: false,
      why: t('Use a production WSGI server such as gunicorn; the debugger allows code execution.', 'استخدم خادم WSGI للإنتاج مثل gunicorn، فمصحح الأخطاء يسمح بتنفيذ الشيفرة.') },
    { type: 'fill', q: t('Run three coroutines concurrently and collect their results.', 'شغّل ثلاثة روتينات بالتزامن واجمع نتائجها.'),
      template: 'results = await asyncio.___(a(), b(), c())',
      options: ['gather', 'run', 'sleep', 'wait_for'], answer: 0,
      why: t('asyncio.gather schedules them concurrently and returns results in order.', 'تجدول asyncio.gather الروتينات بالتزامن وتُرجع النتائج بالترتيب.') },
    { type: 'mcq', q: t('Which uv command adds Flask to pyproject.toml and updates uv.lock?', 'أي أمر في uv يضيف Flask إلى pyproject.toml ويحدّث uv.lock؟'),
      options: ['uv install flask', 'uv get flask', 'uv pip freeze flask', 'uv add flask'], answer: 3,
      why: t('uv add records the dependency and re-locks; uv sync installs from the lock.', 'يسجّل uv add الاعتمادية ويعيد القفل، ويثبّت uv sync من ملف القفل.') },
    { type: 'bug', q: t('This async code takes 3 seconds instead of 1. Which line is the problem?', 'تستغرق هذه الشيفرة غير المتزامنة 3 ثوانٍ بدل ثانية واحدة. أي سطر هو المشكلة؟'),
      lines: ['async def fetch(n):', '    time.sleep(1)', '    return n', 'async def main():', '    return await asyncio.gather(fetch(1), fetch(2), fetch(3))'], answer: 1,
      why: t('time.sleep blocks the event loop; use await asyncio.sleep(1).', 'تحجب time.sleep حلقة الأحداث؛ استخدم await asyncio.sleep(1).') },
    { type: 'order', q: t('Order the Dockerfile steps for good layer caching.', 'رتّب خطوات Dockerfile للاستفادة الجيدة من التخزين المؤقت للطبقات.'),
      items: ['FROM python:3.13-slim', 'COPY requirements.txt .', 'RUN pip install -r requirements.txt', 'COPY . .', 'CMD ["gunicorn", "souq:create_app()"]'],
      why: t('Installing dependencies before copying the code means code changes do not reinstall packages.', 'تثبيت الاعتماديات قبل نسخ الشيفرة يعني أن تغييرات الشيفرة لا تعيد تثبيت الحزم.') },
    { type: 'mcq', q: t('What is the best way to log a caught exception with its traceback?', 'ما أفضل طريقة لتسجيل استثناء مُلتقط مع تتبعه الكامل؟'),
      options: ['print(e)', 'logger.exception("payment failed") inside except', 'logger.info(str(e))', 'raise e from None'], answer: 1,
      why: t('logger.exception logs at ERROR level and attaches the current traceback.', 'تسجّل logger.exception بمستوى ERROR وترفق التتبع الحالي.') },
    { type: 'tf', q: t('@pytest.mark.parametrize reports each input set as a separate test case.', 'يعرض @pytest.mark.parametrize كل مجموعة مدخلات كحالة اختبار مستقلة.'), answer: true,
      why: t('Each parameter set gets its own test id and pass/fail result.', 'تحصل كل مجموعة معاملات على معرّف اختبار ونتيجة نجاح/فشل خاصة بها.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: ship "Souq Books API", a production-ready Flask API for an Iraqi bookshop on Mutanabbi Street. Use a src/ layout with pyproject.toml managed by uv, an application factory, a books Blueprint (list with search and pagination, get, create, update stock, delete), Flask-SQLAlchemy with SQLite, input validation with JSON errors, structured logging, a pytest suite (fixtures, parametrize, test client, temporary database) and deployment with gunicorn in Docker, configured only through environment variables. Add an async script that checks the stock of 3 supplier APIs concurrently with asyncio.gather.',
      'المشروع الختامي: أطلق "Souq Books API"، واجهة Flask جاهزة للإنتاج لمكتبة عراقية في شارع المتنبي. استخدم هيكلية src/ مع pyproject.toml تديره uv، ومصنع تطبيق، وBlueprint للكتب (قائمة مع بحث وتقسيم صفحات، وجلب، وإنشاء، وتحديث المخزون، وحذف)، وFlask-SQLAlchemy مع SQLite، والتحقق من المدخلات مع أخطاء JSON، وتسجيلًا منظمًا، ومجموعة اختبارات pytest (fixtures وparametrize وعميل الاختبار وقاعدة بيانات مؤقتة)، والنشر بـ gunicorn داخل Docker مع إعداد عبر متغيرات البيئة فقط. أضف سكربتًا غير متزامن يفحص مخزون 3 واجهات موردين بالتزامن باستخدام asyncio.gather.'),
    checklist: t(['uv sync && uv run pytest passes on a fresh clone', 'Tests cover success and error paths using fixtures and parametrize', 'No secrets in code or image; SECRET_KEY and DATABASE_URL come from the environment', 'All endpoints return correct status codes (200/201/400/404) with JSON bodies', 'logging is configured once and used instead of print()', 'Dockerfile installs dependencies before copying code and runs gunicorn as a non-root user', 'The asyncio script uses gather and finishes in roughly the time of the slowest call'],
      ['ينجح uv sync && uv run pytest على نسخة جديدة من المستودع', 'تغطي الاختبارات مسارات النجاح والخطأ باستخدام fixtures وparametrize', 'لا أسرار في الشيفرة أو الصورة، وSECRET_KEY وDATABASE_URL من البيئة', 'تُرجع كل النقاط رموز الحالة الصحيحة (200/201/400/404) مع أجسام JSON', 'يُضبط logging مرة واحدة ويُستخدم بدل print()', 'يثبّت Dockerfile الاعتماديات قبل نسخ الشيفرة ويشغّل gunicorn بمستخدم غير root', 'يستخدم سكربت asyncio الدالة gather وينتهي في زمن قريب من أبطأ استدعاء']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS3[u.id] || [] });

export const PYTHON = {
  id: 'python',
  title: t('Python', 'بايثون'),
  subtitle: t('From your first script to tested, deployed Flask APIs with modern Python', 'من أول سكربت إلى واجهات Flask مختبرة ومنشورة باستخدام بايثون الحديثة'),
  levels: LEVELS,
  units: [py1, py2, py3, py4, py5, py6, py7, py8].map(withVideos),
};

export default PYTHON;
