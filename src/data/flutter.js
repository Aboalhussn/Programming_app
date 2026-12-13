// SkillForge — Flutter (Dart) learning path (beginner → pro)
// Dart 3 (sound null safety, records, patterns, sealed classes, class modifiers) and Flutter 3.x with Material 3,
// go_router, Provider/Riverpod, http, testing, animations, Firebase and Google Play releases.
import { VIDEOS4 } from './videos4.js';

const t = (en, ar) => ({ en, ar });
const DART = (path, label) => ({ label: `Dart Docs — ${label}`, url: `https://dart.dev/${path}` });
const FL = (path, label) => ({ label: `Flutter Docs — ${label}`, url: `https://docs.flutter.dev/${path}` });
const PUB = (name) => ({ label: `pub.dev — ${name}`, url: `https://pub.dev/packages/${name}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== fl1 ============================== */
const fl1 = {
  id: 'fl1', level: 'beginner', icon: 'FileCode',
  title: t('Dart Basics', 'أساسيات Dart'),
  desc: t('What Dart is and how to try it in DartPad, main(), var/final/const/late, core types, string interpolation, operators, sound null safety, functions and collections.',
    'ما هي Dart وكيف تجرّبها في DartPad، والدالة main()، و var/final/const/late، والأنواع الأساسية، ودمج القيم في النصوص، والمعاملات، والأمان من القيم الفارغة (null safety)، والدوال والمجموعات.'),
  lessons: [
    {
      id: 'fl1-1', minutes: 6, title: t('Dart, DartPad and main()', 'لغة Dart و DartPad والدالة main()'),
      points: {
        en: [
          "Dart is a statically typed, object-oriented language made by Google; it is the language you write every Flutter app in.",
          "Dart compiles ahead-of-time (AOT) to fast native machine code for release builds, and uses just-in-time (JIT) compilation during development, which is what makes hot reload possible.",
          "DartPad (dartpad.dev) runs Dart and even small Flutter apps in the browser, so you can practise without installing anything.",
          "Every Dart program starts from a top-level function called main(); code outside functions and classes is only declarations, not statements.",
          "Statements end with a semicolon, blocks use { }, and comments are // for one line, /* */ for several lines and /// for documentation comments.",
          "print() writes a line to the console; it is great for learning, but in Flutter apps prefer debugPrint() or a logging package so release builds stay clean.",
        ],
        ar: [
          "لغة Dart لغة كائنية التوجّه وثابتة الأنواع (statically typed) طوّرتها Google، وهي اللغة التي تُكتب بها كل تطبيقات Flutter.",
          "تُترجَم Dart مسبقًا (AOT) إلى شيفرة آلة أصلية سريعة في نسخ الإصدار، وتستخدم الترجمة الفورية (JIT) أثناء التطوير، وهذا ما يجعل إعادة التحميل السريع (hot reload) ممكنة.",
          "يشغّل DartPad (dartpad.dev) شيفرة Dart وحتى تطبيقات Flutter الصغيرة في المتصفح، فتتمرّن دون تثبيت أي شيء.",
          "يبدأ كل برنامج Dart من دالة عليا اسمها main()، والشيفرة خارج الدوال والأصناف تكون تصريحات فقط لا أوامر تُنفَّذ.",
          "تنتهي الأوامر بفاصلة منقوطة، وتُحدَّد الكتل بـ { }، والتعليقات هي // لسطر واحد و /* */ لعدة أسطر و /// لتعليقات التوثيق.",
          "تطبع print() سطرًا في وحدة التحكم، وهي ممتازة للتعلّم، لكن في تطبيقات Flutter يُفضَّل debugPrint() أو حزمة تسجيل (logging) لتبقى نسخ الإصدار نظيفة.",
        ],
      },
      example: t('Open dartpad.dev, paste the snippet below and press Run: you have written your first Dart program without installing an SDK.',
        'افتح dartpad.dev والصق الشيفرة أدناه واضغط Run: لقد كتبت أول برنامج Dart لك دون تثبيت أي SDK.'),
      code: { lang: 'dart', src: `// The entry point of every Dart program
void main() {
  print('Hello, Baghdad!');

  /// Doc comments use three slashes.
  final cities = ['Baghdad', 'Basra', 'Erbil'];
  for (final city in cities) {
    print('Welcome to $city');
  }
}` },
      sources: [DART('overview', 'Dart overview'), DART('tools/dartpad', 'DartPad')],
    },
    {
      id: 'fl1-2', minutes: 7, title: t('Variables: var, final, const, late', 'المتغيرات: var و final و const و late'),
      points: {
        en: [
          "var declares a variable whose type is inferred from its first value: var seats = 40; makes seats an int forever, so seats = 'many'; is a compile error.",
          "You can also write the type explicitly (int seats = 40;); explicit types are common for fields and public APIs, while var/final are common for local variables.",
          "final means the variable can be assigned only once; its value is computed at runtime, e.g. final now = DateTime.now();.",
          "const means a compile-time constant: the value must be known when the code compiles (const maxSeats = 50;), and const objects are canonicalized, so identical const values share one instance.",
          "late tells Dart that a non-nullable variable will be initialized later, before it is read; reading it too early throws a LateInitializationError at runtime.",
          "late final with an initializer is lazy: late final config = loadConfig(); runs loadConfig() only the first time config is read.",
        ],
        ar: [
          "تصرّح var عن متغير يُستنتَج نوعه من قيمته الأولى: var seats = 40; تجعل seats من نوع int دائمًا، لذا فإن seats = 'many'; خطأ في وقت الترجمة.",
          "يمكنك أيضًا كتابة النوع صراحةً (int seats = 40;)، وتشيع الأنواع الصريحة في الحقول والواجهات العامة، بينما تشيع var و final في المتغيرات المحلية.",
          "تعني final أن المتغير يُسنَد مرة واحدة فقط، وقيمته تُحسَب وقت التشغيل، مثل final now = DateTime.now();.",
          "تعني const ثابتًا وقت الترجمة: يجب أن تكون القيمة معروفة عند ترجمة الشيفرة (const maxSeats = 50;)، وتُوحَّد كائنات const، فالقيم الثابتة المتطابقة تشترك في نسخة واحدة.",
          "تخبر late لغة Dart بأن متغيرًا غير قابل للقيمة الفارغة سيُهيَّأ لاحقًا قبل قراءته، وقراءته مبكرًا ترمي LateInitializationError وقت التشغيل.",
          "المتغير late final مع قيمة ابتدائية يكون كسولًا (lazy): late final config = loadConfig(); لا تُنفَّذ فيه loadConfig() إلا عند أول قراءة لـ config.",
        ],
      },
      code: { lang: 'dart', src: `void main() {
  var seats = 40;          // inferred as int
  seats = 38;              // OK: var can be reassigned
  // seats = 'full';       // compile error: String is not int

  final bookedAt = DateTime.now(); // runtime value, assigned once
  // bookedAt = DateTime.now();    // compile error: final

  const maxSeats = 50;     // compile-time constant
  // const now = DateTime.now();   // compile error: not a constant

  late String driver;      // initialized later
  driver = 'Ahmed';
  print('$seats/$maxSeats seats, driver: $driver, at $bookedAt');
}` },
      sources: [DART('language/variables', 'Variables')],
    },
    {
      id: 'fl1-3', minutes: 7, title: t('Types and strings', 'الأنواع والنصوص'),
      points: {
        en: [
          "Core types: int (whole numbers), double (decimals), num (either), String, bool, plus List, Set, Map, Record and Null; in Dart every value is an object.",
          "Numbers: / always returns a double (7 / 2 is 3.5), ~/ is integer division (7 ~/ 2 is 3) and % is the remainder; convert with int.parse('5'), double.parse('2.5') or int.tryParse(), which returns null on bad input.",
          "Strings use single or double quotes; triple quotes ''' ... ''' make multi-line strings, and a raw string r'C:\\path' ignores escape sequences.",
          "String interpolation puts values inside strings: 'Hi $name' for a simple identifier and '${price * 2} IQD' for any expression.",
          "Object is the root of all non-nullable types: an Object variable can hold anything, but you must check or cast it (is / as) before calling specific methods.",
          "dynamic turns off static type checking for that variable: any method call compiles and may crash at runtime, so avoid dynamic except at boundaries like raw JSON.",
        ],
        ar: [
          "الأنواع الأساسية: int (أعداد صحيحة) و double (أعداد عشرية) و num (أيٌّ منهما) و String و bool، إضافة إلى List و Set و Map و Record و Null، وكل قيمة في Dart كائن (object).",
          "الأرقام: المعامل / يُرجع دائمًا double (فـ 7 / 2 تساوي 3.5)، و ~/ قسمة صحيحة (7 ~/ 2 تساوي 3)، و % باقي القسمة؛ وحوّل النصوص بـ int.parse('5') أو double.parse('2.5') أو int.tryParse() التي تُرجع null عند إدخال غير صالح.",
          "تُكتب النصوص بعلامات اقتباس مفردة أو مزدوجة، والاقتباس الثلاثي ''' ... ''' يصنع نصوصًا متعددة الأسطر، والنص الخام r'C:\\path' يتجاهل رموز الهروب.",
          "يضع دمج القيم في النصوص (string interpolation) القيمَ داخل النص: 'Hi $name' للمعرّف البسيط و '${price * 2} IQD' لأي تعبير.",
          "النوع Object هو جذر كل الأنواع غير القابلة للقيمة الفارغة: يمكن لمتغير Object أن يحمل أي شيء، لكن يجب فحصه أو تحويله (is / as) قبل استدعاء دوال خاصة.",
          "يعطّل dynamic فحص الأنواع الثابت لذلك المتغير: أي استدعاء يُترجَم وقد ينهار وقت التشغيل، لذا تجنّب dynamic إلا عند الحدود مثل JSON الخام.",
        ],
      },
      code: { lang: 'dart', src: `void main() {
  int seats = 4;
  double price = 12500.0;
  String route = 'Baghdad → Basra';
  bool isNight = false;

  print(7 / 2);   // 3.5
  print(7 ~/ 2);  // 3
  print(int.tryParse('abc')); // null

  print('Route: $route, total: \${seats * price} IQD, night: $isNight');

  Object o = 'text';
  // o.length;               // compile error: Object has no length
  if (o is String) print(o.length); // promoted to String inside the if

  dynamic d = 'text';
  print(d.length);           // compiles; d.foo() would crash at runtime
}` },
      sources: [DART('language/built-in-types', 'Built-in types')],
    },
    {
      id: 'fl1-4', minutes: 8, title: t('Operators and sound null safety', 'المعاملات والأمان الصارم من القيم الفارغة'),
      points: {
        en: [
          "Dart 3 has sound null safety: a type like String can never hold null; add ? to allow it (String? nickname), and the compiler forces you to handle the null case.",
          "?? gives a fallback when the left side is null (name ?? 'Guest'), and ??= assigns only if the variable is currently null.",
          "?. is null-aware access: user?.name returns null instead of crashing when user is null; it short-circuits the rest of the chain.",
          "! (the null assertion operator) tells the compiler 'trust me, this is not null'; if it is null at runtime the app throws, so prefer checks over !.",
          "Type promotion: after if (city != null) the compiler treats a local variable city as non-nullable inside the block; this works for local variables but not for public fields, which you should copy to a local first.",
          "Other everyday operators: == and != compare values, && || ! combine booleans, condition ? a : b is the ternary, is / is! test types and the cascade .. calls several methods on the same object.",
        ],
        ar: [
          "في Dart 3 أمان صارم من القيم الفارغة (sound null safety): النوع String لا يمكن أن يحمل null أبدًا؛ أضف ? للسماح بذلك (String? nickname)، ويُلزمك المترجم بمعالجة حالة null.",
          "يعطي ?? قيمة بديلة عندما يكون الطرف الأيسر null (name ?? 'Guest')، ويُسنِد ??= القيمة فقط إذا كان المتغير null حاليًا.",
          "المعامل ?. وصول آمن من null: تُرجع user?.name القيمة null بدل الانهيار عندما يكون user فارغًا، وتوقف بقية السلسلة.",
          "يخبر ! (معامل تأكيد عدم الفراغ) المترجم بأن القيمة ليست null؛ فإن كانت null وقت التشغيل يرمي التطبيق خطأ، لذا فضّل الفحص على استخدام !.",
          "ترقية النوع (type promotion): بعد if (city != null) يعامل المترجم المتغير المحلي city كغير فارغ داخل الكتلة، وهذا يعمل مع المتغيرات المحلية لا مع الحقول العامة التي يجب نسخها إلى متغير محلي أولًا.",
          "معاملات يومية أخرى: == و != لمقارنة القيم، و && و || و ! لجمع القيم المنطقية، و condition ? a : b للشرط الثلاثي، و is / is! لفحص النوع، والتتالي (cascade) .. لاستدعاء عدة دوال على الكائن نفسه.",
        ],
      },
      code: { lang: 'dart', src: `String greet(String? name) {
  // name may be null, so give a fallback
  return 'Hello, \${name ?? 'Guest'}';
}

void printCity(String? city) {
  print(city?.length);         // null when city is null (no crash)
  if (city != null) {
    print(city.toUpperCase()); // promoted to String inside the if
  }
}

void main() {
  String? nickname;            // nullable, starts as null
  nickname ??= 'Abu Ali';      // assigned because it was null
  print(nickname);
  printCity(null);
  printCity('Najaf');
  print(greet(null));          // Hello, Guest

  final buffer = StringBuffer()
    ..write('Seat ')
    ..write(12);               // cascade: same object
  print(buffer.toString());    // Seat 12
}` },
      sources: [DART('null-safety', 'Sound null safety'), DART('language/operators', 'Operators')],
    },
    {
      id: 'fl1-5', minutes: 8, title: t('Functions and parameters', 'الدوال والمعاملات (parameters)'),
      points: {
        en: [
          "A function declares its return type, name and parameters: int add(int a, int b) { return a + b; }; void means it returns nothing useful.",
          "Arrow syntax => is a shortcut for a single expression: int add(int a, int b) => a + b;.",
          "Named parameters go inside { } and are passed by name (book(seat: 3)); they are optional by default, so a non-nullable named parameter needs a default value or the required keyword.",
          "Optional positional parameters go inside [ ] and may have defaults: String label(String text, [String suffix = '']).",
          "Functions are objects: you can store them in variables, pass them as arguments (callbacks, like onPressed in Flutter) and write anonymous functions (x) => x * 2.",
          "Prefer named parameters when a function takes several values of the same type; this is exactly why Flutter widget constructors use named parameters like child: and onPressed:.",
        ],
        ar: [
          "تصرّح الدالة عن نوع ما تُرجعه واسمها ومعاملاتها: int add(int a, int b) { return a + b; }، وتعني void أنها لا تُرجع قيمة مفيدة.",
          "صياغة السهم => اختصار لتعبير واحد: int add(int a, int b) => a + b;.",
          "توضع المعاملات المسمّاة (named parameters) داخل { } وتُمرَّر بالاسم (book(seat: 3))، وهي اختيارية افتراضيًا، لذا يحتاج المعامل المسمّى غير القابل للفراغ إلى قيمة افتراضية أو الكلمة required.",
          "توضع المعاملات الموضعية الاختيارية داخل [ ] ويمكن أن تكون لها قيم افتراضية: String label(String text, [String suffix = '']).",
          "الدوال كائنات: يمكنك تخزينها في متغيرات وتمريرها كوسائط (callbacks مثل onPressed في Flutter) وكتابة دوال مجهولة مثل (x) => x * 2.",
          "فضّل المعاملات المسمّاة عندما تأخذ الدالة عدة قيم من النوع نفسه، ولهذا السبب بالضبط تستخدم بانيات عناصر Flutter معاملات مسمّاة مثل child: و onPressed:.",
        ],
      },
      code: { lang: 'dart', src: `int fare(int seats, {required int pricePerSeat, int discount = 0}) =>
    seats * pricePerSeat - discount;

String label(String text, [String suffix = '']) => '$text$suffix';

void repeat(int times, void Function(int i) action) {
  for (var i = 0; i < times; i++) {
    action(i);
  }
}

void main() {
  print(fare(3, pricePerSeat: 15000));               // 45000
  print(fare(2, pricePerSeat: 15000, discount: 5000)); // 25000
  print(label('Seat 4', ' (window)'));
  repeat(2, (i) => print('Reminder #\${i + 1}'));
}` },
      sources: [DART('language/functions', 'Functions')],
    },
    {
      id: 'fl1-6', minutes: 8, title: t('Collections: List, Set, Map', 'المجموعات: List و Set و Map'),
      points: {
        en: [
          "List<T> is an ordered, zero-indexed collection: final seats = <int>[1, 2, 3]; use seats.add(4), seats.length, seats[0] and seats.contains(2).",
          "Set<T> holds unique values with no duplicates ({'Baghdad', 'Basra'}), and Map<K, V> stores key-value pairs ({'Baghdad': 0, 'Basra': 545}); note that an empty {} is a Map, so write <String>{} for an empty Set.",
          "Reading a missing Map key returns null, so map['Mosul'] has type int? and needs ?? or a null check.",
          "Collection if and collection for build lists declaratively: [ 'Home', if (isAdmin) 'Dashboard', for (final c in cities) c.toUpperCase() ]; Flutter uses this heavily for widget lists.",
          "The spread operator ... inserts all items of another collection, and ...? does nothing when the collection is null.",
          "Iterable methods such as map, where, fold, any and every transform data without loops; map and where are lazy, so call .toList() when you need a List.",
        ],
        ar: [
          "النوع List<T> مجموعة مرتّبة تبدأ فهارسها من الصفر: final seats = <int>[1, 2, 3]; واستخدم seats.add(4) و seats.length و seats[0] و seats.contains(2).",
          "يحمل Set<T> قيمًا فريدة دون تكرار ({'Baghdad', 'Basra'})، ويخزّن Map<K, V> أزواج مفتاح وقيمة ({'Baghdad': 0, 'Basra': 545})؛ ولاحظ أن {} الفارغة تعني Map، فاكتب <String>{} لمجموعة Set فارغة.",
          "قراءة مفتاح غير موجود في Map تُرجع null، لذا نوع map['Mosul'] هو int? ويحتاج إلى ?? أو فحص null.",
          "يبني collection if و collection for القوائم بأسلوب تصريحي: [ 'Home', if (isAdmin) 'Dashboard', for (final c in cities) c.toUpperCase() ]، ويستخدم Flutter هذا كثيرًا لقوائم العناصر.",
          "يُدرج معامل النشر (spread) ... كل عناصر مجموعة أخرى، ولا يفعل ...? شيئًا إذا كانت المجموعة null.",
          "تحوّل دوال Iterable مثل map و where و fold و any و every البيانات دون حلقات، والدالتان map و where كسولتان، لذا استدعِ .toList() عندما تحتاج إلى List.",
        ],
      },
      code: { lang: 'dart', src: `void main() {
  final cities = <String>['Baghdad', 'Basra', 'Erbil'];
  final unique = <String>{'Baghdad', 'Baghdad', 'Najaf'}; // {Baghdad, Najaf}
  final distanceKm = <String, int>{'Basra': 545, 'Erbil': 350};

  final km = distanceKm['Mosul'] ?? 0; // missing key -> null -> 0
  const isAdmin = true;
  List<String>? extra; // null

  final menu = [
    'Home',
    if (isAdmin) 'Dashboard',
    for (final c in cities) 'Trips to $c',
    ...?extra,
  ];

  final longTrips = distanceKm.entries
      .where((e) => e.value > 400)
      .map((e) => e.key)
      .toList();
  print('$menu $unique $km $longTrips');
}` },
      sources: [DART('language/collections', 'Collections')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which declaration is a compile-time constant?', 'أي تصريح يمثّل ثابتًا وقت الترجمة؟'),
      options: ['final now = DateTime.now();', 'var max = 50;', 'const maxSeats = 50;', 'late int seats;'], answer: 2,
      why: t('const values must be known at compile time; final is assigned once but can be computed at runtime.', 'يجب أن تكون قيم const معروفة وقت الترجمة، أما final فتُسنَد مرة واحدة لكن يمكن حسابها وقت التشغيل.') },
    { type: 'tf', q: t('With sound null safety, a variable of type String can hold null.', 'مع الأمان الصارم من القيم الفارغة، يمكن لمتغير من نوع String أن يحمل null.'), answer: false,
      why: t('Only nullable types such as String? can hold null.', 'الأنواع القابلة للفراغ فقط مثل String? يمكنها أن تحمل null.') },
    { type: 'fill', q: t('Print "Baghdad" when city is null.', 'اطبع "Baghdad" عندما يكون city فارغًا (null).'),
      template: "String? city; print(city ___ 'Baghdad');",
      options: ['??', '?.', '!', '..'], answer: 0,
      why: t('?? returns the right side when the left side is null.', 'يُرجع ?? الطرف الأيمن عندما يكون الطرف الأيسر null.') },
    { type: 'mcq', q: t('What does print(7 ~/ 2); output?', 'ماذا تطبع print(7 ~/ 2);؟'),
      options: ['3.5', '3', '4', '1'], answer: 1,
      why: t('~/ is integer division and truncates the result to 3; / would give 3.5.', 'المعامل ~/ قسمة صحيحة تقتطع الناتج إلى 3، أما / فتعطي 3.5.') },
    { type: 'bug', q: t('Which line causes a compile error?', 'أي سطر يسبّب خطأ في وقت الترجمة؟'),
      lines: ['void main() {', "  final route = 'Baghdad → Basra';", '  var seats = 4;', '  seats = seats + 1;', "  route = 'Erbil → Duhok';", '  print(route);', '}'], answer: 4,
      why: t('route is final, so it cannot be reassigned; seats is var and can change.', 'المتغير route من نوع final فلا يمكن إعادة إسناده، أما seats فمن نوع var ويمكن تغييره.') },
    { type: 'tf', q: t('Named parameters are optional by default unless you mark them required.', 'المعاملات المسمّاة اختيارية افتراضيًا ما لم تُعلَّم بـ required.'), answer: true,
      why: t('That is why a non-nullable named parameter needs either a default value or required.', 'لهذا يحتاج المعامل المسمّى غير القابل للفراغ إلى قيمة افتراضية أو required.') },
    { type: 'order', q: t('Order the steps to run your first Dart program in DartPad.', 'رتّب خطوات تشغيل أول برنامج Dart لك في DartPad.'),
      items: t(['Open dartpad.dev', 'Write a void main() function', "Call print('Hello') inside main", 'Press Run', 'Read the output in the console panel'],
        ['افتح dartpad.dev', 'اكتب الدالة void main()', "استدعِ print('Hello') داخل main", 'اضغط Run', 'اقرأ الناتج في لوحة وحدة التحكم']),
      why: t('Every Dart program needs main(); DartPad compiles and runs it, then shows the printed output.', 'يحتاج كل برنامج Dart إلى main()، ويترجمه DartPad ويشغّله ثم يعرض الناتج المطبوع.') },
    { type: 'mcq', q: t('What is the type of an empty literal written as {} with no type arguments?', 'ما نوع القيمة الحرفية الفارغة {} المكتوبة دون وسائط نوع؟'),
      options: t(['Set<dynamic>', 'List<dynamic>', 'Record', 'Map<dynamic, dynamic>'], ['Set<dynamic>', 'List<dynamic>', 'Record', 'Map<dynamic, dynamic>']), answer: 3,
      why: t('An empty {} is a Map; write <String>{} to create an empty Set.', 'القيمة الفارغة {} هي Map، فاكتب <String>{} لإنشاء Set فارغة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('In DartPad, write a "fare calculator" for an Iraqi intercity bus: store routes in a Map<String, int> (city → price per seat in IQD), write a function fare(String city, {required int seats, bool isStudent = false}) that returns int? (null for an unknown city), give students 10% off, and print a receipt for several bookings using string interpolation, collection for and the ?? operator.',
      'في DartPad اكتب "حاسبة أجرة" لحافلة بين المدن العراقية: خزّن المسارات في Map<String, int> (المدينة ← سعر المقعد بالدينار)، واكتب دالة fare(String city, {required int seats, bool isStudent = false}) تُرجع int? (و null لمدينة غير معروفة)، وأعطِ الطلاب خصم 10%، واطبع فاتورة لعدة حجوزات باستخدام دمج القيم في النصوص و collection for والمعامل ??.'),
    checklist: t(['Uses final/const by default and var only where values change', 'fare() uses named parameters with required and a default value', 'Unknown cities return null and are handled with ?? (no ! anywhere)', 'Money is stored as int IQD (no double rounding issues)', 'The receipt list is built with collection for / if', 'The program runs in DartPad with no errors or warnings'],
      ['يستخدم final/const افتراضيًا و var فقط حيث تتغير القيم', 'تستخدم fare() معاملات مسمّاة مع required وقيمة افتراضية', 'تُرجع المدن غير المعروفة null وتُعالَج بـ ?? (دون ! في أي مكان)', 'تُخزَّن المبالغ كأعداد int بالدينار (دون مشكلات تقريب double)', 'تُبنى قائمة الفاتورة بـ collection for / if', 'يعمل البرنامج في DartPad دون أخطاء أو تحذيرات']),
    xp: 50,
  },
};

/* ============================== fl2 ============================== */
const fl2 = {
  id: 'fl2', level: 'beginner', icon: 'Boxes',
  title: t('Dart OOP & Async', 'البرمجة الكائنية واللاتزامن في Dart'),
  desc: t('Classes and every kind of constructor, getters/setters, inheritance, interfaces, mixins, enhanced enums, records, patterns, sealed classes, Futures with async/await, Streams and error handling.',
    'الأصناف وكل أنواع البانيات (constructors)، و getters/setters، والوراثة، والواجهات، و mixins، و enums المحسّنة، و records، والأنماط (patterns)، والأصناف المختومة (sealed)، و Futures مع async/await، و Streams ومعالجة الأخطاء.'),
  lessons: [
    {
      id: 'fl2-1', minutes: 9, title: t('Classes and constructors', 'الأصناف والبانيات (constructors)'),
      points: {
        en: [
          "A class groups fields (data) and methods (behaviour); create objects by calling the constructor directly, with no new keyword needed: final trip = Trip('Baghdad', 'Basra');.",
          "Initializing formals (this.from) assign constructor arguments straight to fields, and named constructors like Trip.express(...) give a class several clearly named ways to be created.",
          "An initializer list runs before the constructor body, after a colon: Trip(this.from, this.to) : assert(from != to), createdAt = DateTime.now();, which is how you set final fields that need computing.",
          "A const constructor (all fields final) lets you create compile-time constant objects with const Trip(...); Flutter widgets use const constructors so identical widgets can be reused.",
          "A factory constructor does not have to create a new instance: it can return a cached object or a subtype, and it is the usual home of fromJson parsing code.",
          "A name starting with an underscore (_seats) is private to its library (its file), not just to the class.",
        ],
        ar: [
          "يجمع الصنف (class) الحقول (البيانات) والدوال (السلوك)، وتُنشأ الكائنات باستدعاء الباني مباشرة دون الحاجة إلى new: final trip = Trip('Baghdad', 'Basra');.",
          "تُسنِد المعاملات المهيِّئة (this.from) وسائط الباني إلى الحقول مباشرة، وتعطي البانيات المسمّاة مثل Trip.express(...) الصنف عدة طرق إنشاء بأسماء واضحة.",
          "تُنفَّذ قائمة التهيئة (initializer list) قبل جسم الباني بعد نقطتين: Trip(this.from, this.to) : assert(from != to), createdAt = DateTime.now();، وبها تُضبَط الحقول final التي تحتاج إلى حساب.",
          "يتيح الباني const (وكل الحقول final) إنشاء كائنات ثابتة وقت الترجمة بـ const Trip(...)، وتستخدم عناصر Flutter بانيات const لإعادة استخدام العناصر المتطابقة.",
          "لا يلزم الباني factory بإنشاء نسخة جديدة: يمكنه إرجاع كائن مخزّن أو نوع فرعي، وهو المكان المعتاد لشيفرة تحليل fromJson.",
          "الاسم الذي يبدأ بشرطة سفلية (_seats) خاص بالمكتبة (library) أي بالملف، لا بالصنف فقط.",
        ],
      },
      code: { lang: 'dart', src: `class Trip {
  final String from;
  final String to;
  final int seats;
  final DateTime createdAt;

  Trip(this.from, this.to, {this.seats = 40})
      : assert(from != to),
        createdAt = DateTime.now();

  // Named constructor that redirects to the main one
  Trip.express(String from, String to) : this(from, to, seats: 14);

  // Factory: builds a Trip from JSON
  factory Trip.fromJson(Map<String, dynamic> json) =>
      Trip(json['from'] as String, json['to'] as String,
          seats: json['seats'] as int? ?? 40);
}

class Point {
  final double lat, lng;
  const Point(this.lat, this.lng); // const constructor: fields are final
}

void main() {
  final t1 = Trip('Baghdad', 'Basra');
  final t2 = Trip.express('Baghdad', 'Erbil');
  final t3 = Trip.fromJson({'from': 'Najaf', 'to': 'Karbala'});
  print(identical(const Point(33.3, 44.4), const Point(33.3, 44.4))); // true
  print('\${t1.seats} \${t2.seats} \${t3.to}');
}` },
      sources: [DART('language/constructors', 'Constructors'), DART('language/classes', 'Classes')],
    },
    {
      id: 'fl2-2', minutes: 7, title: t('Getters, setters and inheritance', 'الـ getters والـ setters والوراثة'),
      points: {
        en: [
          "A getter computes a value that reads like a field: int get total => price * seats;; a setter (set seats(int value) { ... }) can validate before storing.",
          "extends creates a subclass that inherits the fields and methods of one superclass; Dart has single inheritance.",
          "Mark overridden methods with @override; call the parent version with super.method(), and pass constructor arguments up with super parameters: Bus(super.name, {required this.capacity});.",
          "Every class implicitly extends Object, so toString(), == and hashCode can be overridden to give your objects readable output and value equality.",
          "Prefer small classes and composition (a Trip has a Driver) over deep inheritance trees; Flutter itself is built mostly by composing small widgets.",
        ],
        ar: [
          "يحسب الـ getter قيمة تُقرأ كأنها حقل: int get total => price * seats;، ويمكن للـ setter (set seats(int value) { ... }) أن يتحقق من القيمة قبل تخزينها.",
          "تنشئ extends صنفًا فرعيًا يرث حقول ودوال صنف أب واحد، فلغة Dart تدعم الوراثة المفردة (single inheritance).",
          "علّم الدوال المعاد تعريفها بـ @override، واستدعِ نسخة الأب بـ super.method()، ومرّر وسائط الباني إلى الأب بمعاملات super: Bus(super.name, {required this.capacity});.",
          "كل صنف يرث ضمنيًا من Object، لذا يمكن إعادة تعريف toString() و == و hashCode لتعطي كائناتك مخرجات مقروءة ومساواة بالقيمة.",
          "فضّل الأصناف الصغيرة والتركيب (composition) (الرحلة تملك سائقًا) على أشجار الوراثة العميقة، فـ Flutter نفسه مبني غالبًا بتركيب عناصر صغيرة.",
        ],
      },
      code: { lang: 'dart', src: `class Vehicle {
  final String name;
  Vehicle(this.name);

  String describe() => 'Vehicle $name';

  @override
  String toString() => describe();
}

class Bus extends Vehicle {
  final int capacity;
  int _booked = 0;

  Bus(super.name, {required this.capacity});

  int get free => capacity - _booked;   // getter

  set booked(int value) {               // setter with validation
    if (value < 0 || value > capacity) {
      throw RangeError.range(value, 0, capacity);
    }
    _booked = value;
  }

  @override
  String describe() => '\${super.describe()} with $free free seats';
}

void main() {
  final bus = Bus('Kia Granbird', capacity: 45);
  bus.booked = 30;
  print(bus); // Vehicle Kia Granbird with 15 free seats
}` },
      sources: [DART('language/methods', 'Methods (getters and setters)'), DART('language/extend', 'Extend a class')],
    },
    {
      id: 'fl2-3', minutes: 8, title: t('Abstract classes, interfaces, mixins and class modifiers', 'الأصناف المجرّدة والواجهات و mixins ومُعدِّلات الأصناف'),
      points: {
        en: [
          "An abstract class cannot be instantiated; it can declare abstract methods (no body) that concrete subclasses must implement.",
          "Every class also defines an implicit interface: class SmsSender implements Notifier must provide every member of Notifier itself, inheriting no code.",
          "A mixin is reusable behaviour added with with: class Driver extends Person with Rateable; declare it with mixin (or mixin class), and restrict where it can be used with on.",
          "Dart 3 class modifiers control how a class may be used outside its library: interface (implement only), base (extend only), final (neither) and sealed (a closed set of subtypes).",
          "Use abstract interfaces to decouple code: a TripRepository interface can have an ApiTripRepository for the app and a FakeTripRepository for tests.",
        ],
        ar: [
          "لا يمكن إنشاء نسخة من صنف مجرّد (abstract class)، ويمكنه التصريح عن دوال مجرّدة (دون جسم) يجب على الأصناف الفرعية الفعلية تنفيذها.",
          "يعرّف كل صنف أيضًا واجهة ضمنية (implicit interface): الصنف class SmsSender implements Notifier يجب أن يوفّر كل أعضاء Notifier بنفسه دون أن يرث أي شيفرة.",
          "الـ mixin سلوك قابل لإعادة الاستخدام يُضاف بـ with: class Driver extends Person with Rateable؛ وصرّح عنه بـ mixin (أو mixin class)، وقيّد مكان استخدامه بـ on.",
          "تتحكم مُعدِّلات الأصناف (class modifiers) في Dart 3 بطريقة استخدام الصنف خارج مكتبته: interface (للتنفيذ فقط) و base (للوراثة فقط) و final (لا هذا ولا ذاك) و sealed (مجموعة مغلقة من الأنواع الفرعية).",
          "استخدم الواجهات المجرّدة لفصل الشيفرة: يمكن أن يكون للواجهة TripRepository تنفيذ ApiTripRepository للتطبيق وتنفيذ FakeTripRepository للاختبارات.",
        ],
      },
      code: { lang: 'dart', src: `abstract class Notifier {
  void send(String to, String message); // abstract method
}

class SmsNotifier implements Notifier {
  @override
  void send(String to, String message) => print('SMS to $to: $message');
}

mixin Rateable {
  final List<int> _ratings = [];
  void rate(int stars) => _ratings.add(stars);
  double get rating =>
      _ratings.isEmpty ? 0.0 : _ratings.reduce((a, b) => a + b) / _ratings.length;
}

class Person {
  final String name;
  Person(this.name);
}

class Driver extends Person with Rateable {
  Driver(super.name);
}

final class Config {      // cannot be extended or implemented elsewhere
  static const apiUrl = 'https://api.example.com';
}

void main() {
  final Notifier n = SmsNotifier();
  final d = Driver('Ahmed')..rate(5)..rate(4);
  n.send('0770...', '\${d.name} is rated \${d.rating}');
}` },
      sources: [DART('language/mixins', 'Mixins'), DART('language/class-modifiers', 'Class modifiers')],
    },
    {
      id: 'fl2-4', minutes: 9, title: t('Enums, records, patterns and sealed classes', 'enums و records والأنماط والأصناف المختومة'),
      points: {
        en: [
          "Enhanced enums can have fields, constructors and methods: enum SeatClass { economy(1.0), vip(1.5); const SeatClass(this.factor); final double factor; }; use SeatClass.values and .name.",
          "Records bundle several values without writing a class: (double, double) or named ({String city, int km}); access them with $1, $2 or by name, and they compare by value.",
          "Patterns destructure values: final (lat, lng) = location(); and if (json case {'name': String name}) checks the shape and binds name in one step.",
          "A switch expression returns a value: switch (seats) { 0 => 'Full', < 5 => 'Almost full', _ => 'Available' }; cases can use relational patterns, || and when guards.",
          "A sealed class has a fixed set of subtypes declared in the same library, so the compiler checks that a switch covers every subtype; forgetting one is a compile error, not a runtime bug.",
        ],
        ar: [
          "يمكن أن تملك الـ enums المحسّنة حقولًا وبانيات ودوال: enum SeatClass { economy(1.0), vip(1.5); const SeatClass(this.factor); final double factor; }، واستخدم SeatClass.values و .name.",
          "تجمع السجلات (records) عدة قيم دون كتابة صنف: (double, double) أو بأسماء ({String city, int km})، وتُقرأ بـ $1 و $2 أو بالاسم، وتُقارَن بالقيمة.",
          "تفكّك الأنماط (patterns) القيم: final (lat, lng) = location(); والصياغة if (json case {'name': String name}) تفحص الشكل وتربط name بخطوة واحدة.",
          "يُرجع تعبير switch قيمة: switch (seats) { 0 => 'Full', < 5 => 'Almost full', _ => 'Available' }، ويمكن أن تستخدم الحالات الأنماط العلائقية (relational) و || وشروط when.",
          "للصنف المختوم (sealed) مجموعة ثابتة من الأنواع الفرعية المعرّفة في المكتبة نفسها، لذا يتحقق المترجم من أن switch يغطي كل نوع فرعي، ونسيان أحدها خطأ ترجمة لا خطأ وقت تشغيل.",
        ],
      },
      code: { lang: 'dart', src: `enum SeatClass {
  economy(1.0),
  vip(1.5);

  const SeatClass(this.factor);
  final double factor;
}

sealed class Payment {}
class Cash extends Payment {}
class CardPayment extends Payment {
  final String last4;
  CardPayment(this.last4);
}
class Wallet extends Payment {
  final String provider;
  Wallet(this.provider);
}

String describe(Payment p) => switch (p) {
      Cash() => 'Cash on boarding',
      CardPayment(:final last4) => 'Card ending $last4',
      Wallet(provider: 'ZainCash') => 'ZainCash wallet',
      Wallet(:final provider) => '$provider wallet',
    }; // remove the Cash() case and this stops compiling

(double, double) baghdad() => (33.31, 44.36);

void main() {
  final (lat, lng) = baghdad();
  final trip = (city: 'Basra', km: 545);
  final size = switch (trip.km) { < 100 => 'short', < 400 => 'medium', _ => 'long' };
  print('$lat,$lng \${trip.city} $size \${SeatClass.vip.factor}');
  print(describe(CardPayment('4242')));
}` },
      sources: [DART('language/patterns', 'Patterns'), DART('language/records', 'Records')],
    },
    {
      id: 'fl2-5', minutes: 8, title: t('Futures, async/await and error handling', 'الـ Futures و async/await ومعالجة الأخطاء'),
      points: {
        en: [
          "A Future<T> represents a value that will be available later (a network response, a file read); Dart runs on a single-threaded event loop, so slow work must be asynchronous to keep the UI responsive.",
          "Mark a function async to use await inside it; an async function always returns a Future, e.g. Future<List<Trip>> loadTrips() async { ... }.",
          "await pauses only the current function until the Future completes, then continues with its value; other events (taps, animations) keep running meanwhile.",
          "Handle failures with try / on Type catch (e) / catch (e, stackTrace) / finally; rethrow passes the error upward, and throw creates one (throw FormatException('bad seat')).",
          "Exceptions (Exception, FormatException, TimeoutException) are expected problems you handle; Errors (TypeError, RangeError, StateError) usually mean a bug to fix.",
          "Run independent Futures in parallel with Future.wait([...]) or a record of futures with .wait, and add .timeout(...) to network calls so they cannot hang forever.",
        ],
        ar: [
          "يمثّل Future<T> قيمة ستتوفر لاحقًا (استجابة شبكة أو قراءة ملف)، وتعمل Dart على حلقة أحداث (event loop) بخيط واحد، لذا يجب أن يكون العمل البطيء غير متزامن لتبقى الواجهة مستجيبة.",
          "علّم الدالة بـ async لتستخدم await داخلها، والدالة async تُرجع دائمًا Future، مثل Future<List<Trip>> loadTrips() async { ... }.",
          "يوقف await الدالة الحالية فقط حتى يكتمل الـ Future ثم يكمل بقيمته، بينما تستمر الأحداث الأخرى (اللمسات والحركات) في العمل.",
          "عالج الأخطاء بـ try / on Type catch (e) / catch (e, stackTrace) / finally، وتمرّر rethrow الخطأ إلى الأعلى، وتنشئ throw خطأً (throw FormatException('bad seat')).",
          "الاستثناءات (Exception و FormatException و TimeoutException) مشكلات متوقعة تعالجها، أما الأخطاء (Errors مثل TypeError و RangeError و StateError) فتعني غالبًا خللًا برمجيًا يجب إصلاحه.",
          "شغّل الـ Futures المستقلة بالتوازي بـ Future.wait([...]) أو بسجل من الـ futures مع .wait، وأضف .timeout(...) لطلبات الشبكة كي لا تعلق إلى الأبد.",
        ],
      },
      code: { lang: 'dart', src: `import 'dart:async';

Future<int> fetchFreeSeats(String tripId) async {
  await Future.delayed(const Duration(milliseconds: 500)); // fake network
  if (tripId.isEmpty) throw FormatException('Empty trip id');
  return 12;
}

Future<void> main() async {
  try {
    final seats = await fetchFreeSeats('BGW-BSR-1')
        .timeout(const Duration(seconds: 5));
    print('Free seats: $seats');

    final both = await Future.wait([fetchFreeSeats('A'), fetchFreeSeats('B')]);
    print('Parallel: $both');

    await fetchFreeSeats('');            // throws
  } on FormatException catch (e) {
    print('Bad input: \${e.message}');
  } on TimeoutException {
    print('Server too slow');
  } finally {
    print('Done');                       // always runs
  }
}` },
      sources: [DART('libraries/async/async-await', 'Asynchronous programming: futures, async, await'), DART('language/error-handling', 'Error handling')],
    },
    {
      id: 'fl2-6', minutes: 7, title: t('Streams basics', 'أساسيات الـ Streams'),
      points: {
        en: [
          "A Stream<T> delivers many values over time (live seat counts, location updates, chat messages), while a Future delivers just one.",
          "Consume a stream with await for (final v in stream) { ... } inside an async function, or with stream.listen(onData, onError: ..., onDone: ...).",
          "listen returns a StreamSubscription; cancel it when you no longer need it (in Flutter, in dispose()) to avoid memory leaks.",
          "Create streams with an async* generator that yields values, or with a StreamController when events come from elsewhere; call close() when finished.",
          "Most streams are single-subscription (one listener); use a broadcast stream (StreamController.broadcast() or asBroadcastStream()) when several listeners need the same events.",
        ],
        ar: [
          "يوصل Stream<T> قيمًا كثيرة عبر الزمن (عدد المقاعد الحي، وتحديثات الموقع، ورسائل الدردشة)، بينما يوصل Future قيمة واحدة فقط.",
          "استهلك الـ stream بـ await for (final v in stream) { ... } داخل دالة async، أو بـ stream.listen(onData, onError: ..., onDone: ...).",
          "تُرجع listen كائن StreamSubscription، فألغِه (cancel) عندما لا تحتاج إليه (في Flutter داخل dispose()) لتجنّب تسرّب الذاكرة.",
          "أنشئ الـ streams بمولّد async* يُطلق القيم بـ yield، أو بـ StreamController عندما تأتي الأحداث من مكان آخر، واستدعِ close() عند الانتهاء.",
          "معظم الـ streams أحادية الاشتراك (مستمع واحد)، فاستخدم stream بثّ (broadcast) عبر StreamController.broadcast() أو asBroadcastStream() عندما يحتاج عدة مستمعين إلى الأحداث نفسها.",
        ],
      },
      code: { lang: 'dart', src: `Stream<int> countdown(int from) async* {
  for (var i = from; i >= 0; i--) {
    await Future.delayed(const Duration(seconds: 1));
    yield i;                       // emit a value
  }
}

Future<void> main() async {
  await for (final n in countdown(3)) {
    print('Bus leaves in $n...');
  }

  final sub = countdown(5).listen(
    (n) => print('listen: $n'),
    onDone: () => print('Departed!'),
  );
  await Future.delayed(const Duration(milliseconds: 2500));
  await sub.cancel();             // stop listening early
}` },
      sources: [DART('libraries/async/using-streams', 'Asynchronous programming: Streams')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which keyword adds a mixin to a class?', 'أي كلمة مفتاحية تضيف mixin إلى صنف؟'),
      options: ['implements', 'extends', 'with', 'on'], answer: 2,
      why: t('class Driver extends Person with Rateable mixes Rateable in; on restricts where a mixin may be applied.', 'الصياغة class Driver extends Person with Rateable تضيف Rateable، أما on فتقيّد أين يمكن تطبيق الـ mixin.') },
    { type: 'bug', q: t('Which line does not compile?', 'أي سطر لا يُترجَم؟'),
      lines: ['abstract class Vehicle { void move(); }', 'class Bus extends Vehicle {', "  @override void move() => print('Bus');", '}', 'void main() {', '  final v = Vehicle();', '  v.move();', '}'], answer: 5,
      why: t('Abstract classes cannot be instantiated; create a Bus() instead.', 'لا يمكن إنشاء نسخة من صنف مجرّد، فأنشئ Bus() بدلًا منه.') },
    { type: 'tf', q: t('A switch expression over a sealed class that forgets one subtype still compiles.', 'تعبير switch على صنف مختوم (sealed) ينسى أحد الأنواع الفرعية يُترجَم رغم ذلك.'), answer: false,
      why: t('The compiler knows all subtypes of a sealed class and reports a non-exhaustive switch as an error.', 'يعرف المترجم كل الأنواع الفرعية للصنف المختوم ويعدّ switch غير الشامل خطأً.') },
    { type: 'fill', q: t('Make this function able to use await.', 'اجعل هذه الدالة قادرة على استخدام await.'),
      template: 'Future<int> loadSeats() ___ { return await api.seats(); }',
      options: ['async', 'sync', 'await', 'async*'], answer: 0,
      why: t('async returns a Future and allows await; async* is for generators that return a Stream.', 'تُرجع async قيمة Future وتسمح بـ await، أما async* فللمولّدات التي تُرجع Stream.') },
    { type: 'mcq', q: t('What is true about a factory constructor?', 'ما الصحيح بشأن الباني factory؟'),
      options: t(['It must always create a new instance', 'It can return a cached instance or a subtype', 'It can only be used in abstract classes', 'It runs before the initializer list'],
        ['يجب أن ينشئ نسخة جديدة دائمًا', 'يمكنه إرجاع نسخة مخزّنة أو نوع فرعي', 'لا يُستخدم إلا في الأصناف المجرّدة', 'يُنفَّذ قبل قائمة التهيئة']), answer: 1,
      why: t('Factories decide what to return, which is why fromJson and caching often use them.', 'يقرّر الباني factory ما يُرجعه، ولهذا يُستخدم غالبًا في fromJson والتخزين المؤقت.') },
    { type: 'order', q: t('In what order are the lines printed?', 'بأي ترتيب تُطبع الأسطر؟'),
      items: t(["print('A') — runs first, synchronously", "print('B') — the next synchronous line", "print('C') — queued earlier with Future(() => print('C'))"],
        ["print('A') — يُنفَّذ أولًا بشكل متزامن", "print('B') — السطر المتزامن التالي", "print('C') — جُدوِل سابقًا بـ Future(() => print('C'))"]),
      why: t("Code: print('A'); Future(() => print('C')); print('B');. The Future callback is queued on the event loop and runs only after the current synchronous code finishes.", "الشيفرة: print('A'); Future(() => print('C')); print('B');. يوضع استدعاء الـ Future في طابور حلقة الأحداث ولا يُنفَّذ إلا بعد انتهاء الشيفرة المتزامنة الحالية.") },
    { type: 'mcq', q: t("Given final r = (city: 'Basra', km: 545);, how do you read the distance?", "إذا كان final r = (city: 'Basra', km: 545);، فكيف تقرأ المسافة؟"),
      options: ['r[1]', 'r.$2', "r['km']", 'r.km'], answer: 3,
      why: t('Named record fields are accessed by name; $1, $2 are for positional fields only.', 'تُقرأ حقول السجل المسمّاة بأسمائها، أما $1 و $2 فللحقول الموضعية فقط.') },
    { type: 'tf', q: t('You should cancel a StreamSubscription you no longer need.', 'يجب إلغاء StreamSubscription لم تعد بحاجة إليه.'), answer: true,
      why: t('An active subscription keeps receiving events and holds memory; cancel it (e.g. in dispose()).', 'يستمر الاشتراك النشط في استقبال الأحداث ويحجز الذاكرة، فألغِه (مثلًا في dispose()).') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Model a bus-booking domain in pure Dart (DartPad): a Trip class with const and named constructors and a factory fromJson, an enhanced enum SeatClass with a price factor, a sealed BookingResult (Confirmed, SoldOut, Failed) handled with an exhaustive switch expression, a Rateable mixin for drivers, and an async function bookSeat() that simulates a network call with Future.delayed, uses try/catch and a timeout, plus a Stream countdown to departure.',
      'صمّم نطاق حجز حافلات بلغة Dart الصرفة (في DartPad): صنف Trip ببانيات const ومسمّاة وباني factory fromJson، و enum محسّن SeatClass بمعامل سعر، و BookingResult مختوم (Confirmed و SoldOut و Failed) يُعالَج بتعبير switch شامل، و mixin Rateable للسائقين، ودالة async باسم bookSeat() تحاكي طلب شبكة بـ Future.delayed وتستخدم try/catch ومهلة زمنية (timeout)، إضافة إلى Stream يعدّ تنازليًا حتى الانطلاق.'),
    checklist: t(['Fields are final and constructors use this. / named / factory forms', 'SeatClass is an enhanced enum with a field and const constructor', 'BookingResult is sealed and every switch over it is exhaustive', 'Records or patterns destructure at least one value', 'Async code uses async/await with try/on/catch/finally and a timeout', 'The countdown Stream uses async* and yield, and the subscription is cancelled'],
      ['الحقول final والبانيات تستخدم صيغ this. والمسمّاة و factory', 'SeatClass هو enum محسّن بحقل وباني const', 'BookingResult مختوم وكل switch عليه شامل', 'تُفكَّك قيمة واحدة على الأقل بالسجلات أو الأنماط', 'تستخدم الشيفرة غير المتزامنة async/await مع try/on/catch/finally ومهلة زمنية', 'يستخدم Stream العدّ التنازلي async* و yield، ويُلغى الاشتراك']),
    xp: 50,
  },
};

/* ============================== fl3 ============================== */
const fl3 = {
  id: 'fl3', level: 'intermediate', icon: 'Smartphone',
  title: t('Flutter Basics', 'أساسيات Flutter'),
  desc: t('What Flutter is and how it renders, installing it and flutter doctor, flutter create and the project structure, runApp/MaterialApp/Scaffold, the widget tree, StatelessWidget, hot reload and the first core widgets.',
    'ما هو Flutter وكيف يرسم الواجهة، وتثبيته و flutter doctor، والأمر flutter create وبنية المشروع، و runApp/MaterialApp/Scaffold، وشجرة العناصر، و StatelessWidget، وإعادة التحميل السريع، وأول العناصر الأساسية.'),
  lessons: [
    {
      id: 'fl3-1', minutes: 6, title: t('What Flutter is', 'ما هو Flutter'),
      points: {
        en: [
          "Flutter is Google's open-source UI toolkit for building apps for Android, iOS, web, Windows, macOS and Linux from one Dart codebase.",
          "Instead of wrapping each platform's native buttons and lists, Flutter's engine draws every pixel itself, so the UI looks and behaves the same everywhere.",
          "Flutter originally rendered with Skia; its newer engine, Impeller, precompiles shaders to avoid first-run animation jank and is now the default on iOS and Android (API 29+), with desktop support still rolling out, while the web renders with Skia-based CanvasKit/skwasm.",
          "Release builds are compiled ahead-of-time to native ARM/x64 code (and to JavaScript or WebAssembly on the web), which is why Flutter apps start fast and animate smoothly.",
          "When you need native features (camera, payments, Bluetooth) you use plugins from pub.dev, which talk to Android/iOS code through platform channels.",
        ],
        ar: [
          "Flutter مجموعة أدوات واجهات مفتوحة المصدر من Google لبناء تطبيقات Android و iOS والويب و Windows و macOS و Linux من قاعدة شيفرة Dart واحدة.",
          "بدل تغليف الأزرار والقوائم الأصلية لكل منصة، يرسم محرك Flutter كل بكسل بنفسه، فتبدو الواجهة وتتصرف بالطريقة نفسها في كل مكان.",
          "كان Flutter يرسم في الأصل باستخدام Skia، ومحركه الأحدث Impeller يترجم المظلِّلات (shaders) مسبقًا لتجنّب تقطّع الحركة عند التشغيل الأول، وهو الآن الافتراضي على iOS و Android (الإصدار API 29 فما فوق) وما زال دعمه لسطح المكتب قيد الإطلاق التدريجي، بينما يرسم الويب بمحركي CanvasKit/skwasm المبنيين على Skia.",
          "تُترجَم نسخ الإصدار مسبقًا (AOT) إلى شيفرة أصلية ARM/x64 (وإلى JavaScript أو WebAssembly على الويب)، ولهذا تبدأ تطبيقات Flutter بسرعة وتتحرك بسلاسة.",
          "عندما تحتاج إلى ميزات أصلية (الكاميرا والدفع و Bluetooth) تستخدم إضافات (plugins) من pub.dev تتواصل مع شيفرة Android/iOS عبر قنوات المنصة (platform channels).",
        ],
      },
      example: t('A bus-booking company in Iraq can ship the same Flutter code as an Android app, an iPhone app and a web booking page, instead of paying three separate teams.',
        'يمكن لشركة حجز حافلات في العراق أن تنشر شيفرة Flutter نفسها كتطبيق Android وتطبيق iPhone وصفحة حجز على الويب، بدل الدفع لثلاثة فرق منفصلة.'),
      sources: [FL('resources/architectural-overview', 'Flutter architectural overview')],
    },
    {
      id: 'fl3-2', minutes: 8, title: t('Installing Flutter and flutter doctor', 'تثبيت Flutter والأمر flutter doctor'),
      points: {
        en: [
          "Install the Flutter SDK (it includes Dart) by following the official guide for your OS, then add flutter/bin to your PATH; VS Code with the Flutter extension or Android Studio are the usual editors.",
          "Run flutter doctor: it checks the SDK, the Android toolchain, Xcode on macOS, Chrome, your IDE and connected devices, and tells you exactly what is missing; flutter doctor --android-licenses accepts the SDK licenses.",
          "Create a project with flutter create bus_app; project names must be lowercase_with_underscores, and --org com.yourname sets the app's package identifier.",
          "flutter devices lists phones, emulators and desktop/web targets; flutter run starts the app on one of them, and -d chrome picks a specific device.",
          "flutter pub get downloads the packages listed in pubspec.yaml; IDEs run it automatically when you save that file.",
        ],
        ar: [
          "ثبّت Flutter SDK (وهو يتضمن Dart) باتباع الدليل الرسمي لنظام تشغيلك، ثم أضف flutter/bin إلى PATH، والمحرّران المعتادان هما VS Code مع إضافة Flutter أو Android Studio.",
          "شغّل flutter doctor: يفحص الـ SDK وأدوات Android و Xcode على macOS والمتصفح Chrome ومحرّرك والأجهزة المتصلة، ويخبرك بالضبط بما ينقص، والأمر flutter doctor --android-licenses يقبل تراخيص الـ SDK.",
          "أنشئ مشروعًا بالأمر flutter create bus_app، ويجب أن تكون أسماء المشاريع بأحرف صغيرة وشرطات سفلية (lowercase_with_underscores)، والخيار --org com.yourname يضبط معرّف حزمة التطبيق.",
          "يعرض flutter devices الهواتف والمحاكيات وأهداف سطح المكتب والويب، ويشغّل flutter run التطبيق على أحدها، ويختار -d chrome جهازًا محددًا.",
          "ينزّل flutter pub get الحزم المذكورة في pubspec.yaml، وتشغّله المحرّرات تلقائيًا عند حفظ ذلك الملف.",
        ],
      },
      code: { lang: 'bash', src: `# 1. Check your setup and fix anything marked with [!] or [✗]
flutter doctor
flutter doctor --android-licenses

# 2. Create and run a new app
flutter create --org com.example bus_app
cd bus_app
flutter devices          # see available targets
flutter run              # or: flutter run -d chrome` },
      sources: [FL('get-started/install', 'Install Flutter')],
    },
    {
      id: 'fl3-3', minutes: 7, title: t('Project structure and pubspec.yaml', 'بنية المشروع والملف pubspec.yaml'),
      points: {
        en: [
          "lib/ holds your Dart code, and lib/main.dart contains main(), the app's entry point; split features into files and folders under lib/ as the app grows.",
          "pubspec.yaml is the project manifest: name, version (1.0.0+1 = version name + build number), the Dart SDK constraint, dependencies, dev_dependencies, assets and fonts.",
          "android/, ios/, web/, windows/, macos/ and linux/ are the native host projects; you rarely edit them except for permissions, app IDs, icons and signing.",
          "test/ holds your tests (the template includes widget_test.dart), and analysis_options.yaml enables the flutter_lints rules that warn about common mistakes.",
          "pubspec.lock records the exact package versions that were resolved; commit it for apps so every developer and CI machine builds with the same versions.",
          "YAML is indentation-sensitive: use spaces (never tabs), and list assets under the flutter: section exactly as shown or they will not be bundled.",
        ],
        ar: [
          "يحتوي المجلد lib/ على شيفرة Dart، ويحتوي lib/main.dart على main() نقطة دخول التطبيق، فقسّم الميزات إلى ملفات ومجلدات داخل lib/ مع نمو التطبيق.",
          "الملف pubspec.yaml هو بيان المشروع: الاسم والإصدار (1.0.0+1 = اسم الإصدار + رقم البناء) وقيد إصدار Dart SDK والاعتماديات (dependencies) واعتماديات التطوير (dev_dependencies) والأصول (assets) والخطوط.",
          "المجلدات android/ و ios/ و web/ و windows/ و macos/ و linux/ هي مشاريع المضيف الأصلية، ونادرًا ما تعدّلها إلا للأذونات ومعرّفات التطبيق والأيقونات والتوقيع.",
          "يحتوي test/ على اختباراتك (يتضمن القالب widget_test.dart)، ويفعّل analysis_options.yaml قواعد flutter_lints التي تحذّر من الأخطاء الشائعة.",
          "يسجّل pubspec.lock إصدارات الحزم الدقيقة التي حُلّت، فاحفظه في المستودع للتطبيقات كي يبني كل مطوّر وكل جهاز CI بالإصدارات نفسها.",
          "صيغة YAML حساسة للمسافات البادئة: استخدم المسافات (لا علامات Tab أبدًا)، واذكر الأصول تحت القسم flutter: كما هو موضّح وإلا فلن تُضمَّن في التطبيق.",
        ],
      },
      code: { lang: 'yaml', src: `name: bus_app
description: Intercity bus booking app.
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: ^3.5.0

dependencies:
  flutter:
    sdk: flutter

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^5.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/images/` },
      sources: [FL('tools/pubspec', 'Flutter and the pubspec file')],
    },
    {
      id: 'fl3-4', minutes: 7, title: t('runApp, MaterialApp and Scaffold', 'الدوال والعناصر runApp و MaterialApp و Scaffold'),
      points: {
        en: [
          "main() calls runApp(widget), which makes that widget the root of the widget tree and fills the screen with it.",
          "MaterialApp sets up app-wide services: the title, theme, navigation (home or routes), localization and the Material design defaults; Material 3 has been the default design since Flutter 3.16.",
          "Scaffold implements a basic Material screen layout with slots: appBar, body, floatingActionButton, bottomNavigationBar, drawer and snack bars.",
          "AppBar shows a title and actions at the top; in Material 3 it uses the theme's surface colour and tints when content scrolls under it.",
          "Use Theme.of(context) to read colours and text styles (Theme.of(context).textTheme.headlineSmall) instead of hard-coding them.",
        ],
        ar: [
          "تستدعي main() الدالة runApp(widget) التي تجعل ذلك العنصر جذر شجرة العناصر وتملأ الشاشة به.",
          "يجهّز MaterialApp خدمات التطبيق كله: العنوان والسمة (theme) والتنقل (home أو routes) والترجمة وإعدادات Material الافتراضية، و Material 3 هو التصميم الافتراضي منذ Flutter 3.16.",
          "ينفّذ Scaffold تخطيط شاشة Material أساسيًا بخانات: appBar و body و floatingActionButton و bottomNavigationBar و drawer وأشرطة snack bars.",
          "يعرض AppBar عنوانًا وأزرار إجراءات في الأعلى، ويستخدم في Material 3 لون السطح من السمة ويتلوّن عندما يمرّر المحتوى تحته.",
          "استخدم Theme.of(context) لقراءة الألوان وأنماط النصوص (Theme.of(context).textTheme.headlineSmall) بدل كتابتها يدويًا.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';

void main() {
  runApp(const BusApp());
}

class BusApp extends StatelessWidget {
  const BusApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Bus App',
      theme: ThemeData(colorSchemeSeed: Colors.teal), // Material 3 by default
      home: Scaffold(
        appBar: AppBar(title: const Text('Trips')),
        body: const Center(child: Text('No trips yet')),
        floatingActionButton: FloatingActionButton(
          onPressed: () {},
          child: const Icon(Icons.add),
        ),
      ),
    );
  }
}` },
      sources: [FL('ui', 'Building user interfaces with Flutter')],
    },
    {
      id: 'fl3-5', minutes: 8, title: t('Everything is a widget: StatelessWidget and build()', 'كل شيء عنصر (widget): الصنف StatelessWidget والدالة build()'),
      points: {
        en: [
          "In Flutter almost everything is a widget: text, padding, layout, gestures and even the whole app; you build UIs by nesting small widgets into a widget tree.",
          "Widgets are immutable descriptions of part of the UI; Flutter compares the new tree with the old one and updates only what changed, through its Element and RenderObject trees.",
          "A StatelessWidget has no mutable state: it receives data through final fields set by its constructor and describes the UI in build(BuildContext context).",
          "BuildContext is the widget's location in the tree; it is how you look up inherited data such as Theme.of(context) or MediaQuery.sizeOf(context).",
          "build() can run many times (every frame during an animation, or when a parent rebuilds), so keep it fast and free of side effects such as network calls.",
          "Add const in front of widgets whose arguments are constant (const Text('Hi')) and give custom widgets a const constructor with {super.key}; Flutter can then skip rebuilding them.",
        ],
        ar: [
          "في Flutter كل شيء تقريبًا عنصر (widget): النص والهوامش والتخطيط والإيماءات وحتى التطبيق كله، وتبني الواجهات بتداخل عناصر صغيرة في شجرة عناصر (widget tree).",
          "العناصر أوصاف غير قابلة للتغيير لجزء من الواجهة، ويقارن Flutter الشجرة الجديدة بالقديمة ويحدّث ما تغيّر فقط عبر شجرتي Element و RenderObject.",
          "لا يملك StatelessWidget حالة قابلة للتغيير: يستقبل البيانات عبر حقول final يضبطها الباني، ويصف الواجهة في build(BuildContext context).",
          "الـ BuildContext هو موقع العنصر في الشجرة، وبه تبحث عن البيانات الموروثة مثل Theme.of(context) أو MediaQuery.sizeOf(context).",
          "قد تُنفَّذ build() مرات كثيرة (كل إطار أثناء الحركة أو عندما يعيد الأب البناء)، لذا اجعلها سريعة وخالية من الآثار الجانبية مثل طلبات الشبكة.",
          "أضف const قبل العناصر ذات الوسائط الثابتة (const Text('Hi')) وأعطِ عناصرك المخصّصة باني const مع {super.key}، فيتمكن Flutter من تخطي إعادة بنائها.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';

class TripCard extends StatelessWidget {
  const TripCard({super.key, required this.from, required this.to, required this.price});

  final String from;
  final String to;
  final int price;

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    return Card(
      child: ListTile(
        leading: const Icon(Icons.directions_bus),
        title: Text('$from → $to', style: text.titleMedium),
        subtitle: Text('$price IQD'),
      ),
    );
  }
}

// Usage: const TripCard(from: 'Baghdad', to: 'Basra', price: 25000)` },
      sources: [FL('ui', 'Building user interfaces with Flutter')],
    },
    {
      id: 'fl3-6', minutes: 7, title: t('Hot reload, hot restart and core widgets', 'إعادة التحميل السريع وإعادة التشغيل السريع والعناصر الأساسية'),
      points: {
        en: [
          "Hot reload (press r in the terminal or save in the IDE) injects your updated code into the running app and rebuilds the widget tree while keeping the current state.",
          "Hot restart (R) restarts the Dart code and resets all state; use it after changing main(), initState() or global/static field initializers, which hot reload does not re-run.",
          "Both work only in debug mode; changes to native code, plugins or some pubspec settings need a full stop and flutter run again.",
          "Text shows a string with a TextStyle; Icon(Icons.directions_bus) draws a Material icon; Image.asset() loads a bundled image declared in pubspec.yaml and Image.network() loads one from a URL.",
          "ElevatedButton, FilledButton, OutlinedButton, TextButton and IconButton take an onPressed callback and a child; passing onPressed: null shows the button as disabled.",
        ],
        ar: [
          "تحقن إعادة التحميل السريع (hot reload) (اضغط r في الطرفية أو احفظ في المحرّر) الشيفرة المحدّثة في التطبيق العامل وتعيد بناء شجرة العناصر مع الاحتفاظ بالحالة الحالية.",
          "تعيد إعادة التشغيل السريع (hot restart) (الحرف R) تشغيل شيفرة Dart وتصفّر كل الحالة، واستخدمها بعد تغيير main() أو initState() أو مهيِّئات الحقول العامة/الساكنة التي لا تعيد hot reload تنفيذها.",
          "يعمل كلاهما في وضع التصحيح (debug) فقط، أما تغييرات الشيفرة الأصلية أو الإضافات أو بعض إعدادات pubspec فتحتاج إلى إيقاف كامل ثم flutter run مجددًا.",
          "يعرض Text نصًا بنمط TextStyle، ويرسم Icon(Icons.directions_bus) أيقونة Material، ويحمّل Image.asset() صورة مضمّنة مذكورة في pubspec.yaml ويحمّل Image.network() صورة من رابط.",
          "تأخذ الأزرار ElevatedButton و FilledButton و OutlinedButton و TextButton و IconButton دالة onPressed وعنصرًا فرعيًا (child)، وتمرير onPressed: null يعرض الزر معطّلًا.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Image.asset('assets/images/bus.png', width: 160),
            const Icon(Icons.directions_bus, size: 48),
            const Text('Book your seat',
                style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            ElevatedButton(
              onPressed: () => debugPrint('Search tapped'),
              child: const Text('Search trips'),
            ),
            const FilledButton(onPressed: null, child: Text('Disabled')),
          ],
        ),
      ),
    );
  }
}` },
      sources: [FL('tools/hot-reload', 'Hot reload')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which command checks your Flutter toolchain and lists what is missing?', 'أي أمر يفحص أدوات Flutter لديك ويعرض ما ينقص؟'),
      options: ['flutter run', 'flutter pub get', 'flutter create', 'flutter doctor'], answer: 3,
      why: t('flutter doctor checks the SDK, Android/iOS toolchains, IDEs and devices.', 'يفحص flutter doctor الـ SDK وأدوات Android/iOS والمحرّرات والأجهزة.') },
    { type: 'tf', q: t('Hot reload keeps the current state of your app.', 'تحافظ إعادة التحميل السريع (hot reload) على الحالة الحالية لتطبيقك.'), answer: true,
      why: t('Hot reload rebuilds the widget tree with new code but keeps State objects; hot restart resets them.', 'تعيد hot reload بناء شجرة العناصر بالشيفرة الجديدة مع إبقاء كائنات State، أما hot restart فتصفّرها.') },
    { type: 'fill', q: t('Start the app with BusApp as the root widget.', 'شغّل التطبيق مع BusApp كعنصر جذر.'),
      template: 'void main() => ___(const BusApp());',
      options: ['runApp', 'MaterialApp', 'build', 'setState'], answer: 0,
      why: t('runApp() attaches the given widget to the screen as the root of the tree.', 'تربط runApp() العنصر المعطى بالشاشة كجذر للشجرة.') },
    { type: 'bug', q: t('Which line makes this widget fail to compile?', 'أي سطر يمنع هذا العنصر من الترجمة؟'),
      lines: ['class Hello extends StatelessWidget {', '  const Hello({super.key});', '  @override', '  Widget build() {', "    return const Text('Hi');", '  }', '}'], answer: 3,
      why: t('build must take a BuildContext: Widget build(BuildContext context).', 'يجب أن تأخذ build معاملًا من نوع BuildContext: Widget build(BuildContext context).') },
    { type: 'order', q: t('Order the steps to get a new Flutter app running.', 'رتّب خطوات تشغيل تطبيق Flutter جديد.'),
      items: t(['Install the Flutter SDK', 'Run flutter doctor and fix issues', 'Run flutter create bus_app', 'cd bus_app', 'Run flutter run on a device'],
        ['ثبّت Flutter SDK', 'شغّل flutter doctor وأصلح المشكلات', 'شغّل flutter create bus_app', 'نفّذ cd bus_app', 'شغّل flutter run على جهاز']),
      why: t('Install, verify the toolchain, create the project, enter it, then run it.', 'ثبّت، وتحقق من الأدوات، وأنشئ المشروع، وادخل إليه، ثم شغّله.') },
    { type: 'mcq', q: t('Where do you declare package dependencies and assets?', 'أين تصرّح عن اعتماديات الحزم والأصول؟'),
      options: ['lib/main.dart', 'pubspec.yaml', 'analysis_options.yaml', 'android/build.gradle'], answer: 1,
      why: t('pubspec.yaml lists dependencies, dev_dependencies, assets and fonts.', 'يذكر pubspec.yaml الاعتماديات واعتماديات التطوير والأصول والخطوط.') },
    { type: 'mcq', q: t('You changed code inside initState(). What do you need to see the change?', 'غيّرت شيفرة داخل initState(). ماذا تحتاج لرؤية التغيير؟'),
      options: t(['Hot reload', 'Hot restart', 'flutter pub get', 'Nothing; it updates automatically'], ['إعادة التحميل السريع (hot reload)', 'إعادة التشغيل السريع (hot restart)', 'flutter pub get', 'لا شيء، يتحدّث تلقائيًا']), answer: 1,
      why: t('initState already ran for existing State objects; hot restart recreates them so it runs again.', 'نُفّذت initState سابقًا لكائنات State الموجودة، وتعيد hot restart إنشاءها فتُنفَّذ مجددًا.') },
    { type: 'tf', q: t('On Android, Flutter renders its buttons by wrapping the native Android button views.', 'على Android يرسم Flutter أزراره بتغليف أزرار Android الأصلية.'), answer: false,
      why: t('Flutter draws its own widgets with its rendering engine instead of using native UI controls.', 'يرسم Flutter عناصره بنفسه بمحرك الرسم الخاص به بدل استخدام عناصر الواجهة الأصلية.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Create a new Flutter project "bus_app" and build a static home screen for an intercity bus company: a MaterialApp with a seed-colour Material 3 theme, a Scaffold with an AppBar, a hero image from assets, a heading, three TripCard StatelessWidgets (Baghdad → Basra, Baghdad → Erbil, Najaf → Karbala) with icon, route and price, and a "Search trips" button.',
      'أنشئ مشروع Flutter جديدًا باسم "bus_app" وابنِ شاشة رئيسية ثابتة لشركة حافلات بين المدن: MaterialApp بسمة Material 3 من لون أساسي (seed)، و Scaffold مع AppBar، وصورة رئيسية من الأصول، وعنوانًا، وثلاثة عناصر TripCard من نوع StatelessWidget (بغداد ← البصرة، بغداد ← أربيل، النجف ← كربلاء) بأيقونة ومسار وسعر، وزر "Search trips".'),
    checklist: t(['flutter doctor shows no blocking issues and the app runs with flutter run', 'The image is declared under flutter: assets: in pubspec.yaml', 'TripCard is a reusable StatelessWidget with final fields and a const constructor', 'Colours and text styles come from Theme.of(context)', 'const is used wherever arguments are constant', 'You tried a hot reload (text change) and a hot restart'],
      ['لا يُظهر flutter doctor مشكلات مانعة، ويعمل التطبيق بالأمر flutter run', 'الصورة مذكورة تحت flutter: assets: في pubspec.yaml', 'العنصر TripCard من نوع StatelessWidget قابل لإعادة الاستخدام بحقول final وباني const', 'تأتي الألوان وأنماط النصوص من Theme.of(context)', 'تُستخدم const أينما كانت الوسائط ثابتة', 'جرّبت hot reload (بتغيير نص) و hot restart']),
    xp: 50,
  },
};

/* ============================== fl4 ============================== */
const fl4 = {
  id: 'fl4', level: 'intermediate', icon: 'LayoutGrid',
  title: t('Layouts', 'التخطيطات (Layouts)'),
  desc: t('Container and BoxDecoration, padding and spacing, Row and Column alignment, Expanded/Flexible, Stack/Positioned, ListView and GridView builders, the constraints rule, responsive layouts and right-to-left Arabic layouts.',
    'العنصر Container و BoxDecoration، والهوامش والمسافات، ومحاذاة Row و Column، و Expanded/Flexible، و Stack/Positioned، وبانيات ListView و GridView، وقاعدة القيود (constraints)، والتخطيطات المتجاوبة، وتخطيطات العربية من اليمين إلى اليسار.'),
  lessons: [
    {
      id: 'fl4-1', minutes: 7, title: t('Container, BoxDecoration and spacing', 'العنصر Container و BoxDecoration والمسافات'),
      points: {
        en: [
          "Container is a convenience widget that combines padding, margin, size, alignment, colour and decoration around a single child.",
          "BoxDecoration draws the box: color, borderRadius: BorderRadius.circular(16), border: Border.all(...), boxShadow and gradient; you cannot pass both color and decoration to a Container, so put the colour inside the decoration.",
          "Padding adds space inside a widget using EdgeInsets.all(16), EdgeInsets.symmetric(horizontal: 16, vertical: 8) or EdgeInsets.only(top: 8); margin adds space outside the Container.",
          "SizedBox gives a fixed width/height or an empty gap (const SizedBox(height: 12)); it is lighter than an empty Container, and recent Flutter versions also let Row and Column take a spacing: value.",
          "For simple cases, prefer the specific widget (Padding, SizedBox, DecoratedBox, Align) over Container; they say exactly what you mean.",
        ],
        ar: [
          "العنصر Container عنصر مريح يجمع الهوامش الداخلية والخارجية والحجم والمحاذاة واللون والزخرفة حول عنصر فرعي واحد.",
          "يرسم BoxDecoration الصندوق: color و borderRadius: BorderRadius.circular(16) و border: Border.all(...) و boxShadow و gradient، ولا يمكنك تمرير color و decoration معًا إلى Container، لذا ضع اللون داخل الزخرفة.",
          "يضيف Padding مسافة داخل العنصر باستخدام EdgeInsets.all(16) أو EdgeInsets.symmetric(horizontal: 16, vertical: 8) أو EdgeInsets.only(top: 8)، ويضيف margin مسافة خارج الـ Container.",
          "يعطي SizedBox عرضًا/ارتفاعًا ثابتًا أو فراغًا (const SizedBox(height: 12))، وهو أخف من Container فارغ، كما تتيح إصدارات Flutter الحديثة للعنصرين Row و Column أخذ قيمة spacing:.",
          "في الحالات البسيطة فضّل العنصر المحدد (Padding و SizedBox و DecoratedBox و Align) على Container، فهي تعبّر عن قصدك بدقة.",
        ],
      },
      code: { lang: 'dart', src: `Widget seatBadge(BuildContext context, int free) {
  final scheme = Theme.of(context).colorScheme;
  return Container(
    margin: const EdgeInsets.all(8),
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
    decoration: BoxDecoration(
      color: scheme.primaryContainer,          // colour goes inside the decoration
      borderRadius: BorderRadius.circular(20),
      border: Border.all(color: scheme.primary),
      boxShadow: const [BoxShadow(blurRadius: 4, color: Colors.black26)],
    ),
    child: Text('$free seats left',
        style: TextStyle(color: scheme.onPrimaryContainer)),
  );
}` },
      sources: [FL('ui/layout', 'Layouts in Flutter')],
    },
    {
      id: 'fl4-2', minutes: 8, title: t('Row and Column', 'العنصران Row و Column'),
      points: {
        en: [
          "Row lays children out horizontally and Column vertically; both take a children list and are the backbone of most screens.",
          "The main axis is the direction of the list (horizontal for Row, vertical for Column); mainAxisAlignment places children along it: start, center, end, spaceBetween, spaceAround or spaceEvenly.",
          "The cross axis is perpendicular; crossAxisAlignment aligns children across it: start, center, end, stretch or baseline.",
          "mainAxisSize: MainAxisSize.min makes the Row/Column only as big as its children instead of taking all available space.",
          "If children are wider than the screen you get the yellow-and-black overflow stripes ('A RenderFlex overflowed by N pixels'); fix it with Expanded/Flexible, wrapping text or a scrollable widget.",
        ],
        ar: [
          "يرتّب Row العناصر الفرعية أفقيًا و Column عموديًا، وكلاهما يأخذ قائمة children، وهما العمود الفقري لمعظم الشاشات.",
          "المحور الرئيسي (main axis) هو اتجاه القائمة (أفقي في Row وعمودي في Column)، وتضع mainAxisAlignment العناصر على امتداده: start أو center أو end أو spaceBetween أو spaceAround أو spaceEvenly.",
          "المحور المتقاطع (cross axis) عمودي على الرئيسي، وتحاذي crossAxisAlignment العناصر عليه: start أو center أو end أو stretch أو baseline.",
          "تجعل mainAxisSize: MainAxisSize.min العنصر Row/Column بحجم عناصره فقط بدل أخذ كل المساحة المتاحة.",
          "إذا كانت العناصر أعرض من الشاشة تظهر خطوط التجاوز الصفراء والسوداء ('A RenderFlex overflowed by N pixels')، فأصلحها بـ Expanded/Flexible أو بالتفاف النص أو بعنصر قابل للتمرير.",
        ],
      },
      code: { lang: 'dart', src: `class TripRow extends StatelessWidget {
  const TripRow({super.key});

  @override
  Widget build(BuildContext context) {
    return const Padding(
      padding: EdgeInsets.all(16),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Text('Baghdad → Basra', style: TextStyle(fontWeight: FontWeight.bold)),
              Text('07:30 · 6 h'),
            ],
          ),
          Text('25,000 IQD'),
        ],
      ),
    );
  }
}` },
      sources: [FL('ui/layout', 'Layouts in Flutter')],
    },
    {
      id: 'fl4-3', minutes: 8, title: t('Expanded, Flexible, Stack and Positioned', 'العناصر Expanded و Flexible و Stack و Positioned'),
      points: {
        en: [
          "Expanded makes a child of a Row/Column/Flex fill the remaining space on the main axis; with several Expanded children, flex: 2 vs flex: 1 splits the space proportionally.",
          "Flexible lets a child take up to its share of space but be smaller if it wants (loose fit); Expanded is simply Flexible with fit: FlexFit.tight, and Spacer() is an empty Expanded.",
          "Expanded and Flexible must be direct children of a Row, Column or Flex; placing them elsewhere throws an 'Incorrect use of ParentDataWidget' error.",
          "Stack paints its children on top of each other (the last child is on top), useful for badges, overlays and text on images.",
          "Positioned(top:, left:, right:, bottom:) pins a child inside a Stack and must be a direct child of the Stack; PositionedDirectional(start:, end:) respects RTL.",
        ],
        ar: [
          "يجعل Expanded العنصر الفرعي داخل Row/Column/Flex يملأ المساحة المتبقية على المحور الرئيسي، ومع عدة عناصر Expanded يقسّم flex: 2 مقابل flex: 1 المساحة بالتناسب.",
          "يسمح Flexible للعنصر بأخذ حصته من المساحة كحد أقصى مع إمكانية أن يكون أصغر (ملاءمة مرنة loose)، و Expanded هو ببساطة Flexible مع fit: FlexFit.tight، و Spacer() هو Expanded فارغ.",
          "يجب أن يكون Expanded و Flexible ابنين مباشرين لـ Row أو Column أو Flex، ووضعهما في مكان آخر يرمي الخطأ 'Incorrect use of ParentDataWidget'.",
          "يرسم Stack عناصره فوق بعضها (آخر عنصر في الأعلى)، وهو مفيد للشارات والطبقات والنص فوق الصور.",
          "يثبّت Positioned(top:, left:, right:, bottom:) عنصرًا داخل Stack ويجب أن يكون ابنًا مباشرًا له، ويحترم PositionedDirectional(start:, end:) الاتجاه من اليمين إلى اليسار.",
        ],
      },
      code: { lang: 'dart', src: `Widget tripHeader() {
  return Stack(
    children: [
      Image.asset('assets/images/basra.jpg',
          height: 180, width: double.infinity, fit: BoxFit.cover),
      const PositionedDirectional(
        bottom: 12,
        start: 12,
        child: Text('Basra', style: TextStyle(color: Colors.white, fontSize: 28)),
      ),
    ],
  );
}

