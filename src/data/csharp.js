// SkillForge — C# / ASP.NET learning path (beginner → pro)
// Current platform (late 2026): .NET 10 LTS (Nov 2025) with C# 14 and ASP.NET Core 10.
// Covers the C# language, collections & LINQ, modern C#, ASP.NET Core minimal APIs,
// Web APIs with EF Core, and production concerns (auth, testing, deployment, performance).
import { VIDEOS2 } from './videos2.js';

const t = (en, ar) => ({ en, ar });
const MS = (path, label) => ({ label: `Microsoft Learn — ${label}`, url: `https://learn.microsoft.com/en-us/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== cs1 ============================== */
const cs1 = {
  id: 'cs1', level: 'beginner', icon: 'Terminal',
  title: t('C# Basics', 'أساسيات C#'),
  desc: t('Install the .NET SDK, create and run console apps with the dotnet CLI, and learn types, variables, operators, string interpolation, console input and safe parsing.',
    'ثبّت ‎.NET SDK، وأنشئ تطبيقات الطرفية وشغّلها بأداة dotnet، وتعلّم الأنواع والمتغيرات والمعاملات واستيفاء النصوص وقراءة المدخلات والتحويل الآمن.'),
  lessons: [
    {
      id: 'cs1-1', minutes: 6, title: t('The .NET SDK and the dotnet CLI', '‏‎.NET SDK وأداة سطر الأوامر dotnet'),
      points: {
        en: [
          '.NET is a free, open-source, cross-platform developer platform (Windows, macOS, Linux). The .NET SDK contains the C# compiler, the runtime and the dotnet command-line tool.',
          '.NET 10 (November 2025) is the current Long-Term Support (LTS) release and ships with C# 14. LTS releases are supported for three years, so prefer them for real projects.',
          'Check your installation with dotnet --version (or dotnet --info for full details).',
          'dotnet new console -n Hello creates a project folder from a template: a Hello.csproj project file and a Program.cs source file.',
          'dotnet run builds and runs the project, dotnet build only compiles it, and dotnet watch rebuilds and restarts automatically when you save a file.',
          'The .csproj file (MSBuild XML) sets the TargetFramework (for example net10.0) and options such as Nullable and ImplicitUsings; add NuGet packages with dotnet add package <Name>.',
        ],
        ar: [
          '‏.NET منصة تطوير مجانية ومفتوحة المصدر وتعمل على عدة أنظمة (Windows وmacOS وLinux). تحتوي ‎.NET SDK على مترجم C# وبيئة التشغيل (runtime) وأداة سطر الأوامر dotnet.',
          '‏.NET 10 (نوفمبر 2025) هو إصدار الدعم طويل الأمد (LTS) الحالي ويأتي مع C# 14. تُدعَم إصدارات LTS لمدة ثلاث سنوات، لذا فضّلها في المشاريع الحقيقية.',
          'تحقّق من التثبيت بالأمر dotnet --version (أو dotnet --info لتفاصيل كاملة).',
          'الأمر dotnet new console -n Hello ينشئ مجلد مشروع من قالب: ملف المشروع Hello.csproj وملف الشيفرة Program.cs.',
          'الأمر dotnet run يبني المشروع ويشغّله، وdotnet build يترجمه فقط، وdotnet watch يعيد البناء والتشغيل تلقائيًا عند حفظ أي ملف.',
          'ملف ‎.csproj (بصيغة MSBuild XML) يحدّد إطار العمل المستهدف TargetFramework (مثل net10.0) وخيارات مثل Nullable وImplicitUsings؛ وتضيف حزم NuGet بالأمر dotnet add package <Name>.',
        ],
      },
      code: { lang: 'text', src: `$ dotnet --version
10.0.100
$ dotnet new console -n Hello
$ cd Hello
$ dotnet run
Hello, World!

# Hello.csproj (simplified)
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>` },
      sources: [MS('dotnet/core/tools/', '.NET CLI overview'), MS('dotnet/core/install/', 'Install .NET')],
    },
    {
      id: 'cs1-2', minutes: 6, title: t('Program structure: top-level statements and Main', 'بنية البرنامج: العبارات العليا و Main'),
      points: {
        en: [
          'New console templates use top-level statements: you write statements directly in Program.cs and the compiler generates the Main entry point for you.',
          'Only one file in a project can contain top-level statements, and they must come before any type (class, record) declarations in that file.',
          'The classic form is a static Main method inside a class: static void Main(string[] args). Main can also return int (an exit code) or be async and return Task.',
          'Command-line arguments are available as args in both styles; with top-level statements, args is an implicit variable.',
          'ImplicitUsings automatically imports common namespaces such as System, System.IO, System.Linq and System.Collections.Generic, so you rarely write using System;.',
          'C# is case-sensitive, statements end with a semicolon (;), blocks use braces { }, and comments are written with // or /* ... */.',
        ],
        ar: [
          'تستخدم قوالب الطرفية الحديثة العبارات العليا (top-level statements): تكتب العبارات مباشرة في Program.cs ويولّد المترجم نقطة الدخول Main نيابةً عنك.',
          'يمكن لملف واحد فقط في المشروع أن يحتوي العبارات العليا، ويجب أن تأتي قبل أي تعريف لنوع (class أو record) في ذلك الملف.',
          'الشكل التقليدي هو دالة Main ساكنة داخل صنف: static void Main(string[] args). ويمكن أن تُرجع Main قيمة int (رمز خروج) أو أن تكون غير متزامنة وتُرجع Task.',
          'وسائط سطر الأوامر متاحة باسم args في الأسلوبين؛ ومع العبارات العليا يكون args متغيرًا ضمنيًا.',
          'الخيار ImplicitUsings يستورد تلقائيًا فضاءات أسماء شائعة مثل System وSystem.IO وSystem.Linq وSystem.Collections.Generic، فنادرًا ما تحتاج كتابة using System;.',
          'لغة C# حساسة لحالة الأحرف، وتنتهي العبارات بفاصلة منقوطة (;)، وتُكتب الكتل بين أقواس { }، والتعليقات بـ // أو /* ... */.',
        ],
      },
      code: { lang: 'csharp', src: `// Program.cs with top-level statements
Console.WriteLine("Welcome to SkillForge!");
Console.WriteLine($"You passed {args.Length} argument(s).");

// The equivalent classic form:
// class Program
// {
//     static void Main(string[] args)
//     {
//         Console.WriteLine("Welcome to SkillForge!");
//     }
// }` },
      sources: [MS('dotnet/csharp/fundamentals/program-structure/top-level-statements', 'Top-level statements'), MS('dotnet/csharp/fundamentals/program-structure/', 'General structure of a C# program')],
    },
    {
      id: 'cs1-3', minutes: 8, title: t('Types and variables: value vs reference', 'الأنواع والمتغيرات: القيمية والمرجعية'),
      points: {
        en: [
          'C# is statically typed: every variable has a type known at compile time, and the compiler rejects mismatches such as assigning "ten" to an int.',
          'Value types (int, long, double, decimal, bool, char, enums and structs) store their data directly; assigning one variable to another copies the value.',
          'Reference types (string, arrays, classes, records) store a reference to an object; assigning copies the reference, so two variables can point to the same object.',
          'Use int (32-bit) or long (64-bit) for whole numbers, double for scientific or measurement values, and decimal (suffix m, e.g. 15000m) for money because it stores base-10 fractions exactly.',
          'bool holds only true or false (no 0/1 conversion); char is a single UTF-16 character in single quotes (\'A\'); string is text in double quotes and is immutable — every "change" creates a new string.',
          'var lets the compiler infer the type from the initializer (var seats = 4; is still an int). const declares a compile-time constant that can never change.',
        ],
        ar: [
          'لغة C# ثابتة الأنواع (statically typed): لكل متغير نوع معروف وقت الترجمة، ويرفض المترجم عدم التطابق مثل إسناد "ten" إلى متغير int.',
          'الأنواع القيمية (value types) مثل int وlong وdouble وdecimal وbool وchar والتعدادات (enum) والهياكل (struct) تخزّن بياناتها مباشرة؛ وإسناد متغير إلى آخر ينسخ القيمة.',
          'الأنواع المرجعية (reference types) مثل string والمصفوفات والأصناف والسجلات (record) تخزّن مرجعًا إلى كائن؛ والإسناد ينسخ المرجع، فقد يشير متغيران إلى الكائن نفسه.',
          'استخدم int (‏32 بت) أو long (‏64 بت) للأعداد الصحيحة، وdouble للقيم العلمية والقياسات، وdecimal (باللاحقة m مثل 15000m) للأموال لأنه يخزّن الكسور العشرية بدقة.',
          'النوع bool يحمل true أو false فقط (لا تحويل من 0/1)؛ وchar حرف واحد بترميز UTF-16 بين علامتي اقتباس مفردتين (\'A\')؛ وstring نص بين علامتي اقتباس مزدوجتين وهو غير قابل للتغيير، فكل "تعديل" ينشئ نصًا جديدًا.',
          'الكلمة var تجعل المترجم يستنتج النوع من القيمة الابتدائية (var seats = 4; يبقى من نوع int). والكلمة const تعرّف ثابتًا وقت الترجمة لا يتغير أبدًا.',
        ],
      },
      example: t('A bus fare of 15,000 IQD × 3 seats should be decimal: 15000m * 3 = 45000m, with no floating-point rounding surprises.',
        'أجرة حافلة 15,000 دينار × 3 مقاعد يجب أن تكون decimal: ‏15000m * 3 = 45000m، دون مفاجآت تقريب الفاصلة العائمة.'),
      code: { lang: 'csharp', src: `const decimal SeatPrice = 15000m;   // compile-time constant
int seats = 3;
decimal total = SeatPrice * seats;   // 45000
bool isVip = false;
char row = 'B';
string city = "Basra";
var passenger = "Zainab";            // inferred as string

int a = 5;
int b = a;      // copy of the value
b = 10;         // a is still 5

int[] x = [1, 2];
int[] y = x;    // copy of the reference
y[0] = 99;      // x[0] is now 99 too` },
      sources: [MS('dotnet/csharp/fundamentals/types/', 'The C# type system'), MS('dotnet/csharp/language-reference/builtin-types/built-in-types', 'Built-in types')],
    },
    {
      id: 'cs1-4', minutes: 7, title: t('Operators and string interpolation', 'المعاملات واستيفاء النصوص'),
      points: {
        en: [
          'Arithmetic operators are + - * / %. Dividing two integers truncates: 7 / 2 is 3, while 7 / 2.0 is 3.5 and 7 % 2 (remainder) is 1.',
          'Comparison operators (== != < > <= >=) return bool; logical && and || short-circuit, so the right side is skipped when the left side already decides the result.',
          'Compound assignments (+=, -=, *=) and increment/decrement (++, --) update a variable in place.',
          'String interpolation embeds expressions in text: $"Total: {total:N0} IQD". Format specifiers after a colon control output, e.g. N0 for thousands separators.',
          'Verbatim strings (@"C:\\data") ignore escape sequences, and raw string literals ("""...""") make multi-line text and JSON easy to write.',
          'Converting a wider type to a narrower one needs an explicit cast: (int)3.9 is 3 (truncated). Widening conversions such as int to long or double are implicit.',
        ],
        ar: [
          'المعاملات الحسابية هي + - * / %. قسمة عددين صحيحين تقتطع الكسر: 7 / 2 تساوي 3، بينما 7 / 2.0 تساوي 3.5، و7 % 2 (باقي القسمة) يساوي 1.',
          'معاملات المقارنة (== != < > <= >=) تُرجع bool؛ والمعاملان المنطقيان && و|| يعملان بالتقييم المختصر، فيُتجاهَل الطرف الأيمن إذا حسم الطرف الأيسر النتيجة.',
          'معاملات الإسناد المركّب (+= و-= و*=) والزيادة والنقصان (++ و--) تحدّث المتغير في مكانه.',
          'استيفاء النصوص (string interpolation) يضمّن التعابير داخل النص: $"Total: {total:N0} IQD". ومحددات التنسيق بعد النقطتين تتحكم في الإخراج، مثل N0 لفواصل الآلاف.',
          'النصوص الحرفية (@"C:\\data") تتجاهل رموز الهروب، والنصوص الخام ("""...""") تسهّل كتابة النصوص متعددة الأسطر وJSON.',
          'التحويل من نوع أوسع إلى أضيق يحتاج تحويلًا صريحًا (cast): ‏(int)3.9 تساوي 3 (مقتطعة). أما التحويلات الموسِّعة مثل int إلى long أو double فهي ضمنية.',
        ],
      },
      code: { lang: 'csharp', src: `int passengers = 7;
int buses = 2;
Console.WriteLine(passengers / buses);    // 3  (integer division)
Console.WriteLine(passengers % buses);    // 1  (remainder)
Console.WriteLine(passengers / 2.0);      // 3.5

decimal fare = 25000m;
string name = "Ali";
Console.WriteLine($"{name} pays {fare:N0} IQD");   // Ali pays 25,000 IQD

bool canBook = passengers > 0 && fare < 50000m;   // true
int rounded = (int)3.9;                            // 3` },
      sources: [MS('dotnet/csharp/language-reference/operators/', 'C# operators and expressions'), MS('dotnet/csharp/language-reference/tokens/interpolated', 'String interpolation')],
    },
    {
      id: 'cs1-5', minutes: 7, title: t('Console input, parsing and TryParse', 'قراءة المدخلات والتحويل و TryParse'),
      points: {
        en: [
          'Console.WriteLine prints text followed by a new line; Console.Write prints without the new line, which is handy for prompts.',
          'Console.ReadLine() returns string? — the text the user typed, or null when input has ended — so it is always text, never a number.',
          'int.Parse("12") converts text to a number but throws a FormatException for input such as "twelve" and an ArgumentNullException for null.',
          'int.TryParse(text, out int value) returns true or false instead of throwing, and puts the parsed number in value. It is the safe choice for user input.',
          'decimal.TryParse and double.TryParse work the same way; parsing is culture-sensitive, so pass CultureInfo.InvariantCulture when the format is fixed (for example, data files).',
        ],
        ar: [
          'الدالة Console.WriteLine تطبع النص متبوعًا بسطر جديد، وConsole.Write تطبع دون سطر جديد، وهذا مفيد لعبارات الطلب من المستخدم.',
          'الدالة Console.ReadLine() تُرجع string? أي النص الذي كتبه المستخدم أو null عند انتهاء المدخلات، فهي نص دائمًا وليست رقمًا.',
          'الدالة int.Parse("12") تحوّل النص إلى رقم لكنها ترمي FormatException لمدخل مثل "twelve" وArgumentNullException للقيمة null.',
          'الدالة int.TryParse(text, out int value) تُرجع true أو false بدل رمي استثناء، وتضع الرقم المحوَّل في value. وهي الخيار الآمن لمدخلات المستخدم.',
          'تعمل decimal.TryParse وdouble.TryParse بالطريقة نفسها؛ والتحويل يتأثر بالثقافة (culture)، لذا مرّر CultureInfo.InvariantCulture عندما يكون التنسيق ثابتًا (مثل ملفات البيانات).',
        ],
      },
      code: { lang: 'csharp', src: `Console.Write("How many seats? ");
string? input = Console.ReadLine();

if (int.TryParse(input, out int seats) && seats > 0)
{
    decimal total = seats * 15000m;
    Console.WriteLine($"Total: {total:N0} IQD");
}
else
{
    Console.WriteLine("Please enter a positive whole number.");
}` },
      sources: [MS('dotnet/api/system.int32.tryparse', 'Int32.TryParse'), MS('dotnet/api/system.console.readline', 'Console.ReadLine')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which type should you use to store ticket prices in Iraqi dinars?', 'أي نوع يجب استخدامه لتخزين أسعار التذاكر بالدينار العراقي؟'),
      options: ['double', 'float', 'decimal', 'char'], answer: 2,
      why: t('decimal stores base-10 fractions exactly, which is what money needs; double and float can introduce rounding errors.', 'النوع decimal يخزّن الكسور العشرية بدقة، وهذا ما تحتاجه الأموال؛ أما double وfloat فقد يسببان أخطاء تقريب.') },
    { type: 'tf', q: t('After var x = 5; you can later write x = "five"; because var makes the variable dynamically typed.', 'بعد var x = 5; يمكنك لاحقًا كتابة x = "five"; لأن var يجعل المتغير ديناميكي النوع.'), answer: false,
      why: t('var only asks the compiler to infer the type. x is an int forever, so assigning a string is a compile error.', 'الكلمة var تطلب من المترجم استنتاج النوع فقط. يبقى x من نوع int دائمًا، فإسناد نص إليه خطأ ترجمة.') },
    { type: 'fill', q: t('Complete the safe parsing of user input.', 'أكمل التحويل الآمن لمدخلات المستخدم.'),
      template: 'if (int.TryParse(input, ___ int age)) { ... }',
      options: ['out', 'ref', 'in', 'params'], answer: 0,
      why: t('TryParse returns the parsed value through an out parameter; the method assigns it.', 'تُرجع TryParse القيمة المحوَّلة عبر معامل out، والدالة هي التي تسند قيمته.') },
    { type: 'order', q: t('Order the steps to create and run your first console app.', 'رتّب خطوات إنشاء أول تطبيق طرفية وتشغيله.'),
      items: t(['Install the .NET SDK', 'dotnet new console -n Hello', 'cd Hello', 'Edit Program.cs', 'dotnet run'], ['ثبّت ‎.NET SDK', 'dotnet new console -n Hello', 'cd Hello', 'عدّل Program.cs', 'dotnet run']),
      why: t('You need the SDK first, then create the project from a template, enter its folder, write code and run it.', 'تحتاج SDK أولًا، ثم تنشئ المشروع من قالب، وتدخل مجلده، وتكتب الشيفرة، ثم تشغّله.') },
    { type: 'bug', q: t('The program should print "Average: 3.5". Which line is the bug?', 'يجب أن يطبع البرنامج "Average: 3.5". أي سطر فيه الخطأ؟'),
      lines: ['int a = 7;', 'int b = 2;', 'double avg = a / b;', 'Console.WriteLine($"Average: {avg}");'],
      answer: 2, why: t('a / b is integer division (3) and only then converted to double. Use a / (double)b or a / 2.0.', 'العملية a / b قسمة صحيحة (تساوي 3) ثم تتحول بعدها إلى double. استخدم a / (double)b أو a / 2.0.') },
    { type: 'mcq', q: t('int[] a = [1, 2]; int[] b = a; b[0] = 9; — what is a[0] now?', 'int[] a = [1, 2]; int[] b = a; b[0] = 9; — ما قيمة a[0] الآن؟'),
      options: t(['9', '1', '0', 'Compile error'], ['9', '1', '0', 'خطأ ترجمة']), answer: 0,
      why: t('Arrays are reference types: a and b refer to the same array, so the change is visible through a.', 'المصفوفات أنواع مرجعية: يشير a وb إلى المصفوفة نفسها، فيظهر التغيير عبر a.') },
    { type: 'mcq', q: t('What does Console.WriteLine(7 % 3 + 10 / 4); print?', 'ماذا يطبع Console.WriteLine(7 % 3 + 10 / 4);؟'),
      options: ['4.5', '3', '3.5', '5'], answer: 1,
      why: t('7 % 3 = 1 and 10 / 4 = 2 (integer division), so 1 + 2 = 3.', '‏7 % 3 = 1 و10 / 4 = 2 (قسمة صحيحة)، إذن 1 + 2 = 3.') },
    { type: 'tf', q: t('string is a reference type, but strings are immutable.', 'النوع string مرجعي، لكن النصوص غير قابلة للتغيير.'), answer: true,
      why: t('Methods like ToUpper() or + return new string objects; the original text never changes.', 'الدوال مثل ToUpper() والمعامل + تُرجع كائنات نصية جديدة؛ ولا يتغير النص الأصلي أبدًا.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a "Baghdad bus fare calculator" console app: ask for the passenger name, the number of seats and the destination fare, validate every input with TryParse, apply a 10% discount for 4 or more seats, and print a formatted receipt in IQD.',
      'ابنِ تطبيق طرفية "حاسبة أجرة حافلات بغداد": اطلب اسم المسافر وعدد المقاعد وأجرة الوجهة، وتحقّق من كل مدخل بـ TryParse، وطبّق خصمًا 10% عند حجز 4 مقاعد أو أكثر، واطبع إيصالًا منسّقًا بالدينار.'),
    checklist: t(['Project created with dotnet new console and runs with dotnet run', 'Money values use decimal with the m suffix', 'All numeric input uses TryParse, with a clear message for invalid values', 'A const is used for the discount rate and the seat threshold', 'Output uses string interpolation with N0 formatting', 'No integer-division mistakes in the calculations'],
      ['أُنشئ المشروع بـ dotnet new console ويعمل بـ dotnet run', 'القيم المالية من نوع decimal مع اللاحقة m', 'كل المدخلات الرقمية تستخدم TryParse مع رسالة واضحة للقيم غير الصالحة', 'استُخدم const لنسبة الخصم وحد عدد المقاعد', 'الإخراج يستخدم استيفاء النصوص مع تنسيق N0', 'لا توجد أخطاء قسمة صحيحة في الحسابات']),
    xp: 50,
  },
};

/* ============================== cs2 ============================== */
const cs2 = {
  id: 'cs2', level: 'beginner', icon: 'GitBranch',
  title: t('Control Flow & Methods', 'التحكم في التدفق والدوال'),
  desc: t('Make decisions with if, switch statements and switch expressions, repeat work with loops, and organise code into methods with ref/out/in, optional, named and params parameters, overloading and scope.',
    'اتخذ القرارات بـ if وعبارات switch وتعابير switch، وكرّر العمل بالحلقات، ونظّم الشيفرة في دوال مع معاملات ref وout وin والاختيارية والمسماة وparams، والتحميل الزائد ونطاق المتغيرات.'),
  lessons: [
    {
      id: 'cs2-1', minutes: 7, title: t('if/else, switch statements and switch expressions', 'if/else وعبارات switch وتعابير switch'),
      points: {
        en: [
          'if / else if / else runs the first branch whose condition is true. Conditions must be bool: C# does not accept if (count) for an int.',
          'The conditional operator cond ? a : b picks one of two values in a single expression.',
          'A switch statement jumps to a matching case label. Every non-empty case section must end with break, return, throw or goto — C# never silently falls through.',
          'A switch expression returns a value: seat switch { "VIP" => 25000m, "Standard" => 15000m, _ => 0m }. The discard _ matches anything left.',
          'Switch arms can use patterns such as < 12 => "child" or >= 60 => "senior"; arms are checked from top to bottom.',
          'If a switch expression is not exhaustive the compiler warns you, and an unmatched value throws a SwitchExpressionException at run time.',
        ],
        ar: [
          'الجملة if / else if / else تنفّذ أول فرع يكون شرطه true. ويجب أن تكون الشروط من نوع bool، فلغة C# لا تقبل if (count) لمتغير int.',
          'المعامل الشرطي cond ? a : b يختار إحدى قيمتين في تعبير واحد.',
          'عبارة switch تقفز إلى وسم case المطابق. ويجب أن ينتهي كل قسم case غير فارغ بـ break أو return أو throw أو goto، فلغة C# لا تسمح بالانتقال الضمني إلى الحالة التالية.',
          'تعبير switch يُرجع قيمة: seat switch { "VIP" => 25000m, "Standard" => 15000m, _ => 0m }. ورمز التجاهل _ يطابق أي قيمة متبقية.',
          'يمكن لأذرع switch استخدام الأنماط مثل < 12 => "child" أو >= 60 => "senior"؛ وتُفحص الأذرع من الأعلى إلى الأسفل.',
          'إذا لم يكن تعبير switch شاملًا يحذّرك المترجم، وأي قيمة غير مطابقة ترمي SwitchExpressionException وقت التشغيل.',
        ],
      },
      code: { lang: 'csharp', src: `int age = 9;
string seat = "VIP";

if (age < 2) Console.WriteLine("Free ticket");
else if (age < 12) Console.WriteLine("Child ticket");
else Console.WriteLine("Adult ticket");

decimal price = seat switch
{
    "VIP" => 25000m,
    "Standard" => 15000m,
    _ => throw new ArgumentException("Unknown seat type")
};

string group = age switch
{
    < 12 => "child",
    >= 60 => "senior",
    _ => "adult"
};

switch (group)
{
    case "child":
        price *= 0.5m;
        break;
    default:
        break;
}` },
      sources: [MS('dotnet/csharp/language-reference/statements/selection-statements', 'Selection statements (if, switch)'), MS('dotnet/csharp/language-reference/operators/switch-expression', 'switch expression')],
    },
    {
      id: 'cs2-2', minutes: 7, title: t('Loops: for, while, do and foreach', 'الحلقات: for و while و do و foreach'),
      points: {
        en: [
          'for (int i = 0; i < n; i++) is ideal when you know how many times to repeat; the loop variable exists only inside the loop.',
          'while checks its condition before each iteration, so the body may run zero times; do { } while (cond); checks after, so the body always runs at least once.',
          'foreach (var item in collection) walks any IEnumerable — arrays, lists, dictionaries, even strings. The iteration variable is read-only.',
          'Do not add or remove items from a List<T> while iterating it with foreach: the enumerator throws an InvalidOperationException.',
          'break leaves the loop immediately, continue skips to the next iteration, and return leaves the whole method.',
          'Watch for off-by-one errors: valid indexes go from 0 to Length - 1, so use i < arr.Length, not i <= arr.Length.',
        ],
        ar: [
          'الحلقة for (int i = 0; i < n; i++) مثالية عندما تعرف عدد مرات التكرار؛ ومتغير الحلقة موجود داخلها فقط.',
          'الحلقة while تفحص شرطها قبل كل تكرار، فقد لا يُنفَّذ جسمها أبدًا؛ أما do { } while (cond); فتفحص بعده، فيُنفَّذ الجسم مرة واحدة على الأقل.',
          'الحلقة foreach (var item in collection) تمرّ على أي IEnumerable: المصفوفات والقوائم والقواميس وحتى النصوص. ومتغير التكرار للقراءة فقط.',
          'لا تضف عناصر إلى List<T> ولا تحذفها أثناء المرور عليها بـ foreach، فالعدّاد (enumerator) يرمي InvalidOperationException.',
          'الكلمة break تخرج من الحلقة فورًا، وcontinue تنتقل إلى التكرار التالي، وreturn تخرج من الدالة كلها.',
          'احذر أخطاء الفرق بواحد (off-by-one): الفهارس الصالحة من 0 إلى Length - 1، فاستخدم i < arr.Length وليس i <= arr.Length.',
        ],
      },
      code: { lang: 'csharp', src: `string[] cities = ["Baghdad", "Basra", "Erbil", "Najaf"];

for (int i = 0; i < cities.Length; i++)
    Console.WriteLine($"{i + 1}. {cities[i]}");

foreach (var city in cities)
{
    if (city == "Erbil") continue;   // skip Erbil
    if (city == "Najaf") break;      // stop the loop
    Console.WriteLine(city);
}

string? answer;
do
{
    Console.Write("Book another seat? (y/n) ");
    answer = Console.ReadLine();
} while (answer == "y");` },
      sources: [MS('dotnet/csharp/language-reference/statements/iteration-statements', 'Iteration statements'), MS('dotnet/csharp/language-reference/statements/jump-statements', 'Jump statements')],
    },
    {
      id: 'cs2-3', minutes: 6, title: t('Methods and return values', 'الدوال والقيم المُرجعة'),
      points: {
        en: [
          'A method declaration has a return type, a name, a parameter list and a body: static decimal Total(int seats, decimal price) { ... }. Use void when nothing is returned.',
          'By convention C# method names use PascalCase (CalculateFare), and parameters and locals use camelCase (seatCount).',
          'Expression-bodied members shorten one-line methods: static decimal Total(int seats, decimal price) => seats * price;',
          'Every code path of a non-void method must return a value; otherwise the compiler reports "not all code paths return a value".',
          'Return several values with a tuple: (decimal total, int free) Summary(...) and read them with var (total, free) = Summary(...);',
          'In a top-level program you can declare local functions among the statements; in larger code, methods live inside classes.',
        ],
        ar: [
          'تعريف الدالة فيه نوع القيمة المُرجعة والاسم وقائمة المعاملات والجسم: static decimal Total(int seats, decimal price) { ... }. واستخدم void عندما لا تُرجع شيئًا.',
          'جرت العادة في C# أن تُكتب أسماء الدوال بصيغة PascalCase (مثل CalculateFare)، والمعاملات والمتغيرات المحلية بصيغة camelCase (مثل seatCount).',
          'الأعضاء ذوو جسم التعبير (expression-bodied) تختصر الدوال ذات السطر الواحد: static decimal Total(int seats, decimal price) => seats * price;',
          'كل مسار تنفيذ في دالة غير void يجب أن يُرجع قيمة، وإلا يبلّغ المترجم أن "not all code paths return a value".',
          'أرجِع عدة قيم باستخدام صف (tuple): ‏(decimal total, int free) Summary(...) واقرأها بـ var (total, free) = Summary(...);',
          'في برنامج العبارات العليا يمكنك تعريف دوال محلية (local functions) بين العبارات؛ أما في الشيفرة الأكبر فتعيش الدوال داخل الأصناف.',
        ],
      },
      code: { lang: 'csharp', src: `var (total, discount) = Quote(seats: 4, price: 15000m);
Console.WriteLine($"Total {total:N0} IQD (discount {discount:N0})");

static (decimal Total, decimal Discount) Quote(int seats, decimal price)
{
    decimal gross = seats * price;
    decimal discount = seats >= 4 ? gross * 0.10m : 0m;
    return (gross - discount, discount);
}

static bool IsWeekend(DayOfWeek day) =>
    day is DayOfWeek.Friday or DayOfWeek.Saturday;` },
      sources: [MS('dotnet/csharp/methods', 'Methods in C#'), MS('dotnet/csharp/language-reference/builtin-types/value-tuples', 'Tuple types')],
    },
    {
      id: 'cs2-4', minutes: 8, title: t('Parameters: ref, out, in, optional, named and params', 'المعاملات: ref و out و in والاختيارية والمسماة و params'),
      points: {
        en: [
          'Arguments are passed by value by default. For a reference type the reference is copied: the method can change the object it points to, but not which object the caller’s variable refers to.',
          'ref passes the variable itself; it must be definitely assigned before the call, and you write ref at both the declaration and the call site.',
          'out also passes by reference, but the method must assign it before returning and the caller does not need to initialise it (int.TryParse(s, out var n)).',
          'in passes a read-only reference, useful for large structs you want to avoid copying without letting the method modify them.',
          'Optional parameters have default values and must come after required ones; named arguments let callers write Book(seats: 2, from: "Basra") in any order.',
          'params accepts a variable number of arguments: Sum(params int[] values) can be called as Sum(1, 2, 3). Since C# 13, params also works with other collection types such as Span<T> and List<T>.',
        ],
        ar: [
          'تُمرَّر الوسائط بالقيمة افتراضيًا. وفي النوع المرجعي يُنسخ المرجع: فتستطيع الدالة تغيير الكائن الذي يشير إليه، لكن لا تستطيع تغيير الكائن الذي يشير إليه متغير المستدعي.',
          'الكلمة ref تمرّر المتغير نفسه؛ ويجب إسناد قيمة له قبل الاستدعاء، وتكتب ref في التعريف وعند الاستدعاء معًا.',
          'الكلمة out تمرّر بالمرجع أيضًا، لكن يجب على الدالة إسناد قيمة لها قبل العودة، ولا يحتاج المستدعي إلى تهيئتها (int.TryParse(s, out var n)).',
          'الكلمة in تمرّر مرجعًا للقراءة فقط، وهي مفيدة للهياكل (struct) الكبيرة التي تريد تجنب نسخها دون السماح للدالة بتعديلها.',
          'المعاملات الاختيارية لها قيم افتراضية ويجب أن تأتي بعد الإلزامية؛ والوسائط المسماة تتيح للمستدعي كتابة Book(seats: 2, from: "Basra") بأي ترتيب.',
          'الكلمة params تقبل عددًا متغيرًا من الوسائط: يمكن استدعاء Sum(params int[] values) بالشكل Sum(1, 2, 3). ومنذ C# 13 تعمل params أيضًا مع أنواع مجموعات أخرى مثل Span<T> وList<T>.',
        ],
      },
      code: { lang: 'csharp', src: `int seats = 2;
AddSeat(ref seats);                       // seats is now 3

if (TryGetFare("Basra", out decimal fare))
    Console.WriteLine(fare);

Book("Ali", seats: 2);                    // from uses its default
Book("Sara", from: "Mosul", seats: 1);    // named, any order
Console.WriteLine(Sum(10, 20, 30));       // 60

static void AddSeat(ref int count) => count++;

static bool TryGetFare(string city, out decimal fare)
{
    fare = city == "Basra" ? 20000m : 0m;   // must assign before returning
    return fare > 0;
}

static void Book(string name, int seats, string from = "Baghdad") =>
    Console.WriteLine($"{name}: {seats} seat(s) from {from}");

static int Sum(params int[] values) => values.Sum();` },
      sources: [MS('dotnet/csharp/language-reference/keywords/method-parameters', 'Method parameters'), MS('dotnet/csharp/programming-guide/classes-and-structs/named-and-optional-arguments', 'Named and optional arguments')],
    },
    {
      id: 'cs2-5', minutes: 6, title: t('Overloading and scope', 'التحميل الزائد ونطاق المتغيرات'),
      points: {
        en: [
          'Overloading means several methods share a name but have different parameter lists (number, types or order of types), e.g. Print(int) and Print(string).',
          'The return type alone cannot distinguish overloads: int Parse(string) and long Parse(string) in the same class is a compile error.',
          'The compiler picks the best overload at compile time based on the argument types; ambiguous calls are compile errors.',
          'Scope: a variable declared inside a block { } exists only in that block; the variable of a for loop exists only inside the loop.',
          'You cannot declare a local variable with the same name as another local in an enclosing scope; give it a clearer name instead.',
          'Local functions (such as the methods you write in a top-level Program.cs) cannot be overloaded; put overloads inside a class, as in the example.',
        ],
        ar: [
          'التحميل الزائد (overloading) يعني أن عدة دوال تشترك في الاسم لكن تختلف قوائم معاملاتها (العدد أو الأنواع أو ترتيب الأنواع)، مثل Print(int) وPrint(string).',
          'نوع القيمة المُرجعة وحده لا يميّز بين الدوال المحمّلة: وجود int Parse(string) وlong Parse(string) في الصنف نفسه خطأ ترجمة.',
          'يختار المترجم أفضل نسخة وقت الترجمة اعتمادًا على أنواع الوسائط؛ والاستدعاءات الملتبسة أخطاء ترجمة.',
          'النطاق (scope): المتغير المعرَّف داخل كتلة { } موجود فيها فقط؛ ومتغير حلقة for موجود داخل الحلقة فقط.',
          'لا يمكنك تعريف متغير محلي بالاسم نفسه لمتغير محلي آخر في نطاق محيط؛ أعطه اسمًا أوضح بدلًا من ذلك.',
          'الدوال المحلية (local functions) مثل الدوال التي تكتبها في Program.cs بالعبارات العليا لا يمكن تحميلها تحميلًا زائدًا؛ ضع النسخ المحمّلة داخل صنف كما في المثال.',
        ],
      },
      code: { lang: 'csharp', src: `Printer.Print(42);          // Print(int)
Printer.Print("Basra");     // Print(string)
Printer.Print(3.5);         // Print(double)

// Scope
for (int i = 0; i < 3; i++)
{
    int doubled = i * 2;    // only exists in this block
    Console.WriteLine(doubled);
}
// Console.WriteLine(i);    // error: i does not exist here

static class Printer
{
    public static void Print(int n) => Console.WriteLine($"Number: {n}");
    public static void Print(string s) => Console.WriteLine($"Text: {s}");
    public static void Print(double d) => Console.WriteLine($"Decimal number: {d}");
}` },
      sources: [MS('dotnet/csharp/methods', 'Methods in C#'), MS('dotnet/csharp/programming-guide/classes-and-structs/local-functions', 'Local functions')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What does this print? for (int i = 0; i < 5; i++) { if (i == 3) break; Console.Write(i); }', 'ماذا يطبع هذا؟ for (int i = 0; i < 5; i++) { if (i == 3) break; Console.Write(i); }'),
      options: ['0123', '012', '01234', '0124'], answer: 1,
      why: t('i = 0, 1, 2 are printed; when i is 3, break exits before printing.', 'تُطبع القيم 0 و1 و2؛ وعندما يصبح i يساوي 3 تخرج break قبل الطباعة.') },
    { type: 'mcq', q: t('What does this print? for (int i = 0; i < 5; i++) { if (i % 2 == 0) continue; Console.Write(i); }', 'ماذا يطبع هذا؟ for (int i = 0; i < 5; i++) { if (i % 2 == 0) continue; Console.Write(i); }'),
      options: ['13', '024', '135', '1234'], answer: 0,
      why: t('Even values (0, 2, 4) hit continue and are skipped; only 1 and 3 are printed.', 'القيم الزوجية (0 و2 و4) تصل إلى continue فتُتخطّى؛ وتُطبع 1 و3 فقط.') },
    { type: 'tf', q: t('The body of a do...while loop may run zero times.', 'قد لا يُنفَّذ جسم حلقة do...while أبدًا.'), answer: false,
      why: t('do...while checks its condition after the body, so the body always runs at least once.', 'الحلقة do...while تفحص الشرط بعد الجسم، فيُنفَّذ الجسم مرة واحدة على الأقل دائمًا.') },
    { type: 'fill', q: t('Complete the switch expression so every other score gets "C".', 'أكمل تعبير switch بحيث تحصل كل الدرجات الأخرى على "C".'),
      template: 'string grade = score switch { >= 90 => "A", >= 70 => "B", ___ => "C" };',
      options: ['default', 'else', '_', '*'], answer: 2,
      why: t('In a switch expression the discard pattern _ matches any remaining value; default is only for switch statements.', 'في تعبير switch يطابق نمط التجاهل _ أي قيمة متبقية؛ أما default فهي لعبارات switch فقط.') },
    { type: 'bug', q: t('Which line causes a compile error?', 'أي سطر يسبب خطأ ترجمة؟'),
      lines: ['int x = 1, y = 2;', 'Swap(x, y);', 'Console.WriteLine($"{x} {y}");', 'static void Swap(ref int a, ref int b)', '    => (a, b) = (b, a);'],
      answer: 1, why: t('ref parameters need the ref keyword at the call site too: Swap(ref x, ref y);', 'معاملات ref تحتاج الكلمة ref عند الاستدعاء أيضًا: Swap(ref x, ref y);') },
    { type: 'order', q: t('Order the parts of this method declaration.', 'رتّب أجزاء تعريف هذه الدالة.'),
      items: ['static', 'decimal', 'Fare', '(int seats, decimal price = 15000m)', '=> seats * price;'],
      why: t('Modifier, return type, name, parameter list (optional parameter last), then the body.', 'المعدِّل، ثم نوع القيمة المُرجعة، ثم الاسم، ثم قائمة المعاملات (الاختياري في الآخر)، ثم الجسم.') },
    { type: 'tf', q: t('Two methods that differ only in their return type are valid overloads.', 'دالتان تختلفان في نوع القيمة المُرجعة فقط تُعدّان تحميلًا زائدًا صالحًا.'), answer: false,
      why: t('Overloads must differ in their parameter lists; the return type is not part of the signature used for overloading.', 'يجب أن تختلف الدوال المحمّلة في قوائم المعاملات؛ ونوع القيمة المُرجعة ليس جزءًا من التوقيع المستخدم في التحميل الزائد.') },
    { type: 'mcq', q: t('Which statement about out parameters is correct?', 'أي عبارة صحيحة عن معاملات out؟'),
      options: t(['The caller must initialise the variable first', 'The method must assign it before returning', 'It makes the parameter read-only', 'It only works with reference types'],
        ['يجب على المستدعي تهيئة المتغير أولًا', 'يجب على الدالة إسناد قيمة له قبل العودة', 'يجعل المعامل للقراءة فقط', 'يعمل مع الأنواع المرجعية فقط']), answer: 1,
      why: t('out transfers a result back: the method is required to assign it; the caller may pass an uninitialised variable.', 'تنقل out نتيجة إلى المستدعي: الدالة ملزمة بإسناد قيمة لها، ويمكن للمستدعي تمرير متغير غير مهيأ.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a menu-driven "Karbala ticket office" console app: a do...while menu (book, cancel, list, exit), a switch expression for fares by city, methods with optional and named parameters, a TryGetFare method with an out parameter, and a foreach summary of all bookings.',
      'ابنِ تطبيق طرفية بقائمة خيارات "مكتب تذاكر كربلاء": قائمة do...while (حجز، إلغاء، عرض، خروج)، وتعبير switch للأجور حسب المدينة، ودوال بمعاملات اختيارية ومسماة، ودالة TryGetFare بمعامل out، وملخص لكل الحجوزات باستخدام foreach.'),
    checklist: t(['The menu loop is a do...while that exits cleanly', 'Fares come from a switch expression with a discard (_) arm', 'At least one method uses an optional parameter and is called with a named argument', 'TryGetFare returns bool and the fare through out', 'Each method does one job and has a PascalCase name', 'Invalid input never crashes the app'],
      ['حلقة القائمة من نوع do...while وتنتهي بشكل سليم', 'الأجور تأتي من تعبير switch فيه ذراع تجاهل (_)', 'دالة واحدة على الأقل فيها معامل اختياري وتُستدعى بوسيط مسمى', 'الدالة TryGetFare تُرجع bool والأجرة عبر out', 'كل دالة تؤدي مهمة واحدة واسمها بصيغة PascalCase', 'المدخلات غير الصالحة لا تُسقط التطبيق أبدًا']),
    xp: 50,
  },
};

/* ============================== cs3 ============================== */
const cs3 = {
  id: 'cs3', level: 'intermediate', icon: 'Boxes',
  title: t('Object-Oriented C#', 'البرمجة كائنية التوجه في C#'),
  desc: t('Model real things with classes, properties and constructors, control access, share behaviour with inheritance, abstract classes and interfaces, and use records and structs for data.',
    'مثّل الأشياء الحقيقية بالأصناف والخصائص والمُنشئات، وتحكّم في الوصول، وشارك السلوك بالوراثة والأصناف المجردة والواجهات، واستخدم السجلات (records) والهياكل (structs) للبيانات.'),
  lessons: [
    {
      id: 'cs3-1', minutes: 8, title: t('Classes, objects, fields and properties', 'الأصناف والكائنات والحقول والخصائص'),
      points: {
        en: [
          'A class is a blueprint and a reference type; new Trip() creates an object (an instance) on the managed heap.',
          'Fields store an object’s data and are normally private (_seatsLeft). Properties expose data through get and set accessors and can validate values.',
          'Auto-properties need no backing field: public string Driver { get; set; }. Use { get; private set; } to allow changes only inside the class.',
          'An init accessor allows a value to be set only while the object is being created (in an object initializer), making the property immutable afterwards.',
          'The required modifier (C# 11) forces callers to set a member in the object initializer: new Trip { From = "Baghdad", To = "Basra" }.',
          'In C# 14 the field keyword lets an auto-property add logic without declaring a backing field: set => field = value.Trim();',
        ],
        ar: [
          'الصنف (class) مخطط ونوع مرجعي؛ والتعبير new Trip() ينشئ كائنًا (نسخة) في الذاكرة المُدارة (heap).',
          'الحقول (fields) تخزّن بيانات الكائن وتكون خاصة عادةً (_seatsLeft). أما الخصائص (properties) فتكشف البيانات عبر الموصّلين get وset ويمكنها التحقق من القيم.',
          'الخصائص التلقائية (auto-properties) لا تحتاج حقلًا داعمًا: public string Driver { get; set; }. واستخدم { get; private set; } لتسمح بالتغيير من داخل الصنف فقط.',
          'الموصّل init يسمح بإسناد القيمة فقط أثناء إنشاء الكائن (في مُهيِّئ الكائن)، فتصبح الخاصية غير قابلة للتغيير بعد ذلك.',
          'المعدِّل required (‏C# 11) يُلزم المستدعي بإسناد العضو في مُهيِّئ الكائن: new Trip { From = "Baghdad", To = "Basra" }.',
          'في C# 14 تتيح الكلمة field إضافة منطق إلى الخاصية التلقائية دون تعريف حقل داعم: set => field = value.Trim();',
        ],
      },
      code: { lang: 'csharp', src: `var trip = new Trip { From = "Baghdad", To = "Basra", Price = 20000m };
trip.Driver = "  Hassan  ";
Console.WriteLine($"{trip.From} → {trip.To} by {trip.Driver}");   // Driver is trimmed

public class Trip
{
    private int _seatsLeft = 45;                 // field (private data)

    public required string From { get; init; }   // must be set, then read-only
    public required string To { get; init; }
    public decimal Price { get; set; }

    public string Driver
    {
        get;
        set => field = value.Trim();             // C# 14 field keyword
    } = "";

    public int SeatsLeft => _seatsLeft;          // read-only property

    public bool Reserve(int seats)
    {
        if (seats <= 0 || seats > _seatsLeft) return false;
        _seatsLeft -= seats;
        return true;
    }
}` },
      sources: [MS('dotnet/csharp/fundamentals/types/classes', 'Introduction to classes'), MS('dotnet/csharp/programming-guide/classes-and-structs/properties', 'Properties')],
    },
    {
      id: 'cs3-2', minutes: 7, title: t('Constructors and primary constructors', 'المُنشئات والمُنشئات الأساسية'),
      points: {
        en: [
          'A constructor has the same name as the class and no return type; it runs when you call new and puts the object into a valid state.',
          'If you write no constructor, the compiler supplies a public parameterless one; once you write any constructor, that default one disappears.',
          'Constructors can chain: : this(...) calls another constructor of the same class, and : base(...) calls the base class constructor.',
          'readonly fields can only be assigned in their declaration or in a constructor, which protects them from later changes.',
          'Primary constructors (C# 12) put parameters on the class itself: public class BookingService(ILogger<BookingService> logger). The parameters are in scope throughout the class — perfect for dependency injection.',
          'For classes, primary constructor parameters are not public properties; for records, positional parameters do become public init-only properties.',
        ],
        ar: [
          'المُنشئ (constructor) يحمل اسم الصنف نفسه ولا نوع إرجاع له؛ ويعمل عند استدعاء new ليضع الكائن في حالة صالحة.',
          'إذا لم تكتب مُنشئًا يوفّر المترجم مُنشئًا عامًا بلا معاملات؛ وبمجرد كتابة أي مُنشئ يختفي ذلك المُنشئ الافتراضي.',
          'يمكن سَلسَلة المُنشئات: ‎: this(...)‎ يستدعي مُنشئًا آخر في الصنف نفسه، و‎: base(...)‎ يستدعي مُنشئ الصنف الأساسي.',
          'الحقول readonly لا يمكن إسنادها إلا في تعريفها أو داخل مُنشئ، مما يحميها من التغيير لاحقًا.',
          'المُنشئات الأساسية (primary constructors) في C# 12 تضع المعاملات على الصنف نفسه: public class BookingService(ILogger<BookingService> logger). وتكون المعاملات متاحة في كامل الصنف، وهذا مثالي لحقن الاعتماديات (DI).',
          'في الأصناف لا تصبح معاملات المُنشئ الأساسي خصائص عامة؛ أما في السجلات (records) فتصبح المعاملات الموضعية خصائص عامة من نوع init.',
        ],
      },
      code: { lang: 'csharp', src: `var bus = new Bus("NJF-1234");
var vip = new Bus("BGD-777", seats: 30);
var pricing = new PricingService(taxRate: 0.05m);
Console.WriteLine(pricing.WithTax(20000m));   // 21000.00

public class Bus
{
    public readonly string Plate;
    public int Seats { get; }

    public Bus(string plate) : this(plate, 45) { }   // chaining

    public Bus(string plate, int seats)
    {
        Plate = plate;
        Seats = seats;
    }
}

// Primary constructor (C# 12): taxRate is available in every member
public class PricingService(decimal taxRate)
{
    public decimal WithTax(decimal price) => price + price * taxRate;
}` },
      sources: [MS('dotnet/csharp/programming-guide/classes-and-structs/constructors', 'Constructors'), MS('dotnet/csharp/programming-guide/classes-and-structs/instance-constructors', 'Instance constructors and primary constructors')],
    },
    {
      id: 'cs3-3', minutes: 6, title: t('Access modifiers and static members', 'معدِّلات الوصول والأعضاء الساكنة'),
      points: {
        en: [
          'public: accessible everywhere. private: only inside the same type — the default for class members. protected: the type and its derived types.',
          'internal: anywhere in the same assembly (project) — the default for top-level types. protected internal and private protected combine the rules.',
          'Encapsulation: keep fields private and expose the smallest useful public surface, so you can change internals without breaking callers.',
          'static members belong to the type rather than to any object: Math.Max(3, 7), int.Parse("5"), or a counter such as Trip.CreatedCount.',
          'A static class cannot be instantiated and contains only static members; it is the usual home for helpers and extension methods.',
          'const fields are implicitly static; a static readonly field is the choice when the value is computed at run time.',
        ],
        ar: [
          'public: متاح في كل مكان. private: داخل النوع نفسه فقط، وهو الافتراضي لأعضاء الصنف. protected: النوع والأنواع المشتقة منه.',
          'internal: في أي مكان داخل التجميعة (assembly) نفسها أي المشروع، وهو الافتراضي للأنواع العليا. أما protected internal وprivate protected فتجمعان القواعد.',
          'التغليف (encapsulation): اجعل الحقول خاصة واكشف أصغر واجهة عامة مفيدة، لتتمكن من تغيير التفاصيل الداخلية دون كسر الشيفرة المستدعية.',
          'الأعضاء الساكنة (static) تنتمي إلى النوع لا إلى كائن معيّن: Math.Max(3, 7) وint.Parse("5") أو عدّاد مثل Trip.CreatedCount.',
          'الصنف الساكن (static class) لا يمكن إنشاء نسخة منه ولا يحتوي إلا أعضاء ساكنة؛ وهو المكان المعتاد للدوال المساعدة ودوال الامتداد.',
          'الحقول const ساكنة ضمنيًا؛ أما الحقل static readonly فهو الخيار عندما تُحسب القيمة وقت التشغيل.',
        ],
      },
      code: { lang: 'csharp', src: `var t1 = new Ticket();
var t2 = new Ticket();
Console.WriteLine(Ticket.Issued);            // 2
Console.WriteLine(Fare.ForSeats(3));         // 45000

public class Ticket
{
    public static int Issued { get; private set; }   // shared by all tickets
    private readonly Guid _id = Guid.NewGuid();      // private by choice

    public Ticket() => Issued++;
    internal string Code => _id.ToString()[..8];
}

public static class Fare
{
    public const decimal SeatPrice = 15000m;
    public static decimal ForSeats(int seats) => seats * SeatPrice;
}` },
      sources: [MS('dotnet/csharp/programming-guide/classes-and-structs/access-modifiers', 'Access modifiers'), MS('dotnet/csharp/programming-guide/classes-and-structs/static-classes-and-static-class-members', 'Static classes and static class members')],
    },
    {
      id: 'cs3-4', minutes: 8, title: t('Inheritance, virtual/override and abstract classes', 'الوراثة و virtual/override والأصناف المجردة'),
      points: {
        en: [
          'class Bus : Vehicle makes Bus inherit Vehicle’s members. A C# class has exactly one base class; every type ultimately derives from System.Object.',
          'Mark a method virtual to allow derived classes to replace it with override; non-virtual methods cannot be overridden.',
          'Inside an override, base.Describe() calls the base implementation so you can extend instead of rewrite it.',
          'Polymorphism: a Vehicle variable that holds a Bus calls Bus’s override at run time — Vehicle v = new Bus(); v.Describe();',
          'An abstract class cannot be instantiated; its abstract members have no body and every concrete derived class must override them.',
          'sealed stops further inheritance (or further overriding of a member). Prefer composition when “is-a” is not truly the relationship.',
        ],
        ar: [
          'التعريف class Bus : Vehicle يجعل Bus يرث أعضاء Vehicle. للصنف في C# صنف أساسي واحد فقط، وكل نوع مشتق في النهاية من System.Object.',
          'علّم الدالة بـ virtual لتسمح للأصناف المشتقة باستبدالها بـ override؛ أما الدوال غير الافتراضية فلا يمكن تجاوزها.',
          'داخل الدالة المتجاوِزة يستدعي base.Describe() تنفيذ الصنف الأساسي، فتوسّعه بدل إعادة كتابته.',
          'تعدد الأشكال (polymorphism): متغير من نوع Vehicle يحمل كائن Bus يستدعي نسخة Bus وقت التشغيل: Vehicle v = new Bus(); v.Describe();',
          'الصنف المجرد (abstract) لا يمكن إنشاء نسخة منه؛ وأعضاؤه المجردة بلا جسم، ويجب على كل صنف مشتق ملموس تجاوزها.',
          'الكلمة sealed تمنع الوراثة لاحقًا (أو تمنع تجاوز عضو مرة أخرى). وفضّل التركيب (composition) عندما لا تكون العلاقة "هو نوع من" حقيقية.',
        ],
      },
      code: { lang: 'csharp', src: `List<Vehicle> fleet = [new Bus("BGD-1"), new Minibus("BSR-9")];
foreach (var v in fleet)
    Console.WriteLine(v.Describe());    // each type’s own override runs

public abstract class Vehicle(string plate)
{
    public string Plate { get; } = plate;
    public abstract int Capacity { get; }              // must be overridden
    public virtual string Describe() => $"{Plate}: {Capacity} seats";
}

public class Bus(string plate) : Vehicle(plate)
{
    public override int Capacity => 45;
}

public sealed class Minibus(string plate) : Vehicle(plate)
{
    public override int Capacity => 14;
    public override string Describe() => base.Describe() + " (minibus)";
}` },
      sources: [MS('dotnet/csharp/fundamentals/object-oriented/inheritance', 'Inheritance'), MS('dotnet/csharp/language-reference/keywords/abstract', 'abstract keyword')],
    },
    {
      id: 'cs3-5', minutes: 6, title: t('Interfaces', 'الواجهات (Interfaces)'),
      points: {
        en: [
          'An interface is a contract of members a type promises to provide: public interface IPaymentGateway { Task<bool> PayAsync(decimal amount); }',
          'A class can implement many interfaces but inherit from only one class. Interface names start with I by convention.',
          'Programming against interfaces lets you swap implementations (a real payment gateway vs. a fake one in tests) without changing callers.',
          'ASP.NET Core’s dependency injection is built around this idea: register IPaymentGateway with a concrete class and inject the interface.',
          'Interfaces can contain default implementations (since C# 8), but keep them small; use an abstract class when you need shared state or a lot of shared code.',
        ],
        ar: [
          'الواجهة (interface) عقد لأعضاء يتعهد النوع بتوفيرها: public interface IPaymentGateway { Task<bool> PayAsync(decimal amount); }',
          'يستطيع الصنف تنفيذ عدة واجهات لكنه يرث من صنف واحد فقط. وجرت العادة أن تبدأ أسماء الواجهات بالحرف I.',
          'البرمجة وفق الواجهات تتيح تبديل التنفيذ (بوابة دفع حقيقية مقابل بوابة وهمية في الاختبارات) دون تغيير الشيفرة المستدعية.',
          'حقن الاعتماديات في ASP.NET Core مبني على هذه الفكرة: سجّل IPaymentGateway مع صنف ملموس واحقن الواجهة.',
          'يمكن أن تحتوي الواجهات تنفيذات افتراضية (منذ C# 8)، لكن أبقِها صغيرة؛ واستخدم صنفًا مجردًا عندما تحتاج حالة مشتركة أو شيفرة مشتركة كثيرة.',
        ],
      },
      code: { lang: 'csharp', src: `IPaymentGateway gateway = new FakeGateway();
var checkout = new Checkout(gateway);
Console.WriteLine(await checkout.PayAsync(25000m));   // True

public interface IPaymentGateway
{
    Task<bool> PayAsync(decimal amount);
}

public class FakeGateway : IPaymentGateway
{
    public Task<bool> PayAsync(decimal amount) => Task.FromResult(amount > 0);
}

public class Checkout(IPaymentGateway gateway)
{
    public Task<bool> PayAsync(decimal amount) => gateway.PayAsync(amount);
}` },
      sources: [MS('dotnet/csharp/fundamentals/types/interfaces', 'Interfaces'), MS('dotnet/csharp/language-reference/keywords/interface', 'interface keyword')],
    },
    {
      id: 'cs3-6', minutes: 7, title: t('Records, with-expressions, structs vs classes', 'السجلات وتعابير with والهياكل مقابل الأصناف'),
      points: {
        en: [
          'A record is a type with value-based equality: two records with the same data are equal (==), and ToString() prints their properties. Great for DTOs and immutable data.',
          'A positional record — public record Seat(int Row, char Letter); — generates a constructor, init-only properties and a Deconstruct method.',
          'A with-expression makes a non-destructive copy: var moved = seat with { Row = 5 }; leaves the original unchanged.',
          'Classes use reference equality by default: two different objects with identical data are not == unless you override equality.',
          'A struct is a value type: it is copied on assignment and when passed to methods. Use it for small, ideally immutable values (a coordinate, a money amount).',
          'record struct combines value-type storage with record features, and readonly struct guarantees immutability.',
        ],
        ar: [
          'السجل (record) نوع بمساواة قائمة على القيمة: سجلان لهما البيانات نفسها متساويان (==)، وتطبع ToString() خصائصهما. ممتاز لكائنات نقل البيانات (DTO) والبيانات غير القابلة للتغيير.',
          'السجل الموضعي public record Seat(int Row, char Letter); يولّد مُنشئًا وخصائص من نوع init ودالة Deconstruct.',
          'تعبير with ينشئ نسخة دون إتلاف الأصل: var moved = seat with { Row = 5 }; يترك الأصل كما هو.',
          'الأصناف تستخدم المساواة المرجعية افتراضيًا: كائنان مختلفان ببيانات متطابقة ليسا متساويين (==) ما لم تتجاوز منطق المساواة.',
          'الهيكل (struct) نوع قيمي: يُنسخ عند الإسناد وعند تمريره إلى الدوال. استخدمه للقيم الصغيرة والمفضَّل أن تكون غير قابلة للتغيير (إحداثية أو مبلغ مالي).',
          'النوع record struct يجمع تخزين النوع القيمي مع ميزات السجل، والنوع readonly struct يضمن عدم القابلية للتغيير.',
        ],
      },
      code: { lang: 'csharp', src: `var a = new Seat(3, 'A');
var b = new Seat(3, 'A');
Console.WriteLine(a == b);         // True  (value equality)
Console.WriteLine(a);              // Seat { Row = 3, Letter = A }

var moved = a with { Row = 5 };    // a is unchanged
var (row, letter) = moved;         // deconstruction

var p1 = new GeoPoint(33.31, 44.36);   // Baghdad
var p2 = p1;                           // full copy (value type)

public record Seat(int Row, char Letter);
public readonly record struct GeoPoint(double Lat, double Lng);` },
      sources: [MS('dotnet/csharp/fundamentals/types/records', 'Introduction to record types'), MS('dotnet/csharp/language-reference/builtin-types/struct', 'Structure types')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('public record Seat(int Row, char Letter); — what does Console.WriteLine(new Seat(1, \'A\') == new Seat(1, \'A\')); print?', 'public record Seat(int Row, char Letter); — ماذا يطبع Console.WriteLine(new Seat(1, \'A\') == new Seat(1, \'A\'));؟'),
      options: t(['False', 'True', 'Compile error', 'It depends on GetHashCode'], ['False', 'True', 'خطأ ترجمة', 'يعتمد على GetHashCode']), answer: 1,
      why: t('Records have value-based equality, so two records with the same data are equal.', 'السجلات تستخدم المساواة القائمة على القيمة، فسجلان بالبيانات نفسها متساويان.') },
    { type: 'tf', q: t('A C# class can inherit from two base classes.', 'يمكن لصنف في C# أن يرث من صنفين أساسيين.'), answer: false,
      why: t('C# allows a single base class; use multiple interfaces for several contracts.', 'تسمح C# بصنف أساسي واحد؛ واستخدم عدة واجهات لعدة عقود.') },
    { type: 'fill', q: t('Allow derived classes to override this base-class method.', 'اسمح للأصناف المشتقة بتجاوز دالة الصنف الأساسي هذه.'),
      template: 'public ___ decimal CalculateFare() => 15000m;',
      options: ['static', 'sealed', 'virtual', 'new'], answer: 2,
      why: t('Only virtual (or abstract) members can be overridden with override in a derived class.', 'لا يمكن تجاوز العضو بـ override في الصنف المشتق إلا إذا كان virtual (أو abstract).') },
    { type: 'bug', q: t('Which line does not compile?', 'أي سطر لا يُترجَم؟'),
      lines: ['Vehicle v = new Vehicle();', 'Console.WriteLine(v.Capacity);', 'public abstract class Vehicle', '{', '    public abstract int Capacity { get; }', '}'],
      answer: 0, why: t('You cannot create an instance of an abstract class; instantiate a concrete derived class such as Bus.', 'لا يمكن إنشاء نسخة من صنف مجرد؛ أنشئ نسخة من صنف مشتق ملموس مثل Bus.') },
    { type: 'mcq', q: t('What is the default accessibility of a class member declared without a modifier?', 'ما مستوى الوصول الافتراضي لعضو صنف معرَّف دون معدِّل؟'),
      options: ['public', 'internal', 'private', 'protected'], answer: 2,
      why: t('Class members are private by default; top-level types are internal by default.', 'أعضاء الصنف خاصة (private) افتراضيًا؛ أما الأنواع العليا فهي internal افتراضيًا.') },
    { type: 'order', q: t('Bus derives from Vehicle and both have field initializers and constructors. Order what runs during new Bus().', 'الصنف Bus مشتق من Vehicle ولكليهما مُهيِّئات حقول ومُنشئات. رتّب ما يُنفَّذ أثناء new Bus().'),
      items: t(['Bus field initializers', 'Vehicle field initializers', 'Vehicle constructor body', 'Bus constructor body'], ['مُهيِّئات حقول Bus', 'مُهيِّئات حقول Vehicle', 'جسم مُنشئ Vehicle', 'جسم مُنشئ Bus']),
      why: t('In C#, the derived class’s field initializers run first, then the base constructor (its initializers, then its body), and finally the derived constructor body.', 'في C# تُنفَّذ مُهيِّئات حقول الصنف المشتق أولًا، ثم مُنشئ الصنف الأساسي (مُهيِّئاته ثم جسمه)، وأخيرًا جسم مُنشئ الصنف المشتق.') },
    { type: 'tf', q: t('var s2 = s1 with { Row = 5 }; changes the Row of s1.', 'العبارة var s2 = s1 with { Row = 5 }; تغيّر قيمة Row في s1.'), answer: false,
      why: t('with creates a new copy with the changed property; the original record is untouched.', 'تعبير with ينشئ نسخة جديدة بالخاصية المعدّلة؛ ويبقى السجل الأصلي دون تغيير.') },
    { type: 'mcq', q: t('Point is a mutable struct with a field X. After var p1 = new Point { X = 1 }; var p2 = p1; p2.X = 10; what is p1.X?', 'Point هيكل قابل للتعديل فيه حقل X. بعد var p1 = new Point { X = 1 }; var p2 = p1; p2.X = 10; ما قيمة p1.X؟'),
      options: t(['10', '0', '1', 'Compile error'], ['10', '0', '1', 'خطأ ترجمة']), answer: 2,
      why: t('Structs are value types: p2 is an independent copy, so changing it does not affect p1.', 'الهياكل أنواع قيمية: p2 نسخة مستقلة، فتغييرها لا يؤثر في p1.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Model an Iraqi intercity bus company: an abstract Vehicle with Bus and Minibus, an IBookable interface, a Passenger record, a Trip class with required/init properties and seat reservation logic, and a BookingService that uses a primary constructor. Print a fleet report and a few bookings.',
      'صمّم نموذجًا لشركة حافلات بين المحافظات العراقية: صنف مجرد Vehicle مع Bus وMinibus، وواجهة IBookable، وسجل Passenger، وصنف Trip بخصائص required/init ومنطق حجز المقاعد، وخدمة BookingService تستخدم مُنشئًا أساسيًا. اطبع تقريرًا عن الأسطول وبعض الحجوزات.'),
    checklist: t(['Fields are private; data is exposed through properties', 'Vehicle is abstract and each subclass overrides its abstract members', 'At least one interface is implemented and used through the interface type', 'Passenger is a record and a with-expression is used at least once', 'required/init prevent invalid or changing trip data', 'A primary constructor is used for a service class'],
      ['الحقول خاصة والبيانات مكشوفة عبر الخصائص', 'الصنف Vehicle مجرد وكل صنف فرعي يتجاوز أعضاءه المجردة', 'واجهة واحدة على الأقل مُنفَّذة ومستخدمة عبر نوع الواجهة', 'Passenger سجل (record) واستُخدم تعبير with مرة على الأقل', 'الكلمتان required/init تمنعان بيانات رحلة غير صالحة أو متغيرة', 'استُخدم مُنشئ أساسي لصنف خدمة']),
    xp: 50,
  },
};

/* ============================== cs4 ============================== */
const cs4 = {
  id: 'cs4', level: 'intermediate', icon: 'ListFilter',
  title: t('Collections & LINQ', 'المجموعات و LINQ'),
  desc: t('Store data in arrays, List<T>, Dictionary<TKey,TValue> and HashSet<T>, use collection expressions, pass behaviour with lambdas and delegates, and query anything with LINQ.',
    'خزّن البيانات في المصفوفات وList<T> وDictionary<TKey,TValue> وHashSet<T>، واستخدم تعابير المجموعات، ومرّر السلوك بتعابير لامدا والمفوَّضات (delegates)، واستعلم عن أي شيء بـ LINQ.'),
  lessons: [
    {
      id: 'cs4-1', minutes: 7, title: t('Arrays, List<T> and collection expressions', 'المصفوفات و List<T> وتعابير المجموعات'),
      points: {
        en: [
          'Arrays have a fixed length set at creation (new int[5]); they are zero-indexed and expose .Length. Reading index 5 of a 5-element array throws IndexOutOfRangeException.',
          'List<T> is a growable list: Add, Insert, Remove, Contains, IndexOf and the .Count property. Use it when the number of items changes.',
          'Generics (the <T>) make collections type-safe: a List<decimal> only accepts decimals, and no casting is needed when reading.',
          'Collection expressions (C# 12) create collections with square brackets: int[] a = [1, 2, 3]; List<string> cities = ["Baghdad", "Erbil"]; and [] for empty.',
          'The spread element .. copies items from another collection: int[] all = [..a, 4, 5];',
          'Index from end works on arrays and lists (a[^1] is the last item), and ranges slice arrays and strings: a[1..3] takes the items at indexes 1 and 2.',
        ],
        ar: [
          'للمصفوفات طول ثابت يُحدَّد عند إنشائها (new int[5])؛ تبدأ فهارسها من الصفر وتملك الخاصية ‎.Length. وقراءة الفهرس 5 من مصفوفة ذات 5 عناصر ترمي IndexOutOfRangeException.',
          'النوع List<T> قائمة قابلة للنمو: Add وInsert وRemove وContains وIndexOf والخاصية ‎.Count. استخدمها عندما يتغير عدد العناصر.',
          'الأنواع العامة (generics) أي <T> تجعل المجموعات آمنة الأنواع: فالقائمة List<decimal> لا تقبل إلا decimal، ولا حاجة إلى التحويل عند القراءة.',
          'تعابير المجموعات (collection expressions) في C# 12 تنشئ المجموعات بأقواس مربعة: int[] a = [1, 2, 3]; وList<string> cities = ["Baghdad", "Erbil"]; و[] للمجموعة الفارغة.',
          'عنصر النشر (spread) ‏.. ينسخ العناصر من مجموعة أخرى: int[] all = [..a, 4, 5];',
          'الفهرسة من النهاية تعمل على المصفوفات والقوائم (a[^1] آخر عنصر)، والنطاقات تقتطع المصفوفات والنصوص: a[1..3] يأخذ العنصرين في الفهرسين 1 و2.',
        ],
      },
      code: { lang: 'csharp', src: `int[] seats = [12, 7, 30];
Console.WriteLine(seats.Length);      // 3
Console.WriteLine(seats[^1]);         // 30

List<string> cities = ["Baghdad", "Basra"];
cities.Add("Erbil");
cities.Insert(0, "Mosul");
cities.Remove("Basra");
Console.WriteLine(cities.Count);      // 3
Console.WriteLine(string.Join(", ", cities));   // Mosul, Baghdad, Erbil

string[] south = ["Najaf", "Karbala"];
List<string> all = [..cities, ..south, "Kirkuk"];
string[] firstTwo = all.ToArray()[0..2];          // Mosul, Baghdad` },
      sources: [MS('dotnet/csharp/language-reference/builtin-types/arrays', 'Arrays'), MS('dotnet/csharp/language-reference/operators/collection-expressions', 'Collection expressions')],
    },
    {
      id: 'cs4-2', minutes: 7, title: t('Dictionary<TKey,TValue> and HashSet<T>', 'Dictionary<TKey,TValue> و HashSet<T>'),
      points: {
        en: [
          'Dictionary<TKey,TValue> maps unique keys to values with very fast lookups — for example city → fare.',
          'dict["Basra"] = 20000m adds the key or overwrites its value, while dict.Add("Basra", ...) throws an ArgumentException if the key already exists.',
          'Reading a missing key with the indexer throws KeyNotFoundException; use TryGetValue(key, out var value) or ContainsKey to check safely.',
          'Loop over a dictionary with foreach (var (city, fare) in fares); do not rely on the enumeration order — use SortedDictionary or OrderBy when order matters.',
          'HashSet<T> stores unique items with fast Contains; Add returns false when the item is already present. UnionWith and IntersectWith perform set operations.',
        ],
        ar: [
          'النوع Dictionary<TKey,TValue> يربط مفاتيح فريدة بقيم مع بحث سريع جدًا، مثل المدينة ← الأجرة.',
          'العبارة dict["Basra"] = 20000m تضيف المفتاح أو تستبدل قيمته، بينما dict.Add("Basra", ...) ترمي ArgumentException إذا كان المفتاح موجودًا مسبقًا.',
          'قراءة مفتاح غير موجود بالمفهرس (indexer) ترمي KeyNotFoundException؛ استخدم TryGetValue(key, out var value) أو ContainsKey للتحقق بأمان.',
          'مرّ على القاموس بـ foreach (var (city, fare) in fares)؛ ولا تعتمد على ترتيب المرور، واستخدم SortedDictionary أو OrderBy عندما يهمك الترتيب.',
          'النوع HashSet<T> يخزّن عناصر فريدة مع Contains سريعة؛ وتُرجع Add القيمة false إذا كان العنصر موجودًا. وتنفّذ UnionWith وIntersectWith عمليات المجموعات.',
        ],
      },
      code: { lang: 'csharp', src: `var fares = new Dictionary<string, decimal>
{
    ["Basra"] = 20000m,
    ["Erbil"] = 25000m,
};
fares["Najaf"] = 12000m;        // add
fares["Basra"] = 22000m;        // overwrite

if (fares.TryGetValue("Mosul", out decimal fare))
    Console.WriteLine(fare);
else
    Console.WriteLine("No trips to Mosul yet");

foreach (var (city, price) in fares)
    Console.WriteLine($"{city}: {price:N0} IQD");

var bookedSeats = new HashSet<string>();
Console.WriteLine(bookedSeats.Add("4A"));   // True
Console.WriteLine(bookedSeats.Add("4A"));   // False (already booked)` },
      sources: [MS('dotnet/api/system.collections.generic.dictionary-2', 'Dictionary<TKey,TValue>'), MS('dotnet/standard/collections/', 'Collections and data structures')],
    },
    {
      id: 'cs4-3', minutes: 7, title: t('IEnumerable<T>, lambdas and delegates', 'IEnumerable<T> وتعابير لامدا والمفوَّضات'),
      points: {
        en: [
          'IEnumerable<T> is the basic "sequence you can foreach" interface; arrays, lists, sets and dictionaries all implement it, so accept IEnumerable<T> when you only need to read.',
          'yield return builds an iterator that produces items lazily, one at a time, only when the caller asks for the next item.',
          'A delegate is a type-safe reference to a method. The built-in Func<T1, ..., TResult> returns a value (the last type argument is the return type), Action<...> returns void and Predicate<T> returns bool.',
          'Lambda expressions create delegates inline: x => x * 2, (a, b) => a + b, or a statement lambda with a body in braces.',
          'Lambdas can capture variables from the surrounding scope (closures); the captured variable is shared, not copied.',
          'Lambdas have a natural type (C# 10): var square = (int x) => x * x; is inferred as Func<int, int>.',
        ],
        ar: [
          'الواجهة IEnumerable<T> هي واجهة "التسلسل الذي يمكن المرور عليه بـ foreach"؛ وتنفّذها المصفوفات والقوائم والمجموعات والقواميس، لذا اقبل IEnumerable<T> عندما تحتاج القراءة فقط.',
          'العبارة yield return تبني مكرِّرًا (iterator) ينتج العناصر بكسل، عنصرًا تلو الآخر، فقط عندما يطلب المستدعي العنصر التالي.',
          'المفوَّض (delegate) مرجع آمن الأنواع إلى دالة. والنوع الجاهز Func<T1, ..., TResult> يُرجع قيمة (آخر وسيط نوع هو نوع الإرجاع)، وAction<...> يُرجع void، وPredicate<T> يُرجع bool.',
          'تعابير لامدا (lambda) تنشئ المفوَّضات في مكانها: x => x * 2 و(a, b) => a + b، أو لامدا بعبارات وجسم بين أقواس.',
          'يمكن لتعابير لامدا التقاط متغيرات من النطاق المحيط (closures)؛ والمتغير الملتقَط مشترك وليس نسخة.',
          'لتعابير لامدا نوع طبيعي (‏C# 10): ‏var square = (int x) => x * x; يُستنتج نوعه Func<int, int>.',
        ],
      },
      code: { lang: 'csharp', src: `Func<decimal, int, decimal> total = (price, seats) => price * seats;
Action<string> log = msg => Console.WriteLine($"[log] {msg}");
Predicate<int> isAdult = age => age >= 18;

log($"Total: {total(15000m, 3):N0}");   // [log] Total: 45,000
Console.WriteLine(isAdult(16));         // False

decimal discount = 0.1m;
Func<decimal, decimal> applyDiscount = p => p - p * discount;  // captures discount
discount = 0.2m;
Console.WriteLine(applyDiscount(10000m));   // 8000.0 (uses the current value)

foreach (var n in Countdown(3)) Console.Write(n);   // 321

static IEnumerable<int> Countdown(int from)
{
    for (int i = from; i > 0; i--)
        yield return i;
}` },
      sources: [MS('dotnet/csharp/language-reference/operators/lambda-expressions', 'Lambda expressions'), MS('dotnet/csharp/language-reference/statements/yield', 'yield statement')],
    },
    {
      id: 'cs4-4', minutes: 8, title: t('LINQ method syntax', 'صيغة الدوال في LINQ'),
      points: {
        en: [
          'LINQ (Language-Integrated Query) adds query methods to every IEnumerable<T>: Where filters, Select projects (transforms), OrderBy / OrderByDescending / ThenBy sort.',
          'Any(predicate) answers "is there at least one?", All checks every item, and Count, Sum, Average, Min and Max aggregate.',
          'First() throws InvalidOperationException when there is no matching element; FirstOrDefault() returns the default value instead (null for reference types, 0 for int). Single() requires exactly one match.',
          'GroupBy returns groups; each group has a Key and is itself a sequence, so you can count or sum it.',
          'Take and Skip page through results, Distinct removes duplicates, and ToList, ToArray and ToDictionary build concrete collections.',
          'Chain small, readable steps; Any() is clearer and can be cheaper than Count() > 0.',
        ],
        ar: [
          'تضيف LINQ (الاستعلام المدمج في اللغة) دوال استعلام لكل IEnumerable<T>: ‏Where تصفّي، وSelect تُسقِط (تحوّل)، وOrderBy / OrderByDescending / ThenBy ترتّب.',
          'الدالة Any(predicate) تجيب عن "هل يوجد عنصر واحد على الأقل؟"، وAll تفحص كل العناصر، وCount وSum وAverage وMin وMax تجمّع القيم.',
          'الدالة First() ترمي InvalidOperationException عند عدم وجود عنصر مطابق؛ أما FirstOrDefault() فتُرجع القيمة الافتراضية (null للأنواع المرجعية و0 لـ int). وSingle() تتطلب تطابقًا واحدًا بالضبط.',
          'الدالة GroupBy تُرجع مجموعات؛ لكل مجموعة مفتاح Key وهي نفسها تسلسل، فتستطيع عدّها أو جمعها.',
          'الدالتان Take وSkip للتقسيم إلى صفحات، وDistinct تحذف التكرار، وToList وToArray وToDictionary تبني مجموعات فعلية.',
          'اربط خطوات صغيرة مقروءة؛ والدالة Any() أوضح وقد تكون أرخص من Count() > 0.',
        ],
      },
      code: { lang: 'csharp', src: `List<Trip> trips =
[
    new("Baghdad", "Basra", 20000m, 12),
    new("Baghdad", "Erbil", 25000m, 0),
    new("Najaf", "Basra", 15000m, 5),
    new("Baghdad", "Najaf", 12000m, 30),
];

var cheapFromBaghdad = trips
    .Where(t => t.From == "Baghdad" && t.SeatsLeft > 0)
    .OrderBy(t => t.Price)
    .Select(t => $"{t.To} ({t.Price:N0})")
    .ToList();                                   // [Najaf (12,000), Basra (20,000)]

bool anySoldOut = trips.Any(t => t.SeatsLeft == 0);           // true
decimal avg = trips.Average(t => t.Price);                    // 18000
Trip? toMosul = trips.FirstOrDefault(t => t.To == "Mosul");   // null

foreach (var g in trips.GroupBy(t => t.To))
    Console.WriteLine($"{g.Key}: {g.Count()} trip(s)");

public record Trip(string From, string To, decimal Price, int SeatsLeft);` },
      sources: [MS('dotnet/csharp/linq/', 'Language Integrated Query (LINQ)'), MS('dotnet/csharp/linq/standard-query-operators/', 'Standard query operators')],
    },
    {
      id: 'cs4-5', minutes: 7, title: t('Deferred execution and query syntax', 'التنفيذ المؤجَّل وصيغة الاستعلام'),
      points: {
        en: [
          'Most LINQ operators that return a sequence (Where, Select, OrderBy, Take) use deferred execution: building the query does not run it.',
          'The query runs when it is enumerated — by foreach or by an immediate operator such as ToList, ToArray, Count, Sum, First or Any.',
          'Because the query runs at enumeration time, it sees changes made to the source collection after the query was defined.',
          'Enumerating the same query twice runs it twice; call ToList() once to materialise the results when you need them several times.',
          'Query syntax — from t in trips where t.Price < 20000m orderby t.Price select t.To — compiles to the same method calls; some operators (Count, Take, First) are only available as methods.',
          'Most C# codebases prefer method syntax; query syntax can read better for joins and let clauses.',
        ],
        ar: [
          'معظم معاملات LINQ التي تُرجع تسلسلًا (Where وSelect وOrderBy وTake) تستخدم التنفيذ المؤجَّل (deferred execution): بناء الاستعلام لا يشغّله.',
          'يعمل الاستعلام عند المرور عليه، بواسطة foreach أو بمعامل فوري مثل ToList وToArray وCount وSum وFirst وAny.',
          'ولأن الاستعلام يعمل وقت المرور عليه، فإنه يرى التغييرات التي حدثت على المجموعة المصدر بعد تعريف الاستعلام.',
          'المرور على الاستعلام نفسه مرتين يشغّله مرتين؛ استدعِ ToList() مرة واحدة لتثبيت النتائج عندما تحتاجها عدة مرات.',
          'صيغة الاستعلام: from t in trips where t.Price < 20000m orderby t.Price select t.To تُترجم إلى استدعاءات الدوال نفسها؛ وبعض المعاملات (Count وTake وFirst) متاحة كدوال فقط.',
          'تفضّل معظم مشاريع C# صيغة الدوال؛ وقد تكون صيغة الاستعلام أوضح مع عمليات الربط (join) وعبارات let.',
        ],
      },
      code: { lang: 'csharp', src: `List<int> prices = [20000, 12000, 25000];

var cheap = prices.Where(p => p < 21000);   // nothing runs yet
prices.Add(9000);                           // the query will see this

Console.WriteLine(cheap.Count());           // 3  (20000, 12000, 9000)

List<int> snapshot = cheap.ToList();        // runs now and stores results
prices.Add(5000);
Console.WriteLine(snapshot.Count);          // still 3

// Query syntax (same as Where + OrderBy + Select)
var sorted = from p in prices
             where p < 21000
             orderby p
             select p / 1000;               // 5, 9, 12, 20` },
      sources: [MS('dotnet/csharp/linq/get-started/introduction-to-linq-queries', 'Introduction to LINQ queries'), MS('dotnet/csharp/linq/', 'Language Integrated Query (LINQ)')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('var nums = new List<int> { 5, 1, 4 }; var q = nums.Where(n => n > 2); nums.Add(10); Console.WriteLine(q.Count()); — what is printed?', 'var nums = new List<int> { 5, 1, 4 }; var q = nums.Where(n => n > 2); nums.Add(10); Console.WriteLine(q.Count()); — ماذا يُطبع؟'),
      options: ['2', '3', '1', '4'], answer: 1,
      why: t('Where is deferred, so it runs at Count() and sees 5, 4 and 10 — three items greater than 2.', 'الدالة Where مؤجَّلة، فتعمل عند Count() وترى 5 و4 و10، أي ثلاثة عناصر أكبر من 2.') },
    { type: 'tf', q: t('fares["Najaf"] returns null when the key "Najaf" does not exist in the dictionary.', 'التعبير fares["Najaf"] يُرجع null عندما لا يوجد المفتاح "Najaf" في القاموس.'), answer: false,
      why: t('The indexer throws KeyNotFoundException for a missing key; use TryGetValue for a safe lookup.', 'المفهرس يرمي KeyNotFoundException للمفتاح غير الموجود؛ استخدم TryGetValue للبحث الآمن.') },
    { type: 'fill', q: t('Complete the delegate type for a function that adds two ints.', 'أكمل نوع المفوَّض لدالة تجمع عددين صحيحين.'),
      template: 'Func<int, int, ___> add = (a, b) => a + b;',
      options: ['void', 'bool', 'int', 'string'], answer: 2,
      why: t('In Func the last type argument is the return type; a + b is an int.', 'في Func يكون آخر وسيط نوع هو نوع الإرجاع، والناتج a + b من نوع int.') },
    { type: 'order', q: t('Order what happens with a deferred LINQ query.', 'رتّب ما يحدث مع استعلام LINQ مؤجَّل.'),
      items: t(['Define the query with Where and Select', 'Nothing has executed yet', 'foreach or ToList() enumerates the query', 'The lambdas run for each element'], ['تعريف الاستعلام بـ Where وSelect', 'لم يُنفَّذ شيء بعد', 'foreach أو ToList() يمرّ على الاستعلام', 'تعمل تعابير لامدا على كل عنصر']),
      why: t('Defining a query only describes it; the work happens when it is enumerated.', 'تعريف الاستعلام يصفه فقط؛ والعمل يحدث عند المرور عليه.') },
    { type: 'bug', q: t('Which line throws an exception at run time?', 'أي سطر يرمي استثناءً وقت التشغيل؟'),
      lines: ['var fares = new Dictionary<string, decimal>();', 'fares.Add("Basra", 20000m);', 'fares["Erbil"] = 25000m;', 'fares.Add("Basra", 22000m);', 'Console.WriteLine(fares.Count);'],
      answer: 3, why: t('Add throws ArgumentException for a key that already exists; use the indexer to overwrite.', 'الدالة Add ترمي ArgumentException لمفتاح موجود مسبقًا؛ استخدم المفهرس للاستبدال.') },
    { type: 'mcq', q: t('What does new List<int>().FirstOrDefault() return?', 'ماذا يُرجع new List<int>().FirstOrDefault()؟'),
      options: t(['It throws InvalidOperationException', 'null', '-1', '0'], ['يرمي InvalidOperationException', 'null', '-1', '0']), answer: 3,
      why: t('FirstOrDefault returns default(int), which is 0, for an empty sequence; First() would throw.', 'تُرجع FirstOrDefault القيمة default(int) أي 0 للتسلسل الفارغ؛ أما First() فترمي استثناءً.') },
    { type: 'mcq', q: t('Which LINQ operator executes the query immediately?', 'أي معامل في LINQ ينفّذ الاستعلام فورًا؟'),
      options: ['Sum', 'Where', 'Select', 'OrderBy'], answer: 0,
      why: t('Sum must read every element to produce a number, so it runs immediately; the others are deferred.', 'يجب أن تقرأ Sum كل العناصر لتنتج رقمًا، لذا تعمل فورًا؛ أما البقية فمؤجَّلة.') },
    { type: 'tf', q: t('HashSet<T>.Add returns false when the item is already in the set.', 'الدالة HashSet<T>.Add تُرجع false عندما يكون العنصر موجودًا في المجموعة.'), answer: true,
      why: t('A HashSet keeps items unique, and Add reports whether the item was actually added.', 'تحافظ HashSet على فرادة العناصر، وتخبرك Add إن كان العنصر قد أُضيف فعلًا.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a "trip analytics" console app over a List<Trip> of at least 10 Iraqi routes: show the cheapest trip per destination (GroupBy), total possible revenue (Sum), sold-out routes (Any/Where), a fare lookup with TryGetValue, and the unique set of cities with HashSet. Use collection expressions for the data.',
      'ابنِ تطبيق طرفية "تحليلات الرحلات" على List<Trip> فيها 10 مسارات عراقية على الأقل: اعرض أرخص رحلة لكل وجهة (GroupBy)، وإجمالي الإيرادات الممكنة (Sum)، والمسارات المكتملة (Any/Where)، والبحث عن الأجرة بـ TryGetValue، ومجموعة المدن الفريدة بـ HashSet. استخدم تعابير المجموعات للبيانات.'),
    checklist: t(['Trip is a record and the data uses collection expressions', 'At least five different LINQ operators are used appropriately', 'Dictionary lookups use TryGetValue, never an unchecked indexer read', 'Results that are reused are materialised once with ToList()', 'First vs FirstOrDefault is chosen deliberately with null handled', 'Output is formatted in IQD with N0'],
      ['Trip سجل (record) والبيانات تستخدم تعابير المجموعات', 'استُخدمت خمسة معاملات LINQ مختلفة على الأقل بشكل مناسب', 'البحث في القاموس يستخدم TryGetValue وليس قراءة بالمفهرس دون تحقق', 'النتائج المعاد استخدامها مُثبَّتة مرة واحدة بـ ToList()', 'اختيار First مقابل FirstOrDefault مقصود مع معالجة null', 'الإخراج منسّق بالدينار مع N0']),
    xp: 50,
  },
};

/* ============================== cs5 ============================== */
const cs5 = {
  id: 'cs5', level: 'advanced', icon: 'Sparkles',
  title: t('Modern C#', 'C# الحديثة'),
  desc: t('Handle errors with exceptions and using, write reusable generic code, eliminate null bugs with nullable reference types, use pattern matching, write async code with cancellation, and extend types with extension methods.',
    'عالج الأخطاء بالاستثناءات وusing، واكتب شيفرة عامة قابلة لإعادة الاستخدام، واقضِ على أخطاء null بالأنواع المرجعية القابلة للإلغاء، واستخدم مطابقة الأنماط، واكتب شيفرة غير متزامنة مع الإلغاء، ووسّع الأنواع بدوال الامتداد.'),
  lessons: [
    {
      id: 'cs5-1', minutes: 8, title: t('Exceptions, try/catch/finally and using', 'الاستثناءات و try/catch/finally و using'),
      points: {
        en: [
          'Exceptions signal errors the current code cannot handle; an unhandled exception stops the program (or returns a 500 in a web app).',
          'try { } catch (SpecificException ex) { } finally { } — finally always runs, whether or not an exception occurred, which makes it the place for cleanup.',
          'Order catch blocks from most specific to most general; a catch (Exception) placed before a more specific catch is a compile error.',
          'Use throw; to rethrow and keep the original stack trace (throw ex; resets it). Exception filters add conditions: catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound).',
          'Types that hold resources (files, streams, database connections) implement IDisposable. using var file = File.OpenRead(path); disposes it at the end of the scope, even if an exception is thrown; await using does the same for IAsyncDisposable.',
          'Do not use exceptions for normal control flow: prefer TryParse/TryGetValue-style APIs for expected failures and keep exceptions for exceptional situations.',
        ],
        ar: [
          'الاستثناءات (exceptions) تشير إلى أخطاء لا تستطيع الشيفرة الحالية معالجتها؛ والاستثناء غير المعالَج يوقف البرنامج (أو يُرجع 500 في تطبيق الويب).',
          'البنية try { } catch (SpecificException ex) { } finally { }: تُنفَّذ finally دائمًا سواء حدث استثناء أم لا، لذا فهي مكان التنظيف.',
          'رتّب كتل catch من الأكثر تحديدًا إلى الأعم؛ ووضع catch (Exception) قبل catch أكثر تحديدًا خطأ ترجمة.',
          'استخدم throw; لإعادة رمي الاستثناء مع الحفاظ على تتبّع المكدس الأصلي (أما throw ex; فتعيد ضبطه). ومرشحات الاستثناءات تضيف شروطًا: catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.NotFound).',
          'الأنواع التي تحجز موارد (الملفات والتدفقات واتصالات قواعد البيانات) تنفّذ IDisposable. والعبارة using var file = File.OpenRead(path); تحرّره في نهاية النطاق حتى لو رُمي استثناء؛ وawait using تفعل الشيء نفسه مع IAsyncDisposable.',
          'لا تستخدم الاستثناءات للتحكم في التدفق العادي: فضّل واجهات بأسلوب TryParse/TryGetValue للإخفاقات المتوقعة، واحتفظ بالاستثناءات للحالات الاستثنائية.',
        ],
      },
      code: { lang: 'csharp', src: `try
{
    using var reader = new StreamReader("bookings.csv");   // disposed automatically
    string? header = reader.ReadLine();
    Console.WriteLine(header);
}
catch (FileNotFoundException)
{
    Console.WriteLine("No bookings file yet.");
}
catch (IOException ex) when (ex.Message.Contains("used by another process"))
{
    Console.WriteLine("The file is locked, try again.");
}
finally
{
    Console.WriteLine("Import finished.");   // always runs
}

public class SeatUnavailableException(string seat)
    : Exception($"Seat {seat} is already booked.");` },
      sources: [MS('dotnet/csharp/fundamentals/exceptions/', 'Exceptions and exception handling'), MS('dotnet/csharp/language-reference/statements/using', 'using statement')],
    },
    {
      id: 'cs5-2', minutes: 7, title: t('Generics and constraints', 'الأنواع العامة والقيود'),
      points: {
        en: [
          'Generics let you write a class or method once and use it with many types safely: List<T>, Dictionary<TKey,TValue>, or your own Repository<T>.',
          'Type arguments are usually inferred at the call site: Max(3, 7) calls Max<int> without writing <int>.',
          'Constraints restrict what T can be: where T : class (reference type), where T : struct (non-nullable value type), where T : notnull, where T : IComparable<T>, or a base class.',
          'where T : new() allows new T(); when combined with other constraints it must come last.',
          'Generics avoid casts and boxing compared with object-based code, and mistakes are caught at compile time instead of at run time.',
        ],
        ar: [
          'الأنواع العامة (generics) تتيح كتابة صنف أو دالة مرة واحدة واستخدامها مع أنواع كثيرة بأمان: List<T> وDictionary<TKey,TValue> أو Repository<T> الخاص بك.',
          'تُستنتج وسائط النوع عادةً عند الاستدعاء: ‏Max(3, 7) تستدعي Max<int> دون كتابة <int>.',
          'القيود (constraints) تحدّ مما يمكن أن يكون عليه T: ‏where T : class (نوع مرجعي)، وwhere T : struct (نوع قيمي غير قابل لـ null)، وwhere T : notnull، وwhere T : IComparable<T>، أو صنف أساسي.',
          'القيد where T : new() يسمح بكتابة new T()؛ وعند دمجه مع قيود أخرى يجب أن يأتي في الآخر.',
          'تتجنب الأنواع العامة التحويلات والتغليف (boxing) مقارنةً بالشيفرة المبنية على object، وتُكتشف الأخطاء وقت الترجمة بدل وقت التشغيل.',
        ],
      },
      code: { lang: 'csharp', src: `Console.WriteLine(Max(3, 7));            // 7  (T inferred as int)
Console.WriteLine(Max("Basra", "Erbil"));  // Erbil

var cache = new Cache<string, decimal>();
cache.Set("Basra", 20000m);
Console.WriteLine(cache.GetOrDefault("Mosul"));   // 0

static T Max<T>(T a, T b) where T : IComparable<T> =>
    a.CompareTo(b) >= 0 ? a : b;

public class Cache<TKey, TValue> where TKey : notnull
{
    private readonly Dictionary<TKey, TValue> _items = new();
    public void Set(TKey key, TValue value) => _items[key] = value;
    public TValue? GetOrDefault(TKey key) =>
        _items.TryGetValue(key, out var v) ? v : default;
}` },
      sources: [MS('dotnet/csharp/fundamentals/types/generics', 'Generic types and methods'), MS('dotnet/csharp/programming-guide/generics/constraints-on-type-parameters', 'Constraints on type parameters')],
    },
    {
      id: 'cs5-3', minutes: 8, title: t('Nullable reference types', 'الأنواع المرجعية القابلة للإلغاء (Nullable)'),
      points: {
        en: [
          'With <Nullable>enable</Nullable> (on in new templates), string means "never null" and string? means "may be null"; the compiler tracks this flow for you.',
          'The analysis produces warnings, not run-time checks: you get a warning when you might dereference null or assign null to a non-nullable variable. Treat these warnings seriously (or as errors).',
          'Null-safe operators: ?. (call only if not null), ?? (fallback value), ??= (assign if null). C# 14 also allows null-conditional assignment such as booking?.Note = "VIP";',
          'The null-forgiving operator ! only silences the warning; it checks nothing at run time, so a wrong ! still causes a NullReferenceException.',
          'Prefer is null / is not null for checks, and validate arguments with ArgumentNullException.ThrowIfNull(arg).',
          'Nullable value types (int?, decimal?) are a different feature: they wrap a value type in Nullable<T> with HasValue and Value.',
        ],
        ar: [
          'مع <Nullable>enable</Nullable> (المفعّل في القوالب الجديدة) يعني string "ليس null أبدًا"، ويعني string? "قد يكون null"؛ ويتتبع المترجم ذلك نيابةً عنك.',
          'ينتج التحليل تحذيرات لا فحوصًا وقت التشغيل: تحصل على تحذير عندما قد تصل إلى عضو في قيمة null أو تسند null إلى متغير غير قابل للإلغاء. خذ هذه التحذيرات بجدية (أو اجعلها أخطاء).',
          'معاملات الأمان من null: ‏?. (استدعِ فقط إن لم يكن null)، و?? (قيمة بديلة)، و??= (أسند إن كان null). وتسمح C# 14 أيضًا بالإسناد الشرطي مثل booking?.Note = "VIP";',
          'معامل التسامح مع null (!) يُسكت التحذير فقط ولا يفحص شيئًا وقت التشغيل، فاستخدام ! في غير محله يسبب NullReferenceException.',
          'فضّل is null / is not null للفحص، وتحقق من الوسائط بـ ArgumentNullException.ThrowIfNull(arg).',
          'الأنواع القيمية القابلة للإلغاء (int? وdecimal?) ميزة مختلفة: تغلّف النوع القيمي في Nullable<T> مع HasValue وValue.',
        ],
      },
      code: { lang: 'csharp', src: `string? input = Console.ReadLine();         // may be null
string city = input ?? "Baghdad";           // fallback
int length = input?.Length ?? 0;            // safe member access

Passenger? p = FindPassenger("07701234567");
if (p is not null)
    Console.WriteLine(p.Name.ToUpper());    // no warning: p checked

string Greeting(Passenger passenger)
{
    ArgumentNullException.ThrowIfNull(passenger);
    return $"Welcome, {passenger.Name}";
}

Passenger? FindPassenger(string phone) =>
    phone.StartsWith("077") ? new Passenger("Zahraa", phone) : null;

public record Passenger(string Name, string Phone);` },
      sources: [MS('dotnet/csharp/nullable-references', 'Nullable reference types'), MS('dotnet/csharp/language-reference/operators/null-coalescing-operator', '?? and ??= operators')],
    },
    {
      id: 'cs5-4', minutes: 8, title: t('Pattern matching', 'مطابقة الأنماط'),
      points: {
        en: [
          'Type patterns test and cast in one step: if (vehicle is Bus bus) { ... } gives you a typed bus variable only when the test succeeds.',
          'Property patterns inspect members: trip is { To: "Erbil", Price: > 50000m } checks both properties at once.',
          'Relational patterns (<, >, <=, >=) and logical patterns (and, or, not) combine conditions: age is >= 12 and < 60, x is not null.',
          'Switch expressions plus patterns replace long if/else chains, and tuple patterns match several values: (isVip, seats) switch { (true, _) => ..., (false, > 4) => ..., _ => ... }.',
          'List patterns (C# 11) match sequences: codes is ["BGD", .., "BSR"] checks the first and last elements.',
          'The compiler checks switch arms: an arm that can never match because an earlier arm already covers it is a compile error, so put specific cases first.',
        ],
        ar: [
          'أنماط النوع تختبر وتحوّل في خطوة واحدة: if (vehicle is Bus bus) { ... } تعطيك متغير bus من النوع الصحيح فقط عند نجاح الاختبار.',
          'أنماط الخصائص تفحص الأعضاء: trip is { To: "Erbil", Price: > 50000m } يفحص الخاصيتين معًا.',
          'الأنماط العلائقية (< و> و<= و>=) والأنماط المنطقية (and وor وnot) تجمع الشروط: age is >= 12 and < 60 وx is not null.',
          'تعابير switch مع الأنماط تحل محل سلاسل if/else الطويلة، وأنماط الصفوف (tuple) تطابق عدة قيم: (isVip, seats) switch { (true, _) => ..., (false, > 4) => ..., _ => ... }.',
          'أنماط القوائم (‏C# 11) تطابق التسلسلات: codes is ["BGD", .., "BSR"] يفحص العنصرين الأول والأخير.',
          'يفحص المترجم أذرع switch: الذراع الذي لا يمكن أن يطابق أبدًا لأن ذراعًا سابقًا يغطيه خطأ ترجمة، لذا ضع الحالات المحددة أولًا.',
        ],
      },
      code: { lang: 'csharp', src: `var trip = new Trip("Baghdad", "Erbil", 60000m, IsVip: true);

string label = trip switch
{
    { IsVip: true, Price: > 50000m } => "Premium VIP",
    { IsVip: true } => "VIP",
    { Price: < 15000m } => "Budget",
    _ => "Standard"
};
Console.WriteLine(label);                      // Premium VIP

static string AgeGroup(int age) => age switch
{
    < 2 => "infant",
    >= 2 and < 12 => "child",
    >= 60 => "senior",
    _ => "adult"
};
Console.WriteLine(AgeGroup(8));                // child

string[] stops = ["BGD", "HLA", "NJF", "BSR"];
if (stops is ["BGD", .., "BSR"])
    Console.WriteLine("Baghdad to Basra route");

record Trip(string From, string To, decimal Price, bool IsVip);` },
      sources: [MS('dotnet/csharp/fundamentals/functional/pattern-matching', 'Pattern matching overview'), MS('dotnet/csharp/language-reference/operators/patterns', 'Patterns reference')],
    },
    {
      id: 'cs5-5', minutes: 9, title: t('async/await, Task and cancellation', 'async/await و Task والإلغاء'),
      points: {
        en: [
          'async/await frees the thread while waiting for I/O (HTTP calls, database queries, files). In a web server this means more requests handled with the same threads; it does not make CPU work faster.',
          'An async method returns Task, Task<T> (or ValueTask) and uses await on other tasks: async Task<decimal> GetFareAsync(string city). Name it with the Async suffix.',
          'Avoid async void except for event handlers: callers cannot await it and its exceptions cannot be caught normally.',
          'Do not block on tasks with .Result or .Wait(); it wastes threads and can deadlock. Go "async all the way" from the entry point down.',
          'Start independent operations first and await them together with Task.WhenAll to run them concurrently.',
          'Support cancellation: accept a CancellationToken (usually the last parameter), pass it to every async API you call, and expect an OperationCanceledException when it is cancelled. CancellationTokenSource can cancel after a timeout.',
        ],
        ar: [
          'تحرّر async/await الخيط (thread) أثناء انتظار عمليات الإدخال والإخراج (طلبات HTTP واستعلامات قواعد البيانات والملفات). وفي خادم الويب يعني ذلك معالجة طلبات أكثر بالخيوط نفسها؛ لكنها لا تجعل العمل الحسابي أسرع.',
          'الدالة غير المتزامنة تُرجع Task أو Task<T> (أو ValueTask) وتستخدم await مع المهام الأخرى: async Task<decimal> GetFareAsync(string city). وأضف اللاحقة Async إلى اسمها.',
          'تجنّب async void إلا في معالجات الأحداث: فلا يستطيع المستدعي انتظارها، ولا يمكن التقاط استثناءاتها بالطريقة المعتادة.',
          'لا تحجب المهام بـ ‎.Result أو ‎.Wait()؛ فهذا يهدر الخيوط وقد يسبب جمودًا (deadlock). اجعل الشيفرة "غير متزامنة من أولها إلى آخرها".',
          'ابدأ العمليات المستقلة أولًا ثم انتظرها معًا بـ Task.WhenAll لتعمل بالتزامن.',
          'ادعم الإلغاء: اقبل CancellationToken (عادةً المعامل الأخير)، ومرّره إلى كل واجهة غير متزامنة تستدعيها، وتوقّع OperationCanceledException عند الإلغاء. ويمكن لـ CancellationTokenSource الإلغاء بعد مهلة.',
        ],
      },
      code: { lang: 'csharp', src: `using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));
using var http = new HttpClient();

try
{
    // Start both requests, then await them together
    Task<string> basra = http.GetStringAsync("https://example.com/fares/basra", cts.Token);
    Task<string> erbil = http.GetStringAsync("https://example.com/fares/erbil", cts.Token);
    string[] results = await Task.WhenAll(basra, erbil);
    Console.WriteLine($"Loaded {results.Length} fare lists");
}
catch (OperationCanceledException)
{
    Console.WriteLine("Timed out after 5 seconds.");
}

static async Task<int> CountSeatsAsync(IAsyncEnumerable<int> seats, CancellationToken ct = default)
{
    int total = 0;
    await foreach (var s in seats.WithCancellation(ct))
        total += s;
    return total;
}` },
      sources: [MS('dotnet/csharp/asynchronous-programming/', 'Asynchronous programming with async and await'), MS('dotnet/standard/threading/cancellation-in-managed-threads', 'Cancellation in managed threads')],
    },
    {
      id: 'cs5-6', minutes: 6, title: t('Extension methods and extension members', 'دوال الامتداد وأعضاء الامتداد'),
      points: {
        en: [
          'Extension methods add methods to existing types — even ones you do not own, like string or IEnumerable<T> — without inheriting or modifying them.',
          'Classic syntax: a static method in a non-generic, non-nested static class whose first parameter has this: public static string ToIqd(this decimal amount).',
          'They are called like instance methods (price.ToIqd()) once their namespace is imported; LINQ itself is a set of extension methods on IEnumerable<T>.',
          'If the type already has an instance method with the same signature, the instance method wins and the extension is never called.',
          'C# 14 adds extension blocks — extension(string s) { ... } inside a static class — which also support extension properties and static extension members.',
        ],
        ar: [
          'دوال الامتداد (extension methods) تضيف دوال إلى أنواع موجودة، حتى التي لا تملكها مثل string أو IEnumerable<T>، دون وراثتها أو تعديلها.',
          'الصيغة التقليدية: دالة ساكنة داخل صنف ساكن غير عام وغير متداخل، معاملها الأول مسبوق بـ this: ‏public static string ToIqd(this decimal amount).',
          'تُستدعى كدوال النسخة (price.ToIqd()) بعد استيراد فضاء أسمائها؛ وLINQ نفسها مجموعة من دوال الامتداد على IEnumerable<T>.',
          'إذا كان للنوع دالة نسخة بالتوقيع نفسه فإن دالة النسخة تفوز ولا تُستدعى دالة الامتداد أبدًا.',
          'تضيف C# 14 كتل الامتداد (extension blocks) بالصيغة extension(string s) { ... } داخل صنف ساكن، وهي تدعم أيضًا خصائص الامتداد وأعضاء الامتداد الساكنة.',
        ],
      },
      code: { lang: 'csharp', src: `decimal fare = 25000m;
Console.WriteLine(fare.ToIqd());              // 25,000 IQD
Console.WriteLine("   ".IsBlank);             // True (C# 14 extension property)

public static class MoneyExtensions
{
    // Classic extension method
    public static string ToIqd(this decimal amount) => $"{amount:N0} IQD";
}

public static class StringExtensions
{
    // C# 14 extension block
    extension(string s)
    {
        public bool IsBlank => string.IsNullOrWhiteSpace(s);
    }
}` },
      sources: [MS('dotnet/csharp/programming-guide/classes-and-structs/extension-methods', 'Extension methods'), MS('dotnet/csharp/whats-new/csharp-14', 'What’s new in C# 14')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What is printed? try { Console.Write("A"); throw new InvalidOperationException(); } catch (InvalidOperationException) { Console.Write("B"); } finally { Console.Write("C"); }', 'ماذا يُطبع؟ try { Console.Write("A"); throw new InvalidOperationException(); } catch (InvalidOperationException) { Console.Write("B"); } finally { Console.Write("C"); }'),
      options: ['AB', 'ABC', 'AC', 'A'], answer: 1,
      why: t('A prints, the exception is caught (B), and finally always runs (C).', 'تُطبع A، ثم يُلتقط الاستثناء (B)، ثم تُنفَّذ finally دائمًا (C).') },
    { type: 'tf', q: t('The null-forgiving operator ! throws an exception if the value is null.', 'معامل التسامح مع null (!) يرمي استثناءً إذا كانت القيمة null.'), answer: false,
      why: t('! only suppresses the compiler warning; nothing is checked at run time.', 'المعامل ! يُسكت تحذير المترجم فقط؛ ولا يُفحص شيء وقت التشغيل.') },
    { type: 'fill', q: t('Turn Shout into an extension method on string.', 'حوّل Shout إلى دالة امتداد على string.'),
      template: 'public static string Shout(___ string s) => s.ToUpper() + "!";',
      options: ['this', 'ref', 'params', 'base'], answer: 0,
      why: t('The this modifier on the first parameter makes a static method an extension method.', 'المعدِّل this على المعامل الأول يجعل الدالة الساكنة دالة امتداد.') },
    { type: 'bug', q: t('Which line causes a compile error?', 'أي سطر يسبب خطأ ترجمة؟'),
      lines: ['try', '{', '    SaveBooking();', '}', 'catch (Exception ex) { Log(ex); }', 'catch (IOException ex) { Retry(); }'],
      answer: 5, why: t('catch (Exception) already catches everything, so the later, more specific IOException catch is unreachable — a compile error. Put specific catches first.', 'الكتلة catch (Exception) تلتقط كل شيء، فتصبح كتلة IOException الأكثر تحديدًا بعدها غير قابلة للوصول، وهذا خطأ ترجمة. ضع الكتل المحددة أولًا.') },
    { type: 'order', q: t('Order the steps to stop a slow request after 5 seconds.', 'رتّب خطوات إيقاف طلب بطيء بعد 5 ثوانٍ.'),
      items: t(['Create a CancellationTokenSource with a 5-second timeout', 'Pass cts.Token to FetchTripsAsync(token)', 'The timeout elapses and the token is cancelled', 'The awaited I/O call throws OperationCanceledException', 'catch (OperationCanceledException) shows "timed out"'],
        ['أنشئ CancellationTokenSource بمهلة 5 ثوانٍ', 'مرّر cts.Token إلى FetchTripsAsync(token)', 'تنقضي المهلة ويُلغى الرمز', 'يرمي استدعاء الإدخال والإخراج المنتظَر OperationCanceledException', 'الكتلة catch (OperationCanceledException) تعرض "انتهت المهلة"']),
      why: t('The token source owns the timeout, the token flows into the I/O call, and cancellation surfaces as OperationCanceledException.', 'مصدر الرمز يملك المهلة، والرمز يتدفق إلى استدعاء الإدخال والإخراج، ويظهر الإلغاء على شكل OperationCanceledException.') },
    { type: 'mcq', q: t('Which pattern matches a trip to Erbil that costs more than 50,000?', 'أي نمط يطابق رحلة إلى أربيل تكلفتها أكثر من 50,000؟'),
      options: ['trip == { To: "Erbil" } && > 50000m', 'trip is Trip("Erbil") > 50000m', 'trip is { To: "Erbil", Price: > 50000m }', 'trip switch "Erbil" > 50000m'], answer: 2,
      why: t('A property pattern with a nested relational pattern checks both members in one expression.', 'نمط الخصائص مع نمط علائقي متداخل يفحص العضوين في تعبير واحد.') },
    { type: 'tf', q: t('async void methods should be avoided except for event handlers.', 'يجب تجنّب دوال async void إلا في معالجات الأحداث.'), answer: true,
      why: t('async void cannot be awaited and its exceptions bypass the caller; return Task instead.', 'لا يمكن انتظار async void وتتجاوز استثناءاتها المستدعي؛ أرجِع Task بدلًا منها.') },
    { type: 'mcq', q: t('Which constraint lets a generic method call new T() for any class with a public parameterless constructor?', 'أي قيد يسمح لدالة عامة باستدعاء new T() لأي صنف له مُنشئ عام بلا معاملات؟'),
      options: ['where T : class', 'where T : notnull', 'where T : IComparable<T>', 'where T : new()'], answer: 3,
      why: t('The new() constraint guarantees a public parameterless constructor, so new T() compiles.', 'القيد new() يضمن وجود مُنشئ عام بلا معاملات، فتُترجَم new T().') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build an async "fare checker" console app: a FareService with GetFareAsync(city, CancellationToken) that simulates network delay, a 3-second timeout with CancellationTokenSource, concurrent lookups with Task.WhenAll, a generic Cache<TKey,TValue>, pattern-matching rules for discounts, and an extension method that formats IQD. Enable nullable and finish with zero warnings.',
      'ابنِ تطبيق طرفية غير متزامن "فاحص الأجور": خدمة FareService فيها GetFareAsync(city, CancellationToken) تحاكي تأخر الشبكة، ومهلة 3 ثوانٍ بـ CancellationTokenSource، وعمليات بحث متزامنة بـ Task.WhenAll، وذاكرة تخزين عامة Cache<TKey,TValue>، وقواعد خصم بمطابقة الأنماط، ودالة امتداد تنسّق الدينار. فعّل Nullable وأنهِ العمل دون أي تحذير.'),
    checklist: t(['No .Result, .Wait() or async void anywhere', 'CancellationToken is accepted and passed down to every async call', 'Timeouts are caught as OperationCanceledException with a friendly message', 'The generic cache uses at least one constraint', 'Discount rules use a switch expression with property/relational patterns', 'Nullable is enabled and the build has zero warnings', 'Files and other resources are released with using'],
      ['لا يوجد ‎.Result أو ‎.Wait() أو async void في أي مكان', 'يُقبل CancellationToken ويُمرَّر إلى كل استدعاء غير متزامن', 'تُلتقط المهلات كـ OperationCanceledException مع رسالة لطيفة', 'تستخدم الذاكرة العامة قيدًا واحدًا على الأقل', 'قواعد الخصم تستخدم تعبير switch مع أنماط خصائص وأنماط علائقية', 'الخيار Nullable مفعّل والبناء دون أي تحذير', 'تُحرَّر الملفات والموارد الأخرى بـ using']),
    xp: 50,
  },
};

/* ============================== cs6 ============================== */
const cs6 = {
  id: 'cs6', level: 'advanced', icon: 'Server',
  title: t('ASP.NET Core Fundamentals', 'أساسيات ASP.NET Core'),
  desc: t('Build web APIs with WebApplication and minimal APIs: routing and route groups, TypedResults, dependency injection lifetimes, the middleware pipeline, configuration and environments, logging and OpenAPI.',
    'ابنِ واجهات برمجة ويب بـ WebApplication والواجهات المصغّرة (minimal APIs): التوجيه ومجموعات المسارات وTypedResults وأعمار حقن الاعتماديات وخط معالجة الوسائط (middleware) والإعدادات والبيئات والتسجيل وOpenAPI.'),
  lessons: [
    {
      id: 'cs6-1', minutes: 8, title: t('WebApplication and minimal APIs', 'WebApplication والواجهات المصغّرة (Minimal APIs)'),
      points: {
        en: [
          'dotnet new web creates an empty ASP.NET Core app and dotnet new webapi creates an API project (minimal APIs by default). ASP.NET Core 10 ships with .NET 10.',
          'WebApplication.CreateBuilder(args) sets up configuration, logging, dependency injection and the Kestrel web server.',
          'The order in Program.cs is: register services on builder.Services → var app = builder.Build() → add middleware and map endpoints → app.Run().',
          'MapGet, MapPost, MapPut and MapDelete connect an HTTP method and a route to a handler — a lambda or a method.',
          'Handler parameters are bound automatically: route values, query string values, the JSON request body for complex types, registered services, HttpContext and a CancellationToken that fires when the client disconnects.',
          'Returned objects are serialised to JSON with System.Text.Json, using camelCase property names by default.',
        ],
        ar: [
          'الأمر dotnet new web ينشئ تطبيق ASP.NET Core فارغًا، والأمر dotnet new webapi ينشئ مشروع واجهة برمجة (بالواجهات المصغّرة افتراضيًا). ويأتي ASP.NET Core 10 مع ‎.NET 10.',
          'الدالة WebApplication.CreateBuilder(args) تهيّئ الإعدادات والتسجيل وحقن الاعتماديات وخادم الويب Kestrel.',
          'الترتيب في Program.cs هو: تسجيل الخدمات في builder.Services ← ثم var app = builder.Build() ← ثم إضافة الوسائط وربط نقاط النهاية ← ثم app.Run().',
          'الدوال MapGet وMapPost وMapPut وMapDelete تربط طريقة HTTP ومسارًا بمعالج، سواء كان تعبير لامدا أو دالة.',
          'تُربط معاملات المعالج تلقائيًا: قيم المسار، وقيم سلسلة الاستعلام، وجسم الطلب بصيغة JSON للأنواع المركبة، والخدمات المسجلة، وHttpContext، وCancellationToken يُطلَق عند انقطاع العميل.',
          'تُحوَّل الكائنات المُرجعة إلى JSON بواسطة System.Text.Json، بأسماء خصائص بصيغة camelCase افتراضيًا.',
        ],
      },
      code: { lang: 'csharp', src: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<TripStore>();

var app = builder.Build();

app.MapGet("/", () => "Bdarbi API is running");
app.MapGet("/trips", (TripStore store) => store.All());
app.MapGet("/trips/search", (string to, TripStore store) =>   // ?to=Basra
    store.All().Where(t => t.To == to));
app.MapPost("/trips", (Trip trip, TripStore store) =>            // JSON body
{
    store.Add(trip);
    return Results.Created($"/trips/{trip.Id}", trip);
});

app.Run();

public record Trip(int Id, string From, string To, decimal Price);

public class TripStore
{
    private readonly List<Trip> _trips = [new(1, "Baghdad", "Basra", 20000m)];
    public IReadOnlyList<Trip> All() => _trips;
    public void Add(Trip trip) => _trips.Add(trip);
}` },
      sources: [MS('aspnet/core/fundamentals/minimal-apis', 'Minimal APIs quick reference'), MS('aspnet/core/tutorials/min-web-api', 'Tutorial: Create a minimal API')],
    },
    {
      id: 'cs6-2', minutes: 8, title: t('Routing, route groups and TypedResults', 'التوجيه ومجموعات المسارات و TypedResults'),
      points: {
        en: [
          'Route templates contain parameters in braces: /api/trips/{id}. Constraints restrict matches: {id:int}, {code:alpha}, {page:int?} for an optional value.',
          'MapGroup("/api/trips") creates a route group: endpoints inside share the prefix and conventions such as RequireAuthorization() or WithTags("Trips").',
          'TypedResults creates strongly typed results: TypedResults.Ok(trip), NotFound(), Created(uri, trip), NoContent(), BadRequest().',
          'Declare the possible results with Results<Ok<Trip>, NotFound>; the framework then documents every response type in OpenAPI and unit tests can assert on the exact type.',
          'Results.Ok(...) returns a plain IResult (less type information), while TypedResults keeps the concrete type — prefer TypedResults in new code.',
          'Give endpoints names with .WithName("GetTrip") so you can generate links to them.',
        ],
        ar: [
          'قوالب المسارات تحتوي معاملات بين أقواس معقوصة: ‏/api/trips/{id}. والقيود تحدّ من المطابقة: ‏{id:int} و{code:alpha} و{page:int?} لقيمة اختيارية.',
          'الدالة MapGroup("/api/trips") تنشئ مجموعة مسارات: تشترك نقاط النهاية داخلها في البادئة وفي إعدادات مثل RequireAuthorization() أو WithTags("Trips").',
          'تنشئ TypedResults نتائج محددة الأنواع: ‏TypedResults.Ok(trip) وNotFound() وCreated(uri, trip) وNoContent() وBadRequest().',
          'صرّح بالنتائج الممكنة بـ Results<Ok<Trip>, NotFound>؛ فيوثّق الإطار كل نوع استجابة في OpenAPI، وتستطيع اختبارات الوحدة التحقق من النوع الدقيق.',
          'الدالة Results.Ok(...) تُرجع IResult عامًا (معلومات نوع أقل)، بينما تحتفظ TypedResults بالنوع الملموس؛ ففضّل TypedResults في الشيفرة الجديدة.',
          'سمِّ نقاط النهاية بـ ‎.WithName("GetTrip")‎ لتتمكن من توليد روابط إليها.',
        ],
      },
      code: { lang: 'csharp', src: `var trips = app.MapGroup("/api/trips").WithTags("Trips");

trips.MapGet("/{id:int}", async Task<Results<Ok<Trip>, NotFound>> (int id, ITripService service) =>
    await service.FindAsync(id) is Trip trip
        ? TypedResults.Ok(trip)
        : TypedResults.NotFound())
    .WithName("GetTrip");

trips.MapDelete("/{id:int}", async Task<Results<NoContent, NotFound>> (int id, ITripService service) =>
    await service.DeleteAsync(id)
        ? TypedResults.NoContent()
        : TypedResults.NotFound());` },
      sources: [MS('aspnet/core/fundamentals/routing', 'Routing in ASP.NET Core'), MS('aspnet/core/fundamentals/minimal-apis/responses', 'Create responses in minimal APIs')],
    },
    {
      id: 'cs6-3', minutes: 8, title: t('Dependency injection and lifetimes', 'حقن الاعتماديات وأعمار الخدمات'),
      points: {
        en: [
          'ASP.NET Core has a built-in dependency injection (DI) container: register services on builder.Services and receive them through constructors or handler parameters.',
          'Register an interface with its implementation — builder.Services.AddScoped<ITripService, TripService>(); — so callers depend on the abstraction.',
          'Singleton: one instance for the whole app lifetime (must be thread-safe). Scoped: one instance per HTTP request (DbContext is scoped). Transient: a new instance every time it is resolved.',
          'Never inject a scoped service into a singleton (a "captive dependency"); in the Development environment scope validation throws an exception to warn you.',
          'Prefer constructor injection — primary constructors keep it short — over pulling services manually from IServiceProvider (the service-locator anti-pattern).',
        ],
        ar: [
          'يتضمن ASP.NET Core حاوية حقن اعتماديات (DI) مدمجة: سجّل الخدمات في builder.Services واستقبلها عبر المُنشئات أو معاملات المعالجات.',
          'سجّل الواجهة مع تنفيذها: builder.Services.AddScoped<ITripService, TripService>(); حتى يعتمد المستدعون على التجريد.',
          'Singleton: نسخة واحدة طوال عمر التطبيق (يجب أن تكون آمنة مع تعدد الخيوط). وScoped: نسخة واحدة لكل طلب HTTP (‏DbContext من هذا النوع). وTransient: نسخة جديدة في كل مرة تُطلب فيها.',
          'لا تحقن خدمة Scoped داخل خدمة Singleton (ما يسمى "الاعتمادية الأسيرة")؛ ففي بيئة التطوير (Development) يرمي التحقق من النطاقات استثناءً لتنبيهك.',
          'فضّل الحقن عبر المُنشئ (والمُنشئات الأساسية تجعله قصيرًا) على سحب الخدمات يدويًا من IServiceProvider (النمط السيئ المسمى service locator).',
        ],
      },
      code: { lang: 'csharp', src: `builder.Services.AddSingleton(TimeProvider.System);          // stateless, thread-safe
builder.Services.AddScoped<ITripService, TripService>();     // one per request
builder.Services.AddTransient<IFareCalculator, FareCalculator>();

public interface IFareCalculator { decimal Total(int seats, decimal price); }

public class FareCalculator : IFareCalculator
{
    public decimal Total(int seats, decimal price) => seats * price;
}

// Dependencies arrive through the primary constructor
public class TripService(IFareCalculator calculator, TimeProvider clock,
                         ILogger<TripService> logger) : ITripService
{
    public decimal Quote(int seats, decimal price)
    {
        logger.LogInformation("Quote requested at {Time}", clock.GetUtcNow());
        return calculator.Total(seats, price);
    }
}` },
      sources: [MS('aspnet/core/fundamentals/dependency-injection', 'Dependency injection in ASP.NET Core'), MS('dotnet/core/extensions/dependency-injection', '.NET dependency injection')],
    },
    {
      id: 'cs6-4', minutes: 8, title: t('The middleware pipeline', 'خط معالجة الوسائط (Middleware)'),
      points: {
        en: [
          'Every request flows through a pipeline of middleware components. Each one can run code before and after calling the next component.',
          'Order matters: middleware runs in the order you add it for the request, and in reverse order for the response.',
          'A typical order is: exception handler → HSTS → HTTPS redirection → static files → routing → CORS → authentication → authorization → your custom middleware → endpoints.',
          'app.Use(async (context, next) => { ...; await next(context); ... }) adds inline middleware; app.Run(...) adds terminal middleware that never calls next.',
          'Middleware can short-circuit by not calling next — for example the static-files middleware returns a file and ends the request.',
          'Add builder.Services.AddProblemDetails() and app.UseExceptionHandler() for consistent JSON errors; the developer exception page is shown automatically only in Development.',
        ],
        ar: [
          'يمر كل طلب عبر خط معالجة من مكونات الوسائط (middleware). ويستطيع كل مكوّن تنفيذ شيفرة قبل استدعاء المكوّن التالي وبعده.',
          'الترتيب مهم: تعمل الوسائط بترتيب إضافتها عند معالجة الطلب، وبالترتيب المعاكس عند الاستجابة.',
          'الترتيب المعتاد: معالج الاستثناءات ← HSTS ← إعادة التوجيه إلى HTTPS ← الملفات الثابتة ← التوجيه ← CORS ← المصادقة ← التفويض ← وسائطك المخصصة ← نقاط النهاية.',
          'الدالة app.Use(async (context, next) => { ...; await next(context); ... }) تضيف وسيطًا مضمّنًا؛ وapp.Run(...) تضيف وسيطًا نهائيًا لا يستدعي next أبدًا.',
          'يستطيع الوسيط إنهاء المعالجة مبكرًا بعدم استدعاء next، مثل وسيط الملفات الثابتة الذي يُرجع ملفًا وينهي الطلب.',
          'أضف builder.Services.AddProblemDetails() وapp.UseExceptionHandler() للحصول على أخطاء JSON موحّدة؛ وتظهر صفحة استثناءات المطوّر تلقائيًا في بيئة Development فقط.',
        ],
      },
      code: { lang: 'csharp', src: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddProblemDetails();
var app = builder.Build();

app.UseExceptionHandler();
app.UseHttpsRedirection();

// Custom middleware: measure how long each request takes
app.Use(async (context, next) =>
{
    var start = TimeProvider.System.GetTimestamp();
    await next(context);                                  // call the rest of the pipeline
    var elapsed = TimeProvider.System.GetElapsedTime(start);
    app.Logger.LogInformation("{Method} {Path} took {Ms} ms",
        context.Request.Method, context.Request.Path, elapsed.TotalMilliseconds);
});

app.MapGet("/ping", () => "pong");
app.Run();` },
      sources: [MS('aspnet/core/fundamentals/middleware/', 'ASP.NET Core middleware'), MS('aspnet/core/fundamentals/error-handling', 'Handle errors in ASP.NET Core')],
    },
    {
      id: 'cs6-5', minutes: 9, title: t('Configuration, environments and logging', 'الإعدادات والبيئات والتسجيل'),
      points: {
        en: [
          'Configuration is layered: appsettings.json → appsettings.{Environment}.json → user secrets (Development only) → environment variables → command-line arguments. Later sources override earlier ones.',
          'Read values with builder.Configuration["Fares:Default"] or GetConnectionString("Default"), or bind a section to a class with the options pattern: builder.Services.Configure<FareOptions>(builder.Configuration.GetSection("Fares")) and inject IOptions<FareOptions>.',
          'The environment comes from ASPNETCORE_ENVIRONMENT (or DOTNET_ENVIRONMENT): Development, Staging or Production — Production is the default. Check it with app.Environment.IsDevelopment().',
          'In environment variables, use a double underscore for nested keys: Fares__Default=15000 overrides "Fares": { "Default": ... }.',
          'Inject ILogger<T> and log at the right level: Trace, Debug, Information, Warning, Error, Critical. Minimum levels are set in the "Logging:LogLevel" section.',
          'Use message templates, not string interpolation: logger.LogInformation("Booked {Seats} seats on trip {TripId}", seats, id) keeps Seats and TripId as structured, searchable fields.',
        ],
        ar: [
          'الإعدادات طبقات: appsettings.json ← appsettings.{Environment}.json ← الأسرار المحلية user secrets (في التطوير فقط) ← متغيرات البيئة ← وسائط سطر الأوامر. والمصادر اللاحقة تتغلب على السابقة.',
          'اقرأ القيم بـ builder.Configuration["Fares:Default"] أو GetConnectionString("Default")، أو اربط قسمًا بصنف بنمط الخيارات (options pattern): ‏builder.Services.Configure<FareOptions>(builder.Configuration.GetSection("Fares")) ثم احقن IOptions<FareOptions>.',
          'تأتي البيئة من ASPNETCORE_ENVIRONMENT (أو DOTNET_ENVIRONMENT): ‏Development أو Staging أو Production، والقيمة الافتراضية Production. وتفحصها بـ app.Environment.IsDevelopment().',
          'في متغيرات البيئة استخدم شرطتين سفليتين للمفاتيح المتداخلة: Fares__Default=15000 تتجاوز "Fares": { "Default": ... }.',
          'احقن ILogger<T> وسجّل بالمستوى المناسب: Trace وDebug وInformation وWarning وError وCritical. وتُضبط المستويات الدنيا في القسم "Logging:LogLevel".',
          'استخدم قوالب الرسائل لا استيفاء النصوص: logger.LogInformation("Booked {Seats} seats on trip {TripId}", seats, id) يحافظ على Seats وTripId كحقول منظّمة قابلة للبحث.',
        ],
      },
      code: { lang: 'json', src: `// appsettings.json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "ConnectionStrings": {
    "Default": "Data Source=bdarbi.db"
  },
  "Fares": {
    "Default": 15000,
    "VipMultiplier": 1.5
  }
}

// Override in production without editing files:
//   ASPNETCORE_ENVIRONMENT=Production
//   Fares__Default=17000
//   ConnectionStrings__Default="Server=db;Database=bdarbi;..."` },
      sources: [MS('aspnet/core/fundamentals/configuration/', 'Configuration in ASP.NET Core'), MS('aspnet/core/fundamentals/environments', 'Use multiple environments')],
    },
    {
      id: 'cs6-6', minutes: 6, title: t('OpenAPI documents', 'مستندات OpenAPI'),
      points: {
        en: [
          'OpenAPI is a standard JSON/YAML description of an HTTP API — paths, parameters, request and response schemas — used for documentation, testing tools and client code generation.',
          'Modern ASP.NET Core has built-in support in Microsoft.AspNetCore.OpenApi: builder.Services.AddOpenApi(); and app.MapOpenApi(); serve the document at /openapi/v1.json.',
          'ASP.NET Core 10 generates OpenAPI 3.1 documents by default.',
          'The default templates no longer include Swagger UI; if you want an interactive page, add a UI package such as Scalar or Swashbuckle’s Swagger UI and point it at the document.',
          'Enrich the document with .WithName, .WithSummary, .WithDescription and .WithTags; TypedResults add response types automatically.',
          'Map the OpenAPI endpoint only in Development (inside if (app.Environment.IsDevelopment())) if your API is not meant to be public.',
        ],
        ar: [
          'OpenAPI وصف قياسي بصيغة JSON/YAML لواجهة HTTP: المسارات والمعاملات ومخططات الطلبات والاستجابات، ويُستخدم للتوثيق وأدوات الاختبار وتوليد شيفرة العملاء.',
          'يتضمن ASP.NET Core الحديث دعمًا مدمجًا في الحزمة Microsoft.AspNetCore.OpenApi: ‏builder.Services.AddOpenApi(); وapp.MapOpenApi(); تقدّمان المستند على المسار ‎/openapi/v1.json.',
          'يولّد ASP.NET Core 10 مستندات OpenAPI 3.1 افتراضيًا.',
          'لم تعد القوالب الافتراضية تتضمن Swagger UI؛ وإذا أردت صفحة تفاعلية فأضف حزمة واجهة مثل Scalar أو Swagger UI من Swashbuckle ووجّهها إلى المستند.',
          'أثرِ المستند بـ ‎.WithName و‎.WithSummary و‎.WithDescription و‎.WithTags؛ وتضيف TypedResults أنواع الاستجابات تلقائيًا.',
          'اربط نقطة نهاية OpenAPI في بيئة التطوير فقط (داخل if (app.Environment.IsDevelopment())) إذا لم تكن واجهتك مخصصة للعامة.',
        ],
      },
      code: { lang: 'csharp', src: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();            // GET /openapi/v1.json
}

app.MapGet("/api/cities", () => TypedResults.Ok(new[] { "Baghdad", "Basra", "Erbil" }))
   .WithName("GetCities")
   .WithSummary("Lists the cities served by Bdarbi")
   .WithTags("Cities");

app.Run();` },
      sources: [MS('aspnet/core/fundamentals/openapi/overview', 'OpenAPI support in ASP.NET Core API apps'), MS('aspnet/core/fundamentals/openapi/aspnetcore-openapi', 'Generate OpenAPI documents')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which lifetime should a DbContext normally have in ASP.NET Core?', 'ما العمر الذي يجب أن يكون لـ DbContext عادةً في ASP.NET Core؟'),
      options: ['Singleton', 'Transient', 'Scoped', 'Static'], answer: 2,
      why: t('A DbContext is a unit of work per request, so it is registered as scoped (AddDbContext does this by default).', 'الكائن DbContext وحدة عمل لكل طلب، لذا يُسجَّل كـ Scoped (وهذا ما تفعله AddDbContext افتراضيًا).') },
    { type: 'tf', q: t('The order in which you add middleware in Program.cs does not matter.', 'ترتيب إضافة الوسائط في Program.cs لا يهم.'), answer: false,
      why: t('Middleware runs in the order it is added; for example authentication must run before authorization.', 'تعمل الوسائط بترتيب إضافتها؛ فمثلًا يجب أن تعمل المصادقة قبل التفويض.') },
    { type: 'fill', q: t('Only match integer ids in this route.', 'طابِق المعرّفات الصحيحة فقط في هذا المسار.'),
      template: 'app.MapGet("/trips/{id:___}", (int id) => ...);',
      options: ['number', 'int', 'digit', 'integer'], answer: 1,
      why: t('The int route constraint only matches values that parse as a 32-bit integer.', 'قيد المسار int يطابق فقط القيم التي يمكن تحويلها إلى عدد صحيح 32 بت.') },
    { type: 'order', q: t('Order the lines of a minimal Program.cs.', 'رتّب أسطر ملف Program.cs مصغّر.'),
      items: ['var builder = WebApplication.CreateBuilder(args);', 'builder.Services.AddScoped<ITripService, TripService>();', 'var app = builder.Build();', 'app.MapGet("/trips", (ITripService s) => s.All());', 'app.Run();'],
      why: t('Create the builder, register services, build the app, map endpoints, then run.', 'أنشئ الباني، وسجّل الخدمات، وابنِ التطبيق، واربط نقاط النهاية، ثم شغّل.') },
    { type: 'bug', q: t('Which line throws at startup?', 'أي سطر يرمي استثناءً عند بدء التشغيل؟'),
      lines: ['var builder = WebApplication.CreateBuilder(args);', 'var app = builder.Build();', 'builder.Services.AddSingleton<FareCalculator>();', 'app.MapGet("/fare", (FareCalculator calc) => calc.Default);', 'app.Run();'],
      answer: 2, why: t('Services must be registered before builder.Build(); afterwards the service collection is read-only.', 'يجب تسجيل الخدمات قبل builder.Build()؛ وبعدها تصبح مجموعة الخدمات للقراءة فقط.') },
    { type: 'mcq', q: t('Which environment variable overrides the ConnectionStrings:Default setting on any OS?', 'أي متغير بيئة يتجاوز الإعداد ConnectionStrings:Default على أي نظام تشغيل؟'),
      options: ['ConnectionStrings.Default', 'ConnectionStrings-Default', 'Default_ConnectionStrings', 'ConnectionStrings__Default'], answer: 3,
      why: t('A double underscore (__) is the portable separator for nested keys in environment variables.', 'الشرطتان السفليتان (__) هما الفاصل المحمول للمفاتيح المتداخلة في متغيرات البيئة.') },
    { type: 'tf', q: t('Using TypedResults lets ASP.NET Core describe the response types in OpenAPI automatically.', 'استخدام TypedResults يتيح لـ ASP.NET Core وصف أنواع الاستجابات في OpenAPI تلقائيًا.'), answer: true,
      why: t('TypedResults (and Results<T1, T2> return types) carry metadata about each possible response.', 'تحمل TypedResults (وأنواع الإرجاع Results<T1, T2>) بيانات وصفية عن كل استجابة ممكنة.') },
    { type: 'mcq', q: t('Which logging call is best practice?', 'أي استدعاء تسجيل هو الممارسة الأفضل؟'),
      options: ['logger.LogInformation($"Trip {id} booked");', 'logger.LogInformation("Trip {TripId} booked", id);', 'Console.WriteLine("Trip booked");', 'Debug.Print("Trip " + id);'], answer: 1,
      why: t('A message template keeps TripId as a structured field and avoids formatting work when the level is disabled.', 'قالب الرسالة يحافظ على TripId كحقل منظّم ويتجنب عمل التنسيق عندما يكون المستوى معطّلًا.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a minimal API for Bdarbi city trips: a /api/trips route group with list, get by id, create, update and delete, using TypedResults; an ITripService registered as scoped over a singleton in-memory store; options bound from appsettings for the default fare; request-timing middleware; and an OpenAPI document in Development.',
      'ابنِ واجهة مصغّرة لرحلات المدن في "بدربي": مجموعة مسارات /api/trips فيها العرض والجلب بالمعرّف والإنشاء والتحديث والحذف باستخدام TypedResults؛ وخدمة ITripService مسجلة كـ Scoped فوق مخزن في الذاكرة من نوع Singleton؛ وخيارات مربوطة من appsettings للأجرة الافتراضية؛ ووسيط لقياس زمن الطلبات؛ ومستند OpenAPI في بيئة التطوير.'),
    checklist: t(['All endpoints live in a MapGroup with route constraints such as {id:int}', 'Handlers return TypedResults with Results<...> union types', 'Lifetimes are chosen deliberately (no scoped service inside a singleton)', 'Configuration uses the options pattern, overridable by environment variables', 'Custom middleware logs method, path and duration with message templates', 'OpenAPI is available at /openapi/v1.json in Development', 'POST returns 201 Created with a Location header'],
      ['كل نقاط النهاية داخل MapGroup مع قيود مسارات مثل {id:int}', 'المعالجات تُرجع TypedResults مع أنواع اتحاد Results<...>', 'أعمار الخدمات مختارة بعناية (لا خدمة Scoped داخل Singleton)', 'الإعدادات تستخدم نمط الخيارات وقابلة للتجاوز بمتغيرات البيئة', 'الوسيط المخصص يسجّل الطريقة والمسار والمدة بقوالب الرسائل', 'OpenAPI متاح على ‎/openapi/v1.json في بيئة التطوير', 'الطلب POST يُرجع 201 Created مع ترويسة Location']),
    xp: 50,
  },
};

/* ============================== cs7 ============================== */
const cs7 = {
  id: 'cs7', level: 'pro', icon: 'Database',
  title: t('Web APIs & EF Core', 'واجهات الويب و EF Core'),
  desc: t('Design real HTTP APIs: controllers vs minimal APIs, DTOs and model binding, validation with problem details, correct status codes, and data access with Entity Framework Core — DbContext, migrations, CRUD, tracking and relationships.',
    'صمّم واجهات HTTP حقيقية: المتحكمات (controllers) مقابل الواجهات المصغّرة، وكائنات نقل البيانات (DTO) وربط النماذج، والتحقق مع تفاصيل المشكلة (problem details)، ورموز الحالة الصحيحة، والوصول إلى البيانات بـ Entity Framework Core: ‏DbContext والترحيلات وعمليات CRUD والتتبع والعلاقات.'),
  lessons: [
    {
      id: 'cs7-1', minutes: 7, title: t('Controllers vs minimal APIs', 'المتحكمات مقابل الواجهات المصغّرة'),
      points: {
        en: [
          'ASP.NET Core supports two first-class styles for APIs. Minimal APIs use lambdas and route groups with little ceremony; controllers are classes deriving from ControllerBase with attribute routing, filters and conventions.',
          'dotnet new webapi creates a minimal API project; add --use-controllers to get controllers. Many existing and large codebases use controllers, so you should be able to read both.',
          'Controllers need builder.Services.AddControllers() and app.MapControllers().',
          '[ApiController] enables API behaviours: attribute routing is required, binding sources are inferred, and invalid models automatically return 400 with validation problem details.',
          'Routes come from attributes: [Route("api/[controller]")] on the class and [HttpGet("{id:int}")] on actions. Return ActionResult<T> to allow either a value or a status result.',
          'Helpers such as Ok(), NotFound(), NoContent() and CreatedAtAction(nameof(GetById), new { id }, dto) build the responses.',
        ],
        ar: [
          'يدعم ASP.NET Core أسلوبين رئيسيين للواجهات. الواجهات المصغّرة تستخدم تعابير لامدا ومجموعات المسارات بقليل من التكلّف؛ والمتحكمات أصناف مشتقة من ControllerBase مع التوجيه بالسمات (attributes) والمرشحات والأعراف.',
          'الأمر dotnet new webapi ينشئ مشروعًا بالواجهات المصغّرة؛ وأضف ‎--use-controllers للحصول على المتحكمات. كثير من المشاريع القائمة والكبيرة تستخدم المتحكمات، لذا يجب أن تقرأ الأسلوبين.',
          'تحتاج المتحكمات إلى builder.Services.AddControllers() وapp.MapControllers().',
          'السمة [ApiController] تفعّل سلوكيات الواجهات: يصبح التوجيه بالسمات إلزاميًا، وتُستنتج مصادر الربط، وتُرجع النماذج غير الصالحة تلقائيًا 400 مع تفاصيل مشكلة التحقق.',
          'تأتي المسارات من السمات: [Route("api/[controller]")] على الصنف و[HttpGet("{id:int}")] على الإجراءات. وأرجِع ActionResult<T> لتسمح بقيمة أو بنتيجة حالة.',
          'الدوال المساعدة مثل Ok() وNotFound() وNoContent() وCreatedAtAction(nameof(GetById), new { id }, dto) تبني الاستجابات.',
        ],
      },
      code: { lang: 'csharp', src: `[ApiController]
[Route("api/[controller]")]                 // → /api/trips
public class TripsController(ITripService trips) : ControllerBase
{
    [HttpGet("{id:int}")]
    public async Task<ActionResult<TripDto>> GetById(int id, CancellationToken ct)
    {
        var trip = await trips.FindAsync(id, ct);
        return trip is null ? NotFound() : Ok(trip);
    }

    [HttpPost]
    public async Task<ActionResult<TripDto>> Create(CreateTripRequest request, CancellationToken ct)
    {
        TripDto created = await trips.CreateAsync(request, ct);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }
}` },
      sources: [MS('aspnet/core/fundamentals/apis', 'APIs overview (minimal APIs vs controllers)'), MS('aspnet/core/web-api/', 'Create web APIs with ASP.NET Core')],
    },
    {
      id: 'cs7-2', minutes: 8, title: t('DTOs, model binding and validation', 'كائنات نقل البيانات وربط النماذج والتحقق'),
      points: {
        en: [
          'DTOs (data transfer objects) define the exact shape of data on the wire. Do not expose EF entities directly: it leaks internal fields, allows over-posting and can create reference cycles in JSON.',
          'Model binding fills parameters from the route, query string, headers, JSON body or form; [FromRoute], [FromQuery], [FromHeader], [FromBody] and [FromServices] make the source explicit.',
          'Data annotations declare rules on DTO properties: [Required], [Range(1, 6)], [StringLength(80)], [EmailAddress], [RegularExpression(...)].',
          'Controllers with [ApiController] validate automatically and return 400 Bad Request. ASP.NET Core 10 adds built-in validation for minimal APIs: call builder.Services.AddValidation() and annotated parameters and DTOs are checked automatically.',
          'Problem Details (RFC 9457, which replaced RFC 7807) is the standard JSON error shape — type, title, status, detail, plus an errors dictionary for validation. Enable it with builder.Services.AddProblemDetails().',
        ],
        ar: [
          'كائنات نقل البيانات (DTO) تحدد شكل البيانات المنقولة بدقة. لا تكشف كيانات EF مباشرةً: فهذا يسرّب حقولًا داخلية، ويسمح بالإرسال الزائد (over-posting)، وقد ينشئ مراجع دائرية في JSON.',
          'ربط النماذج (model binding) يملأ المعاملات من المسار أو سلسلة الاستعلام أو الترويسات أو جسم JSON أو النموذج؛ والسمات [FromRoute] و[FromQuery] و[FromHeader] و[FromBody] و[FromServices] تجعل المصدر صريحًا.',
          'سمات البيانات (data annotations) تصرّح بالقواعد على خصائص DTO: ‏[Required] و[Range(1, 6)] و[StringLength(80)] و[EmailAddress] و[RegularExpression(...)].',
          'المتحكمات التي عليها [ApiController] تتحقق تلقائيًا وتُرجع 400 Bad Request. ويضيف ASP.NET Core 10 تحققًا مدمجًا للواجهات المصغّرة: استدعِ builder.Services.AddValidation() فتُفحص المعاملات وكائنات DTO الموسومة تلقائيًا.',
          'تفاصيل المشكلة Problem Details (المعيار RFC 9457 الذي حلّ محل RFC 7807) هي الشكل القياسي لأخطاء JSON: type وtitle وstatus وdetail، مع قاموس errors لأخطاء التحقق. فعّلها بـ builder.Services.AddProblemDetails().',
        ],
      },
      code: { lang: 'csharp', src: `using System.ComponentModel.DataAnnotations;

public record CreateBookingRequest
{
    [Range(1, int.MaxValue)]
    public int TripId { get; init; }

    [Range(1, 6, ErrorMessage = "You can book 1 to 6 seats.")]
    public int Seats { get; init; }

    [Required, StringLength(80)]
    public string PassengerName { get; init; } = "";

    [Required, RegularExpression(@"^07\\d{9}$", ErrorMessage = "Use an Iraqi mobile number like 07701234567.")]
    public string Phone { get; init; } = "";
}

public record BookingDto(int Id, int TripId, int Seats, string PassengerName);

// Example 400 response (application/problem+json):
// { "title": "One or more validation errors occurred.", "status": 400,
//   "errors": { "Seats": ["You can book 1 to 6 seats."] } }` },
      sources: [MS('aspnet/core/mvc/models/validation', 'Model validation in ASP.NET Core'), MS('aspnet/core/mvc/models/model-binding', 'Model binding in ASP.NET Core')],
    },
    {
      id: 'cs7-3', minutes: 6, title: t('HTTP methods and status codes', 'طرق HTTP ورموز الحالة'),
      points: {
        en: [
          'Use HTTP methods by meaning: GET reads (safe, idempotent), POST creates, PUT replaces (idempotent), PATCH updates part of a resource, DELETE removes.',
          '200 OK returns data; 201 Created is for a new resource and should include a Location header; 204 No Content signals success with no body (common for PUT and DELETE).',
          '400 Bad Request means invalid input; 404 Not Found means the resource does not exist; 409 Conflict fits a business clash such as a seat that is already booked.',
          '401 Unauthorized means "not authenticated" (no or invalid credentials); 403 Forbidden means "authenticated, but not allowed".',
          '500 Internal Server Error is for unhandled failures — return a generic problem details body and never leak stack traces in production.',
        ],
        ar: [
          'استخدم طرق HTTP بحسب معناها: GET للقراءة (آمنة ومتساوية الأثر idempotent)، وPOST للإنشاء، وPUT للاستبدال (متساوية الأثر)، وPATCH لتحديث جزء من المورد، وDELETE للحذف.',
          '‏200 OK يُرجع البيانات؛ و201 Created لمورد جديد ويجب أن يتضمن ترويسة Location؛ و204 No Content يدل على النجاح دون جسم (شائع مع PUT وDELETE).',
          '‏400 Bad Request يعني مدخلات غير صالحة؛ و404 Not Found يعني أن المورد غير موجود؛ و409 Conflict يناسب تعارضًا في منطق العمل مثل مقعد محجوز مسبقًا.',
          '‏401 Unauthorized يعني "غير مُصادَق" (لا توجد بيانات اعتماد أو أنها غير صالحة)؛ و403 Forbidden يعني "مُصادَق لكن غير مسموح له".',
          '‏500 Internal Server Error للإخفاقات غير المعالجة؛ أرجِع جسم تفاصيل مشكلة عامًا ولا تكشف تتبّع المكدس أبدًا في الإنتاج.',
        ],
      },
      code: { lang: 'csharp', src: `bookings.MapPost("/", async Task<Results<Created<BookingDto>, NotFound, Conflict<string>>> (
    CreateBookingRequest req, IBookingService service, CancellationToken ct) =>
{
    BookingResult result = await service.BookAsync(req, ct);
    return result switch
    {
        BookingResult.Success s => TypedResults.Created($"/api/bookings/{s.Booking.Id}", s.Booking),
        BookingResult.TripNotFound => TypedResults.NotFound(),
        BookingResult.SeatsTaken => TypedResults.Conflict("Those seats are already booked."),
        _ => throw new InvalidOperationException("Unknown booking result")
    };
});` },
      sources: [MS('aspnet/core/fundamentals/minimal-apis/responses', 'Create responses in minimal APIs'), MS('aspnet/core/web-api/action-return-types', 'Controller action return types')],
    },
    {
      id: 'cs7-4', minutes: 9, title: t('EF Core: DbContext, DbSet and migrations', 'EF Core: ‏DbContext و DbSet والترحيلات'),
      points: {
        en: [
          'Entity Framework Core is Microsoft’s ORM: it maps C# classes (entities) to database tables and translates LINQ queries into SQL.',
          'Install a database provider package, for example Microsoft.EntityFrameworkCore.Sqlite, Microsoft.EntityFrameworkCore.SqlServer or Npgsql.EntityFrameworkCore.PostgreSQL.',
          'A DbContext represents a session with the database; each DbSet<T> property represents a table you can query and save to.',
          'Register it with builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlite(connectionString)); it gets a scoped lifetime (one per request).',
          'Conventions do a lot: a property named Id or <Type>Id becomes the primary key, and string, int and decimal map to suitable column types. Configure the rest in OnModelCreating or with attributes.',
          'Migrations evolve the schema: install the tool (dotnet tool install --global dotnet-ef), add Microsoft.EntityFrameworkCore.Design, then run dotnet ef migrations add InitialCreate and dotnet ef database update.',
        ],
        ar: [
          '‏Entity Framework Core هو أداة الربط الكائني العلائقي (ORM) من Microsoft: يربط أصناف C# (الكيانات) بجداول قاعدة البيانات ويترجم استعلامات LINQ إلى SQL.',
          'ثبّت حزمة مزوّد قاعدة البيانات، مثل Microsoft.EntityFrameworkCore.Sqlite أو Microsoft.EntityFrameworkCore.SqlServer أو Npgsql.EntityFrameworkCore.PostgreSQL.',
          'الصنف DbContext يمثل جلسة مع قاعدة البيانات؛ وكل خاصية DbSet<T> تمثل جدولًا يمكنك الاستعلام منه والحفظ فيه.',
          'سجّله بـ builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlite(connectionString))؛ فيحصل على عمر Scoped (نسخة لكل طلب).',
          'الأعراف (conventions) تقوم بالكثير: الخاصية المسماة Id أو <Type>Id تصبح المفتاح الأساسي، وتُربط string وint وdecimal بأنواع أعمدة مناسبة. واضبط الباقي في OnModelCreating أو بالسمات.',
          'الترحيلات (migrations) تطوّر المخطط: ثبّت الأداة (dotnet tool install --global dotnet-ef)، وأضف الحزمة Microsoft.EntityFrameworkCore.Design، ثم نفّذ dotnet ef migrations add InitialCreate وdotnet ef database update.',
        ],
      },
      code: { lang: 'csharp', src: `// Program.cs
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Default")));

// Data/AppDbContext.cs
public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Trip> Trips => Set<Trip>();
    public DbSet<Booking> Bookings => Set<Booking>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Trip>().Property(t => t.Price).HasPrecision(12, 2);
        modelBuilder.Entity<Trip>().HasIndex(t => new { t.From, t.To, t.DepartsAt });
    }
}

// Terminal:
//   dotnet ef migrations add InitialCreate
//   dotnet ef database update` },
      sources: [MS('ef/core/', 'Entity Framework Core overview'), MS('ef/core/managing-schemas/migrations/', 'Migrations overview')],
    },
    {
      id: 'cs7-5', minutes: 9, title: t('CRUD, LINQ to Entities, tracking and relationships', 'عمليات CRUD و LINQ to Entities والتتبع والعلاقات'),
      points: {
        en: [
          'Create: db.Trips.Add(trip); await db.SaveChangesAsync(); — nothing is written until SaveChanges runs, and all pending changes are saved in one transaction.',
          'Read: LINQ on a DbSet is translated to SQL and executed by ToListAsync, FirstOrDefaultAsync, CountAsync and similar; FindAsync(id) looks up by primary key.',
          'Change tracking: entities you load are tracked, so changing a property and calling SaveChangesAsync generates an UPDATE. For read-only queries use AsNoTracking() — it is faster and uses less memory.',
          'Delete with Remove + SaveChangesAsync, or use ExecuteUpdateAsync / ExecuteDeleteAsync for set-based updates and deletes without loading entities.',
          'Relationships use navigation properties (Trip.Bookings, Booking.Trip) and a foreign key (Booking.TripId). Load related data with Include (eager loading); lazy loading is off by default.',
          'Project to DTOs with Select so EF fetches only the columns you need, and the entity never leaves your data layer.',
        ],
        ar: [
          'الإنشاء: db.Trips.Add(trip); await db.SaveChangesAsync(); ولا يُكتب شيء قبل تنفيذ SaveChanges، وتُحفظ كل التغييرات المعلّقة في معاملة (transaction) واحدة.',
          'القراءة: استعلام LINQ على DbSet يُترجم إلى SQL ويُنفَّذ بـ ToListAsync وFirstOrDefaultAsync وCountAsync وما شابهها؛ وFindAsync(id) تبحث بالمفتاح الأساسي.',
          'تتبع التغييرات: الكيانات التي تحمّلها متتبَّعة، فتغيير خاصية ثم استدعاء SaveChangesAsync يولّد أمر UPDATE. وللاستعلامات للقراءة فقط استخدم AsNoTracking()، فهي أسرع وتستهلك ذاكرة أقل.',
          'الحذف بـ Remove ثم SaveChangesAsync، أو استخدم ExecuteUpdateAsync / ExecuteDeleteAsync للتحديث والحذف الجماعي دون تحميل الكيانات.',
          'العلاقات تستخدم خصائص التنقل (Trip.Bookings وBooking.Trip) ومفتاحًا أجنبيًا (Booking.TripId). وحمّل البيانات المرتبطة بـ Include (التحميل المسبق)؛ والتحميل الكسول (lazy loading) معطّل افتراضيًا.',
          'أسقِط النتائج إلى DTO باستخدام Select حتى يجلب EF الأعمدة التي تحتاجها فقط، ولا يغادر الكيان طبقة البيانات.',
        ],
      },
      code: { lang: 'csharp', src: `// Models/Trip.cs and Models/Booking.cs
public class Trip
{
    public int Id { get; set; }
    public required string From { get; set; }
    public required string To { get; set; }
    public decimal Price { get; set; }
    public DateTime DepartsAt { get; set; }
    public List<Booking> Bookings { get; set; } = [];       // one-to-many
}

public class Booking
{
    public int Id { get; set; }
    public int TripId { get; set; }                           // foreign key
    public Trip Trip { get; set; } = null!;                   // navigation
    public int Seats { get; set; }
    public required string PassengerName { get; set; }
}

// --- In a service or endpoint (db is the injected AppDbContext) ---

// Read-only list projected to DTOs
var list = await db.Trips
    .AsNoTracking()
    .Where(t => t.To == "Basra")
    .OrderBy(t => t.DepartsAt)
    .Select(t => new TripDto(t.Id, t.From, t.To, t.Price, t.Bookings.Sum(b => b.Seats)))
    .ToListAsync(ct);

// Tracked update
var trip = await db.Trips.FindAsync([id], ct);
if (trip is not null)
{
    trip.Price = 22000m;
    await db.SaveChangesAsync(ct);                             // UPDATE Trips SET Price = ...
}

// Bulk delete without loading
await db.Bookings.Where(b => b.TripId == id).ExecuteDeleteAsync(ct);` },
      sources: [MS('ef/core/querying/tracking', 'Tracking vs. no-tracking queries'), MS('ef/core/modeling/relationships', 'Introduction to relationships')],
    },
    {
      id: 'cs7-6', minutes: 7, title: t('Async data access done right', 'الوصول غير المتزامن إلى البيانات بالشكل الصحيح'),
      points: {
        en: [
          'Use the async EF Core methods (ToListAsync, FirstOrDefaultAsync, SaveChangesAsync) in web apps so threads are freed while the database works.',
          'A DbContext is not thread-safe: never run two operations on the same context in parallel — always await one before starting the next.',
          'Pass the request’s CancellationToken to EF methods so abandoned requests stop their queries.',
          'Avoid the N+1 problem (one query per row inside a loop): use Include or a Select projection to load what you need in one query.',
          'Paginate large lists with OrderBy + Skip + Take; without a stable order, pages can repeat or skip rows.',
          'Protect against double booking with transactions, unique indexes or concurrency tokens, and handle DbUpdateConcurrencyException by returning 409 Conflict.',
        ],
        ar: [
          'استخدم دوال EF Core غير المتزامنة (ToListAsync وFirstOrDefaultAsync وSaveChangesAsync) في تطبيقات الويب لتتحرر الخيوط بينما تعمل قاعدة البيانات.',
          'الكائن DbContext غير آمن مع تعدد الخيوط: لا تشغّل عمليتين على السياق نفسه بالتوازي أبدًا، وانتظر (await) كل عملية قبل بدء التالية.',
          'مرّر CancellationToken الخاص بالطلب إلى دوال EF حتى تتوقف استعلامات الطلبات المتروكة.',
          'تجنّب مشكلة N+1 (استعلام لكل صف داخل حلقة): استخدم Include أو إسقاط Select لتحميل ما تحتاجه في استعلام واحد.',
          'قسّم القوائم الكبيرة إلى صفحات بـ OrderBy + Skip + Take؛ فبدون ترتيب ثابت قد تتكرر الصفوف أو تُتخطّى بين الصفحات.',
          'احمِ من الحجز المزدوج بالمعاملات (transactions) أو الفهارس الفريدة أو رموز التزامن (concurrency tokens)، وعالج DbUpdateConcurrencyException بإرجاع 409 Conflict.',
        ],
      },
      code: { lang: 'csharp', src: `app.MapGet("/api/trips", async (int page, AppDbContext db, CancellationToken ct) =>
{
    const int PageSize = 20;
    page = Math.Max(page, 1);

    var items = await db.Trips
        .AsNoTracking()
        .OrderBy(t => t.DepartsAt).ThenBy(t => t.Id)   // stable order
        .Skip((page - 1) * PageSize)
        .Take(PageSize)
        .Select(t => new TripDto(t.Id, t.From, t.To, t.Price, t.Bookings.Sum(b => b.Seats)))
        .ToListAsync(ct);

    return TypedResults.Ok(items);
});` },
      sources: [MS('ef/core/miscellaneous/async', 'Asynchronous programming in EF Core'), MS('ef/core/saving/concurrency', 'Handling concurrency conflicts')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which status code fits a successful POST that created a booking?', 'أي رمز حالة يناسب طلب POST ناجحًا أنشأ حجزًا؟'),
      options: ['201 Created', '200 OK', '204 No Content', '302 Found'], answer: 0,
      why: t('201 Created signals a new resource and should include a Location header pointing to it.', 'الرمز 201 Created يدل على مورد جديد ويجب أن يتضمن ترويسة Location تشير إليه.') },
    { type: 'tf', q: t('401 Unauthorized means the user is authenticated but not allowed to perform the action.', 'الرمز 401 Unauthorized يعني أن المستخدم مُصادَق لكنه غير مسموح له بتنفيذ الإجراء.'), answer: false,
      why: t('401 means not authenticated; authenticated-but-not-allowed is 403 Forbidden.', 'الرمز 401 يعني غير مُصادَق؛ أما المُصادَق غير المسموح له فرمزه 403 Forbidden.') },
    { type: 'fill', q: t('Make this read-only query faster by skipping change tracking.', 'اجعل هذا الاستعلام للقراءة فقط أسرع بتخطي تتبع التغييرات.'),
      template: 'var trips = await db.Trips.___().Where(t => t.To == "Basra").ToListAsync();',
      options: ['Include', 'Detach', 'AsNoTracking', 'Freeze'], answer: 2,
      why: t('AsNoTracking returns entities that the context does not track, which is cheaper for read-only data.', 'تُرجع AsNoTracking كيانات لا يتتبعها السياق، وهذا أقل كلفة للبيانات المقروءة فقط.') },
    { type: 'order', q: t('Order the steps to add a Bookings table with EF Core migrations.', 'رتّب خطوات إضافة جدول Bookings باستخدام ترحيلات EF Core.'),
      items: t(['Create the Booking entity class', 'Add DbSet<Booking> to AppDbContext', 'dotnet ef migrations add AddBookings', 'Review the generated migration', 'dotnet ef database update'], ['أنشئ صنف الكيان Booking', 'أضف DbSet<Booking> إلى AppDbContext', 'dotnet ef migrations add AddBookings', 'راجع الترحيل المولَّد', 'dotnet ef database update']),
      why: t('Change the model, generate a migration from it, review it, then apply it to the database.', 'غيّر النموذج، ثم ولّد ترحيلًا منه، ثم راجعه، ثم طبّقه على قاعدة البيانات.') },
    { type: 'bug', q: t('The price update is never saved. Which line is the bug?', 'تحديث السعر لا يُحفظ أبدًا. أي سطر فيه الخطأ؟'),
      lines: ['var trip = await db.Trips.AsNoTracking().FirstOrDefaultAsync(t => t.Id == id);', 'if (trip is null) return TypedResults.NotFound();', 'trip.Price = req.Price;', 'await db.SaveChangesAsync();', 'return TypedResults.NoContent();'],
      answer: 0, why: t('AsNoTracking means the context does not track the entity, so SaveChangesAsync sees no changes. Load it tracked for updates.', 'مع AsNoTracking لا يتتبع السياق الكيان، فلا ترى SaveChangesAsync أي تغيير. حمّله متتبَّعًا عند التحديث.') },
    { type: 'mcq', q: t('Which attribute makes a controller return 400 automatically when the model is invalid?', 'أي سمة تجعل المتحكم يُرجع 400 تلقائيًا عندما يكون النموذج غير صالح؟'),
      options: ['[Route]', '[ApiController]', '[Authorize]', '[HttpGet]'], answer: 1,
      why: t('[ApiController] adds automatic model-state validation responses with problem details.', 'السمة [ApiController] تضيف استجابات تحقق تلقائية لحالة النموذج مع تفاصيل المشكلة.') },
    { type: 'tf', q: t('It is fine to register a DbContext as a singleton and share it across all requests.', 'لا بأس بتسجيل DbContext كـ Singleton ومشاركته بين كل الطلبات.'), answer: false,
      why: t('DbContext is not thread-safe and is designed as a short-lived unit of work; it is scoped per request.', 'الكائن DbContext غير آمن مع تعدد الخيوط ومصمم كوحدة عمل قصيرة العمر؛ لذا يكون Scoped لكل طلب.') },
    { type: 'mcq', q: t('How do you load trips together with their bookings in one query?', 'كيف تحمّل الرحلات مع حجوزاتها في استعلام واحد؟'),
      options: ['db.Trips.Include(t => t.Bookings)', 'db.Trips.AsNoTracking()', 'db.Bookings.Find()', 'db.Trips.Select(t => t.Id)'], answer: 0,
      why: t('Include performs eager loading of the related Bookings navigation.', 'الدالة Include تنفّذ التحميل المسبق لخاصية التنقل المرتبطة Bookings.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a bus-booking Web API with EF Core and SQLite: Trip and Booking entities with a one-to-many relationship, migrations, DTOs with validation, endpoints to list trips (paged), get a trip, create a booking and cancel it, returning 201, 204, 400, 404 and 409 correctly.',
      'ابنِ واجهة ويب لحجز الحافلات باستخدام EF Core وSQLite: كيانا Trip وBooking بعلاقة واحد إلى متعدد، وترحيلات، وكائنات DTO مع التحقق، ونقاط نهاية لعرض الرحلات (مقسّمة إلى صفحات) وجلب رحلة وإنشاء حجز وإلغائه، مع إرجاع 201 و204 و400 و404 و409 بشكل صحيح.'),
    checklist: t(['Entities never appear in responses — only DTOs', 'Schema is created by migrations, not by hand', 'Invalid input returns 400 with problem details', 'Overbooking returns 409 Conflict', 'Read queries use AsNoTracking and Select projections', 'Every EF call is async and receives the CancellationToken', 'Lists are paged with a stable OrderBy'],
      ['الكيانات لا تظهر في الاستجابات أبدًا، بل كائنات DTO فقط', 'المخطط يُنشأ بالترحيلات لا يدويًا', 'المدخلات غير الصالحة تُرجع 400 مع تفاصيل المشكلة', 'الحجز الزائد عن السعة يُرجع 409 Conflict', 'استعلامات القراءة تستخدم AsNoTracking وإسقاطات Select', 'كل استدعاء EF غير متزامن ويستقبل CancellationToken', 'القوائم مقسّمة إلى صفحات بترتيب OrderBy ثابت']),
    xp: 50,
  },
};

/* ============================== cs8 ============================== */
const cs8 = {
  id: 'cs8', level: 'pro', icon: 'ShieldCheck',
  title: t('Production ASP.NET', 'ASP.NET في بيئة الإنتاج'),
  desc: t('Secure, test and ship your API: authentication vs authorization, JWT bearer tokens and ASP.NET Core Identity, roles and policies, CORS, xUnit and WebApplicationFactory tests, health checks, Docker deployment, secrets and caching.',
    'أمّن واجهتك واختبرها وأطلقها: المصادقة مقابل التفويض، ورموز JWT وASP.NET Core Identity، والأدوار والسياسات، وCORS، واختبارات xUnit وWebApplicationFactory، وفحوص الصحة، والنشر بـ Docker، والأسرار، والتخزين المؤقت.'),
  lessons: [
    {
      id: 'cs8-1', minutes: 7, title: t('Authentication vs authorization', 'المصادقة مقابل التفويض'),
      points: {
        en: [
          'Authentication answers "who are you?" and produces a ClaimsPrincipal (the user and their claims). Authorization answers "what are you allowed to do?".',
          'Authentication schemes are pluggable: cookies suit browser apps on the same site, JWT bearer tokens suit APIs called by mobile and SPA clients.',
          'Claims are key–value facts about the user — sub (id), name, email, role — issued by whoever authenticated them.',
          'In the pipeline, app.UseAuthentication() must come before app.UseAuthorization() (and both after routing/CORS, before your endpoints).',
          'Protect endpoints with [Authorize] or .RequireAuthorization(), and open specific ones with [AllowAnonymous] or .AllowAnonymous().',
          'A missing or invalid token gives 401 Unauthorized; a valid user without permission gives 403 Forbidden.',
        ],
        ar: [
          'المصادقة (authentication) تجيب عن "من أنت؟" وتنتج ClaimsPrincipal (المستخدم ومطالباته). والتفويض (authorization) يجيب عن "ما المسموح لك فعله؟".',
          'مخططات المصادقة قابلة للتبديل: ملفات تعريف الارتباط (cookies) تناسب تطبيقات المتصفح على الموقع نفسه، ورموز JWT تناسب الواجهات التي تستدعيها تطبيقات الجوال والصفحة الواحدة (SPA).',
          'المطالبات (claims) حقائق بصيغة مفتاح وقيمة عن المستخدم، مثل sub (المعرّف) وname وemail وrole، يصدرها من قام بمصادقته.',
          'في خط المعالجة يجب أن يأتي app.UseAuthentication() قبل app.UseAuthorization() (وكلاهما بعد التوجيه وCORS وقبل نقاط النهاية).',
          'احمِ نقاط النهاية بـ [Authorize] أو ‎.RequireAuthorization()‎، وافتح نقاطًا محددة بـ [AllowAnonymous] أو ‎.AllowAnonymous()‎.',
          'الرمز المفقود أو غير الصالح يعطي 401 Unauthorized؛ والمستخدم الصالح دون صلاحية يعطي 403 Forbidden.',
        ],
      },
      code: { lang: 'csharp', src: `app.UseAuthentication();
app.UseAuthorization();

var api = app.MapGroup("/api").RequireAuthorization();   // everything needs a user

api.MapGet("/me", (ClaimsPrincipal user) => new
{
    Id = user.FindFirstValue(ClaimTypes.NameIdentifier),
    Name = user.Identity?.Name
});

api.MapGet("/trips", () => "Public trip list").AllowAnonymous();` },
      sources: [MS('aspnet/core/security/authentication/', 'Overview of ASP.NET Core authentication'), MS('aspnet/core/security/authorization/introduction', 'Introduction to authorization')],
    },
    {
      id: 'cs8-2', minutes: 9, title: t('JWT bearer tokens and ASP.NET Core Identity', 'رموز JWT و ASP.NET Core Identity'),
      points: {
        en: [
          'A JWT has three base64url parts — header.payload.signature — and is sent as Authorization: Bearer <token>. The payload is signed, not encrypted: anyone can read it, so never put secrets in it.',
          'Add the Microsoft.AspNetCore.Authentication.JwtBearer package and call AddAuthentication().AddJwtBearer(...), validating issuer, audience, lifetime and signing key.',
          'Keep signing keys out of source control: dotnet user-secrets in development, environment variables or a secret store (such as Azure Key Vault) in production.',
          'Use short-lived access tokens plus refresh tokens, and always serve tokens over HTTPS.',
          'ASP.NET Core Identity manages users, password hashing, lockout and two-factor authentication. For APIs, AddIdentityApiEndpoints<IdentityUser>() with app.MapIdentityApi<IdentityUser>() adds ready-made /register and /login endpoints.',
          'For larger systems, consider an external identity provider using OpenID Connect (for example Microsoft Entra ID) instead of building login yourself.',
        ],
        ar: [
          'يتكون رمز JWT من ثلاثة أجزاء بترميز base64url: ‏header.payload.signature، ويُرسل بالشكل Authorization: Bearer <token>. والحمولة موقّعة لا مشفّرة: يستطيع أي أحد قراءتها، فلا تضع فيها أسرارًا أبدًا.',
          'أضف الحزمة Microsoft.AspNetCore.Authentication.JwtBearer واستدعِ AddAuthentication().AddJwtBearer(...)، مع التحقق من المُصدِر والجمهور ومدة الصلاحية ومفتاح التوقيع.',
          'أبقِ مفاتيح التوقيع خارج نظام إدارة الشيفرة: ‏dotnet user-secrets في التطوير، ومتغيرات البيئة أو مخزن أسرار (مثل Azure Key Vault) في الإنتاج.',
          'استخدم رموز وصول قصيرة العمر مع رموز تحديث (refresh tokens)، وقدّم الرموز دائمًا عبر HTTPS.',
          'يدير ASP.NET Core Identity المستخدمين وتجزئة كلمات المرور والقفل والمصادقة الثنائية. وللواجهات تضيف AddIdentityApiEndpoints<IdentityUser>() مع app.MapIdentityApi<IdentityUser>() نقطتي ‎/register و‎/login جاهزتين.',
          'في الأنظمة الأكبر فكّر في مزوّد هوية خارجي يستخدم OpenID Connect (مثل Microsoft Entra ID) بدل بناء تسجيل الدخول بنفسك.',
        ],
      },
      code: { lang: 'csharp', src: `using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidateAudience = true,
            ValidAudience = builder.Configuration["Jwt:Audience"],
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))   // from secrets, not appsettings
        };
    });
builder.Services.AddAuthorization();

// Development:  dotnet user-secrets set "Jwt:Key" "<a long random key>"
// Production:   Jwt__Key=<value from your secret store>` },
      sources: [MS('aspnet/core/security/authentication/configure-jwt-bearer-authentication', 'Configure JWT bearer authentication'), MS('aspnet/core/security/authentication/identity', 'Introduction to Identity on ASP.NET Core')],
    },
    {
      id: 'cs8-3', minutes: 8, title: t('Roles, policies and CORS', 'الأدوار والسياسات و CORS'),
      points: {
        en: [
          'Role-based checks are simple: [Authorize(Roles = "Admin")] or .RequireAuthorization(p => p.RequireRole("Admin")).',
          'Policy-based authorization names a set of requirements once and reuses it: builder.Services.AddAuthorizationBuilder().AddPolicy("DriversOnly", p => p.RequireRole("Driver")); then .RequireAuthorization("DriversOnly").',
          'Resource-based rules (only the passenger who made a booking may cancel it) need the resource itself, so check them in the handler or with IAuthorizationService.',
          'CORS lets browsers call your API from another origin. Register a named policy with exact origins via AddCors and enable it with app.UseCors("web") before UseAuthorization.',
          'AllowAnyOrigin cannot be combined with AllowCredentials; list exact origins (scheme + host + port, no trailing slash) instead.',
          'CORS is enforced by browsers only — it is not a security boundary against scripts, servers or tools like curl, so you still need authentication.',
        ],
        ar: [
          'الفحص المبني على الأدوار بسيط: [Authorize(Roles = "Admin")] أو ‎.RequireAuthorization(p => p.RequireRole("Admin"))‎.',
          'التفويض المبني على السياسات يسمّي مجموعة متطلبات مرة واحدة ويعيد استخدامها: builder.Services.AddAuthorizationBuilder().AddPolicy("DriversOnly", p => p.RequireRole("Driver")); ثم ‎.RequireAuthorization("DriversOnly")‎.',
          'القواعد المبنية على المورد (المسافر الذي أنشأ الحجز هو وحده من يلغيه) تحتاج المورد نفسه، لذا افحصها داخل المعالج أو باستخدام IAuthorizationService.',
          'تتيح CORS للمتصفحات استدعاء واجهتك من أصل (origin) آخر. سجّل سياسة مسماة بأصول محددة عبر AddCors وفعّلها بـ app.UseCors("web") قبل UseAuthorization.',
          'لا يمكن دمج AllowAnyOrigin مع AllowCredentials؛ اذكر الأصول بدقة بدلًا من ذلك (المخطط والمضيف والمنفذ، دون شرطة مائلة في النهاية).',
          'تفرض المتصفحات CORS فقط، فهي ليست حاجزًا أمنيًا ضد السكربتات أو الخوادم أو أدوات مثل curl، لذا ما زلت تحتاج المصادقة.',
        ],
      },
      code: { lang: 'csharp', src: `builder.Services.AddAuthorizationBuilder()
    .AddPolicy("AdminOnly", p => p.RequireRole("Admin"))
    .AddPolicy("DriversOnly", p => p.RequireRole("Driver"));

builder.Services.AddCors(options =>
    options.AddPolicy("web", policy => policy
        .WithOrigins("https://bdarbi.iq", "http://localhost:5173")
        .AllowAnyHeader()
        .AllowAnyMethod()));

var app = builder.Build();
app.UseCors("web");
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/admin/reports", () => "reports").RequireAuthorization("AdminOnly");
app.MapGet("/api/driver/today", () => "today’s trips").RequireAuthorization("DriversOnly");` },
      sources: [MS('aspnet/core/security/authorization/policies', 'Policy-based authorization'), MS('aspnet/core/security/cors', 'Enable Cross-Origin Requests (CORS)')],
    },
    {
      id: 'cs8-4', minutes: 9, title: t('Testing with xUnit and WebApplicationFactory', 'الاختبار باستخدام xUnit و WebApplicationFactory'),
      points: {
        en: [
          'Create a test project with dotnet new xunit -n Bdarbi.Tests, reference the API project (dotnet add reference), and run everything with dotnet test.',
          '[Fact] marks a single test; [Theory] with [InlineData(...)] runs the same test with different inputs. Structure tests as Arrange → Act → Assert and use Assert.Equal(expected, actual).',
          'Unit-test pure logic (fare rules, discounts) directly without a web server or database; depend on interfaces so you can pass fakes.',
          'Integration tests use WebApplicationFactory<Program> from Microsoft.AspNetCore.Mvc.Testing: it boots your real app in memory, and factory.CreateClient() sends real HTTP requests through the whole pipeline.',
          'If the test project cannot see the Program class generated from top-level statements, add public partial class Program { } at the end of Program.cs.',
          'Swap infrastructure for tests with factory.WithWebHostBuilder(b => b.ConfigureServices(...)) — for example, use a separate test database.',
        ],
        ar: [
          'أنشئ مشروع اختبار بـ dotnet new xunit -n Bdarbi.Tests، وأضف مرجعًا إلى مشروع الواجهة (dotnet add reference)، وشغّل كل شيء بـ dotnet test.',
          'السمة [Fact] تعلّم اختبارًا واحدًا؛ و[Theory] مع [InlineData(...)] تشغّل الاختبار نفسه بمدخلات مختلفة. نظّم الاختبارات بالترتيب Arrange ← Act ← Assert واستخدم Assert.Equal(expected, actual).',
          'اختبر المنطق الصافي (قواعد الأجور والخصومات) اختبار وحدة مباشرةً دون خادم ويب أو قاعدة بيانات؛ واعتمد على الواجهات لتتمكن من تمرير بدائل وهمية.',
          'اختبارات التكامل تستخدم WebApplicationFactory<Program> من الحزمة Microsoft.AspNetCore.Mvc.Testing: فهي تشغّل تطبيقك الحقيقي في الذاكرة، وfactory.CreateClient() يرسل طلبات HTTP حقيقية عبر خط المعالجة كاملًا.',
          'إذا لم يستطع مشروع الاختبار رؤية الصنف Program المولَّد من العبارات العليا، فأضف public partial class Program { } في نهاية Program.cs.',
          'بدّل البنية التحتية في الاختبارات بـ factory.WithWebHostBuilder(b => b.ConfigureServices(...))، مثل استخدام قاعدة بيانات اختبار منفصلة.',
        ],
      },
      code: { lang: 'csharp', src: `using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;

public class FareCalculatorTests
{
    [Theory]
    [InlineData(1, 15000)]
    [InlineData(4, 54000)]          // 10% off for 4+ seats
    public void Total_AppliesGroupDiscount(int seats, int expected)
    {
        var calc = new FareCalculator(seatPrice: 15000m);
        decimal total = calc.Total(seats);
        Assert.Equal(expected, total);
    }
}

public class TripsApiTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task GetTrips_ReturnsOk()
    {
        HttpClient client = factory.CreateClient();
        HttpResponseMessage response = await client.GetAsync("/api/trips");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task AdminReports_WithoutToken_Returns401()
    {
        var response = await factory.CreateClient().GetAsync("/api/admin/reports");
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
}` },
      sources: [MS('aspnet/core/test/integration-tests', 'Integration tests in ASP.NET Core'), MS('dotnet/core/testing/unit-testing-csharp-with-xunit', 'Unit testing C# with xUnit')],
    },
    {
      id: 'cs8-5', minutes: 9, title: t('Health checks, publishing, Docker and secrets', 'فحوص الصحة والنشر و Docker والأسرار'),
      points: {
        en: [
          'Health checks expose an endpoint that load balancers and orchestrators poll: builder.Services.AddHealthChecks().AddDbContextCheck<AppDbContext>(); then app.MapHealthChecks("/healthz");.',
          'dotnet publish -c Release -o ./publish produces the deployable output (Release is already the default configuration for publish in modern .NET).',
          'A multi-stage Dockerfile builds with the SDK image (mcr.microsoft.com/dotnet/sdk:10.0) and runs on the smaller runtime image (mcr.microsoft.com/dotnet/aspnet:10.0). You can also build an image without a Dockerfile using dotnet publish /t:PublishContainer.',
          'Since .NET 8, the official ASP.NET Core container images listen on port 8080 by default and can run as a non-root user.',
          'Configure production through environment variables (ASPNETCORE_ENVIRONMENT=Production, ConnectionStrings__Default=...) and keep secrets in a secret store — never commit them in appsettings.json.',
          'Apply database migrations as a deliberate deployment step (SQL scripts or a migration bundle via dotnet ef migrations bundle) rather than automatically at startup on many instances.',
        ],
        ar: [
          'فحوص الصحة (health checks) تكشف نقطة نهاية تستطلعها موازنات الحِمل والمنسّقات: builder.Services.AddHealthChecks().AddDbContextCheck<AppDbContext>(); ثم app.MapHealthChecks("/healthz");.',
          'الأمر dotnet publish -c Release -o ./publish ينتج المخرجات القابلة للنشر (وRelease هو أصلًا الإعداد الافتراضي لأمر publish في ‎.NET الحديثة).',
          'ملف Dockerfile متعدد المراحل يبني بصورة SDK ‏(mcr.microsoft.com/dotnet/sdk:10.0) ويشغّل على صورة التشغيل الأصغر (mcr.microsoft.com/dotnet/aspnet:10.0). ويمكنك أيضًا بناء صورة دون Dockerfile باستخدام dotnet publish /t:PublishContainer.',
          'منذ ‎.NET 8 تستمع صور حاويات ASP.NET Core الرسمية على المنفذ 8080 افتراضيًا ويمكن تشغيلها بمستخدم غير جذري (non-root).',
          'اضبط الإنتاج عبر متغيرات البيئة (ASPNETCORE_ENVIRONMENT=Production وConnectionStrings__Default=...) واحفظ الأسرار في مخزن أسرار، ولا تضعها أبدًا في appsettings.json المرفوع إلى المستودع.',
          'طبّق ترحيلات قاعدة البيانات كخطوة نشر مقصودة (سكربتات SQL أو حزمة ترحيل عبر dotnet ef migrations bundle) بدل تطبيقها تلقائيًا عند بدء التشغيل على نسخ متعددة.',
        ],
      },
      code: { lang: 'text', src: `# Dockerfile (multi-stage)
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish Bdarbi.Api/Bdarbi.Api.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENTRYPOINT ["dotnet", "Bdarbi.Api.dll"]

# Run it with configuration from the environment
docker build -t bdarbi-api .
docker run -p 8080:8080 \\
  -e ASPNETCORE_ENVIRONMENT=Production \\
  -e ConnectionStrings__Default="Server=db;Database=bdarbi;..." \\
  -e Jwt__Key="(from your secret store)" \\
  bdarbi-api` },
      sources: [MS('aspnet/core/host-and-deploy/health-checks', 'Health checks in ASP.NET Core'), MS('dotnet/core/docker/build-container', 'Containerize a .NET app')],
    },
    {
      id: 'cs8-6', minutes: 8, title: t('Performance basics: caching and output caching', 'أساسيات الأداء: التخزين المؤقت وتخزين المخرجات'),
      points: {
        en: [
          'Measure before optimising: use logs, metrics (for example dotnet-counters) and load tests to find the real bottleneck.',
          'IMemoryCache stores data in the memory of one server; a distributed cache (such as Redis) is shared between instances; HybridCache combines both and protects against cache stampedes.',
          'Output caching stores whole HTTP responses on the server: builder.Services.AddOutputCache(); app.UseOutputCache(); then .CacheOutput() on endpoints, with expiration and tag-based eviction.',
          'By default, output caching only caches 200 responses to GET/HEAD requests, and skips authenticated requests and responses that set cookies.',
          'Data access often dominates: use AsNoTracking, Select projections, pagination and database indexes, and avoid N+1 queries.',
          'Stay async all the way (no .Result), reuse HttpClient through IHttpClientFactory, and enable response compression for large text payloads.',
        ],
        ar: [
          'قِس قبل أن تحسّن: استخدم السجلات والمقاييس (مثل dotnet-counters) واختبارات الحِمل لتجد عنق الزجاجة الحقيقي.',
          'الواجهة IMemoryCache تخزّن البيانات في ذاكرة خادم واحد؛ والتخزين المؤقت الموزّع (مثل Redis) مشترك بين النسخ؛ وHybridCache يجمع الاثنين ويحمي من تدافع الطلبات عند انتهاء التخزين (cache stampede).',
          'تخزين المخرجات (output caching) يحفظ استجابات HTTP كاملة على الخادم: builder.Services.AddOutputCache(); وapp.UseOutputCache(); ثم ‎.CacheOutput()‎ على نقاط النهاية، مع مدة انتهاء وإبطال بالوسوم (tags).',
          'افتراضيًا لا يخزّن output caching إلا استجابات 200 لطلبات GET/HEAD، ويتخطى الطلبات المُصادَقة والاستجابات التي تضبط ملفات تعريف الارتباط.',
          'غالبًا ما يهيمن الوصول إلى البيانات: استخدم AsNoTracking وإسقاطات Select والتقسيم إلى صفحات وفهارس قاعدة البيانات، وتجنّب استعلامات N+1.',
          'ابقَ غير متزامن من البداية إلى النهاية (دون ‎.Result)، وأعد استخدام HttpClient عبر IHttpClientFactory، وفعّل ضغط الاستجابات للحمولات النصية الكبيرة.',
        ],
      },
      code: { lang: 'csharp', src: `builder.Services.AddOutputCache(options =>
    options.AddPolicy("Trips", p => p.Expire(TimeSpan.FromMinutes(1)).Tag("trips")));
builder.Services.AddMemoryCache();

var app = builder.Build();
app.UseOutputCache();

app.MapGet("/api/cities", async (AppDbContext db, CancellationToken ct) =>
        await db.Trips.AsNoTracking().Select(t => t.To).Distinct().ToListAsync(ct))
   .CacheOutput("Trips");

// After a trip changes, evict cached responses tagged "trips"
app.MapPost("/api/trips/{id:int}/price", async (int id, decimal price,
        AppDbContext db, IOutputCacheStore cache, CancellationToken ct) =>
{
    await db.Trips.Where(t => t.Id == id)
        .ExecuteUpdateAsync(s => s.SetProperty(t => t.Price, price), ct);
    await cache.EvictByTagAsync("trips", ct);
    return TypedResults.NoContent();
}).RequireAuthorization("AdminOnly");` },
      sources: [MS('aspnet/core/performance/caching/output', 'Output caching middleware'), MS('aspnet/core/performance/caching/overview', 'Overview of caching in ASP.NET Core')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('A logged-in passenger calls an admin-only endpoint. What status code should the API return?', 'مسافر مسجّل الدخول يستدعي نقطة نهاية خاصة بالمشرفين. ما رمز الحالة الذي يجب أن تُرجعه الواجهة؟'),
      options: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '400 Bad Request'], answer: 1,
      why: t('The user is authenticated but lacks permission, which is 403. 401 is for missing or invalid credentials.', 'المستخدم مُصادَق لكنه يفتقر إلى الصلاحية، وهذا 403. أما 401 فللبيانات المفقودة أو غير الصالحة.') },
    { type: 'tf', q: t('The JWT payload is encrypted, so it is safe to store a user’s password in it.', 'حمولة JWT مشفّرة، لذا من الآمن تخزين كلمة مرور المستخدم فيها.'), answer: false,
      why: t('A standard JWT is only signed and base64url-encoded; anyone holding it can decode and read the payload.', 'رمز JWT القياسي موقّع ومرمّز بـ base64url فقط؛ ويستطيع أي حامل له فك ترميز الحمولة وقراءتها.') },
    { type: 'fill', q: t('Protect this endpoint with the AdminOnly policy.', 'احمِ نقطة النهاية هذه بسياسة AdminOnly.'),
      template: 'app.MapGet("/api/admin/reports", GetReports).___("AdminOnly");',
      options: ['AllowAnonymous', 'WithPolicy', 'RequireCors', 'RequireAuthorization'], answer: 3,
      why: t('RequireAuthorization("AdminOnly") applies the named authorization policy to the endpoint.', 'الدالة RequireAuthorization("AdminOnly") تطبّق سياسة التفويض المسماة على نقطة النهاية.') },
    { type: 'order', q: t('Order this production middleware pipeline.', 'رتّب خط معالجة الوسائط هذا لبيئة الإنتاج.'),
      items: ['app.UseExceptionHandler();', 'app.UseHttpsRedirection();', 'app.UseCors("web");', 'app.UseAuthentication();', 'app.UseAuthorization();', 'app.MapControllers();'],
      why: t('Errors are caught first, HTTPS is enforced, CORS runs before auth, authentication before authorization, and endpoints come last.', 'تُلتقط الأخطاء أولًا، ثم يُفرض HTTPS، ثم تعمل CORS قبل المصادقة، والمصادقة قبل التفويض، وتأتي نقاط النهاية في الآخر.') },
    { type: 'bug', q: t('This xUnit test fails to run. Which line is the bug?', 'اختبار xUnit هذا لا يعمل. أي سطر فيه الخطأ؟'),
      lines: ['[Fact]', '[InlineData(1, 15000)]', '[InlineData(2, 30000)]', 'public void Total_IsSeatsTimesPrice(int seats, int expected)', '    => Assert.Equal(expected, FareCalculator.Total(seats));'],
      answer: 0, why: t('Parameterised tests with [InlineData] must be marked [Theory]; a [Fact] cannot take parameters.', 'الاختبارات ذات المعاملات مع [InlineData] يجب أن تُعلَّم بـ [Theory]؛ أما [Fact] فلا يقبل معاملات.') },
    { type: 'mcq', q: t('Since .NET 8, which port do the official ASP.NET Core container images listen on by default?', 'منذ ‎.NET 8، على أي منفذ تستمع صور حاويات ASP.NET Core الرسمية افتراضيًا؟'),
      options: ['80', '5000', '8080', '443'], answer: 2,
      why: t('The default changed to 8080 so the app can run as a non-root user.', 'تغيّر الافتراضي إلى 8080 حتى يمكن تشغيل التطبيق بمستخدم غير جذري.') },
    { type: 'tf', q: t('By default, output caching does not cache responses to authenticated requests.', 'افتراضيًا لا يخزّن output caching الاستجابات للطلبات المُصادَقة.'), answer: true,
      why: t('The default policy avoids caching per-user data: it skips authenticated requests and responses that set cookies.', 'السياسة الافتراضية تتجنب تخزين بيانات خاصة بكل مستخدم: فتتخطى الطلبات المُصادَقة والاستجابات التي تضبط ملفات تعريف الارتباط.') },
    { type: 'mcq', q: t('Where should the JWT signing key live in production?', 'أين يجب أن يوجد مفتاح توقيع JWT في الإنتاج؟'),
      options: t(['In an environment variable or a secret store such as Key Vault', 'In appsettings.json committed to Git', 'In a const in Program.cs', 'Inside the JWT payload'], ['في متغير بيئة أو مخزن أسرار مثل Key Vault', 'في appsettings.json المرفوع إلى Git', 'في ثابت const داخل Program.cs', 'داخل حمولة JWT']), answer: 0,
      why: t('Secrets must stay out of source control and out of tokens; inject them through the environment or a secret store.', 'يجب أن تبقى الأسرار خارج نظام إدارة الشيفرة وخارج الرموز؛ احقنها عبر البيئة أو مخزن أسرار.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: ship a production-ready Iraqi intercity bus-booking Web API (for an app like Bdarbi) — EF Core with migrations, JWT authentication with Identity, roles for passengers, drivers and admins, a policy so passengers can only cancel their own bookings, CORS for the web client, output caching for the public trip list, health checks, xUnit unit and WebApplicationFactory integration tests, and a Docker image configured entirely through environment variables.',
      'المشروع الختامي: أطلق واجهة ويب جاهزة للإنتاج لحجز الحافلات بين المحافظات العراقية (لتطبيق مثل "بدربي"): ‏EF Core مع الترحيلات، ومصادقة JWT مع Identity، وأدوار للمسافرين والسائقين والمشرفين، وسياسة تضمن أن المسافر يلغي حجوزاته فقط، وCORS لعميل الويب، وتخزين المخرجات لقائمة الرحلات العامة، وفحوص الصحة، واختبارات وحدة xUnit واختبارات تكامل بـ WebApplicationFactory، وصورة Docker تُضبط بالكامل عبر متغيرات البيئة.'),
    checklist: t(['No secrets in the repository; JWT key and connection string come from user-secrets or environment variables', 'Middleware order is correct and every non-public endpoint requires authorization', 'Roles plus at least one named policy and one resource-based ownership check', 'CORS allows only the exact web client origin(s)', 'Unit tests for fare rules and integration tests for 200, 401, 403 and 409 cases pass with dotnet test', '/healthz checks the database and the app runs in Docker on port 8080', 'Public read endpoints use output caching with tag eviction after changes'],
      ['لا أسرار في المستودع؛ مفتاح JWT ونص الاتصال يأتيان من user-secrets أو متغيرات البيئة', 'ترتيب الوسائط صحيح وكل نقطة نهاية غير عامة تتطلب التفويض', 'أدوار مع سياسة مسماة واحدة على الأقل وفحص ملكية واحد مبني على المورد', 'تسمح CORS بأصل (أو أصول) عميل الويب المحددة فقط', 'اختبارات وحدة لقواعد الأجور واختبارات تكامل لحالات 200 و401 و403 و409 تنجح بـ dotnet test', 'المسار ‎/healthz يفحص قاعدة البيانات والتطبيق يعمل في Docker على المنفذ 8080', 'نقاط القراءة العامة تستخدم تخزين المخرجات مع إبطال بالوسوم بعد التغييرات']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS2[u.id] || [] });

export const CSHARP = {
  id: 'csharp',
  title: t('C# / ASP.NET', 'C# و ASP.NET'),
  subtitle: t('From your first C# program to production web APIs with .NET 10, ASP.NET Core and EF Core', 'من أول برنامج C# إلى واجهات ويب إنتاجية مع ‎.NET 10 و ASP.NET Core و EF Core'),
  levels: LEVELS,
  units: [cs1, cs2, cs3, cs4, cs5, cs6, cs7, cs8].map(withVideos),
};

export default CSHARP;