Widget priceRow() {
  return const Row(
    children: [
      Expanded(flex: 2, child: Text('Baghdad → Basra, VIP bus with Wi-Fi')),
      Spacer(),
      Flexible(child: Text('25,000 IQD')),
    ],
  );
}` },
      sources: [FL('ui/layout', 'Layouts in Flutter')],
    },
    {
      id: 'fl4-4', minutes: 8, title: t('ListView and GridView', 'العنصران ListView و GridView'),
      points: {
        en: [
          "ListView is a scrollable list; ListView(children: [...]) builds every child up front, which is fine only for short lists.",
          "ListView.builder(itemCount:, itemBuilder: (context, index) => ...) builds items lazily as they scroll into view, so it stays fast with thousands of rows; ListView.separated adds dividers between them.",
          "GridView.count(crossAxisCount: 2) makes a fixed number of columns, and GridView.builder with SliverGridDelegateWithMaxCrossAxisExtent adapts the column count to the screen width.",
          "A ListView inside a Column has unbounded height and throws 'Vertical viewport was given unbounded height'; wrap it in Expanded (or give it a fixed height).",
          "ListTile is a ready-made row with leading, title, subtitle, trailing and onTap, perfect for list items; use scrollDirection: Axis.horizontal for horizontal carousels.",
        ],
        ar: [
          "العنصر ListView قائمة قابلة للتمرير، والصيغة ListView(children: [...]) تبني كل العناصر مسبقًا، وهذا مناسب للقوائم القصيرة فقط.",
          "يبني ListView.builder(itemCount:, itemBuilder: (context, index) => ...) العناصر بكسل (lazily) عند ظهورها أثناء التمرير، فيبقى سريعًا مع آلاف الصفوف، ويضيف ListView.separated فواصل بينها.",
          "ينشئ GridView.count(crossAxisCount: 2) عددًا ثابتًا من الأعمدة، و GridView.builder مع SliverGridDelegateWithMaxCrossAxisExtent يكيّف عدد الأعمدة مع عرض الشاشة.",
          "يكون ارتفاع ListView داخل Column غير محدود فيرمي الخطأ 'Vertical viewport was given unbounded height'، فغلّفه بـ Expanded (أو أعطه ارتفاعًا ثابتًا).",
          "العنصر ListTile صف جاهز فيه leading و title و subtitle و trailing و onTap، وهو مثالي لعناصر القوائم، واستخدم scrollDirection: Axis.horizontal للشرائح الأفقية.",
        ],
      },
      code: { lang: 'dart', src: `class TripsScreen extends StatelessWidget {
  const TripsScreen({super.key, required this.trips});
  final List<String> trips;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        const Padding(padding: EdgeInsets.all(16), child: Text('Today')),
        Expanded(                       // gives the list a bounded height
          child: ListView.separated(
            itemCount: trips.length,
            separatorBuilder: (context, index) => const Divider(height: 1),
            itemBuilder: (context, i) => ListTile(
              leading: const Icon(Icons.directions_bus),
              title: Text(trips[i]),
              trailing: const Icon(Icons.chevron_right),
              onTap: () {},
            ),
          ),
        ),
      ],
    );
  }
}` },
      sources: [FL('cookbook/lists/long-lists', 'Work with long lists'), FL('cookbook/lists/grid-lists', 'Create a grid list')],
    },
    {
      id: 'fl4-5', minutes: 9, title: t('Constraints and responsive layouts', 'القيود (constraints) والتخطيطات المتجاوبة'),
      points: {
        en: [
          "Flutter's layout rule: constraints go down, sizes go up, and the parent sets the position; a widget can only choose a size within the min/max width and height its parent allows.",
          "Tight constraints force an exact size (the screen forces the root to fill it), loose constraints allow anything up to a maximum, and unbounded constraints (inside scroll views) allow infinite size, which is why some children need Expanded or a fixed size.",
          "This explains surprises such as Container(width: 100) filling the whole screen when it is the root: the parent's tight constraint wins; wrap it in Center or Align to loosen it.",
          "MediaQuery.sizeOf(context) gives the screen size and MediaQuery.paddingOf(context) the system insets; SafeArea keeps content away from notches and status bars.",
          "LayoutBuilder gives you the parent's constraints, so you can switch layouts by available width (for example a list under 600 px and a two-pane layout above it).",
        ],
        ar: [
          "قاعدة التخطيط في Flutter: القيود تنزل (constraints go down) والأحجام تصعد (sizes go up) والأب يحدد الموضع، فالعنصر لا يستطيع اختيار حجم إلا ضمن الحد الأدنى والأقصى للعرض والارتفاع الذي يسمح به أبوه.",
          "تفرض القيود المحكمة (tight) حجمًا دقيقًا (فالشاشة تفرض على الجذر أن يملأها)، وتسمح القيود المرنة (loose) بأي حجم حتى حد أقصى، وتسمح القيود غير المحدودة (unbounded) داخل عناصر التمرير بحجم لا نهائي، ولهذا يحتاج بعض العناصر إلى Expanded أو حجم ثابت.",
          "يفسّر هذا مفاجآت مثل أن Container(width: 100) يملأ الشاشة كلها عندما يكون الجذر: قيد الأب المحكم هو الذي يفوز، فغلّفه بـ Center أو Align لتخفيف القيد.",
          "يعطي MediaQuery.sizeOf(context) حجم الشاشة و MediaQuery.paddingOf(context) هوامش النظام، ويُبعد SafeArea المحتوى عن النتوءات (notches) وشريط الحالة.",
          "يعطيك LayoutBuilder قيود الأب، فتبدّل التخطيط حسب العرض المتاح (مثلًا قائمة تحت 600 بكسل وتخطيط بلوحتين فوقها).",
        ],
      },
      code: { lang: 'dart', src: `class TripsLayout extends StatelessWidget {
  const TripsLayout({super.key});

  @override
  Widget build(BuildContext context) {
    final screen = MediaQuery.sizeOf(context);
    return SafeArea(
      child: LayoutBuilder(
        builder: (context, constraints) {
          if (constraints.maxWidth < 600) {
            return const TripList();           // phones: one column
          }
          return Row(                          // tablets / web: two panes
            children: [
              const SizedBox(width: 320, child: TripList()),
              Expanded(child: Text('Details (\${screen.width.round()} px wide)')),
            ],
          );
        },
      ),
    );
  }
}

class TripList extends StatelessWidget {
  const TripList({super.key});
  @override
  Widget build(BuildContext context) => const Center(child: Text('Trips'));
}` },
      sources: [FL('ui/layout/constraints', 'Understanding constraints'), FL('ui/adaptive-responsive', 'Adaptive and responsive design')],
    },
    {
      id: 'fl4-6', minutes: 7, title: t('Directionality and RTL for Arabic', 'الاتجاه (Directionality) والكتابة من اليمين إلى اليسار للعربية'),
      points: {
        en: [
          "Every text and layout widget reads the ambient TextDirection; MaterialApp sets it from the current locale, so an Arabic locale makes the whole app right-to-left automatically.",
          "You can force a direction for a subtree with Directionality(textDirection: TextDirection.rtl, child: ...), which is handy for testing RTL quickly.",
          "Row children, CrossAxisAlignment.start and ListTile leading/trailing all follow the direction: in RTL, start means the right side.",
          "Use direction-aware APIs instead of left/right: EdgeInsetsDirectional.only(start: 16), AlignmentDirectional.centerStart, PositionedDirectional and BorderRadiusDirectional.",
          "Test both directions: check that directional icons (arrows, back buttons) point the right way, numbers and mixed Arabic/English text read correctly, and nothing is hard-coded to the left.",
        ],
        ar: [
          "يقرأ كل عنصر نصي أو تخطيطي اتجاه النص المحيط (TextDirection)، ويضبطه MaterialApp من اللغة الحالية، لذا تجعل اللغة العربية التطبيق كله من اليمين إلى اليسار تلقائيًا.",
          "يمكنك فرض اتجاه لشجرة فرعية بـ Directionality(textDirection: TextDirection.rtl, child: ...)، وهذا مفيد لاختبار RTL بسرعة.",
          "تتبع عناصر Row و CrossAxisAlignment.start وأطراف ListTile (leading/trailing) الاتجاه كلها: ففي RTL تعني start الجهة اليمنى.",
          "استخدم واجهات واعية بالاتجاه بدل left/right: EdgeInsetsDirectional.only(start: 16) و AlignmentDirectional.centerStart و PositionedDirectional و BorderRadiusDirectional.",
          "اختبر الاتجاهين: تأكد أن الأيقونات الاتجاهية (الأسهم وأزرار الرجوع) تشير إلى الجهة الصحيحة، وأن الأرقام والنصوص المختلطة عربي/إنكليزي تُقرأ بشكل صحيح، وأن لا شيء مثبّت على اليسار يدويًا.",
        ],
      },
      code: { lang: 'dart', src: `class ArabicTripTile extends StatelessWidget {
  const ArabicTripTile({super.key});

  @override
  Widget build(BuildContext context) {
    return const Directionality(
      textDirection: TextDirection.rtl,      // force RTL for this subtree
      child: Padding(
        padding: EdgeInsetsDirectional.only(start: 16, end: 8),
        child: Row(
          children: [
            Icon(Icons.directions_bus),         // appears on the right in RTL
            SizedBox(width: 12),
            Expanded(child: Text('بغداد ← البصرة')),
            Text('25,000 د.ع'),
          ],
        ),
      ),
    );
  }
}` },
      sources: [FL('ui/accessibility-and-internationalization/internationalization', 'Internationalizing Flutter apps')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which widget makes a child fill the remaining space inside a Row?', 'أي عنصر يجعل العنصر الفرعي يملأ المساحة المتبقية داخل Row؟'),
      options: ['Expanded', 'SizedBox', 'Padding', 'Stack'], answer: 0,
      why: t('Expanded (Flexible with a tight fit) takes the remaining main-axis space.', 'يأخذ Expanded (وهو Flexible بملاءمة محكمة) المساحة المتبقية على المحور الرئيسي.') },
    { type: 'tf', q: t('Positioned can be used inside any widget, such as a Column.', 'يمكن استخدام Positioned داخل أي عنصر مثل Column.'), answer: false,
      why: t('Positioned must be a direct child of a Stack.', 'يجب أن يكون Positioned ابنًا مباشرًا لـ Stack.') },
    { type: 'fill', q: t('Build list items lazily for a long list.', 'ابنِ عناصر القائمة بكسل (lazily) لقائمة طويلة.'),
      template: 'ListView.___(itemCount: trips.length, itemBuilder: (context, i) => TripTile(trips[i]))',
      options: ['builder', 'children', 'count', 'lazy'], answer: 0,
      why: t('ListView.builder creates items only when they scroll into view.', 'ينشئ ListView.builder العناصر فقط عندما تظهر أثناء التمرير.') },
    { type: 'order', q: t('Put Flutter’s layout rule in order.', 'رتّب قاعدة التخطيط في Flutter.'),
      items: t(['Constraints go down (parent → child)', 'Sizes go up (child → parent)', 'Parent sets the position'], ['القيود تنزل (من الأب إلى الابن)', 'الأحجام تصعد (من الابن إلى الأب)', 'الأب يحدد الموضع']),
      why: t('A parent passes constraints, the child picks a size within them, then the parent positions it.', 'يمرّر الأب القيود، ويختار الابن حجمًا ضمنها، ثم يحدد الأب موضعه.') },
    { type: 'bug', q: t('Which line causes the "unbounded height" layout error?', 'أي سطر يسبّب خطأ التخطيط "unbounded height"؟'),
      lines: ['Column(', '  children: [', "    const Text('Trips'),", '    ListView.builder(', '      itemCount: trips.length,', '      itemBuilder: (c, i) => TripTile(trips[i]),', '    ),', '  ],', ')'], answer: 3,
      why: t('A ListView inside a Column gets unbounded height; wrap it in Expanded.', 'يحصل ListView داخل Column على ارتفاع غير محدود، فغلّفه بـ Expanded.') },
    { type: 'mcq', q: t('Which padding flips correctly when the app is in Arabic (RTL)?', 'أي هامش ينقلب بشكل صحيح عندما يكون التطبيق بالعربية (RTL)؟'),
      options: ['EdgeInsets.only(left: 16)', 'EdgeInsets.fromLTRB(16, 0, 0, 0)', 'EdgeInsetsDirectional.only(start: 16)', 'EdgeInsets.only(right: 16)'], answer: 2,
      why: t('start/end follow the text direction; left/right are fixed.', 'تتبع start/end اتجاه النص، أما left/right فثابتة.') },
    { type: 'mcq', q: t('In a Column, what does mainAxisAlignment control?', 'في Column، بماذا تتحكم mainAxisAlignment؟'),
      options: t(['Horizontal alignment', 'Vertical placement of the children', 'Text direction', 'Scrolling speed'], ['المحاذاة الأفقية', 'توزيع العناصر عموديًا', 'اتجاه النص', 'سرعة التمرير']), answer: 1,
      why: t('A Column’s main axis is vertical; crossAxisAlignment handles the horizontal axis.', 'المحور الرئيسي لـ Column عمودي، أما crossAxisAlignment فتتولى المحور الأفقي.') },
    { type: 'tf', q: t('Passing both color and decoration to the same Container causes an error.', 'تمرير color و decoration معًا إلى Container نفسه يسبّب خطأ.'), answer: true,
      why: t('Container asserts that only one is given; put the colour inside BoxDecoration.', 'يتحقق Container من تمرير أحدهما فقط، فضع اللون داخل BoxDecoration.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a responsive "Trips" screen for the bus app: a header image with the destination name using Stack/PositionedDirectional, a horizontal list of city chips, and a ListView.builder of trip cards (route, time, price, seats-left badge with BoxDecoration). Under 600 px show one column; above it use LayoutBuilder for a list + details two-pane layout. The screen must look correct in both English (LTR) and Arabic (RTL).',
      'ابنِ شاشة "Trips" متجاوبة لتطبيق الحافلات: صورة رئيسية مع اسم الوجهة باستخدام Stack/PositionedDirectional، وقائمة أفقية لرقاقات المدن، و ListView.builder لبطاقات الرحلات (المسار والوقت والسعر وشارة المقاعد المتبقية بـ BoxDecoration). تحت 600 بكسل اعرض عمودًا واحدًا، وفوقها استخدم LayoutBuilder لتخطيط بلوحتين: قائمة وتفاصيل. يجب أن تبدو الشاشة صحيحة بالإنكليزية (LTR) وبالعربية (RTL).'),
    checklist: t(['No overflow stripes on a small phone or a wide window', 'Long lists use ListView.builder / separated, wrapped in Expanded where needed', 'Spacing uses Padding/SizedBox and BoxDecoration (no color + decoration clash)', 'LayoutBuilder or MediaQuery.sizeOf switches the layout at a breakpoint', 'Only directional APIs (start/end) are used, no left/right', 'Verified with Directionality(textDirection: TextDirection.rtl)'],
      ['لا خطوط تجاوز على هاتف صغير أو نافذة عريضة', 'تستخدم القوائم الطويلة ListView.builder / separated مغلّفة بـ Expanded عند الحاجة', 'تستخدم المسافات Padding/SizedBox و BoxDecoration (دون تعارض color مع decoration)', 'يبدّل LayoutBuilder أو MediaQuery.sizeOf التخطيط عند نقطة توقف', 'تُستخدم الواجهات الاتجاهية (start/end) فقط دون left/right', 'جرى التحقق باستخدام Directionality(textDirection: TextDirection.rtl)']),
    xp: 50,
  },
};

/* ============================== fl5 ============================== */
const fl5 = {
  id: 'fl5', level: 'advanced', icon: 'MousePointerClick',
  title: t('Interactivity & State', 'التفاعل والحالة (State)'),
  desc: t('StatefulWidget, State and setState, the widget lifecycle, TextField with TextEditingController, Form validation, GestureDetector and InkWell, lifting state up and the basics of keys.',
    'العنصر StatefulWidget والصنف State و setState، ودورة حياة العنصر، و TextField مع TextEditingController، والتحقق من النماذج (Form)، و GestureDetector و InkWell، ورفع الحالة إلى الأعلى (lifting state up)، وأساسيات المفاتيح (keys).'),
  lessons: [
    {
      id: 'fl5-1', minutes: 8, title: t('StatefulWidget, State and setState', 'العنصر StatefulWidget والصنف State و setState'),
      points: {
        en: [
          "Use a StatefulWidget when part of the UI changes over time because of user input or data (a seat counter, a selected tab, a loading flag).",
          "It comes in two classes: the immutable widget (configuration, created again on every parent rebuild) and a long-lived State<T> object, created by createState(), that holds the mutable data and the build() method.",
          "Call setState(() { ... }) to change state: it runs your callback and marks the widget dirty, so Flutter calls build() again on the next frame; changing a field without setState does not update the screen.",
          "Inside State, read the widget's configuration through widget (widget.maxSeats) and keep setState callbacks small and synchronous.",
          "Keep state as low in the tree as possible: the smaller the StatefulWidget, the less UI is rebuilt each time.",
        ],
        ar: [
          "استخدم StatefulWidget عندما يتغير جزء من الواجهة مع الوقت بسبب إدخال المستخدم أو البيانات (عدّاد مقاعد أو تبويب مختار أو مؤشر تحميل).",
          "يتكوّن من صنفين: العنصر غير القابل للتغيير (الإعدادات، ويُنشأ من جديد عند كل إعادة بناء للأب) وكائن State<T> طويل العمر تنشئه createState() ويحمل البيانات القابلة للتغيير والدالة build().",
          "استدعِ setState(() { ... }) لتغيير الحالة: تنفّذ دالتك وتعلّم العنصر بأنه يحتاج إلى إعادة بناء، فيستدعي Flutter الدالة build() مجددًا في الإطار التالي، وتغيير حقل دون setState لا يحدّث الشاشة.",
          "داخل State اقرأ إعدادات العنصر عبر widget (مثل widget.maxSeats)، واجعل دوال setState صغيرة ومتزامنة.",
          "أبقِ الحالة في أدنى مستوى ممكن من الشجرة: كلما صغر StatefulWidget قلّ ما يُعاد بناؤه من الواجهة في كل مرة.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';

class SeatPicker extends StatefulWidget {
  const SeatPicker({super.key, this.maxSeats = 6});
  final int maxSeats;

  @override
  State<SeatPicker> createState() => _SeatPickerState();
}

class _SeatPickerState extends State<SeatPicker> {
  int _seats = 1;

  void _change(int delta) {
    final next = _seats + delta;
    if (next < 1 || next > widget.maxSeats) return; // keep within limits
    setState(() => _seats = next);
  }

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        IconButton(onPressed: () => _change(-1), icon: const Icon(Icons.remove)),
        Text('$_seats', style: Theme.of(context).textTheme.headlineSmall),
        IconButton(onPressed: () => _change(1), icon: const Icon(Icons.add)),
      ],
    );
  }
}` },
      sources: [FL('ui/interactivity', 'Adding interactivity to your Flutter app')],
    },
    {
      id: 'fl5-2', minutes: 8, title: t('The widget lifecycle: initState and dispose', 'دورة حياة العنصر: initState و dispose'),
      points: {
        en: [
          "Order of a State's life: createState() → initState() → didChangeDependencies() → build() → (didUpdateWidget() / setState() → build() as needed) → deactivate() → dispose().",
          "initState() runs once when the State is inserted into the tree; call super.initState() first, then create controllers, start listeners or kick off the first data load.",
          "didUpdateWidget(oldWidget) runs when the parent rebuilds with new configuration, so you can react, for example when widget.tripId changes.",
          "dispose() runs once when the State is removed for good; dispose controllers, cancel StreamSubscriptions and Timers there, and call super.dispose() last.",
          "After an await, the widget may already be gone: check if (!mounted) return; before calling setState or using context, otherwise you get 'setState() called after dispose()'.",
        ],
        ar: [
          "ترتيب حياة كائن State: createState() ← initState() ← didChangeDependencies() ← build() ← (didUpdateWidget() / setState() ← build() عند الحاجة) ← deactivate() ← dispose().",
          "تُنفَّذ initState() مرة واحدة عند إدراج State في الشجرة، فاستدعِ super.initState() أولًا ثم أنشئ المتحكّمات (controllers) أو ابدأ المستمعين أو أطلق أول تحميل للبيانات.",
          "تُنفَّذ didUpdateWidget(oldWidget) عندما يعيد الأب البناء بإعدادات جديدة، فتستطيع التفاعل مثلًا عندما يتغير widget.tripId.",
          "تُنفَّذ dispose() مرة واحدة عند إزالة State نهائيًا، فتخلّص فيها من المتحكّمات وألغِ اشتراكات StreamSubscription والمؤقتات Timer، واستدعِ super.dispose() في النهاية.",
          "بعد await قد يكون العنصر قد أُزيل: افحص if (!mounted) return; قبل استدعاء setState أو استخدام context، وإلا ظهر الخطأ 'setState() called after dispose()'.",
        ],
      },
      code: { lang: 'dart', src: `import 'dart:async';
import 'package:flutter/material.dart';

class DepartureCountdown extends StatefulWidget {
  const DepartureCountdown({super.key, required this.departure});
  final DateTime departure;

  @override
  State<DepartureCountdown> createState() => _DepartureCountdownState();
}

class _DepartureCountdownState extends State<DepartureCountdown> {
  late final Timer _timer;
  late Duration _left;

  Duration _remaining() => widget.departure.difference(DateTime.now());

  @override
  void initState() {
    super.initState();                  // always first
    _left = _remaining();               // no setState needed before the first build
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      setState(() => _left = _remaining());
    });
  }

  @override
  void dispose() {
    _timer.cancel();                    // clean up resources
    super.dispose();                    // always last
  }

  @override
  Widget build(BuildContext context) => Text('Leaves in \${_left.inMinutes} min');
}` },
      sources: [FL('ui/interactivity', 'Adding interactivity to your Flutter app')],
    },
    {
      id: 'fl5-3', minutes: 7, title: t('TextField and TextEditingController', 'العنصر TextField و TextEditingController'),
      points: {
        en: [
          "TextField is the basic text input; style it with decoration: InputDecoration(labelText:, hintText:, prefixIcon:, border:) and choose keyboardType (TextInputType.phone) and textInputAction.",
          "onChanged gives you every new value and onSubmitted fires when the user presses the keyboard action button.",
          "A TextEditingController lets you read (controller.text), set or clear the text from code and listen for changes; create it in State (or initState) and dispose it in dispose().",
          "Use obscureText: true for passwords, maxLength for limits, and textDirection or textAlign when mixing Arabic and English input.",
          "A FocusNode controls focus (requestFocus(), unfocus()) and must also be disposed.",
        ],
        ar: [
          "العنصر TextField هو حقل إدخال النص الأساسي، ونسّقه بـ decoration: InputDecoration(labelText:, hintText:, prefixIcon:, border:) واختر keyboardType (مثل TextInputType.phone) و textInputAction.",
          "تعطيك onChanged كل قيمة جديدة، وتُطلَق onSubmitted عندما يضغط المستخدم زر الإجراء في لوحة المفاتيح.",
          "يتيح لك TextEditingController قراءة النص (controller.text) وضبطه أو مسحه من الشيفرة والاستماع إلى تغييراته، فأنشئه في State (أو في initState) وتخلّص منه في dispose().",
          "استخدم obscureText: true لكلمات المرور، و maxLength للحدود، و textDirection أو textAlign عند خلط الإدخال العربي والإنكليزي.",
          "يتحكم FocusNode في التركيز (requestFocus() و unfocus()) ويجب التخلّص منه أيضًا.",
        ],
      },
      code: { lang: 'dart', src: `class PhoneField extends StatefulWidget {
  const PhoneField({super.key});
  @override
  State<PhoneField> createState() => _PhoneFieldState();
}

class _PhoneFieldState extends State<PhoneField> {
  final _controller = TextEditingController();

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        TextField(
          controller: _controller,
          keyboardType: TextInputType.phone,
          decoration: const InputDecoration(
            labelText: 'Phone number',
            hintText: '07XX XXX XXXX',
            prefixIcon: Icon(Icons.phone),
            border: OutlineInputBorder(),
          ),
          onSubmitted: (value) => debugPrint('Submitted $value'),
        ),
        TextButton(onPressed: _controller.clear, child: const Text('Clear')),
      ],
    );
  }
}` },
      sources: [FL('cookbook/forms/text-field-changes', 'Handle changes to a text field'), FL('cookbook/forms/retrieve-input', 'Retrieve the value of a text field')],
    },
    {
      id: 'fl5-4', minutes: 8, title: t('Form and TextFormField validation', 'العنصر Form والتحقق بـ TextFormField'),
      points: {
        en: [
          "Wrap related inputs in a Form and give it a GlobalKey<FormState>, which lets you validate, save or reset all fields together.",
          "TextFormField is a TextField that plugs into Form; its validator receives the current value and returns an error message String, or null when the value is valid.",
          "On submit call _formKey.currentState!.validate(): it runs every validator, shows the error texts under the fields and returns true only if all are valid.",
          "autovalidateMode: AutovalidateMode.onUserInteraction re-validates a field as the user types after the first interaction, giving faster feedback.",
          "Validate on the client for UX, but always validate again on the server; client checks can be bypassed.",
        ],
        ar: [
          "غلّف حقول الإدخال المترابطة بـ Form وأعطه مفتاحًا GlobalKey<FormState> يتيح لك التحقق من كل الحقول أو حفظها أو إعادة ضبطها معًا.",
          "العنصر TextFormField هو TextField يتصل بالـ Form، ودالة validator فيه تستقبل القيمة الحالية وتُرجع نص رسالة خطأ، أو null عندما تكون القيمة صالحة.",
          "عند الإرسال استدعِ _formKey.currentState!.validate(): تنفّذ كل دوال التحقق وتعرض نصوص الأخطاء تحت الحقول وتُرجع true فقط إذا كانت كلها صالحة.",
          "تعيد autovalidateMode: AutovalidateMode.onUserInteraction التحقق من الحقل أثناء الكتابة بعد أول تفاعل، فتعطي استجابة أسرع.",
          "تحقق في جهة العميل من أجل تجربة المستخدم، لكن تحقق دائمًا مرة أخرى في الخادم، فيمكن تجاوز فحوص العميل.",
        ],
      },
      code: { lang: 'dart', src: `class BookingForm extends StatefulWidget {
  const BookingForm({super.key});
  @override
  State<BookingForm> createState() => _BookingFormState();
}

class _BookingFormState extends State<BookingForm> {
  final _formKey = GlobalKey<FormState>();
  final _name = TextEditingController();

  @override
  void dispose() {
    _name.dispose();
    super.dispose();
  }

  void _submit() {
    if (_formKey.currentState!.validate()) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Booked for \${_name.text}')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Form(
      key: _formKey,
      autovalidateMode: AutovalidateMode.onUserInteraction,
      child: Column(children: [
        TextFormField(
          controller: _name,
          decoration: const InputDecoration(labelText: 'Passenger name'),
          validator: (v) =>
              (v == null || v.trim().length < 3) ? 'Enter at least 3 letters' : null,
        ),
        TextFormField(
          decoration: const InputDecoration(labelText: 'Phone'),
          keyboardType: TextInputType.phone,
          validator: (v) => RegExp(r'^07\\d{9}$').hasMatch(v ?? '') ? null : 'Use 07XXXXXXXXX',
        ),
        FilledButton(onPressed: _submit, child: const Text('Book')),
      ]),
    );
  }
}` },
      sources: [FL('cookbook/forms/validation', 'Build a form with validation')],
    },
    {
      id: 'fl5-5', minutes: 7, title: t('Gestures and lifting state up', 'الإيماءات ورفع الحالة إلى الأعلى'),
      points: {
        en: [
          "GestureDetector detects taps, double taps, long presses and drags (onTap, onDoubleTap, onLongPress, onPanUpdate) on any widget but shows no visual feedback.",
          "InkWell adds the Material ripple on tap; it needs a Material ancestor (Card, Material or a Scaffold body usually provides one) or the ripple will not be visible.",
          "When two widgets need the same data, lift the state up to their closest common parent; the parent owns the state and passes it down as values.",
          "Children report changes back through callbacks such as ValueChanged<int> onChanged, so the child stays stateless and reusable.",
          "This 'data down, events up' pattern is the foundation that state-management packages like Provider and Riverpod build on.",
        ],
        ar: [
          "يكتشف GestureDetector النقرات والنقر المزدوج والضغط المطوّل والسحب (onTap و onDoubleTap و onLongPress و onPanUpdate) على أي عنصر، لكنه لا يعرض أي استجابة مرئية.",
          "يضيف InkWell تموّج Material (ripple) عند النقر، ويحتاج إلى سلف من نوع Material (يوفّره عادةً Card أو Material أو جسم Scaffold) وإلا فلن يظهر التموّج.",
          "عندما يحتاج عنصران إلى البيانات نفسها، ارفع الحالة إلى أقرب أب مشترك لهما، فيملك الأب الحالة ويمرّرها إلى الأسفل كقيم.",
          "يُبلغ الأبناء عن التغييرات عبر دوال استدعاء (callbacks) مثل ValueChanged<int> onChanged، فيبقى الابن عديم الحالة وقابلًا لإعادة الاستخدام.",
          "نمط 'البيانات تنزل والأحداث تصعد' هذا هو الأساس الذي تبني عليه حزم إدارة الحالة مثل Provider و Riverpod.",
        ],
      },
      code: { lang: 'dart', src: `// Parent owns the state
class SeatMap extends StatefulWidget {
  const SeatMap({super.key});
  @override
  State<SeatMap> createState() => _SeatMapState();
}

class _SeatMapState extends State<SeatMap> {
  int? _selected;

  @override
  Widget build(BuildContext context) {
    return Wrap(
      children: [
        for (var i = 1; i <= 12; i++)
          SeatTile(
            number: i,
            selected: _selected == i,
            onTap: (n) => setState(() => _selected = n),   // event up
          ),
      ],
    );
  }
}

// Child is stateless: data down, events up
class SeatTile extends StatelessWidget {
  const SeatTile({super.key, required this.number, required this.selected, required this.onTap});
  final int number;
  final bool selected;
  final ValueChanged<int> onTap;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Card(
      color: selected ? scheme.primary : null,
      child: InkWell(
        onTap: () => onTap(number),
        child: SizedBox(width: 48, height: 48, child: Center(child: Text('$number'))),
      ),
    );
  }
}` },
      sources: [FL('ui/interactivity/gestures', 'Taps, drags, and other gestures'), FL('ui/interactivity', 'Adding interactivity to your Flutter app')],
    },
    {
      id: 'fl5-6', minutes: 6, title: t('Keys basics', 'أساسيات المفاتيح (keys)'),
      points: {
        en: [
          "Flutter matches old and new widgets by type and position; when same-type stateful widgets are reordered, inserted or removed in a list, their State can end up attached to the wrong item.",
          "A key gives a widget an identity: ValueKey(trip.id) tells Flutter which item is which, so each State follows its own data when the list changes.",
          "Use stable, unique values from your data (ids) for keys; avoid the list index for reorderable or filterable lists, because indexes change.",
          "UniqueKey() creates a new identity on every build, which forces the widget and its state to be recreated; use it only when you want exactly that.",
          "GlobalKey is unique across the whole app and gives access to a State (like GlobalKey<FormState>); it is more expensive, so use it only when you need that access.",
        ],
        ar: [
          "يطابق Flutter بين العناصر القديمة والجديدة حسب النوع والموضع، فعندما يُعاد ترتيب عناصر ذات حالة من النوع نفسه أو تُدرج أو تُحذف في قائمة، قد ترتبط حالتها (State) بالعنصر الخطأ.",
          "يعطي المفتاح (key) العنصر هوية: يخبر ValueKey(trip.id) لغة Flutter أي عنصر هو أيّ، فتتبع كل State بياناتها عند تغيّر القائمة.",
          "استخدم قيمًا ثابتة وفريدة من بياناتك (المعرّفات) كمفاتيح، وتجنّب فهرس القائمة في القوائم القابلة لإعادة الترتيب أو التصفية لأن الفهارس تتغير.",
          "ينشئ UniqueKey() هوية جديدة في كل بناء، فيُجبر العنصر وحالته على إعادة الإنشاء، فلا تستخدمه إلا عندما تريد ذلك بالضبط.",
          "المفتاح GlobalKey فريد في التطبيق كله ويتيح الوصول إلى State (مثل GlobalKey<FormState>)، وهو أعلى كلفة، فاستخدمه فقط عندما تحتاج إلى ذلك الوصول.",
        ],
      },
      code: { lang: 'dart', src: `ListView(
  children: [
    for (final trip in trips)
      TripTile(
        key: ValueKey(trip.id),   // state follows the trip, not the position
        trip: trip,
      ),
  ],
)` },
      sources: [{ label: 'Flutter API — Key class', url: 'https://api.flutter.dev/flutter/foundation/Key-class.html' }],
    },
  ],
  quiz: [
    { type: 'bug', q: t('Tapping the button does not update the text. Which line is the bug?', 'النقر على الزر لا يحدّث النص. أي سطر فيه الخلل؟'),
      lines: ['class _SeatsState extends State<Seats> {', '  int count = 0;', '  @override', '  Widget build(BuildContext context) {', '    return ElevatedButton(', '      onPressed: () { count++; },', "      child: Text('Seats: $count'),", '    );', '  }', '}'], answer: 5,
      why: t('The field changes but Flutter is never told to rebuild; use setState(() => count++).', 'يتغير الحقل لكن Flutter لا يُبلَّغ بإعادة البناء، فاستخدم setState(() => count++).') },
    { type: 'mcq', q: t('Where should you dispose a TextEditingController?', 'أين يجب التخلّص من TextEditingController؟'),
      options: ['build()', 'initState()', 'didUpdateWidget()', 'dispose()'], answer: 3,
      why: t('dispose() runs once when the State is removed; release controllers there before super.dispose().', 'تُنفَّذ dispose() مرة واحدة عند إزالة State، فحرّر المتحكّمات فيها قبل super.dispose().') },
    { type: 'fill', q: t('Complete the validator so a non-empty value is valid.', 'أكمل دالة التحقق بحيث تكون القيمة غير الفارغة صالحة.'),
      template: "validator: (v) => (v == null || v.isEmpty) ? 'Required' : ___,",
      options: ['null', "''", 'true', "'OK'"], answer: 0,
      why: t('A validator returns null for valid input and an error message otherwise.', 'تُرجع دالة التحقق null للإدخال الصالح ورسالة خطأ في غير ذلك.') },
    { type: 'order', q: t('Order these State lifecycle methods as they are first called.', 'رتّب دوال دورة حياة State كما تُستدعى أول مرة.'),
      items: ['createState()', 'initState()', 'didChangeDependencies()', 'build()', 'dispose()'],
      why: t('The State is created, initialized, gets its dependencies, builds, and is disposed when removed.', 'يُنشأ State ثم يُهيَّأ ثم يحصل على اعتمادياته ثم يبني، ويُتخلَّص منه عند الإزالة.') },
    { type: 'tf', q: t('In initState() you should call super.initState() first.', 'في initState() يجب استدعاء super.initState() أولًا.'), answer: true,
      why: t('super.initState() comes first and super.dispose() comes last.', 'يأتي super.initState() أولًا و super.dispose() أخيرًا.') },
    { type: 'mcq', q: t('Your InkWell shows no ripple. What is the most likely cause?', 'لا يُظهر InkWell أي تموّج. ما السبب الأرجح؟'),
      options: t(['It has no Material ancestor', 'onTap is async', 'It is inside a Column', 'It has no key'], ['لا يوجد سلف من نوع Material', 'الدالة onTap غير متزامنة', 'إنه داخل Column', 'ليس له مفتاح']), answer: 0,
      why: t('InkWell paints its splash on the nearest Material; wrap it in Material or Card.', 'يرسم InkWell التموّج على أقرب Material، فغلّفه بـ Material أو Card.') },
    { type: 'mcq', q: t('Which key gives an item a stable identity in a reorderable list?', 'أي مفتاح يعطي العنصر هوية ثابتة في قائمة قابلة لإعادة الترتيب؟'),
      options: ['UniqueKey()', 'ValueKey(trip.id)', 'ValueKey(index)', 'No key'], answer: 1,
      why: t('A key based on a stable id follows the data; UniqueKey changes every build and indexes change on reorder.', 'المفتاح المبني على معرّف ثابت يتبع البيانات، أما UniqueKey فيتغير في كل بناء والفهارس تتغير عند إعادة الترتيب.') },
    { type: 'tf', q: t('After an await inside a State method, it is good practice to check mounted before calling setState.', 'بعد await داخل دالة في State، من الممارسات الجيدة فحص mounted قبل استدعاء setState.'), answer: true,
      why: t('The widget may have been disposed while waiting; setState after dispose throws.', 'قد يكون العنصر قد أُزيل أثناء الانتظار، واستدعاء setState بعد dispose يرمي خطأ.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build the booking screen of the bus app: a SeatMap (lifted state, stateless SeatTile children with InkWell), a seat-count picker, and a Form with passenger name and Iraqi phone number (07XXXXXXXXX) using TextFormField validators. Show a live total price, a departure countdown that uses initState/dispose correctly, and a SnackBar confirmation when the form is valid.',
      'ابنِ شاشة الحجز في تطبيق الحافلات: خريطة مقاعد SeatMap (مع رفع الحالة، وأبناء SeatTile عديمي الحالة مع InkWell)، ومنتقي عدد المقاعد، ونموذج Form فيه اسم المسافر ورقم هاتف عراقي (07XXXXXXXXX) باستخدام دوال التحقق في TextFormField. اعرض السعر الإجمالي مباشرة، وعدًّا تنازليًا للانطلاق يستخدم initState/dispose بشكل صحيح، وتأكيدًا بـ SnackBar عندما يكون النموذج صالحًا.'),
    checklist: t(['All state changes go through setState and the UI updates immediately', 'Controllers, timers and focus nodes are created once and disposed', 'Validators return null when valid and clear messages otherwise', 'SeatTile is stateless and reports taps via a ValueChanged callback', 'mounted is checked after every await before setState or context use', 'List items use ValueKey based on ids'],
      ['تمر كل تغييرات الحالة عبر setState وتتحدّث الواجهة فورًا', 'تُنشأ المتحكّمات والمؤقتات وعُقد التركيز مرة واحدة ويُتخلَّص منها', 'تُرجع دوال التحقق null عند الصلاحية ورسائل واضحة في غير ذلك', 'العنصر SeatTile عديم الحالة ويبلّغ عن النقرات عبر ValueChanged', 'يُفحص mounted بعد كل await قبل setState أو استخدام context', 'تستخدم عناصر القوائم ValueKey مبنيًا على المعرّفات']),
    xp: 50,
  },
};

/* ============================== fl6 ============================== */
const fl6 = {
  id: 'fl6', level: 'advanced', icon: 'Route',
  title: t('Navigation & Theming', 'التنقل والسمات (Theming)'),
  desc: t('Navigator push/pop, passing data between screens and returning results, go_router with parameters and redirects, Material 3 theming with ColorScheme.fromSeed, dark mode, custom fonts and Arabic localization.',
    'التنقل بـ Navigator push/pop، وتمرير البيانات بين الشاشات وإرجاع النتائج، و go_router مع المعاملات وإعادة التوجيه، وسمات Material 3 مع ColorScheme.fromSeed، والوضع الداكن، والخطوط المخصّصة، والترجمة إلى العربية.'),
  lessons: [
    {
      id: 'fl6-1', minutes: 7, title: t('Navigator push and pop', 'التنقل بـ Navigator push و pop'),
      points: {
        en: [
          "Navigator manages a stack of routes (screens): push puts a new screen on top, pop removes the top one and reveals the previous screen.",
          "Navigator.push(context, MaterialPageRoute(builder: (context) => const TripDetails())) opens a screen with the platform's standard transition.",
          "Navigator.pop(context) goes back; a Scaffold with an AppBar shows a back button automatically when there is a previous route.",
          "pushReplacement swaps the current screen (for example after login), and pushAndRemoveUntil clears the stack (for example after checkout).",
          "The imperative Navigator is perfect for simple flows; for deep links, web URLs and larger apps, a declarative router such as go_router is recommended.",
        ],
        ar: [
          "يدير Navigator مكدّسًا (stack) من المسارات (الشاشات): تضع push شاشة جديدة في الأعلى، وتزيل pop الشاشة العليا فتظهر الشاشة السابقة.",
          "يفتح Navigator.push(context, MaterialPageRoute(builder: (context) => const TripDetails())) شاشة بالانتقال القياسي للمنصة.",
          "تعود Navigator.pop(context) إلى الخلف، ويعرض Scaffold الذي فيه AppBar زر رجوع تلقائيًا عند وجود مسار سابق.",
          "تستبدل pushReplacement الشاشة الحالية (مثلًا بعد تسجيل الدخول)، وتفرّغ pushAndRemoveUntil المكدّس (مثلًا بعد إتمام الدفع).",
          "يناسب Navigator الأمري (imperative) التدفقات البسيطة، أما للروابط العميقة (deep links) وعناوين الويب والتطبيقات الكبيرة فيُنصح بموجّه تصريحي مثل go_router.",
        ],
      },
      code: { lang: 'dart', src: `class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Trips')),
      body: Center(
        child: FilledButton(
          onPressed: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => const TripDetails()),
            );
          },
          child: const Text('Open trip'),
        ),
      ),
    );
  }
}

class TripDetails extends StatelessWidget {
  const TripDetails({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Baghdad → Basra')), // back button added
      body: Center(
        child: TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('Back'),
        ),
      ),
    );
  }
}` },
      sources: [FL('cookbook/navigation/navigation-basics', 'Navigate to a new screen and back')],
    },
    {
      id: 'fl6-2', minutes: 7, title: t('Passing data and returning results', 'تمرير البيانات وإرجاع النتائج'),
      points: {
        en: [
          "Pass data forward through the next screen's constructor: TripDetails(trip: trip); keep the fields final and typed.",
          "Navigator.push returns a Future that completes when the pushed route is popped, so you can await a result: final seat = await Navigator.push<int>(...).",
          "The second screen returns the value with Navigator.pop(context, 12); if the user presses back instead, the result is null, so handle that case.",
          "After the await, check if (!context.mounted) return; before using context again (for example to show a SnackBar).",
          "Pass ids or small objects rather than huge data graphs; the next screen can load details itself, which also makes deep links easier later.",
        ],
        ar: [
          "مرّر البيانات إلى الأمام عبر باني الشاشة التالية: TripDetails(trip: trip)، وأبقِ الحقول final ومحددة النوع.",
          "يُرجع Navigator.push قيمة Future تكتمل عند إغلاق المسار المفتوح، لذا يمكنك انتظار نتيجة: final seat = await Navigator.push<int>(...).",
          "تُرجع الشاشة الثانية القيمة بـ Navigator.pop(context, 12)، وإذا ضغط المستخدم زر الرجوع بدلًا من ذلك تكون النتيجة null، فعالج هذه الحالة.",
          "بعد await افحص if (!context.mounted) return; قبل استخدام context مجددًا (مثلًا لعرض SnackBar).",
          "مرّر المعرّفات أو كائنات صغيرة بدل بيانات ضخمة، ويمكن للشاشة التالية تحميل التفاصيل بنفسها، وهذا يسهّل الروابط العميقة لاحقًا.",
        ],
      },
      code: { lang: 'dart', src: `Future<void> pickSeat(BuildContext context) async {
  final seat = await Navigator.push<int>(
    context,
    MaterialPageRoute(builder: (context) => const SeatScreen(tripId: 'BGW-BSR')),
  );
  if (!context.mounted || seat == null) return;   // user backed out
  ScaffoldMessenger.of(context)
      .showSnackBar(SnackBar(content: Text('Seat $seat selected')));
}

class SeatScreen extends StatelessWidget {
  const SeatScreen({super.key, required this.tripId});
  final String tripId;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Seats for $tripId')),
      body: ListView(
        children: [
          for (var s = 1; s <= 10; s++)
            ListTile(title: Text('Seat $s'), onTap: () => Navigator.pop(context, s)),
        ],
      ),
    );
  }
}` },
      sources: [FL('cookbook/navigation/passing-data', 'Send data to a new screen'), FL('cookbook/navigation/returning-data', 'Return data from a screen')],
    },
    {
      id: 'fl6-3', minutes: 9, title: t('go_router: routes, parameters and redirects', 'الحزمة go_router: المسارات والمعاملات وإعادة التوجيه'),
      points: {
        en: [
          "go_router is a URL-based declarative router maintained by the Flutter team; add it with flutter pub add go_router and give the app MaterialApp.router(routerConfig: router).",
          "Declare a GoRouter with a tree of GoRoute(path:, builder:) entries; nested routes use relative paths, and path parameters look like /trip/:id and are read with state.pathParameters['id'].",
          "context.go('/trip/42') sets the whole location (rebuilding the stack from the route tree), while context.push('/trip/42') pushes on top of the current stack; context.pop() goes back.",
          "A top-level redirect: (context, state) { ... } returns a new location (such as '/login') or null to continue, which is how you protect screens behind authentication.",
          "Query parameters come from state.uri.queryParameters, and ShellRoute / StatefulShellRoute keep a bottom navigation bar visible while switching tabs.",
          "Because routes are URLs, the same paths work as Android/iOS deep links and as browser addresses on Flutter web.",
        ],
        ar: [
          "الحزمة go_router موجّه تصريحي مبني على العناوين (URLs) يصونه فريق Flutter، وتضيفه بالأمر flutter pub add go_router وتعطي التطبيق MaterialApp.router(routerConfig: router).",
          "صرّح عن GoRouter بشجرة من عناصر GoRoute(path:, builder:)، وتستخدم المسارات المتداخلة مسارات نسبية، وتبدو معاملات المسار مثل /trip/:id وتُقرأ بـ state.pathParameters['id'].",
          "يضبط context.go('/trip/42') الموقع كاملًا (ويعيد بناء المكدّس من شجرة المسارات)، بينما يدفع context.push('/trip/42') الشاشة فوق المكدّس الحالي، وتعود context.pop() إلى الخلف.",
          "تُرجع دالة redirect: (context, state) { ... } في المستوى الأعلى موقعًا جديدًا (مثل '/login') أو null للمتابعة، وبهذا تحمي الشاشات خلف تسجيل الدخول.",
          "تأتي معاملات الاستعلام من state.uri.queryParameters، ويُبقي ShellRoute / StatefulShellRoute شريط التنقل السفلي ظاهرًا أثناء التبديل بين التبويبات.",
          "لأن المسارات عناوين URL، تعمل المسارات نفسها كروابط عميقة في Android/iOS وكعناوين في المتصفح على Flutter للويب.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

bool isLoggedIn = false; // replace with real auth state

final router = GoRouter(
  initialLocation: '/',
  redirect: (context, state) {
    final goingToLogin = state.matchedLocation == '/login';
    if (!isLoggedIn && !goingToLogin) return '/login';
    if (isLoggedIn && goingToLogin) return '/';
    return null; // no redirect
  },
  routes: [
    GoRoute(path: '/login', builder: (context, state) => const LoginScreen()),
    GoRoute(
      path: '/',
      builder: (context, state) => const HomeScreen(),
      routes: [
        GoRoute(
          path: 'trip/:id', // -> /trip/42
          builder: (context, state) =>
              TripScreen(id: state.pathParameters['id']!),
        ),
      ],
    ),
  ],
);

class BusApp extends StatelessWidget {
  const BusApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp.router(routerConfig: router);
}

// Somewhere in HomeScreen:  onTap: () => context.push('/trip/42')` },
      sources: [PUB('go_router')],
    },
    {
      id: 'fl6-4', minutes: 8, title: t('ThemeData and ColorScheme.fromSeed (Material 3)', 'الصنف ThemeData و ColorScheme.fromSeed في Material 3'),
      points: {
        en: [
          "ThemeData describes the app's look in one place; put it in MaterialApp(theme: ...) and every Material widget reads its colours, shapes and text styles from it.",
          "ColorScheme.fromSeed(seedColor: ...) generates a full, accessible Material 3 palette (primary, onPrimary, primaryContainer, secondary, surface, error and more) from a single brand colour.",
          "Use colour roles, not raw colours: Theme.of(context).colorScheme.primary for key actions, onPrimary for content on top of it, surface/onSurface for backgrounds and text.",
          "Text styles come from the type scale in textTheme (displayLarge … headlineSmall … bodyMedium … labelSmall); copyWith() tweaks one property without losing the rest.",
          "Component themes (filledButtonTheme, inputDecorationTheme, cardTheme, appBarTheme) set defaults for every instance of a widget, so screens stay consistent without repeating styles.",
        ],
        ar: [
          "يصف ThemeData مظهر التطبيق في مكان واحد، فضعه في MaterialApp(theme: ...) وسيقرأ كل عنصر Material ألوانه وأشكاله وأنماط نصوصه منه.",
          "يولّد ColorScheme.fromSeed(seedColor: ...) لوحة ألوان Material 3 كاملة وسهلة الوصول (primary و onPrimary و primaryContainer و secondary و surface و error وغيرها) من لون علامة تجارية واحد.",
          "استخدم أدوار الألوان (color roles) لا الألوان الخام: Theme.of(context).colorScheme.primary للإجراءات الرئيسية، و onPrimary للمحتوى فوقها، و surface/onSurface للخلفيات والنصوص.",
          "تأتي أنماط النصوص من سلّم الخطوط في textTheme (من displayLarge ثم headlineSmall ثم bodyMedium حتى labelSmall)، وتعدّل copyWith() خاصية واحدة دون فقدان البقية.",
          "تضبط سمات المكوّنات (filledButtonTheme و inputDecorationTheme و cardTheme و appBarTheme) القيم الافتراضية لكل نسخة من العنصر، فتبقى الشاشات متسقة دون تكرار الأنماط.",
        ],
      },
      code: { lang: 'dart', src: `const brand = Color(0xFF00897B); // teal brand colour

final lightTheme = ThemeData(
  colorScheme: ColorScheme.fromSeed(seedColor: brand),
  inputDecorationTheme: const InputDecorationTheme(border: OutlineInputBorder()),
);

class PriceTag extends StatelessWidget {
  const PriceTag(this.price, {super.key});
  final int price;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    final text = Theme.of(context).textTheme;
    return DecoratedBox(
      decoration: BoxDecoration(
        color: scheme.primaryContainer,
        borderRadius: BorderRadius.circular(8),
      ),
      child: Padding(
        padding: const EdgeInsets.all(8),
        child: Text('$price IQD',
            style: text.titleMedium?.copyWith(color: scheme.onPrimaryContainer)),
      ),
    );
  }
}` },
      sources: [FL('cookbook/design/themes', 'Use themes to share colors and font styles')],
    },
    {
      id: 'fl6-5', minutes: 7, title: t('Dark theme, ThemeMode and custom fonts', 'السمة الداكنة و ThemeMode والخطوط المخصّصة'),
      points: {
        en: [
          "Give MaterialApp both theme and darkTheme; build the dark one with ColorScheme.fromSeed(seedColor: brand, brightness: Brightness.dark) so both share the brand colour.",
          "themeMode chooses which one is used: ThemeMode.system follows the phone setting, while ThemeMode.light / ThemeMode.dark force one (handy for an in-app toggle saved in preferences).",
          "Because widgets read colours from the colour scheme, a correctly themed app switches to dark mode without changing any screen code; hard-coded Colors.white breaks this.",
          "To use a custom font such as Cairo (great for Arabic), add the .ttf files under assets/fonts/, declare them under flutter: fonts: in pubspec.yaml with weights, and set ThemeData(fontFamily: 'Cairo').",
          "The google_fonts package is an alternative that loads fonts by name; bundling the files yourself works offline and avoids a network request on first launch.",
        ],
        ar: [
          "أعطِ MaterialApp كلًّا من theme و darkTheme، وابنِ السمة الداكنة بـ ColorScheme.fromSeed(seedColor: brand, brightness: Brightness.dark) لتشتركا في لون العلامة التجارية.",
          "تختار themeMode السمة المستخدمة: ThemeMode.system يتبع إعداد الهاتف، بينما ThemeMode.light / ThemeMode.dark يفرضان إحداهما (مفيد لمفتاح تبديل داخل التطبيق يُحفظ في التفضيلات).",
          "لأن العناصر تقرأ الألوان من مخطط الألوان، فإن التطبيق ذا السمات الصحيحة ينتقل إلى الوضع الداكن دون تغيير أي شيفرة في الشاشات، أما كتابة Colors.white يدويًا فتفسد ذلك.",
          "لاستخدام خط مخصّص مثل Cairo (ممتاز للعربية) أضف ملفات .ttf تحت assets/fonts/، وصرّح عنها تحت flutter: fonts: في pubspec.yaml مع الأوزان، واضبط ThemeData(fontFamily: 'Cairo').",
          "الحزمة google_fonts بديل يحمّل الخطوط بالاسم، أما تضمين الملفات بنفسك فيعمل دون إنترنت ويتجنب طلب شبكة عند أول تشغيل.",
        ],
      },
      code: { lang: 'yaml', src: `# pubspec.yaml
flutter:
  uses-material-design: true
  fonts:
    - family: Cairo
      fonts:
        - asset: assets/fonts/Cairo-Regular.ttf
        - asset: assets/fonts/Cairo-Bold.ttf
          weight: 700

# lib/main.dart (Dart):
# MaterialApp(
#   theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: brand), fontFamily: 'Cairo'),
#   darkTheme: ThemeData(
#     colorScheme: ColorScheme.fromSeed(seedColor: brand, brightness: Brightness.dark),
#     fontFamily: 'Cairo'),
#   themeMode: ThemeMode.system,
# )` },
      sources: [FL('cookbook/design/fonts', 'Use a custom font'), FL('cookbook/design/themes', 'Use themes to share colors and font styles')],
    },
    {
      id: 'fl6-6', minutes: 8, title: t('Localization basics and Arabic RTL', 'أساسيات الترجمة (localization) والعربية من اليمين إلى اليسار'),
      points: {
        en: [
          "Add flutter_localizations (from the SDK) and intl to pubspec.yaml; they provide translated Material/Cupertino strings (OK, Cancel, date pickers) for many languages, including Arabic.",
          "Configure MaterialApp with localizationsDelegates (GlobalMaterialLocalizations.delegate, GlobalWidgetsLocalizations.delegate, GlobalCupertinoLocalizations.delegate) and supportedLocales: [Locale('en'), Locale('ar')].",
          "Flutter picks the best supported locale from the device settings, or you can force one with locale: const Locale('ar'); an Arabic locale switches the whole UI to right-to-left automatically.",
          "For your own strings, the gen-l10n tool turns ARB files (app_en.arb, app_ar.arb) into a typed AppLocalizations class: enable generate: true in pubspec and add an l10n.yaml.",
          "Format numbers, currency and dates with intl (NumberFormat, DateFormat) using the current locale instead of building strings by hand.",
        ],
        ar: [
          "أضف flutter_localizations (من الـ SDK) و intl إلى pubspec.yaml، فهما يوفّران نصوص Material/Cupertino مترجمة (مثل OK و Cancel ومنتقيات التاريخ) للغات كثيرة منها العربية.",
          "اضبط MaterialApp بـ localizationsDelegates (GlobalMaterialLocalizations.delegate و GlobalWidgetsLocalizations.delegate و GlobalCupertinoLocalizations.delegate) و supportedLocales: [Locale('en'), Locale('ar')].",
          "يختار Flutter أفضل لغة مدعومة من إعدادات الجهاز، أو يمكنك فرض لغة بـ locale: const Locale('ar')، واللغة العربية تقلب الواجهة كلها إلى اليمين إلى اليسار تلقائيًا.",
          "لنصوصك الخاصة تحوّل أداة gen-l10n ملفات ARB (app_en.arb و app_ar.arb) إلى صنف AppLocalizations محدد الأنواع: فعّل generate: true في pubspec وأضف الملف l10n.yaml.",
          "نسّق الأرقام والعملات والتواريخ باستخدام intl (NumberFormat و DateFormat) مع اللغة الحالية بدل بناء النصوص يدويًا.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

class BusApp extends StatelessWidget {
  const BusApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      locale: Locale('ar'), // force Arabic; remove to follow the device
      supportedLocales: [Locale('en'), Locale('ar')],
      localizationsDelegates: [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      home: Scaffold(body: Center(child: Text('احجز مقعدك'))), // laid out RTL
    );
  }
}

// pubspec.yaml:
// dependencies:
//   flutter_localizations:
//     sdk: flutter
//   intl: any` },
      sources: [FL('ui/accessibility-and-internationalization/internationalization', 'Internationalizing Flutter apps')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('How does a second screen send a result back to the first?', 'كيف ترسل الشاشة الثانية نتيجة إلى الأولى؟'),
      options: ['Navigator.push(context, value)', 'setState(value)', 'Navigator.pop(context, value)', 'context.go(value)'], answer: 2,
      why: t('pop(context, value) completes the Future returned by push with that value.', 'تُكمل pop(context, value) الـ Future الذي أرجعته push بتلك القيمة.') },
    { type: 'tf', q: t('In go_router, context.go() and context.push() do exactly the same thing.', 'في go_router تفعل context.go() و context.push() الشيء نفسه تمامًا.'), answer: false,
      why: t('go() sets the location and rebuilds the stack from the route tree; push() adds a route on top of the current stack.', 'تضبط go() الموقع وتعيد بناء المكدّس من شجرة المسارات، أما push() فتضيف مسارًا فوق المكدّس الحالي.') },
    { type: 'fill', q: t('Connect a GoRouter to the app.', 'اربط GoRouter بالتطبيق.'),
      template: 'return MaterialApp.___(routerConfig: router);',
      options: ['router', 'routes', 'navigator', 'go'], answer: 0,
      why: t('MaterialApp.router takes a routerConfig such as a GoRouter.', 'يأخذ MaterialApp.router قيمة routerConfig مثل GoRouter.') },
    { type: 'bug', q: t('Dark mode is on, but the app still looks light. Which line is wrong?', 'الوضع الداكن مفعّل لكن التطبيق ما زال يبدو فاتحًا. أي سطر خاطئ؟'),
      lines: ['MaterialApp(', '  theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: brand)),', '  darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: brand)),', '  themeMode: ThemeMode.system,', '  home: const HomeScreen(),', ')'], answer: 2,
      why: t('The dark scheme needs brightness: Brightness.dark in ColorScheme.fromSeed.', 'يحتاج المخطط الداكن إلى brightness: Brightness.dark داخل ColorScheme.fromSeed.') },
    { type: 'order', q: t('Order the steps to add Arabic localization to an app.', 'رتّب خطوات إضافة الترجمة العربية إلى تطبيق.'),
      items: t(['Add flutter_localizations to pubspec.yaml', 'Run flutter pub get', 'Import package:flutter_localizations/flutter_localizations.dart', "Set localizationsDelegates and supportedLocales (with Locale('ar')) on MaterialApp", 'Run with an Arabic locale and check the layout is right-to-left'],
        ['أضف flutter_localizations إلى pubspec.yaml', 'شغّل flutter pub get', 'استورد package:flutter_localizations/flutter_localizations.dart', "اضبط localizationsDelegates و supportedLocales (مع Locale('ar')) في MaterialApp", 'شغّل التطبيق بلغة عربية وتأكد أن التخطيط من اليمين إلى اليسار']),
      why: t('Declare the dependency, fetch it, import it, configure MaterialApp, then run and verify RTL.', 'صرّح بالاعتمادية، ثم اجلبها، ثم استوردها، ثم اضبط MaterialApp، ثم شغّل وتحقق من RTL.') },
    { type: 'mcq', q: t('With the route path trip/:id, how do you read the id in the builder?', 'مع المسار trip/:id، كيف تقرأ المعرّف في دالة البناء؟'),
      options: ["state.pathParameters['id']", "state.extra['id']", "context.params['id']", "router.id"], answer: 0,
      why: t('Path parameters are exposed on GoRouterState.pathParameters.', 'تتوفر معاملات المسار في GoRouterState.pathParameters.') },
    { type: 'mcq', q: t('Which API generates a full Material 3 palette from one brand colour?', 'أي واجهة تولّد لوحة Material 3 كاملة من لون علامة تجارية واحد؟'),
      options: ['Colors.teal.shade500', 'ThemeData.light()', 'Color.lerp()', 'ColorScheme.fromSeed()'], answer: 3,
      why: t('ColorScheme.fromSeed derives all colour roles (primary, surface, error…) from a seed.', 'يشتق ColorScheme.fromSeed كل أدوار الألوان (primary و surface و error...) من لون أساسي.') },
    { type: 'tf', q: t('ThemeMode.system makes the app follow the device’s light/dark setting.', 'يجعل ThemeMode.system التطبيق يتبع إعداد الجهاز الفاتح/الداكن.'), answer: true,
      why: t('system is the default and uses theme or darkTheme according to the platform brightness.', 'القيمة system هي الافتراضية وتستخدم theme أو darkTheme حسب سطوع المنصة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Add navigation and theming to the bus app: use go_router with /login, / (home), /trip/:id and /trip/:id/seats routes, a redirect that sends logged-out users to /login, and a seat screen that returns the chosen seat. Create light and dark Material 3 themes from one seed colour with the Cairo font, a ThemeMode toggle, and full English/Arabic support with flutter_localizations and gen-l10n ARB files.',
      'أضف التنقل والسمات إلى تطبيق الحافلات: استخدم go_router بالمسارات /login و / (الرئيسية) و /trip/:id و /trip/:id/seats، مع إعادة توجيه ترسل المستخدمين غير المسجّلين إلى /login، وشاشة مقاعد تُرجع المقعد المختار. أنشئ سمتي Material 3 فاتحة وداكنة من لون أساسي واحد مع خط Cairo، ومفتاح تبديل لـ ThemeMode، ودعمًا كاملًا للإنكليزية والعربية باستخدام flutter_localizations وملفات ARB عبر gen-l10n.'),
    checklist: t(['All routes are declared in one GoRouter and opened with context.go / context.push', 'Path parameters are read from state.pathParameters', 'The redirect returns null when no change is needed', 'Both themes come from ColorScheme.fromSeed with the same seed', 'No hard-coded colours; widgets use colorScheme roles', 'Arabic locale shows translated strings and a correct RTL layout'],
      ['كل المسارات معرّفة في GoRouter واحد وتُفتح بـ context.go / context.push', 'تُقرأ معاملات المسار من state.pathParameters', 'تُرجع دالة redirect القيمة null عندما لا يلزم تغيير', 'تأتي السمتان من ColorScheme.fromSeed باللون الأساسي نفسه', 'لا ألوان مكتوبة يدويًا، والعناصر تستخدم أدوار colorScheme', 'تعرض اللغة العربية نصوصًا مترجمة وتخطيطًا صحيحًا من اليمين إلى اليسار']),
    xp: 50,
  },
};

/* ============================== fl7 ============================== */
const fl7 = {
  id: 'fl7', level: 'pro', icon: 'Database',
  title: t('State Management & Data', 'إدارة الحالة والبيانات'),
  desc: t('Why apps need state management, Provider with ChangeNotifier, Riverpod providers and Notifiers, the http package, JSON serialization, FutureBuilder/StreamBuilder with loading and error states, shared_preferences and choosing packages on pub.dev.',
    'لماذا تحتاج التطبيقات إلى إدارة الحالة، و Provider مع ChangeNotifier، و Riverpod بمزوّداته (providers) و Notifiers، والحزمة http، وتحويل JSON، و FutureBuilder/StreamBuilder مع حالات التحميل والخطأ، و shared_preferences، واختيار الحزم من pub.dev.'),
  lessons: [
    {
      id: 'fl7-1', minutes: 9, title: t('Why state management, and Provider', 'لماذا إدارة الحالة؟ والحزمة Provider'),
      points: {
        en: [
          "Ephemeral state (a selected tab, an animation) fits in a StatefulWidget; app state shared by many screens (the logged-in user, a cart, bookings) needs a better home than passing callbacks through every level.",
          "Provider wraps Flutter's InheritedWidget in a simpler API: a ChangeNotifier class holds the data and calls notifyListeners() after every change.",
          "Expose it above the widgets that need it with ChangeNotifierProvider(create: (context) => CartModel(), child: ...), or MultiProvider for several.",
          "context.watch<CartModel>() inside build() subscribes and rebuilds when the model notifies; context.read<CartModel>() inside callbacks gets the model without subscribing.",
          "Use Consumer<T> or context.select<T, R>((m) => m.count) to rebuild only the small part of the UI that depends on a specific value.",
        ],
        ar: [
          "الحالة المؤقتة (ephemeral) مثل التبويب المختار أو حركة ما تناسب StatefulWidget، أما حالة التطبيق التي تشترك فيها شاشات كثيرة (المستخدم المسجّل والسلة والحجوزات) فتحتاج إلى مكان أفضل من تمرير دوال الاستدعاء عبر كل مستوى.",
          "تغلّف حزمة Provider العنصر InheritedWidget في Flutter بواجهة أبسط: صنف ChangeNotifier يحمل البيانات ويستدعي notifyListeners() بعد كل تغيير.",
          "وفّره فوق العناصر التي تحتاج إليه بـ ChangeNotifierProvider(create: (context) => CartModel(), child: ...)، أو بـ MultiProvider لعدة مزوّدات.",
          "يشترك context.watch<CartModel>() داخل build() ويعيد البناء عندما يُبلغ النموذج بالتغيير، بينما يحصل context.read<CartModel>() داخل دوال الاستدعاء على النموذج دون اشتراك.",
          "استخدم Consumer<T> أو context.select<T, R>((m) => m.count) لإعادة بناء الجزء الصغير فقط من الواجهة الذي يعتمد على قيمة محددة.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

class CartModel extends ChangeNotifier {
  final List<int> _seats = [];
  List<int> get seats => List.unmodifiable(_seats);
  int get total => _seats.length * 25000;

  void add(int seat) {
    _seats.add(seat);
    notifyListeners();            // tell listeners to rebuild
  }
}

void main() {
  runApp(ChangeNotifierProvider(
    create: (context) => CartModel(),
    child: const MaterialApp(home: CartBar()),
  ));
}

class CartBar extends StatelessWidget {
  const CartBar({super.key});

  @override
  Widget build(BuildContext context) {
    final cart = context.watch<CartModel>();          // rebuilds on change
    return Scaffold(
      body: Center(child: Text('\${cart.seats.length} seats · \${cart.total} IQD')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => context.read<CartModel>().add(7), // no subscription
        child: const Icon(Icons.add),
      ),
    );
  }
}` },
      sources: [FL('data-and-backend/state-mgmt/simple', 'Simple app state management'), PUB('provider')],
    },
    {
      id: 'fl7-2', minutes: 9, title: t('Riverpod: providers, ref.watch/read and Notifier', 'Riverpod: المزوّدات و ref.watch/read و Notifier'),
      points: {
        en: [
          "Riverpod (package flutter_riverpod) declares providers as global, compile-safe objects that do not depend on the widget tree; wrap the app once in ProviderScope.",
          "Widgets that read providers extend ConsumerWidget (or ConsumerStatefulWidget) and get a WidgetRef ref in build(BuildContext context, WidgetRef ref).",
          "ref.watch(provider) in build listens and rebuilds on change; ref.read(provider) in callbacks reads once; ref.listen reacts with side effects such as showing a SnackBar.",
          "A Notifier holds state with logic: class SeatsNotifier extends Notifier<int> { int build() => 1; void add() => state++; } exposed by NotifierProvider; change it via ref.read(seatsProvider.notifier).add().",
          "FutureProvider (or an AsyncNotifier) wraps async data in AsyncValue, and value.when(data:, loading:, error:) renders all three states; providers can watch other providers, such as a repository provider.",
        ],
        ar: [
          "تصرّح Riverpod (الحزمة flutter_riverpod) عن المزوّدات (providers) ككائنات عامة آمنة وقت الترجمة لا تعتمد على شجرة العناصر، فغلّف التطبيق مرة واحدة بـ ProviderScope.",
          "العناصر التي تقرأ المزوّدات ترث ConsumerWidget (أو ConsumerStatefulWidget) وتحصل على WidgetRef ref في build(BuildContext context, WidgetRef ref).",
          "يستمع ref.watch(provider) داخل build ويعيد البناء عند التغيير، ويقرأ ref.read(provider) داخل دوال الاستدعاء مرة واحدة، ويتفاعل ref.listen بآثار جانبية مثل عرض SnackBar.",
          "يحمل الـ Notifier حالة مع منطقها: class SeatsNotifier extends Notifier<int> { int build() => 1; void add() => state++; } ويُعرَض عبر NotifierProvider، وتغيّره بـ ref.read(seatsProvider.notifier).add().",
          "يغلّف FutureProvider (أو AsyncNotifier) البيانات غير المتزامنة في AsyncValue، وتعرض value.when(data:, loading:, error:) الحالات الثلاث، ويمكن للمزوّدات مراقبة مزوّدات أخرى مثل مزوّد المستودع (repository).",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class SeatsNotifier extends Notifier<int> {
  @override
  int build() => 1;                       // initial state

  void add() => state = state < 6 ? state + 1 : state;
  void remove() => state = state > 1 ? state - 1 : state;
}

final seatsProvider = NotifierProvider<SeatsNotifier, int>(SeatsNotifier.new);

final priceProvider = Provider<int>((ref) => ref.watch(seatsProvider) * 25000);

void main() => runApp(const ProviderScope(child: MaterialApp(home: SeatsView())));

class SeatsView extends ConsumerWidget {
  const SeatsView({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final seats = ref.watch(seatsProvider);
    final price = ref.watch(priceProvider);
    return Scaffold(
      body: Center(child: Text('$seats seats = $price IQD')),
      floatingActionButton: FloatingActionButton(
        onPressed: () => ref.read(seatsProvider.notifier).add(),
        child: const Icon(Icons.add),
      ),
    );
  }
}` },
      sources: [{ label: 'Riverpod — Getting started', url: 'https://riverpod.dev/docs/introduction/getting_started' }],
    },
    {
      id: 'fl7-3', minutes: 8, title: t('The http package and async data', 'الحزمة http والبيانات غير المتزامنة'),
      points: {
        en: [
          "Add the official http package (flutter pub add http) and import it with a prefix: import 'package:http/http.dart' as http;.",
          "http.get(Uri.parse(url)) returns a Future<Response>; always check response.statusCode before trusting response.body.",
          "Send JSON with http.post(uri, headers: {'Content-Type': 'application/json'}, body: jsonEncode(data)); jsonEncode and jsonDecode come from dart:convert.",
          "Put network code in a repository/service class (TripApi) rather than in widgets, so it can be reused, cached and replaced by a fake in tests.",
          "Android release builds need <uses-permission android:name=\"android.permission.INTERNET\"/> in AndroidManifest.xml; if Arabic text looks garbled, decode with utf8.decode(response.bodyBytes).",
        ],
        ar: [
          "أضف الحزمة الرسمية http (بالأمر flutter pub add http) واستوردها ببادئة: import 'package:http/http.dart' as http;.",
          "تُرجع http.get(Uri.parse(url)) قيمة Future<Response>، فافحص دائمًا response.statusCode قبل الوثوق بـ response.body.",
          "أرسل JSON بـ http.post(uri, headers: {'Content-Type': 'application/json'}, body: jsonEncode(data))، وتأتي jsonEncode و jsonDecode من dart:convert.",
          "ضع شيفرة الشبكة في صنف مستودع/خدمة (مثل TripApi) لا داخل العناصر، كي يُعاد استخدامها وتخزينها مؤقتًا واستبدالها بنسخة وهمية في الاختبارات.",
          "تحتاج نسخ الإصدار في Android إلى <uses-permission android:name=\"android.permission.INTERNET\"/> في AndroidManifest.xml، وإذا ظهر النص العربي مشوّهًا ففكّ ترميزه بـ utf8.decode(response.bodyBytes).",
        ],
      },
      code: { lang: 'dart', src: `import 'dart:convert';
import 'package:http/http.dart' as http;

class TripApi {
  TripApi({http.Client? client}) : _client = client ?? http.Client();
  final http.Client _client;
  static const _base = 'https://api.example.com';

  Future<List<Map<String, dynamic>>> fetchTrips(String from) async {
    final uri = Uri.parse('$_base/trips').replace(queryParameters: {'from': from});
    final res = await _client.get(uri).timeout(const Duration(seconds: 10));
    if (res.statusCode != 200) {
      throw Exception('Failed to load trips (\${res.statusCode})');
    }
    final data = jsonDecode(utf8.decode(res.bodyBytes)) as List<dynamic>;
    return data.cast<Map<String, dynamic>>();
  }

  Future<void> book(String tripId, int seat) async {
    final res = await _client.post(
      Uri.parse('$_base/bookings'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'tripId': tripId, 'seat': seat}),
    );
    if (res.statusCode != 201) throw Exception('Booking failed');
  }
}` },
      sources: [FL('cookbook/networking/fetch-data', 'Fetch data from the internet'), PUB('http')],
    },
    {
      id: 'fl7-4', minutes: 8, title: t('JSON serialization: fromJson and toJson', 'تحويل JSON: الدالتان fromJson و toJson'),
      points: {
        en: [
          "jsonDecode returns dynamic data (Map<String, dynamic> and List<dynamic>); convert it into typed model classes as early as possible so the rest of the app is type-safe.",
          "The usual pattern is a factory Trip.fromJson(Map<String, dynamic> json) constructor and a Map<String, dynamic> toJson() method on each model.",
          "Dart 3 map patterns make parsing safe and readable: a switch on json with a case like {'id': String id, 'price': int price} validates types and binds fields in one step, and throws a clear FormatException otherwise.",
          "For many or large models, the json_serializable package generates fromJson/toJson for you with dart run build_runner build.",
          "Be careful with numbers: a JSON value like 25000 decodes as int but 25000.5 as double, so read prices as num and call toInt() or toDouble() when the API is inconsistent.",
        ],
        ar: [
          "تُرجع jsonDecode بيانات dynamic (أي Map<String, dynamic> و List<dynamic>)، فحوّلها إلى أصناف نماذج محددة الأنواع بأسرع ما يمكن ليبقى باقي التطبيق آمن الأنواع.",
          "النمط المعتاد هو باني factory Trip.fromJson(Map<String, dynamic> json) ودالة Map<String, dynamic> toJson() في كل نموذج.",
          "تجعل أنماط الخرائط (map patterns) في Dart 3 التحليل آمنًا ومقروءًا: تعبير switch على json بحالة مثل {'id': String id, 'price': int price} يتحقق من الأنواع ويربط الحقول بخطوة واحدة، ويرمي FormatException واضحًا في غير ذلك.",
          "للنماذج الكثيرة أو الكبيرة تولّد الحزمة json_serializable الدالتين fromJson/toJson لك بالأمر dart run build_runner build.",
          "انتبه للأرقام: القيمة 25000 في JSON تُفكّ كـ int لكن 25000.5 كـ double، لذا اقرأ الأسعار كـ num واستدعِ toInt() أو toDouble() عندما تكون الواجهة البرمجية غير متسقة.",
        ],
      },
      code: { lang: 'dart', src: `class Trip {
  const Trip({required this.id, required this.from, required this.to, required this.price});

  final String id;
  final String from;
  final String to;
  final int price; // IQD

  factory Trip.fromJson(Map<String, dynamic> json) {
    return switch (json) {
      {'id': String id, 'from': String from, 'to': String to, 'price': num price} =>
        Trip(id: id, from: from, to: to, price: price.toInt()),
      _ => throw FormatException('Invalid trip JSON: $json'),
    };
  }

  Map<String, dynamic> toJson() => {'id': id, 'from': from, 'to': to, 'price': price};
}

// final trips = (jsonDecode(body) as List).map((j) => Trip.fromJson(j as Map<String, dynamic>)).toList();` },
      sources: [FL('data-and-backend/serialization/json', 'JSON and serialization')],
    },
    {
      id: 'fl7-5', minutes: 8, title: t('FutureBuilder, StreamBuilder and loading/error states', 'العنصران FutureBuilder و StreamBuilder وحالات التحميل والخطأ'),
      points: {
        en: [
          "FutureBuilder rebuilds when a Future completes, and StreamBuilder rebuilds on every stream event; both give you an AsyncSnapshot with connectionState, hasData, data, hasError and error.",
          "Create the Future once (in initState or a late final field), not inside build(): otherwise every rebuild starts a new network request.",
          "Every async screen needs four states: loading (a progress indicator), error (a message with a Retry button), empty (a friendly 'no trips' message) and data.",
          "Retry by assigning a new Future inside setState; with Riverpod, ref.invalidate(provider) or ref.refresh(provider) does the same.",
          "StreamBuilder is ideal for live data such as seat availability or Firestore snapshots; its connectionState is active while events keep arriving.",
        ],
        ar: [
          "يعيد FutureBuilder البناء عند اكتمال Future، ويعيد StreamBuilder البناء عند كل حدث في الـ stream، وكلاهما يعطيك AsyncSnapshot فيه connectionState و hasData و data و hasError و error.",
          "أنشئ الـ Future مرة واحدة (في initState أو في حقل late final) لا داخل build()، وإلا فإن كل إعادة بناء تبدأ طلب شبكة جديدًا.",
          "تحتاج كل شاشة غير متزامنة إلى أربع حالات: التحميل (مؤشر تقدّم)، والخطأ (رسالة مع زر Retry)، والفراغ (رسالة لطيفة 'لا رحلات')، والبيانات.",
          "أعد المحاولة بإسناد Future جديد داخل setState، ومع Riverpod تفعل ref.invalidate(provider) أو ref.refresh(provider) الشيء نفسه.",
          "العنصر StreamBuilder مثالي للبيانات الحية مثل توفّر المقاعد أو لقطات Firestore، وتكون حالته connectionState نشطة (active) ما دامت الأحداث تصل.",
        ],
      },
      code: { lang: 'dart', src: `class TripsPage extends StatefulWidget {
  const TripsPage({super.key, required this.api});
  final TripRepository api;
  @override
  State<TripsPage> createState() => _TripsPageState();
}

class _TripsPageState extends State<TripsPage> {
  late Future<List<Trip>> _future = widget.api.fetchTrips(); // created once

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<List<Trip>>(
      future: _future,
      builder: (context, snapshot) {
        if (snapshot.connectionState != ConnectionState.done) {
          return const Center(child: CircularProgressIndicator());
        }
        if (snapshot.hasError) {
          return Center(
            child: FilledButton(
              onPressed: () => setState(() => _future = widget.api.fetchTrips()),
              child: const Text('Retry'),
            ),
          );
        }
        final trips = snapshot.data ?? [];
        if (trips.isEmpty) return const Center(child: Text('No trips today'));
        return ListView.builder(
          itemCount: trips.length,
          itemBuilder: (context, i) => ListTile(title: Text('\${trips[i].from} → \${trips[i].to}')),
        );
      },
    );
  }
}` },
      sources: [{ label: 'Flutter API — FutureBuilder class', url: 'https://api.flutter.dev/flutter/widgets/FutureBuilder-class.html' }],
    },
    {
      id: 'fl7-6', minutes: 7, title: t('shared_preferences and packages from pub.dev', 'الحزمة shared_preferences والحزم من pub.dev'),
      points: {
        en: [
          "shared_preferences stores small key-value data on the device (theme mode, language, onboarding done): final prefs = await SharedPreferences.getInstance(); await prefs.setBool('dark', true);.",
          "Reads return nullable values, so give defaults: prefs.getBool('dark') ?? false; newer versions also offer the SharedPreferencesAsync and SharedPreferencesWithCache APIs.",
          "It is not for secrets or big data: use flutter_secure_storage for tokens, and a database package (sqflite, drift) for large structured data such as cached trips.",
          "Add packages with flutter pub add name; a constraint like ^1.2.0 means 'at least 1.2.0 and below 2.0.0', so you get compatible updates only.",
          "Before choosing a package on pub.dev, check its pub points, likes, downloads, verified publisher, supported platforms and recent updates; flutter pub outdated shows what can be upgraded.",
        ],
        ar: [
          "تخزّن الحزمة shared_preferences بيانات صغيرة على شكل مفتاح وقيمة في الجهاز (وضع السمة واللغة وإتمام التعريف): final prefs = await SharedPreferences.getInstance(); await prefs.setBool('dark', true);.",
          "تُرجع القراءات قيمًا قابلة للفراغ، فأعطِ قيمًا افتراضية: prefs.getBool('dark') ?? false، وتوفّر الإصدارات الأحدث أيضًا الواجهتين SharedPreferencesAsync و SharedPreferencesWithCache.",
          "ليست مخصّصة للأسرار أو البيانات الكبيرة: استخدم flutter_secure_storage للرموز (tokens)، وحزمة قاعدة بيانات (sqflite أو drift) للبيانات المنظّمة الكبيرة مثل الرحلات المخزّنة.",
          "أضف الحزم بالأمر flutter pub add name، والقيد ^1.2.0 يعني 'على الأقل 1.2.0 وأقل من 2.0.0'، فتحصل على التحديثات المتوافقة فقط.",
          "قبل اختيار حزمة من pub.dev افحص نقاطها (pub points) والإعجابات والتنزيلات والناشر الموثّق والمنصات المدعومة والتحديثات الأخيرة، ويعرض flutter pub outdated ما يمكن ترقيته.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class SettingsStore {
  static const _darkKey = 'dark_mode';
  static const _langKey = 'language';

  Future<ThemeMode> loadThemeMode() async {
    final prefs = await SharedPreferences.getInstance();
    final dark = prefs.getBool(_darkKey);
    if (dark == null) return ThemeMode.system;     // never saved
    return dark ? ThemeMode.dark : ThemeMode.light;
  }

  Future<void> saveDark(bool dark) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_darkKey, dark);
  }

  Future<String> loadLanguage() async =>
      (await SharedPreferences.getInstance()).getString(_langKey) ?? 'ar';
}

// Terminal:  flutter pub add shared_preferences` },
      sources: [FL('cookbook/persistence/key-value', 'Store key-value data on disk'), PUB('shared_preferences')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('With Provider, what should you use inside an onPressed callback to call cart.add()?', 'مع Provider، ماذا تستخدم داخل دالة onPressed لاستدعاء cart.add()؟'),
      options: ['context.watch<CartModel>()', 'context.read<CartModel>()', 'CartModel() directly', 'setState(() => CartModel())'], answer: 1,
      why: t('read gets the model without subscribing; watch is for build().', 'تحصل read على النموذج دون اشتراك، أما watch فلداخل build().') },
    { type: 'bug', q: t('The text never updates when seats change. Which line is the bug?', 'لا يتحدّث النص أبدًا عندما تتغير المقاعد. أي سطر فيه الخلل؟'),
      lines: ['class SeatsView extends ConsumerWidget {', '  const SeatsView({super.key});', '  @override', '  Widget build(BuildContext context, WidgetRef ref) {', '    final seats = ref.read(seatsProvider);', "    return Text('Seats: $seats');", '  }', '}'], answer: 4,
      why: t('ref.read reads once and does not listen; use ref.watch in build().', 'يقرأ ref.read مرة واحدة دون استماع، فاستخدم ref.watch داخل build().') },
    { type: 'tf', q: t('Creating the Future directly inside build() for a FutureBuilder is the recommended pattern.', 'إنشاء الـ Future مباشرة داخل build() من أجل FutureBuilder هو النمط الموصى به.'), answer: false,
      why: t('build() can run many times, starting a new request each time; create the Future once and store it.', 'قد تُنفَّذ build() مرات كثيرة فتبدأ طلبًا جديدًا كل مرة، لذا أنشئ الـ Future مرة واحدة وخزّنه.') },
    { type: 'fill', q: t('Build the request URI from a string.', 'ابنِ عنوان الطلب (URI) من نص.'),
      template: "final res = await http.get(Uri.___('https://api.example.com/trips'));",
      options: ['parse', 'from', 'http', 'encode'], answer: 0,
      why: t('Uri.parse turns a string into a Uri, which http.get expects.', 'يحوّل Uri.parse النص إلى Uri، وهو ما تتوقعه http.get.') },
    { type: 'order', q: t('Order the steps to show trips from an API.', 'رتّب خطوات عرض الرحلات من واجهة برمجية.'),
      items: t(['Call http.get with the trips URL', 'Check that statusCode is 200', 'jsonDecode the response body', 'Map each item with Trip.fromJson', 'Render the list (with loading and error states)'],
        ['استدعِ http.get برابط الرحلات', 'تأكد أن statusCode يساوي 200', 'فكّ جسم الاستجابة بـ jsonDecode', 'حوّل كل عنصر بـ Trip.fromJson', 'اعرض القائمة (مع حالتي التحميل والخطأ)']),
      why: t('Request, verify, decode, convert to typed models, then render.', 'اطلب، وتحقق، وفكّ الترميز، وحوّل إلى نماذج محددة الأنواع، ثم اعرض.') },
    { type: 'mcq', q: t('Which data is the best fit for shared_preferences?', 'أي بيانات هي الأنسب لـ shared_preferences؟'),
      options: t(["The user's password", 'Thousands of cached trips', 'The chosen theme mode', 'Ticket PDF files'], ['كلمة مرور المستخدم', 'آلاف الرحلات المخزّنة', 'وضع السمة المختار', 'ملفات PDF للتذاكر']), answer: 2,
      why: t('It is for small, non-secret settings; secrets need secure storage and large data a database or files.', 'إنها للإعدادات الصغيرة غير السرية، أما الأسرار فتحتاج إلى تخزين آمن والبيانات الكبيرة إلى قاعدة بيانات أو ملفات.') },
    { type: 'mcq', q: t('How do you call add() on a Notifier exposed by seatsProvider?', 'كيف تستدعي add() على Notifier يعرضه seatsProvider؟'),
      options: ['ref.watch(seatsProvider).add()', 'seatsProvider.add()', 'context.read<SeatsNotifier>().add()', 'ref.read(seatsProvider.notifier).add()'], answer: 3,
      why: t('.notifier gives the Notifier instance; ref.watch(seatsProvider) gives only the state value.', 'يعطي .notifier نسخة الـ Notifier، أما ref.watch(seatsProvider) فيعطي قيمة الحالة فقط.') },
    { type: 'tf', q: t('The version constraint ^1.2.0 allows version 2.0.0.', 'قيد الإصدار ^1.2.0 يسمح بالإصدار 2.0.0.'), answer: false,
      why: t('^1.2.0 means >=1.2.0 <2.0.0; a new major version may contain breaking changes.', 'يعني ^1.2.0 أكبر من أو يساوي 1.2.0 وأقل من 2.0.0، فالإصدار الرئيسي الجديد قد يحوي تغييرات كاسرة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Connect the bus app to real data: create a Trip model with fromJson/toJson (Dart 3 map patterns), a TripApi using http with timeouts and status checks (use a public mock API or a local JSON server), Riverpod providers (repository provider, FutureProvider/AsyncNotifier for trips, a Notifier for the booking cart), loading/error/empty states with Retry, and persist the theme mode and language with shared_preferences.',
      'اربط تطبيق الحافلات ببيانات حقيقية: أنشئ نموذج Trip بالدالتين fromJson/toJson (بأنماط الخرائط في Dart 3)، وصنف TripApi يستخدم http مع مهل زمنية وفحص رموز الحالة (استخدم واجهة وهمية عامة أو خادم JSON محليًا)، ومزوّدات Riverpod (مزوّد المستودع، و FutureProvider/AsyncNotifier للرحلات، و Notifier لسلة الحجز)، وحالات التحميل والخطأ والفراغ مع Retry، واحفظ وضع السمة واللغة بـ shared_preferences.'),
    checklist: t(['No dynamic leaks past the API layer: widgets only see typed models', 'Every request checks statusCode and has a timeout', 'Widgets use ref.watch in build and ref.read in callbacks', 'Loading, error (with Retry), empty and data states are all handled', 'Settings survive an app restart via shared_preferences', 'TripApi takes an injectable http.Client so it can be faked in tests'],
      ['لا تتسرّب قيم dynamic بعد طبقة الواجهة البرمجية: العناصر ترى نماذج محددة الأنواع فقط', 'كل طلب يفحص statusCode وله مهلة زمنية', 'تستخدم العناصر ref.watch في build و ref.read في دوال الاستدعاء', 'تُعالَج حالات التحميل والخطأ (مع Retry) والفراغ والبيانات كلها', 'تبقى الإعدادات بعد إعادة تشغيل التطبيق عبر shared_preferences', 'يأخذ TripApi كائن http.Client قابلًا للحقن ليمكن استبداله في الاختبارات']),
    xp: 50,
  },
};

/* ============================== fl8 ============================== */
const fl8 = {
  id: 'fl8', level: 'pro', icon: 'Rocket',
  title: t('Production Flutter', 'Flutter في بيئة الإنتاج'),
  desc: t('Unit, widget and integration tests, implicit animations and Hero, Firebase with FlutterFire, performance and DevTools, signed release builds (APK and App Bundle), icons and splash screens, and publishing to Google Play.',
    'اختبارات الوحدات والعناصر والتكامل، والحركات الضمنية و Hero، و Firebase عبر FlutterFire، والأداء وأدوات DevTools، ونسخ الإصدار الموقّعة (APK و App Bundle)، والأيقونات وشاشات البداية، والنشر على Google Play.'),
  lessons: [
    {
      id: 'fl8-1', minutes: 9, title: t('Unit, widget and integration tests', 'اختبارات الوحدات والعناصر والتكامل'),
      points: {
        en: [
          "Unit tests check pure Dart logic (fare calculation, JSON parsing) with test('...', () { expect(actual, matcher); }); they are the fastest and most numerous tests.",
          "Widget tests from flutter_test render one widget without a device: testWidgets gives a WidgetTester, pumpWidget() builds the widget, and finders (find.text, find.byIcon, find.byKey) locate elements.",
          "After an interaction such as await tester.tap(...) or enterText(...), call await tester.pump() to rebuild one frame, or pumpAndSettle() to wait until animations finish; matchers include findsOneWidget and findsNothing.",
          "Replace real services with fakes (a FakeTripRepository or an http MockClient) so tests are fast, deterministic and do not touch the network.",
          "Integration tests (the integration_test package, files in integration_test/) run the whole app on a real device or emulator to test complete flows such as search → choose seat → book.",
          "Run tests with flutter test (or flutter test integration_test/ for integration tests), and run them in CI on every pull request.",
        ],
        ar: [
          "تتحقق اختبارات الوحدات (unit tests) من منطق Dart الصرف (حساب الأجرة وتحليل JSON) بالصيغة test('...', () { expect(actual, matcher); })، وهي الأسرع والأكثر عددًا.",
          "ترسم اختبارات العناصر (widget tests) من flutter_test عنصرًا واحدًا دون جهاز: تعطي testWidgets كائن WidgetTester، وتبني pumpWidget() العنصر، وتحدد الباحثات (finders) مثل find.text و find.byIcon و find.byKey العناصر.",
          "بعد تفاعل مثل await tester.tap(...) أو enterText(...) استدعِ await tester.pump() لإعادة بناء إطار واحد، أو pumpAndSettle() للانتظار حتى تنتهي الحركات، ومن المطابِقات findsOneWidget و findsNothing.",
          "استبدل الخدمات الحقيقية بنسخ وهمية (fakes) مثل FakeTripRepository أو MockClient من http، لتكون الاختبارات سريعة وحتمية ولا تلمس الشبكة.",
          "تشغّل اختبارات التكامل (integration tests) (الحزمة integration_test والملفات في integration_test/) التطبيق كاملًا على جهاز حقيقي أو محاكٍ لاختبار تدفقات كاملة مثل البحث ← اختيار المقعد ← الحجز.",
          "شغّل الاختبارات بالأمر flutter test (أو flutter test integration_test/ لاختبارات التكامل)، وشغّلها في CI مع كل طلب دمج (pull request).",
        ],
      },
      code: { lang: 'dart', src: `// test/seat_picker_test.dart
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:bus_app/pricing.dart';            // fare()
import 'package:bus_app/widgets/seat_picker.dart'; // SeatPicker

void main() {
  test('fare multiplies seats by price', () {
    expect(fare(3, pricePerSeat: 25000), 75000);
  });

  testWidgets('tapping + adds a seat', (WidgetTester tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: SeatPicker())),
    );
    expect(find.text('1'), findsOneWidget);

    await tester.tap(find.byIcon(Icons.add));
    await tester.pump();                           // rebuild after setState

    expect(find.text('2'), findsOneWidget);
    expect(find.text('1'), findsNothing);
  });
}` },
      sources: [FL('testing/overview', 'Testing Flutter apps'), FL('cookbook/testing/widget/introduction', 'An introduction to widget testing')],
    },
    {
      id: 'fl8-2', minutes: 8, title: t('Animations: implicit widgets and Hero', 'الحركات: العناصر الضمنية و Hero'),
      points: {
        en: [
          "Implicit animations animate automatically when a property changes: AnimatedContainer (size, colour, padding, radius), AnimatedOpacity, AnimatedAlign, AnimatedPadding and AnimatedSwitcher (swapping children).",
          "Give them a duration and optionally a curve (Curves.easeOut, Curves.easeInOutCubicEmphasized); change the value with setState and Flutter tweens from the old value to the new one.",
          "TweenAnimationBuilder animates any value (a number, a colour) without writing a controller, which is perfect for counters and progress rings.",
          "Hero animates a shared element between two routes: wrap the widget on both screens in Hero with the same unique tag (for example 'trip-\${trip.id}').",
          "For full control (looping, sequencing, gestures), use explicit animations: an AnimationController with vsync from SingleTickerProviderStateMixin, disposed in dispose().",
          "Keep motion short (about 150–400 ms), meaningful and respectful of the system's reduce-motion setting (MediaQuery.disableAnimationsOf(context)).",
        ],
        ar: [
          "تتحرك الحركات الضمنية (implicit animations) تلقائيًا عند تغيّر خاصية: AnimatedContainer (الحجم واللون والهامش ونصف القطر) و AnimatedOpacity و AnimatedAlign و AnimatedPadding و AnimatedSwitcher (لتبديل العناصر الفرعية).",
          "أعطها مدة (duration) ومنحنى اختياريًا (curve) مثل Curves.easeOut أو Curves.easeInOutCubicEmphasized، وغيّر القيمة بـ setState فينتقل Flutter تدريجيًا من القيمة القديمة إلى الجديدة.",
          "يحرّك TweenAnimationBuilder أي قيمة (رقم أو لون) دون كتابة متحكّم، وهو مثالي للعدّادات وحلقات التقدّم.",
          "يحرّك Hero عنصرًا مشتركًا بين مسارين: غلّف العنصر في الشاشتين بـ Hero بالوسم الفريد نفسه (tag) مثل 'trip-${trip.id}'.",
          "للتحكم الكامل (التكرار والتسلسل والإيماءات) استخدم الحركات الصريحة (explicit): متحكّم AnimationController مع vsync من SingleTickerProviderStateMixin، ويُتخلَّص منه في dispose().",
          "اجعل الحركة قصيرة (نحو 150–400 ملّي ثانية) وذات معنى، واحترم إعداد تقليل الحركة في النظام (MediaQuery.disableAnimationsOf(context)).",
        ],
      },
      code: { lang: 'dart', src: `class SeatClassChip extends StatefulWidget {
  const SeatClassChip({super.key});
  @override
  State<SeatClassChip> createState() => _SeatClassChipState();
}

class _SeatClassChipState extends State<SeatClassChip> {
  bool _vip = false;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return GestureDetector(
      onTap: () => setState(() => _vip = !_vip),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOut,
        width: _vip ? 160 : 110,
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: _vip ? scheme.primary : scheme.surfaceContainerHighest,
          borderRadius: BorderRadius.circular(_vip ? 24 : 8),
        ),
        child: Text(_vip ? 'VIP' : 'Economy',
            style: TextStyle(color: _vip ? scheme.onPrimary : scheme.onSurface)),
      ),
    );
  }
}

// List screen:    Hero(tag: 'trip-\${trip.id}', child: Image.asset(trip.image))
// Details screen: Hero(tag: 'trip-\${trip.id}', child: Image.asset(trip.image))` },
      sources: [FL('ui/animations/implicit-animations', 'Implicit animations'), FL('ui/animations/hero-animations', 'Hero animations')],
    },
    {
      id: 'fl8-3', minutes: 8, title: t('Firebase basics with FlutterFire', 'أساسيات Firebase مع FlutterFire'),
      points: {
        en: [
          "Firebase is Google's backend-as-a-service: Authentication, Cloud Firestore (a NoSQL document database), Cloud Storage, Cloud Messaging (push notifications), Crashlytics and Analytics.",
          "FlutterFire is the set of official Flutter plugins for Firebase; the flutterfire configure command (from flutterfire_cli) registers your apps and generates lib/firebase_options.dart.",
          "Initialize before runApp: call WidgetsFlutterBinding.ensureInitialized(), then await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform).",
          "firebase_auth handles sign-in (email/password, phone OTP, Google); listen to FirebaseAuth.instance.authStateChanges() to know whether a user is logged in, for example in a go_router redirect.",
          "cloud_firestore stores collections of documents: collection('bookings').add({...}) writes, and collection('trips').snapshots() gives a live Stream for a StreamBuilder; protect data with Firestore Security Rules, never only with client code.",
        ],
        ar: [
          "Firebase خدمة واجهة خلفية جاهزة (backend-as-a-service) من Google: المصادقة (Authentication) و Cloud Firestore (قاعدة بيانات مستندات NoSQL) و Cloud Storage و Cloud Messaging (الإشعارات) و Crashlytics و Analytics.",
          "FlutterFire هي مجموعة إضافات Flutter الرسمية لـ Firebase، ويسجّل الأمر flutterfire configure (من flutterfire_cli) تطبيقاتك ويولّد الملف lib/firebase_options.dart.",
          "هيّئ قبل runApp: استدعِ WidgetsFlutterBinding.ensureInitialized() ثم await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform).",
          "تتولى firebase_auth تسجيل الدخول (بريد/كلمة مرور، ورمز OTP عبر الهاتف، و Google)، واستمع إلى FirebaseAuth.instance.authStateChanges() لمعرفة هل المستخدم مسجّل، مثلًا في redirect الخاص بـ go_router.",
          "تخزّن cloud_firestore مجموعات من المستندات: تكتب collection('bookings').add({...})، وتعطي collection('trips').snapshots() قيمة Stream حية لـ StreamBuilder، واحمِ البيانات بقواعد أمان Firestore (Security Rules) لا بشيفرة العميل وحدها.",
        ],
      },
      code: { lang: 'dart', src: `import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/material.dart';
import 'firebase_options.dart'; // generated by: flutterfire configure

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform);
  runApp(const BusApp());
}

Future<void> signIn(String email, String password) =>
    FirebaseAuth.instance.signInWithEmailAndPassword(email: email, password: password);

Future<void> saveBooking(String tripId, int seat) {
  final uid = FirebaseAuth.instance.currentUser!.uid;
  return FirebaseFirestore.instance.collection('bookings').add({
    'uid': uid,
    'tripId': tripId,
    'seat': seat,
    'createdAt': FieldValue.serverTimestamp(),
  });
}

Stream<QuerySnapshot<Map<String, dynamic>>> liveTrips() =>
    FirebaseFirestore.instance.collection('trips').snapshots();` },
      sources: [{ label: 'Firebase — Add Firebase to your Flutter app', url: 'https://firebase.google.com/docs/flutter/setup' }, FL('data-and-backend/firebase', 'Firebase')],
    },
    {
      id: 'fl8-4', minutes: 7, title: t('Performance tips and DevTools', 'نصائح الأداء وأدوات DevTools'),
      points: {
        en: [
          "Flutter aims to build and render each frame within the frame budget (about 16 ms at 60 Hz, 8 ms at 120 Hz); anything slower shows up as jank.",
          "Use const constructors so unchanged subtrees are not rebuilt, split big build() methods into small widgets, and keep expensive work (parsing, sorting, network) out of build().",
          "Use ListView.builder/GridView.builder for long lists, size images close to how they are displayed (cacheWidth / cacheHeight), and avoid animating the Opacity widget; use AnimatedOpacity or FadeTransition.",
          "Move heavy CPU work such as parsing a huge JSON file off the UI thread with Isolate.run() or Flutter's compute().",
          "Measure on a real device in profile mode (flutter run --profile), never in debug mode, and open Flutter DevTools: the Performance view shows slow frames, and the CPU profiler, memory and widget rebuild information show why.",
        ],
        ar: [
          "يهدف Flutter إلى بناء كل إطار ورسمه ضمن ميزانية الإطار (نحو 16 ملّي ثانية عند 60 هرتز و 8 ملّي ثانية عند 120 هرتز)، وأي بطء يظهر كتقطّع (jank).",
          "استخدم بانيات const كي لا يُعاد بناء الأشجار الفرعية التي لم تتغير، وقسّم دوال build() الكبيرة إلى عناصر صغيرة، وأبعد العمل المكلف (التحليل والفرز والشبكة) عن build().",
          "استخدم ListView.builder/GridView.builder للقوائم الطويلة، واجعل أحجام الصور قريبة من حجم عرضها (cacheWidth / cacheHeight)، وتجنّب تحريك العنصر Opacity واستخدم AnimatedOpacity أو FadeTransition.",
          "انقل العمل الثقيل على المعالج مثل تحليل ملف JSON ضخم بعيدًا عن خيط الواجهة باستخدام Isolate.run() أو compute() في Flutter.",
          "قِس على جهاز حقيقي في وضع profile (flutter run --profile) لا في وضع debug أبدًا، وافتح Flutter DevTools: يعرض عرض الأداء (Performance) الإطارات البطيئة، ويوضّح محلّل المعالج والذاكرة ومعلومات إعادة بناء العناصر السبب.",
        ],
      },
      code: { lang: 'dart', src: `import 'dart:convert';
import 'dart:isolate';

// Parse a large JSON payload on a background isolate
Future<List<Trip>> parseTrips(String body) {
  return Isolate.run(() {
    final list = jsonDecode(body) as List<dynamic>;
    return list.map((j) => Trip.fromJson(j as Map<String, dynamic>)).toList();
  });
}

// In widgets: const where possible, builders for long lists, right-sized images
// Image.network(url, cacheWidth: 400)
// ListView.builder(itemCount: trips.length, itemBuilder: (c, i) => TripTile(trip: trips[i]))

// Terminal: measure in profile mode on a real phone, then open DevTools
// flutter run --profile` },
      sources: [FL('perf/best-practices', 'Performance best practices'), FL('tools/devtools', 'Flutter and Dart DevTools')],
    },
    {
      id: 'fl8-5', minutes: 9, title: t('Release builds and app signing', 'نسخ الإصدار وتوقيع التطبيق'),
      points: {
        en: [
          "Set the app identity first: a unique applicationId (com.yourcompany.busapp) in android/app/build.gradle(.kts), the app name (android:label) in AndroidManifest.xml, and version: 1.0.0+1 in pubspec.yaml (version name + versionCode, which must increase with every upload).",
          "Create an upload keystore once with keytool, keep it and its passwords safe and out of Git (android/key.properties), and reference it from a release signingConfig in the Gradle file.",
          "flutter build appbundle produces build/app/outputs/bundle/release/app-release.aab, the format Google Play requires for new apps; Play then generates optimized APKs per device.",
          "flutter build apk --release produces build/app/outputs/flutter-apk/app-release.apk for direct installs and testers; --split-per-abi makes smaller APKs per CPU architecture.",
          "Optionally add --obfuscate --split-debug-info=build/symbols to make reverse engineering harder (keep the symbols to read crash reports), and always test the release build on a real device before uploading.",
        ],
        ar: [
          "اضبط هوية التطبيق أولًا: معرّف applicationId فريد (مثل com.yourcompany.busapp) في android/app/build.gradle(.kts)، واسم التطبيق (android:label) في AndroidManifest.xml، و version: 1.0.0+1 في pubspec.yaml (اسم الإصدار + versionCode الذي يجب أن يزيد مع كل رفع).",
          "أنشئ مخزن مفاتيح الرفع (upload keystore) مرة واحدة بالأداة keytool، واحفظه هو وكلمات مروره في مكان آمن وخارج Git (الملف android/key.properties)، واربطه بإعداد توقيع signingConfig للإصدار في ملف Gradle.",
          "يُنتج flutter build appbundle الملف build/app/outputs/bundle/release/app-release.aab، وهو الصيغة التي يشترطها Google Play للتطبيقات الجديدة، ثم يولّد Play ملفات APK محسّنة لكل جهاز.",
          "يُنتج flutter build apk --release الملف build/app/outputs/flutter-apk/app-release.apk للتثبيت المباشر والمختبرين، ويصنع الخيار --split-per-abi ملفات APK أصغر لكل معمارية معالج.",
          "يمكنك إضافة --obfuscate --split-debug-info=build/symbols لتصعيب الهندسة العكسية (احتفظ بالرموز لقراءة تقارير الأعطال)، واختبر نسخة الإصدار دائمًا على جهاز حقيقي قبل رفعها.",
        ],
      },
      code: { lang: 'bash', src: `# 1. Create an upload keystore (once) and keep it out of Git
keytool -genkey -v -keystore ~/upload-keystore.jks -keyalg RSA \\
  -keysize 2048 -validity 10000 -alias upload

# 2. android/key.properties (referenced by signingConfigs in android/app/build.gradle.kts)
#    storePassword=...  keyPassword=...  keyAlias=upload  storeFile=/home/me/upload-keystore.jks

# 3. Bump the version in pubspec.yaml, e.g.  version: 1.0.1+2

# 4. Build
flutter build appbundle          # -> build/app/outputs/bundle/release/app-release.aab
flutter build apk --release      # -> build/app/outputs/flutter-apk/app-release.apk
flutter build apk --split-per-abi` },
      sources: [FL('deployment/android', 'Build and release an Android app')],
    },
    {
      id: 'fl8-6', minutes: 7, title: t('Icons, splash screen and publishing to Google Play', 'الأيقونات وشاشة البداية والنشر على Google Play'),
      points: {
        en: [
          "Generate launcher icons for every density (including Android adaptive icons) from one 1024×1024 image with the flutter_launcher_icons package: configure it in pubspec.yaml and run dart run flutter_launcher_icons.",
          "The flutter_native_splash package creates the native launch (splash) screen, including Android 12+ splash rules, with dart run flutter_native_splash:create.",
          "In the Google Play Console (a one-time registration fee), create the app, then complete the store listing (name, descriptions in Arabic and English, screenshots, feature graphic), content rating, the Data safety form and a privacy policy URL.",
          "Upload the .aab to the internal testing track first; new personal developer accounts must also run a closed test with real testers for a period before they can apply for production access.",
          "Use Play App Signing (Google keeps the app signing key, you keep the upload key), increase versionCode for every release, and roll out gradually while watching crashes and reviews.",
        ],
        ar: [
          "ولّد أيقونات التشغيل لكل كثافة شاشة (ومنها أيقونات Android التكيفية) من صورة واحدة بحجم 1024×1024 بالحزمة flutter_launcher_icons: اضبطها في pubspec.yaml ثم شغّل dart run flutter_launcher_icons.",
          "تنشئ الحزمة flutter_native_splash شاشة البداية (splash) الأصلية، بما فيها قواعد شاشة البداية في Android 12 فما فوق، بالأمر dart run flutter_native_splash:create.",
          "في Google Play Console (برسوم تسجيل لمرة واحدة) أنشئ التطبيق، ثم أكمل صفحة المتجر (الاسم والأوصاف بالعربية والإنكليزية ولقطات الشاشة والصورة المميزة) وتصنيف المحتوى ونموذج أمان البيانات (Data safety) ورابط سياسة الخصوصية.",
          "ارفع ملف .aab إلى مسار الاختبار الداخلي (internal testing) أولًا، وعلى حسابات المطوّرين الشخصية الجديدة أيضًا إجراء اختبار مغلق مع مختبرين حقيقيين لمدة معينة قبل طلب الوصول إلى الإنتاج.",
          "استخدم توقيع التطبيقات من Play (Play App Signing) (تحتفظ Google بمفتاح توقيع التطبيق وتحتفظ أنت بمفتاح الرفع)، وزِد versionCode مع كل إصدار، وانشر تدريجيًا مع مراقبة الأعطال والمراجعات.",
        ],
      },
      code: { lang: 'yaml', src: `# pubspec.yaml
dev_dependencies:
  flutter_launcher_icons: ^0.14.0
  flutter_native_splash: ^2.4.0

flutter_launcher_icons:
  android: true
  ios: true
  image_path: assets/icon/app_icon.png          # 1024x1024
  adaptive_icon_background: '#00897B'
  adaptive_icon_foreground: assets/icon/foreground.png

flutter_native_splash:
  color: '#00897B'
  image: assets/icon/splash.png

# Terminal:
#   dart run flutter_launcher_icons
#   dart run flutter_native_splash:create` },
      sources: [FL('deployment/android', 'Build and release an Android app'), PUB('flutter_launcher_icons')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('In a widget test, which call renders the widget under test?', 'في اختبار عنصر، أي استدعاء يرسم العنصر المختبَر؟'),
      options: ['runApp(widget)', 'find.byWidget(widget)', 'tester.pumpWidget(widget)', 'expect(widget, findsOneWidget)'], answer: 2,
      why: t('pumpWidget builds and renders the widget inside the test environment.', 'تبني pumpWidget العنصر وترسمه داخل بيئة الاختبار.') },
    { type: 'bug', q: t('This widget test throws a "Guarded function conflict" error. Which line is wrong?', 'يرمي اختبار العنصر هذا الخطأ "Guarded function conflict". أي سطر خاطئ؟'),
      lines: ["testWidgets('adds a seat', (tester) async {", '  await tester.pumpWidget(const MaterialApp(home: SeatPicker()));', '  tester.tap(find.byIcon(Icons.add));', '  await tester.pump();', "  expect(find.text('2'), findsOneWidget);", '});'], answer: 2,
      why: t('tap returns a Future and must be awaited before the next tester call: await tester.tap(...).', 'تُرجع tap قيمة Future ويجب انتظارها قبل استدعاء tester التالي: await tester.tap(...).') },
    { type: 'tf', q: t('After tester.tap(), you need tester.pump() (or pumpAndSettle()) to see the rebuilt UI.', 'بعد tester.tap() تحتاج إلى tester.pump() (أو pumpAndSettle()) لرؤية الواجهة بعد إعادة البناء.'), answer: true,
      why: t('Tests do not render frames automatically; pump advances one frame so setState changes appear.', 'لا ترسم الاختبارات الإطارات تلقائيًا، و pump تقدّم إطارًا واحدًا فتظهر تغييرات setState.') },
    { type: 'fill', q: t('Build the file format required for new apps on Google Play.', 'ابنِ صيغة الملف التي يشترطها Google Play للتطبيقات الجديدة.'),
      template: 'flutter build ___',
      options: ['apk', 'web', 'appbundle', 'ipa'], answer: 2,
      why: t('Google Play requires Android App Bundles (.aab) for new apps; APKs are for direct installs.', 'يشترط Google Play حزم Android App Bundle (.aab) للتطبيقات الجديدة، أما APK فللتثبيت المباشر.') },
    { type: 'order', q: t('Order the steps of a first Google Play release.', 'رتّب خطوات أول إصدار على Google Play.'),
      items: t(['Create an upload keystore with keytool', 'Point android/key.properties at that keystore', 'Read key.properties in the release signingConfig', 'Run flutter build appbundle', 'Upload the .aab to the internal testing track'],
        ['أنشئ مخزن مفاتيح الرفع بـ keytool', 'اجعل android/key.properties يشير إلى ذلك المخزن', 'اقرأ key.properties في إعداد التوقيع signingConfig للإصدار', 'شغّل flutter build appbundle', 'ارفع ملف .aab إلى مسار الاختبار الداخلي']),
      why: t('The keystore must exist before key.properties can point to it, Gradle reads key.properties to sign the release, then you build the signed bundle and upload it.', 'يجب أن يوجد المخزن قبل أن يشير إليه key.properties، ويقرأ Gradle الملف key.properties لتوقيع الإصدار، ثم تبني الحزمة الموقّعة وترفعها.') },
    { type: 'mcq', q: t('What does a Hero animation need on both screens?', 'ماذا تحتاج حركة Hero في الشاشتين؟'),
      options: t(['A Hero widget with the same tag', 'The same AnimationController', 'An AnimatedContainer', 'A GlobalKey on each image'], ['عنصر Hero بالوسم (tag) نفسه', 'المتحكّم AnimationController نفسه', 'عنصر AnimatedContainer', 'مفتاح GlobalKey على كل صورة']), answer: 0,
      why: t('Flutter matches Hero widgets across routes by their tag and flies the child between them.', 'يطابق Flutter عناصر Hero بين المسارات حسب الوسم وينقل العنصر الفرعي بينها.') },
    { type: 'mcq', q: t('In which mode should you measure your app’s performance?', 'في أي وضع يجب قياس أداء تطبيقك؟'),
      options: t(['Debug mode in an emulator', 'Hot reload mode', 'Release mode with DevTools disabled', 'Profile mode on a real device'], ['وضع debug في محاكٍ', 'وضع hot reload', 'وضع release مع تعطيل DevTools', 'وضع profile على جهاز حقيقي']), answer: 3,
      why: t('Debug mode is much slower (JIT and extra checks); profile mode is close to release and still supports DevTools.', 'وضع debug أبطأ بكثير (ترجمة JIT وفحوص إضافية)، أما وضع profile فقريب من release ويدعم DevTools.') },
    { type: 'tf', q: t('Before using Firebase you should call Firebase.initializeApp() before runApp().', 'قبل استخدام Firebase يجب استدعاء Firebase.initializeApp() قبل runApp().'), answer: true,
      why: t('Call WidgetsFlutterBinding.ensureInitialized(), await Firebase.initializeApp(...), then runApp().', 'استدعِ WidgetsFlutterBinding.ensureInitialized() ثم await Firebase.initializeApp(...) ثم runApp().') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: ship "Darb" — a Flutter app for an Iraqi intercity bus-booking service. Passengers search trips (Baghdad, Basra, Erbil, Najaf, Mosul…), view details with a Hero image, pick seats on a seat map, fill a validated booking form and see their bookings. Use go_router (with an auth redirect), Riverpod for state, http + JSON models for the trips API (a mock API is fine), shared_preferences for theme/language, Material 3 light/dark themes from one seed colour, full Arabic RTL localization, implicit animations, unit + widget tests (and one integration test), custom launcher icon and splash, and a signed release APK plus App Bundle.',
      'المشروع الختامي: أطلق تطبيق "درب" — تطبيق Flutter لخدمة حجز حافلات بين المدن العراقية. يبحث المسافرون عن الرحلات (بغداد، البصرة، أربيل، النجف، الموصل…)، ويعرضون التفاصيل مع صورة Hero، ويختارون المقاعد من خريطة مقاعد، ويملؤون نموذج حجز متحقَّقًا منه، ويطّلعون على حجوزاتهم. استخدم go_router (مع إعادة توجيه للمصادقة)، و Riverpod للحالة، و http مع نماذج JSON لواجهة الرحلات (الواجهة الوهمية مقبولة)، و shared_preferences للسمة واللغة، وسمتي Material 3 فاتحة وداكنة من لون أساسي واحد، وترجمة عربية كاملة من اليمين إلى اليسار، وحركات ضمنية، واختبارات وحدات وعناصر (واختبار تكامل واحدًا)، وأيقونة تشغيل وشاشة بداية مخصّصتين، وملف APK موقّعًا للإصدار مع App Bundle.'),
    checklist: t(['go_router handles all screens, path parameters and an auth redirect', 'Riverpod providers own app state; widgets use ref.watch / ref.read correctly', 'API data is parsed into typed models with loading, error and empty states', 'English and Arabic both work, with a correct RTL layout and Cairo font', 'flutter test passes with unit and widget tests using fakes', 'Performance checked in profile mode: const widgets and builder lists', 'flutter build apk --release and flutter build appbundle succeed with your upload key'],
      ['يتولى go_router كل الشاشات ومعاملات المسار وإعادة توجيه المصادقة', 'تملك مزوّدات Riverpod حالة التطبيق، وتستخدم العناصر ref.watch / ref.read بشكل صحيح', 'تُحلَّل بيانات الواجهة البرمجية إلى نماذج محددة الأنواع مع حالات التحميل والخطأ والفراغ', 'تعمل الإنكليزية والعربية كلتاهما بتخطيط RTL صحيح وخط Cairo', 'ينجح flutter test مع اختبارات وحدات وعناصر تستخدم نسخًا وهمية', 'فُحص الأداء في وضع profile: عناصر const وقوائم builder', 'ينجح flutter build apk --release و flutter build appbundle بمفتاح الرفع الخاص بك']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS4[u.id] || [] });

export const FLUTTER = {
  id: 'flutter',
  title: t('Flutter (Dart)', 'Flutter و Dart'),
  subtitle: t('From your first Dart variable to publishing a production Flutter app on Google Play', 'من أول متغير في Dart إلى نشر تطبيق Flutter احترافي على Google Play'),
  levels: LEVELS,
  units: [fl1, fl2, fl3, fl4, fl5, fl6, fl7, fl8].map(withVideos),
};

export default FLUTTER;
