// SkillForge — SQL learning path (beginner → pro)
// Standard SQL with PostgreSQL as the primary dialect; MySQL, SQLite and SQL Server differences are noted where they matter.
// One sample schema runs through the whole course: an Iraqi intercity bus company
//   cities(id, name, governorate)
//   routes(id, origin_id → cities, dest_id → cities, distance_km, base_price)
//   buses(id, plate, model, seats)
//   trips(id, route_id → routes, bus_id → buses, departs_at, price, status)
//   passengers(id, full_name, phone, email, city_id → cities, referred_by → passengers)
//   bookings(id, trip_id → trips, passenger_id → passengers, seat_no, booked_at, status)
//   payments(id, booking_id → bookings, amount, method, paid_at)
import { VIDEOS3 } from './videos3.js';

const t = (en, ar) => ({ en, ar });
const PG = (path, label) => ({ label: `PostgreSQL Docs — ${label}`, url: `https://www.postgresql.org/docs/current/${path}` });
const MY = (path, label) => ({ label: `MySQL 8.4 Manual — ${label}`, url: `https://dev.mysql.com/doc/refman/8.4/en/${path}` });
const LITE = (path, label) => ({ label: `SQLite Docs — ${label}`, url: `https://www.sqlite.org/${path}` });
const MS = (path, label) => ({ label: `Microsoft Learn — ${label}`, url: `https://learn.microsoft.com/en-us/sql/${path}` });
const OWASP = (path, label) => ({ label: `OWASP Cheat Sheet — ${label}`, url: `https://cheatsheetseries.owasp.org/cheatsheets/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== sq1 ============================== */
const sq1 = {
  id: 'sq1', level: 'beginner', icon: 'Database',
  title: t('Databases & SELECT Basics', 'قواعد البيانات وأساسيات SELECT'),
  desc: t('What a relational database is, tables, rows and columns, common data types, then reading data with SELECT, aliases, DISTINCT, WHERE, ORDER BY and LIMIT/OFFSET.',
    'ما قاعدة البيانات العلائقية، والجداول والصفوف والأعمدة، وأنواع البيانات الشائعة، ثم قراءة البيانات بـ SELECT والأسماء المستعارة و DISTINCT و WHERE و ORDER BY و LIMIT/OFFSET.'),
  lessons: [
    {
      id: 'sq1-1', minutes: 6, title: t('What is a relational database?', 'ما قاعدة البيانات العلائقية؟'),
      points: {
        en: [
          'A relational database stores data in tables (relations); each table describes one kind of thing, such as cities, buses or bookings.',
          'A database management system (DBMS) such as PostgreSQL, MySQL, SQLite or SQL Server stores the tables safely on disk and answers queries from many users at once.',
          'SQL (Structured Query Language) is the standard language for asking questions (SELECT) and changing data (INSERT, UPDATE, DELETE); each DBMS adds its own dialect on top of the standard.',
          'SQL is declarative: you describe WHAT result you want, and the database\'s query planner decides HOW to fetch it (which indexes to use, in which order).',
          'Tables are linked by keys: bookings.trip_id stores the id of a row in trips, so one booking points to exactly one trip without copying the trip\'s data.',
          'This course uses one sample database for an Iraqi intercity bus company: cities, routes, buses, trips, passengers, bookings and payments.',
        ],
        ar: [
          'تخزّن قاعدة البيانات العلائقية البيانات في جداول (علاقات)؛ ويصف كل جدول نوعًا واحدًا من الأشياء، مثل المدن أو الحافلات أو الحجوزات.',
          'يخزّن نظام إدارة قواعد البيانات (DBMS) مثل PostgreSQL أو MySQL أو SQLite أو SQL Server الجداول بأمان على القرص ويجيب عن استعلامات مستخدمين كثيرين في الوقت نفسه.',
          'لغة SQL (لغة الاستعلام البنيوية) هي اللغة القياسية لطرح الأسئلة (SELECT) وتغيير البيانات (INSERT و UPDATE و DELETE)، ويضيف كل نظام لهجته الخاصة فوق المعيار.',
          'لغة SQL تصريحية: تصف ماذا تريد من نتيجة، ويقرر مخطِّط الاستعلامات (query planner) في قاعدة البيانات كيف يجلبها (أي الفهارس يستخدم وبأي ترتيب).',
          'تُربط الجداول بالمفاتيح: يخزّن العمود bookings.trip_id رقم صف في الجدول trips، فيشير كل حجز إلى رحلة واحدة بالضبط دون نسخ بيانات الرحلة.',
          'تستخدم هذه الدورة قاعدة بيانات نموذجية واحدة لشركة نقل بين المحافظات العراقية: cities و routes و buses و trips و passengers و bookings و payments.',
        ],
      },
      example: t('When a passenger in Basra books a seat to Najaf, the app inserts one row into bookings that points to the trip and to the passenger — the city names live only in cities.',
        'عندما يحجز مسافر في البصرة مقعدًا إلى النجف يُدرج التطبيق صفًا واحدًا في bookings يشير إلى الرحلة وإلى المسافر، أما أسماء المدن فموجودة في cities فقط.'),
      code: { lang: 'sql', src: `-- The course schema (PostgreSQL), simplified
CREATE TABLE cities (
  id          integer PRIMARY KEY,
  name        text NOT NULL UNIQUE,
  governorate text NOT NULL
);

CREATE TABLE routes (
  id          integer PRIMARY KEY,
  origin_id   integer NOT NULL REFERENCES cities(id),
  dest_id     integer NOT NULL REFERENCES cities(id),
  distance_km integer NOT NULL,
  base_price  integer NOT NULL      -- IQD
);
-- buses, trips, passengers, bookings and payments follow the same idea` },
      sources: [PG('tutorial-concepts.html', 'Concepts'), LITE('lang.html', 'SQL As Understood By SQLite')],
    },
    {
      id: 'sq1-2', minutes: 7, title: t('Tables, rows, columns and data types', 'الجداول والصفوف والأعمدة وأنواع البيانات'),
      points: {
        en: [
          'A column has a name and a data type; a row is one record (one passenger, one trip); every row of a table has the same columns.',
          'Common types: integer / bigint for whole numbers, numeric(12,2) for exact money, text or varchar(n) for strings, boolean, date, timestamp / timestamptz for date-time.',
          'Never store money in float/real: they are approximate binary types; use integer (Iraqi dinars have no fractions in practice) or numeric for exact values.',
          'Store dates and times in date/timestamp columns, not in text, so you can compare, sort and do date arithmetic correctly.',
          'Dialects differ: MySQL has DATETIME and TINYINT(1) for booleans, SQL Server uses NVARCHAR and DATETIME2, and SQLite uses dynamic typing with type affinity.',
          'NULL means "unknown / missing", not zero and not an empty string; a passenger without an email has email = NULL.',
        ],
        ar: [
          'لكل عمود اسم ونوع بيانات، والصف سجل واحد (مسافر واحد أو رحلة واحدة)، ولكل صفوف الجدول الأعمدة نفسها.',
          'الأنواع الشائعة: integer / bigint للأعداد الصحيحة، و numeric(12,2) للمبالغ الدقيقة، و text أو varchar(n) للنصوص، و boolean و date و timestamp / timestamptz للتاريخ والوقت.',
          'لا تخزّن المال في float/real أبدًا لأنها أنواع ثنائية تقريبية؛ استخدم integer (الدينار العراقي بلا كسور عمليًا) أو numeric للقيم الدقيقة.',
          'خزّن التواريخ والأوقات في أعمدة date/timestamp لا في نصوص، كي تقارن وترتّب وتجري حسابات التاريخ بشكل صحيح.',
          'تختلف اللهجات: في MySQL يوجد DATETIME و TINYINT(1) للقيم المنطقية، و SQL Server يستخدم NVARCHAR و DATETIME2، و SQLite يستخدم أنواعًا ديناميكية مع "انتماء النوع" (type affinity).',
          'القيمة NULL تعني "مجهول / مفقود"، وليست صفرًا ولا نصًا فارغًا؛ فالمسافر الذي لا يملك بريدًا إلكترونيًا يكون email = NULL عنده.',
        ],
      },
      code: { lang: 'sql', src: `CREATE TABLE trips (
  id         integer PRIMARY KEY,
  route_id   integer   NOT NULL REFERENCES routes(id),
  bus_id     integer   NOT NULL REFERENCES buses(id),
  departs_at timestamp NOT NULL,          -- not text!
  price      integer   NOT NULL,          -- IQD, exact
  status     text      NOT NULL DEFAULT 'scheduled'
);

CREATE TABLE passengers (
  id        integer PRIMARY KEY,
  full_name text NOT NULL,
  phone     text NOT NULL UNIQUE,         -- text keeps the leading 0
  email     text,                         -- NULL allowed
  city_id   integer REFERENCES cities(id)
);` },
      sources: [PG('datatype.html', 'Data Types'), MY('data-types.html', 'Data Types')],
    },
    {
      id: 'sq1-3', minutes: 6, title: t('SELECT, column aliases and expressions', 'SELECT والأسماء المستعارة والتعابير'),
      points: {
        en: [
          'SELECT column_list FROM table; returns a result set (a temporary table); SELECT * returns every column but is best avoided in application code.',
          'List only the columns you need: it is clearer, transfers less data and does not break when someone adds a column later.',
          'You can compute expressions in the select list: price * 2, distance_km / 100.0, or a string built from columns.',
          'AS gives a column alias: SELECT price AS fare_iqd; aliases with spaces or capitals need double quotes in PostgreSQL ("Fare IQD").',
          'In standard SQL and PostgreSQL, single quotes are for string values (\'Baghdad\') and double quotes are for identifiers (table/column names); MySQL also accepts backticks for identifiers.',
        ],
        ar: [
          'يُرجع SELECT column_list FROM table; مجموعة نتائج (جدولًا مؤقتًا)، و SELECT * يُرجع كل الأعمدة لكن الأفضل تجنّبه في شيفرة التطبيقات.',
          'اذكر الأعمدة التي تحتاجها فقط: هذا أوضح، وينقل بيانات أقل، ولا ينكسر عندما يضيف أحدهم عمودًا لاحقًا.',
          'يمكنك حساب تعابير في قائمة الاختيار: price * 2 أو distance_km / 100.0 أو نص مبني من عدة أعمدة.',
          'يعطي AS اسمًا مستعارًا للعمود: SELECT price AS fare_iqd؛ والأسماء المستعارة التي فيها مسافات أو أحرف كبيرة تحتاج علامات اقتباس مزدوجة في PostgreSQL ("Fare IQD").',
          'في SQL القياسية و PostgreSQL علامات الاقتباس المفردة للقيم النصية (\'Baghdad\') والمزدوجة للمعرّفات (أسماء الجداول والأعمدة)؛ ويقبل MySQL أيضًا العلامة ` للمعرّفات.',
        ],
      },
      example: t('A dashboard needs each route\'s price per km: SELECT id, base_price / distance_km AS iqd_per_km FROM routes;',
        'تحتاج لوحة التحكم سعر الكيلومتر لكل خط: SELECT id, base_price / distance_km AS iqd_per_km FROM routes;'),
      code: { lang: 'sql', src: `SELECT id,
       distance_km,
       base_price               AS fare_iqd,
       base_price * 2           AS round_trip_iqd,
       distance_km / 100.0      AS hours_at_100kmh
FROM routes;

-- id | distance_km | fare_iqd | round_trip_iqd | hours_at_100kmh
--  1 |         545 |    25000 |          50000 |            5.45` },
      sources: [PG('tutorial-select.html', 'Querying a Table'), PG('queries-select-lists.html', 'Select Lists')],
    },
    {
      id: 'sq1-4', minutes: 6, title: t('DISTINCT and WHERE comparisons', 'DISTINCT ومقارنات WHERE'),
      points: {
        en: [
          'SELECT DISTINCT removes duplicate rows from the result: SELECT DISTINCT city_id FROM passengers; lists each city once.',
          'DISTINCT applies to the whole selected row: SELECT DISTINCT city_id, email compares the pair, not just city_id.',
          'WHERE filters rows before they are returned; only rows for which the condition is TRUE are kept.',
          'Comparison operators: =, <> (standard "not equal"; != also works in all major databases), <, <=, >, >=.',
          'Text comparisons are case-sensitive in PostgreSQL (\'baghdad\' <> \'Baghdad\'), while MySQL\'s default collations are case-insensitive.',
          'Compare against the right type: price > 20000 (number), departs_at >= \'2026-01-11\' (date literal), status = \'scheduled\' (string in single quotes).',
        ],
        ar: [
          'يحذف SELECT DISTINCT الصفوف المكررة من النتيجة: SELECT DISTINCT city_id FROM passengers; يعرض كل مدينة مرة واحدة.',
          'يُطبَّق DISTINCT على الصف المختار بأكمله: SELECT DISTINCT city_id, email يقارن الزوج معًا لا city_id وحده.',
          'يصفّي WHERE الصفوف قبل إرجاعها، ولا يُبقي إلا الصفوف التي يكون الشرط عندها TRUE.',
          'معاملات المقارنة: = و <> ("لا يساوي" القياسي، ويعمل != أيضًا في كل قواعد البيانات الكبرى) و < و <= و > و >=.',
          'مقارنة النصوص حساسة لحالة الأحرف في PostgreSQL (\'baghdad\' <> \'Baghdad\')، بينما الترتيبات (collations) الافتراضية في MySQL غير حساسة لها.',
          'قارن بالنوع الصحيح: price > 20000 (رقم)، و departs_at >= \'2026-01-11\' (قيمة تاريخ)، و status = \'scheduled\' (نص بين علامتي اقتباس مفردتين).',
        ],
      },
      code: { lang: 'sql', src: `-- Which cities do our passengers come from? (each id once)
SELECT DISTINCT city_id
FROM passengers;

-- Expensive trips that are still scheduled
SELECT id, route_id, price
FROM trips
WHERE price > 20000
  AND status = 'scheduled';
-- id | route_id | price
--  1 |        1 | 25000
--  2 |        1 | 27000` },
      sources: [PG('tutorial-select.html', 'Querying a Table'), PG('functions-comparison.html', 'Comparison Functions and Operators')],
    },
    {
      id: 'sq1-5', minutes: 6, title: t('ORDER BY, LIMIT and OFFSET', 'ORDER BY و LIMIT و OFFSET'),
      points: {
        en: [
          'Without ORDER BY the row order is NOT guaranteed — it may change between runs, versions or after an update; always sort when order matters.',
          'ORDER BY price DESC, departs_at ASC sorts by price (high to low) and breaks ties by departure time; ASC is the default.',
          'In PostgreSQL NULLs sort last in ASC order (as if larger than any value); write NULLS FIRST / NULLS LAST to control it (MySQL and SQL Server put NULLs first in ASC).',
          'LIMIT n returns at most n rows and OFFSET k skips the first k rows: LIMIT 10 OFFSET 20 is "page 3" with 10 rows per page.',
          'Dialects: PostgreSQL, MySQL and SQLite use LIMIT/OFFSET; SQL Server uses SELECT TOP (n) or OFFSET k ROWS FETCH NEXT n ROWS ONLY (the SQL standard form, also supported by PostgreSQL).',
          'Large OFFSETs are slow because skipped rows are still read; for deep pagination prefer "keyset" paging: WHERE id > last_seen_id ORDER BY id LIMIT 10.',
        ],
        ar: [
          'بدون ORDER BY لا يكون ترتيب الصفوف مضمونًا، فقد يتغير بين تشغيل وآخر أو بين الإصدارات أو بعد تحديث؛ رتّب دائمًا عندما يهمّك الترتيب.',
          'يرتّب ORDER BY price DESC, departs_at ASC حسب السعر (من الأعلى إلى الأدنى) ويحسم التعادل بوقت المغادرة، و ASC هو الافتراضي.',
          'في PostgreSQL تأتي قيم NULL في الأخير عند الترتيب التصاعدي (كأنها أكبر من أي قيمة)؛ اكتب NULLS FIRST / NULLS LAST للتحكم بذلك (MySQL و SQL Server يضعان NULL أولًا في الترتيب التصاعدي).',
          'يُرجع LIMIT n على الأكثر n صفًا، ويتخطى OFFSET k أول k صفًا: LIMIT 10 OFFSET 20 هي "الصفحة 3" بعشرة صفوف لكل صفحة.',
          'اللهجات: PostgreSQL و MySQL و SQLite تستخدم LIMIT/OFFSET، أما SQL Server فيستخدم SELECT TOP (n) أو OFFSET k ROWS FETCH NEXT n ROWS ONLY (الصيغة القياسية التي يدعمها PostgreSQL أيضًا).',
          'قيم OFFSET الكبيرة بطيئة لأن الصفوف المتخطاة تُقرأ مع ذلك؛ وللتصفح العميق فضّل "التصفح بالمفتاح" (keyset): WHERE id > last_seen_id ORDER BY id LIMIT 10.',
        ],
      },
      code: { lang: 'sql', src: `-- Top 3 most expensive trips, earliest first on ties
SELECT id, price, departs_at
FROM trips
ORDER BY price DESC, departs_at
LIMIT 3;

-- Page 2 of passengers, 2 per page
SELECT id, full_name FROM passengers
ORDER BY id
LIMIT 2 OFFSET 2;           -- PostgreSQL / MySQL / SQLite

-- SQL Server equivalents
-- SELECT TOP (3) id, price FROM trips ORDER BY price DESC;
-- SELECT id, full_name FROM passengers ORDER BY id
--   OFFSET 2 ROWS FETCH NEXT 2 ROWS ONLY;` },
      sources: [PG('queries-order.html', 'Sorting Rows (ORDER BY)'), PG('queries-limit.html', 'LIMIT and OFFSET')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Passengers have city_id values 1, 2, 3, 1, 4, 5. How many rows does SELECT DISTINCT city_id FROM passengers; return?', 'قيم city_id عند المسافرين هي 1 و2 و3 و1 و4 و5. كم صفًا يُرجع SELECT DISTINCT city_id FROM passengers;؟'),
      options: ['6', '5', '4', '1'], answer: 1,
      why: t('DISTINCT keeps one copy of each value: 1, 2, 3, 4, 5 → 5 rows.', 'يُبقي DISTINCT نسخة واحدة من كل قيمة: 1 و2 و3 و4 و5 ← خمسة صفوف.') },
    { type: 'tf', q: t('Without ORDER BY, a database always returns rows in the order they were inserted.', 'بدون ORDER BY تُرجع قاعدة البيانات الصفوف دائمًا بترتيب إدخالها.'), answer: false,
      why: t('Row order is undefined without ORDER BY; it often looks like insertion order but can change at any time.', 'الترتيب غير محدد بدون ORDER BY؛ قد يبدو غالبًا كترتيب الإدخال لكنه قد يتغير في أي وقت.') },
    { type: 'fill', q: t('Rename the output column to "city".', 'أعد تسمية عمود الناتج إلى "city".'),
      template: 'SELECT name ___ city FROM cities;',
      options: ['AS', 'IS', 'TO', 'ON'], answer: 0,
      why: t('AS introduces a column alias (the keyword is optional in most databases, but AS is clearer).', 'تقدّم AS اسمًا مستعارًا للعمود (الكلمة اختيارية في معظم قواعد البيانات لكنها أوضح).') },
    { type: 'mcq', q: t('Passengers ordered by id are: Ali, Zainab, Omar, Noor, Hussein, Sara. What does ORDER BY id LIMIT 2 OFFSET 2 return?', 'المسافرون مرتبين حسب id هم: Ali و Zainab و Omar و Noor و Hussein و Sara. ماذا يُرجع ORDER BY id LIMIT 2 OFFSET 2؟'),
      options: ['Ali, Zainab', 'Zainab, Omar', 'Omar, Noor', 'Noor, Hussein'], answer: 2,
      why: t('OFFSET 2 skips Ali and Zainab, then LIMIT 2 takes the next two: Omar and Noor.', 'يتخطى OFFSET 2 كلًا من Ali و Zainab، ثم يأخذ LIMIT 2 الاثنين التاليين: Omar و Noor.') },
    { type: 'order', q: t('Put the clauses in the order you WRITE them in a query.', 'رتّب البنود بالترتيب الذي تكتبها به في الاستعلام.'),
      items: ['SELECT id, price', 'FROM trips', "WHERE status = 'scheduled'", 'ORDER BY price DESC', 'LIMIT 5'],
      why: t('The written order is SELECT → FROM → WHERE → ORDER BY → LIMIT.', 'ترتيب الكتابة هو SELECT ← FROM ← WHERE ← ORDER BY ← LIMIT.') },
    { type: 'bug', q: t('This query fails in PostgreSQL with "column scheduled does not exist". Which line is wrong?', 'يفشل هذا الاستعلام في PostgreSQL بالخطأ "column scheduled does not exist". أي سطر خاطئ؟'),
      lines: ['SELECT id, departs_at', 'FROM trips', 'WHERE status = "scheduled"', 'ORDER BY departs_at;'], answer: 2,
      why: t('Double quotes mean an identifier (a column name) in standard SQL. String values need single quotes: \'scheduled\'.', 'علامات الاقتباس المزدوجة تعني معرّفًا (اسم عمود) في SQL القياسية؛ والقيم النصية تحتاج علامات مفردة: \'scheduled\'.') },
    { type: 'mcq', q: t('Which column type is the best choice for a trip\'s departure date and time?', 'أي نوع عمود هو الخيار الأفضل لتاريخ ووقت مغادرة الرحلة؟'),
      options: ['text', 'real', 'integer', 'timestamp'], answer: 3,
      why: t('timestamp (or timestamptz) stores date-time values that sort, compare and support date arithmetic correctly.', 'يخزّن timestamp (أو timestamptz) قيم التاريخ والوقت بحيث تُرتَّب وتُقارَن وتدعم حسابات التاريخ بشكل صحيح.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Create the cities, routes and trips tables in a free online playground (or local SQLite/PostgreSQL), insert at least 5 cities, 5 routes and 8 trips, then write 5 queries: (1) all trips with selected columns and aliases, (2) distinct origin cities, (3) scheduled trips above 15,000 IQD, (4) the 3 longest routes, (5) page 2 of trips sorted by departure with 3 rows per page.',
      'أنشئ الجداول cities و routes و trips في بيئة تجريبية مجانية على الإنترنت (أو SQLite/PostgreSQL محليًا)، وأدخل 5 مدن و5 خطوط و8 رحلات على الأقل، ثم اكتب 5 استعلامات: (1) كل الرحلات بأعمدة مختارة وأسماء مستعارة، (2) مدن الانطلاق دون تكرار، (3) الرحلات المجدولة التي يزيد سعرها على 15,000 دينار، (4) أطول 3 خطوط، (5) الصفحة الثانية من الرحلات مرتبة حسب المغادرة بثلاثة صفوف لكل صفحة.'),
    checklist: t(['Each column has a sensible type (timestamp for dates, integer/numeric for money)', 'No SELECT * in the final queries', 'Aliases use AS and are readable', 'String values use single quotes', 'Every query that needs order has ORDER BY', 'Pagination uses LIMIT/OFFSET with a stable sort (e.g. departs_at, id)'],
      ['لكل عمود نوع مناسب (timestamp للتواريخ و integer/numeric للمال)', 'لا يوجد SELECT * في الاستعلامات النهائية', 'تستخدم الأسماء المستعارة AS وهي واضحة', 'القيم النصية بين علامات اقتباس مفردة', 'كل استعلام يحتاج ترتيبًا فيه ORDER BY', 'يستخدم التصفح LIMIT/OFFSET مع ترتيب ثابت (مثل departs_at ثم id)']),
    xp: 50,
  },
};

/* ============================== sq2 ============================== */
const sq2 = {
  id: 'sq2', level: 'beginner', icon: 'Filter',
  title: t('Filtering & Functions', 'التصفية والدوال'),
  desc: t('Combine conditions with AND/OR/NOT, use IN, BETWEEN and LIKE/ILIKE, handle NULL correctly with IS NULL and COALESCE, and transform values with string, numeric and date functions and CASE.',
    'ادمج الشروط بـ AND/OR/NOT، واستخدم IN و BETWEEN و LIKE/ILIKE، وتعامل مع NULL بشكل صحيح بـ IS NULL و COALESCE، وحوّل القيم بدوال النصوص والأرقام والتواريخ و CASE.'),
  lessons: [
    {
      id: 'sq2-1', minutes: 6, title: t('AND, OR, NOT and precedence', 'AND و OR و NOT وأولوية التنفيذ'),
      points: {
        en: [
          'AND keeps a row only if both conditions are true; OR keeps it if at least one is true; NOT inverts a condition.',
          'AND binds tighter than OR: a OR b AND c means a OR (b AND c) — a classic source of wrong results.',
          'Always add parentheses when mixing AND and OR: WHERE (status = \'scheduled\' OR status = \'completed\') AND price > 15000.',
          'NOT works with other operators: NOT IN, NOT BETWEEN, NOT LIKE, IS NOT NULL.',
          'SQL uses three-valued logic: a condition can be TRUE, FALSE or UNKNOWN (when NULL is involved), and WHERE keeps only TRUE rows.',
        ],
        ar: [
          'يُبقي AND الصف فقط إذا تحقق الشرطان معًا، ويُبقيه OR إذا تحقق أحدهما على الأقل، ويعكس NOT الشرط.',
          'الأولوية لـ AND على OR: فالتعبير a OR b AND c يعني a OR (b AND c)، وهذا مصدر كلاسيكي للنتائج الخاطئة.',
          'أضف الأقواس دائمًا عند خلط AND مع OR: WHERE (status = \'scheduled\' OR status = \'completed\') AND price > 15000.',
          'يعمل NOT مع معاملات أخرى: NOT IN و NOT BETWEEN و NOT LIKE و IS NOT NULL.',
          'تستخدم SQL منطقًا ثلاثي القيم: قد يكون الشرط TRUE أو FALSE أو UNKNOWN (عند وجود NULL)، ولا يُبقي WHERE إلا صفوف TRUE.',
        ],
      },
      code: { lang: 'sql', src: `-- WRONG: reads as scheduled OR (completed AND price > 15000)
SELECT id, status, price FROM trips
WHERE status = 'scheduled' OR status = 'completed' AND price > 15000;
-- returns trip 6 (scheduled, 7000) too!

-- RIGHT: parentheses make the intent explicit
SELECT id, status, price FROM trips
WHERE (status = 'scheduled' OR status = 'completed')
  AND price > 15000;
-- trips 1, 2, 3` },
      sources: [PG('functions-logical.html', 'Logical Operators'), PG('sql-syntax-lexical.html', 'Lexical Structure (operator precedence)')],
    },
    {
      id: 'sq2-2', minutes: 6, title: t('IN, BETWEEN, LIKE and ILIKE', 'IN و BETWEEN و LIKE و ILIKE'),
      points: {
        en: [
          'IN tests membership in a list: WHERE method IN (\'cash\', \'card\') is shorter and clearer than several ORs.',
          'BETWEEN a AND b is inclusive on both ends: price BETWEEN 10000 AND 20000 includes 10000 and 20000.',
          'For timestamps prefer a half-open range: departs_at >= \'2026-01-10\' AND departs_at < \'2026-01-11\' catches the whole day, while BETWEEN \'2026-01-10\' AND \'2026-01-10\' misses 08:00.',
          'LIKE matches patterns: % means any number of characters, _ means exactly one: phone LIKE \'078%\' finds numbers starting with 078.',
          'ILIKE is PostgreSQL\'s case-insensitive LIKE; in other databases use LOWER(name) LIKE \'%ali%\' (MySQL is already case-insensitive with default collations).',
          'A pattern that starts with % (LIKE \'%ali\') cannot use a normal B-tree index, so it scans the whole table.',
        ],
        ar: [
          'يختبر IN الانتماء إلى قائمة: WHERE method IN (\'cash\', \'card\') أقصر وأوضح من عدة OR.',
          'يشمل BETWEEN a AND b الطرفين: price BETWEEN 10000 AND 20000 يتضمن 10000 و 20000.',
          'مع الطوابع الزمنية فضّل مدى نصف مفتوح: departs_at >= \'2026-01-10\' AND departs_at < \'2026-01-11\' يلتقط اليوم كاملًا، بينما BETWEEN \'2026-01-10\' AND \'2026-01-10\' يفوّت الساعة 08:00.',
          'يطابق LIKE الأنماط: % تعني أي عدد من الأحرف و _ تعني حرفًا واحدًا بالضبط: phone LIKE \'078%\' يجد الأرقام التي تبدأ بـ 078.',
          'ILIKE هو LIKE غير الحساس لحالة الأحرف في PostgreSQL؛ وفي غيره استخدم LOWER(name) LIKE \'%ali%\' (و MySQL غير حساس أصلًا مع الترتيبات الافتراضية).',
          'النمط الذي يبدأ بـ % (LIKE \'%ali\') لا يستطيع استخدام فهرس B-tree عادي، فيفحص الجدول كله.',
        ],
      },
      code: { lang: 'sql', src: `-- Payments made in cash or by card
SELECT id, amount, method FROM payments
WHERE method IN ('cash', 'card');

-- Mid-priced trips (inclusive)
SELECT id, price FROM trips
WHERE price BETWEEN 10000 AND 20000;      -- 3, 4, 5

-- All trips leaving on 10 Jan 2026 (half-open range)
SELECT id, departs_at FROM trips
WHERE departs_at >= '2026-01-10' AND departs_at < '2026-01-11';

-- Names containing "ali", any case (PostgreSQL)
SELECT full_name FROM passengers
WHERE full_name ILIKE '%ali%';            -- Ali Hassan, Hussein Ali` },
      sources: [PG('functions-comparison.html', 'Comparison Functions and Operators'), PG('functions-matching.html', 'Pattern Matching')],
    },
    {
      id: 'sq2-3', minutes: 7, title: t('NULL, IS NULL and COALESCE', 'NULL و IS NULL و COALESCE'),
      points: {
        en: [
          'Any comparison with NULL gives UNKNOWN: email = NULL is never true, not even when email is NULL — so WHERE email = NULL returns no rows.',
          'Use IS NULL / IS NOT NULL to test for missing values: WHERE email IS NULL.',
          'Arithmetic and concatenation with NULL usually give NULL: price + NULL is NULL, and \'a\' || NULL is NULL in PostgreSQL.',
          'COALESCE(a, b, c) returns the first non-NULL argument: COALESCE(email, \'no email\') shows a placeholder instead of NULL.',
          'NULLIF(a, b) returns NULL when a = b; a common trick is x / NULLIF(y, 0) to avoid division-by-zero errors.',
          'Equivalents: MySQL has IFNULL(a, b), SQL Server has ISNULL(a, b), but COALESCE is standard and works everywhere.',
        ],
        ar: [
          'أي مقارنة مع NULL تعطي UNKNOWN: فالتعبير email = NULL لا يكون صحيحًا أبدًا حتى لو كان email فارغًا، لذلك لا يُرجع WHERE email = NULL أي صف.',
          'استخدم IS NULL / IS NOT NULL لفحص القيم المفقودة: WHERE email IS NULL.',
          'الحساب والدمج مع NULL يعطيان NULL غالبًا: price + NULL يساوي NULL، و \'a\' || NULL يساوي NULL في PostgreSQL.',
          'تُرجع COALESCE(a, b, c) أول وسيط غير NULL: فالتعبير COALESCE(email, \'no email\') يعرض نصًا بديلًا بدل NULL.',
          'تُرجع NULLIF(a, b) القيمة NULL عندما a = b، والحيلة الشائعة هي x / NULLIF(y, 0) لتجنّب خطأ القسمة على صفر.',
          'المكافئات: في MySQL توجد IFNULL(a, b)، وفي SQL Server توجد ISNULL(a, b)، لكن COALESCE قياسية وتعمل في كل مكان.',
        ],
      },
      example: t('A support agent needs a call list: SELECT full_name, COALESCE(email, phone) AS contact FROM passengers; — passengers without email show their phone instead.',
        'يحتاج موظف الدعم قائمة اتصال: SELECT full_name, COALESCE(email, phone) AS contact FROM passengers; — فيظهر هاتف المسافر الذي لا يملك بريدًا.'),
      code: { lang: 'sql', src: `-- Passengers with no email
SELECT full_name FROM passengers
WHERE email IS NULL;            -- Zainab Kareem, Hussein Ali

-- This returns NOTHING (comparison with NULL is UNKNOWN)
SELECT full_name FROM passengers
WHERE email = NULL;

-- Show a fallback value
SELECT full_name,
       COALESCE(email, 'no email') AS email
FROM passengers;` },
      sources: [PG('functions-conditional.html', 'Conditional Expressions (COALESCE, NULLIF)'), PG('functions-comparison.html', 'Comparison Predicates (IS NULL)')],
    },
    {
      id: 'sq2-4', minutes: 7, title: t('String, numeric and date functions', 'دوال النصوص والأرقام والتواريخ'),
      points: {
        en: [
          'String functions: UPPER, LOWER, LENGTH, TRIM, SUBSTRING(s FROM 1 FOR 3), REPLACE, and concatenation with || (standard, PostgreSQL, SQLite) or CONCAT() (MySQL, SQL Server, and PostgreSQL too).',
          'In MySQL || means logical OR by default, so use CONCAT(first, \' \', last) when you need portable code; SQL Server also supports + for strings.',
          'Numeric functions: ROUND(x, 2), CEIL, FLOOR, ABS, MOD; beware integer division — 7 / 2 is 3 in PostgreSQL, SQLite and SQL Server, so write 7 / 2.0 or CAST(7 AS numeric) / 2 to get 3.5 (MySQL\'s / returns 3.5000).',
          'Date functions in PostgreSQL: now(), CURRENT_DATE, EXTRACT(hour FROM departs_at), date_trunc(\'day\', departs_at), and interval arithmetic like departs_at + interval \'2 hours\'.',
          'Date functions differ most between dialects: MySQL has DATE_ADD and DATE_FORMAT, SQL Server has DATEADD/DATEPART, SQLite has date()/strftime().',
          'CAST(value AS type) converts between types (standard); PostgreSQL also has the shorthand value::type.',
        ],
        ar: [
          'دوال النصوص: UPPER و LOWER و LENGTH و TRIM و SUBSTRING(s FROM 1 FOR 3) و REPLACE، والدمج بـ || (قياسي، في PostgreSQL و SQLite) أو CONCAT() (في MySQL و SQL Server و PostgreSQL أيضًا).',
          'في MySQL تعني || "أو" المنطقية افتراضيًا، لذا استخدم CONCAT(first, \' \', last) عندما تحتاج شيفرة قابلة للنقل؛ ويدعم SQL Server أيضًا + للنصوص.',
          'دوال الأرقام: ROUND(x, 2) و CEIL و FLOOR و ABS و MOD؛ واحذر قسمة الأعداد الصحيحة — 7 / 2 تساوي 3 في PostgreSQL و SQLite و SQL Server، لذا اكتب 7 / 2.0 أو CAST(7 AS numeric) / 2 لتحصل على 3.5 (أما / في MySQL فتُرجع 3.5000).',
          'دوال التاريخ في PostgreSQL: now() و CURRENT_DATE و EXTRACT(hour FROM departs_at) و date_trunc(\'day\', departs_at)، وحساب الفترات مثل departs_at + interval \'2 hours\'.',
          'دوال التاريخ هي الأكثر اختلافًا بين اللهجات: في MySQL توجد DATE_ADD و DATE_FORMAT، وفي SQL Server توجد DATEADD/DATEPART، وفي SQLite توجد date()/strftime().',
          'يحوّل CAST(value AS type) بين الأنواع (قياسي)، ولدى PostgreSQL أيضًا الاختصار value::type.',
        ],
      },
      code: { lang: 'sql', src: `-- PostgreSQL
SELECT UPPER(full_name)                     AS name_caps,
       full_name || ' <' || COALESCE(email, '-') || '>' AS label,
       LENGTH(phone)                        AS digits
FROM passengers;

SELECT id,
       ROUND(base_price::numeric / distance_km, 1) AS iqd_per_km,
       7 / 2   AS int_div,      -- 3
       7 / 2.0 AS real_div      -- 3.5
FROM routes;

SELECT id,
       EXTRACT(hour FROM departs_at)        AS dep_hour,
       departs_at + interval '6 hours'      AS est_arrival
FROM trips;

-- MySQL: CONCAT(full_name, ' <', IFNULL(email, '-'), '>')` },
      sources: [PG('functions-string.html', 'String Functions'), PG('functions-datetime.html', 'Date/Time Functions')],
    },
    {
      id: 'sq2-5', minutes: 6, title: t('CASE expressions', 'تعابير CASE'),
      points: {
        en: [
          'CASE is SQL\'s if/else: CASE WHEN condition THEN result ... ELSE default END, and it returns a single value per row.',
          'Branches are tested top to bottom and the first true WHEN wins, so put the most specific conditions first.',
          'Without ELSE, rows that match no WHEN get NULL.',
          'The simple form compares one expression to values: CASE status WHEN \'scheduled\' THEN \'On time\' WHEN \'cancelled\' THEN \'Cancelled\' END.',
          'CASE can appear in SELECT, WHERE, ORDER BY and inside aggregates — e.g. a custom sort order or conditional counting.',
        ],
        ar: [
          'التعبير CASE هو if/else في SQL: CASE WHEN condition THEN result ... ELSE default END، ويُرجع قيمة واحدة لكل صف.',
          'تُختبر الفروع من الأعلى إلى الأسفل ويفوز أول WHEN صحيح، لذا ضع الشروط الأكثر تحديدًا أولًا.',
          'بدون ELSE تحصل الصفوف التي لا يطابقها أي WHEN على NULL.',
          'الصيغة البسيطة تقارن تعبيرًا واحدًا بقيم: CASE status WHEN \'scheduled\' THEN \'On time\' WHEN \'cancelled\' THEN \'Cancelled\' END.',
          'يمكن أن يظهر CASE في SELECT و WHERE و ORDER BY وداخل الدوال التجميعية، مثل ترتيب مخصص أو عدّ مشروط.',
        ],
      },
      code: { lang: 'sql', src: `SELECT id, distance_km,
       CASE
         WHEN distance_km >= 400 THEN 'long'
         WHEN distance_km >= 150 THEN 'medium'
         ELSE 'short'
       END AS trip_length
FROM routes
ORDER BY distance_km DESC;
-- 545 long, 370 medium, 350 medium, 160 medium, 105 short, 85 short

-- Custom sort: scheduled first, then completed, then cancelled
SELECT id, status FROM trips
ORDER BY CASE status WHEN 'scheduled' THEN 1
                     WHEN 'completed' THEN 2
                     ELSE 3 END, id;` },
      sources: [PG('functions-conditional.html', 'Conditional Expressions (CASE)'), MS('t-sql/language-elements/case-transact-sql', 'CASE (Transact-SQL)')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Zainab and Hussein have no email. What does SELECT full_name FROM passengers WHERE email = NULL; return?', 'لا يملك Zainab و Hussein بريدًا إلكترونيًا. ماذا يُرجع SELECT full_name FROM passengers WHERE email = NULL;؟'),
      options: t(['Zainab and Hussein', 'All 6 passengers', 'No rows', 'A syntax error'], ['Zainab و Hussein', 'كل المسافرين الستة', 'لا صفوف', 'خطأ صياغي']), answer: 2,
      why: t('email = NULL evaluates to UNKNOWN for every row, so nothing is returned. Use IS NULL.', 'يُقيَّم email = NULL إلى UNKNOWN لكل صف، فلا يُرجَع شيء. استخدم IS NULL.') },
    { type: 'tf', q: t('price BETWEEN 10000 AND 20000 includes trips priced exactly 10000 and 20000.', 'يتضمن price BETWEEN 10000 AND 20000 الرحلات التي سعرها 10000 أو 20000 بالضبط.'), answer: true,
      why: t('BETWEEN is inclusive on both ends: it equals price >= 10000 AND price <= 20000.', 'يشمل BETWEEN الطرفين، فهو يساوي price >= 10000 AND price <= 20000.') },
    { type: 'fill', q: t('Return the first non-NULL value.', 'أرجِع أول قيمة ليست NULL.'),
      template: "SELECT full_name, ___(email, phone) AS contact FROM passengers;",
      options: ['COALESCE', 'NULLIF', 'ISNULL', 'CAST'], answer: 0,
      why: t('COALESCE returns its first non-NULL argument and is standard SQL. ISNULL is SQL Server-only; NULLIF does the opposite job.', 'تُرجع COALESCE أول وسيط غير NULL وهي قياسية. أما ISNULL فخاصة بـ SQL Server، و NULLIF تؤدي عملًا معاكسًا.') },
    { type: 'mcq', q: t('In PostgreSQL, what is SELECT 7 / 2;?', 'في PostgreSQL، ما نتيجة SELECT 7 / 2;؟'),
      options: t(['3.5', '4', '3', 'An error'], ['3.5', '4', '3', 'خطأ']), answer: 2,
      why: t('Both operands are integers, so PostgreSQL does integer division and truncates to 3. Use 7 / 2.0 for 3.5.', 'كلا المعاملين عددان صحيحان، فيُجري PostgreSQL قسمة صحيحة ويقتطع إلى 3. استخدم 7 / 2.0 لتحصل على 3.5.') },
    { type: 'mcq', q: t('Which pattern finds phone numbers that start with 078?', 'أي نمط يجد أرقام الهواتف التي تبدأ بـ 078؟'),
      options: ["phone LIKE '%078'", "phone LIKE '078%'", "phone LIKE '078_'", "phone = '078%'"], answer: 1,
      why: t('% after the prefix means "any characters after 078". %078 means ends with 078, 078_ means exactly 4 characters, and = does not use wildcards.', 'تعني % بعد البادئة "أي أحرف بعد 078". أما %078 فتعني ينتهي بـ 078، و 078_ تعني أربعة أحرف بالضبط، و = لا تستخدم المحارف البديلة.') },
    { type: 'order', q: t('Put the parts of a searched CASE expression in order.', 'رتّب أجزاء تعبير CASE البحثي.'),
      items: ['CASE', "WHEN distance_km >= 400 THEN 'long'", "WHEN distance_km >= 150 THEN 'medium'", "ELSE 'short'", 'END'],
      why: t('CASE opens, WHENs are checked top to bottom (most specific first), ELSE is the fallback, END closes it.', 'يبدأ بـ CASE، وتُفحص فروع WHEN من الأعلى إلى الأسفل (الأكثر تحديدًا أولًا)، و ELSE هو البديل، و END يغلقه.') },
    { type: 'bug', q: t('The goal: scheduled OR completed trips that cost more than 15,000. Trip 6 (scheduled, 7,000) still appears. Which line is the bug?', 'الهدف: الرحلات المجدولة أو المكتملة التي تكلف أكثر من 15,000. لكن الرحلة 6 (مجدولة، 7,000) ما زالت تظهر. أي سطر فيه الخطأ؟'),
      lines: ['SELECT id, status, price', 'FROM trips', "WHERE status = 'scheduled' OR status = 'completed' AND price > 15000", 'ORDER BY price DESC;'], answer: 2,
      why: t('AND is evaluated before OR, so the price check only applies to completed trips. Wrap the OR in parentheses.', 'يُقيَّم AND قبل OR، فلا ينطبق شرط السعر إلا على الرحلات المكتملة. ضع OR بين قوسين.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write a "passenger & trip report" script with 6 queries on the course schema: (1) passengers whose name contains "ali" in any case, (2) passengers with no email showing their phone as contact via COALESCE, (3) trips departing on a given day using a half-open range, (4) routes with a CASE label short/medium/long, (5) trips with estimated arrival = departs_at + 6 hours, (6) payments in cash or ZainCash using IN. Note the MySQL equivalent for any PostgreSQL-only syntax you use.',
      'اكتب سكربت "تقرير المسافرين والرحلات" فيه 6 استعلامات على مخطط الدورة: (1) المسافرون الذين يحتوي اسمهم على "ali" بأي حالة أحرف، (2) المسافرون بلا بريد مع عرض هاتفهم كوسيلة اتصال عبر COALESCE، (3) الرحلات المغادرة في يوم معيّن باستخدام مدى نصف مفتوح، (4) الخطوط مع تسمية CASE قصير/متوسط/طويل، (5) الرحلات مع وقت الوصول المتوقع = departs_at + 6 ساعات، (6) المدفوعات نقدًا أو بـ ZainCash باستخدام IN. اذكر مكافئ MySQL لأي صياغة خاصة بـ PostgreSQL تستخدمها.'),
    checklist: t(['No = NULL or <> NULL anywhere; IS NULL / IS NOT NULL is used', 'Mixed AND/OR conditions are wrapped in parentheses', 'Date filters use >= start AND < next day', 'CASE has an ELSE branch and conditions go from most to least specific', 'Integer division is avoided where decimals are expected', 'PostgreSQL-only syntax (ILIKE, ::, interval) has a MySQL note'],
      ['لا يوجد = NULL أو <> NULL في أي مكان، وتُستخدم IS NULL / IS NOT NULL', 'الشروط المختلطة من AND/OR محاطة بأقواس', 'مرشحات التاريخ تستخدم >= البداية AND < اليوم التالي', 'لتعبير CASE فرع ELSE والشروط من الأكثر تحديدًا إلى الأقل', 'تُتجنّب القسمة الصحيحة حيث يُتوقَّع كسر عشري', 'لكل صياغة خاصة بـ PostgreSQL (مثل ILIKE و :: و interval) ملاحظة لمكافئ MySQL']),
    xp: 50,
  },
};

/* ============================== sq3 ============================== */
const sq3 = {
  id: 'sq3', level: 'intermediate', icon: 'Sigma',
  title: t('Aggregation', 'التجميع'),
  desc: t('Summarize data with COUNT, SUM, AVG, MIN and MAX, understand COUNT(*) vs COUNT(column), group rows with GROUP BY, filter groups with HAVING, and learn the logical order in which a query is evaluated.',
    'لخّص البيانات بـ COUNT و SUM و AVG و MIN و MAX، وافهم الفرق بين COUNT(*) و COUNT(column)، واجمع الصفوف بـ GROUP BY، وصفِّ المجموعات بـ HAVING، وتعلّم الترتيب المنطقي الذي يُقيَّم به الاستعلام.'),
  lessons: [
    {
      id: 'sq3-1', minutes: 6, title: t('Aggregate functions', 'الدوال التجميعية'),
      points: {
        en: [
          'Aggregate functions turn many rows into one value: COUNT (how many), SUM (total), AVG (mean), MIN and MAX (smallest / largest).',
          'Without GROUP BY, an aggregate query returns exactly one row for the whole table (or for the rows that pass WHERE).',
          'SUM, AVG, MIN and MAX ignore NULL values; on an empty input SUM and AVG return NULL, not 0 — wrap them in COALESCE(SUM(x), 0) for reports.',
          'AVG of an integer column returns numeric in PostgreSQL (17833.33…), but be careful with manual math like SUM(x) / COUNT(x) on integers, which truncates.',
          'MIN and MAX also work on text and dates: MIN(departs_at) is the earliest departure.',
          'You cannot mix aggregates and plain columns in the same SELECT without GROUP BY: SELECT status, COUNT(*) FROM trips; is an error in PostgreSQL.',
        ],
        ar: [
          'تحوّل الدوال التجميعية صفوفًا كثيرة إلى قيمة واحدة: COUNT (العدد) و SUM (المجموع) و AVG (المتوسط) و MIN و MAX (الأصغر / الأكبر).',
          'بدون GROUP BY يُرجع استعلام التجميع صفًا واحدًا بالضبط للجدول كله (أو للصفوف التي تجتاز WHERE).',
          'تتجاهل SUM و AVG و MIN و MAX قيم NULL، وعلى مدخلات فارغة تُرجع SUM و AVG القيمة NULL لا 0 — غلّفها بـ COALESCE(SUM(x), 0) في التقارير.',
          'تُرجع AVG لعمود صحيح نوع numeric في PostgreSQL (17833.33…)، لكن احذر الحساب اليدوي مثل SUM(x) / COUNT(x) على أعداد صحيحة لأنه يقتطع الكسر.',
          'تعمل MIN و MAX أيضًا على النصوص والتواريخ: MIN(departs_at) هو أبكر موعد مغادرة.',
          'لا يمكنك خلط الدوال التجميعية مع أعمدة عادية في SELECT نفسه بدون GROUP BY: SELECT status, COUNT(*) FROM trips; خطأ في PostgreSQL.',
        ],
      },
      code: { lang: 'sql', src: `SELECT COUNT(*)        AS trips,
       SUM(price)      AS total_iqd,      -- 107000
       ROUND(AVG(price), 2) AS avg_iqd,   -- 17833.33
       MIN(price)      AS cheapest,       -- 7000
       MAX(departs_at) AS last_departure  -- 2026-01-13 10:00
FROM trips;

-- Cash collected (one row)
SELECT COALESCE(SUM(amount), 0) AS cash_iqd
FROM payments
WHERE method = 'cash';                    -- 40000` },
      sources: [PG('functions-aggregate.html', 'Aggregate Functions'), PG('tutorial-agg.html', 'Aggregate Functions (Tutorial)')],
    },
    {
      id: 'sq3-2', minutes: 5, title: t('COUNT(*) vs COUNT(column) vs COUNT(DISTINCT)', 'الفرق بين COUNT(*) و COUNT(column) و COUNT(DISTINCT)'),
      points: {
        en: [
          'COUNT(*) counts rows, no matter what they contain — including rows full of NULLs.',
          'COUNT(email) counts only rows where email IS NOT NULL: with 6 passengers and 2 missing emails, COUNT(*) = 6 and COUNT(email) = 4.',
          'COUNT(DISTINCT city_id) counts different non-NULL values: how many cities our passengers come from.',
          'COUNT(1) is just another way to write COUNT(*); modern planners treat them the same, so prefer the clearer COUNT(*).',
          'PostgreSQL (and SQLite) support the standard FILTER clause: COUNT(*) FILTER (WHERE status = \'confirmed\'); elsewhere use SUM(CASE WHEN ... THEN 1 ELSE 0 END).',
        ],
        ar: [
          'يعدّ COUNT(*) الصفوف أيًا كان محتواها، بما فيها الصفوف المليئة بقيم NULL.',
          'يعدّ COUNT(email) الصفوف التي فيها email IS NOT NULL فقط: مع 6 مسافرين ينقص بريد اثنين منهم يكون COUNT(*) = 6 و COUNT(email) = 4.',
          'يعدّ COUNT(DISTINCT city_id) القيم المختلفة غير الفارغة: من كم مدينة يأتي مسافرونا.',
          'COUNT(1) مجرد طريقة أخرى لكتابة COUNT(*)، والمخططات الحديثة تعاملهما بالطريقة نفسها، لذا فضّل COUNT(*) الأوضح.',
          'يدعم PostgreSQL (و SQLite) بند FILTER القياسي: COUNT(*) FILTER (WHERE status = \'confirmed\')، وفي غيرهما استخدم SUM(CASE WHEN ... THEN 1 ELSE 0 END).',
        ],
      },
      code: { lang: 'sql', src: `SELECT COUNT(*)                AS passengers,     -- 6
       COUNT(email)            AS with_email,     -- 4
       COUNT(DISTINCT city_id) AS cities          -- 5
FROM passengers;

-- Conditional counts in one pass
SELECT COUNT(*) FILTER (WHERE status = 'confirmed') AS confirmed,   -- PostgreSQL/SQLite
       SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending  -- portable
FROM bookings;                                     -- 6 | 1` },
      sources: [PG('functions-aggregate.html', 'Aggregate Functions'), PG('sql-expressions.html', 'Value Expressions (aggregate FILTER)')],
    },
    {
      id: 'sq3-3', minutes: 7, title: t('GROUP BY', 'GROUP BY'),
      points: {
        en: [
          'GROUP BY splits rows into groups that share the same value(s), then each aggregate is computed per group — one result row per group.',
          'Every column in SELECT must either be in GROUP BY or be inside an aggregate; otherwise the database does not know which value to show.',
          'You can group by several columns: GROUP BY route_id, status gives one row per (route, status) pair.',
          'PostgreSQL lets you skip a column in GROUP BY if you grouped by the table\'s primary key (functional dependency); MySQL with ONLY_FULL_GROUP_BY behaves similarly, while old MySQL modes silently picked a random value.',
          'Rows where the grouping column is NULL form their own single group.',
          'Grouping does not sort; add ORDER BY if you want the groups in a particular order.',
        ],
        ar: [
          'يقسّم GROUP BY الصفوف إلى مجموعات تشترك في القيمة (أو القيم) نفسها، ثم تُحسب كل دالة تجميعية لكل مجموعة، فيكون صف ناتج واحد لكل مجموعة.',
          'يجب أن يكون كل عمود في SELECT إما ضمن GROUP BY وإما داخل دالة تجميعية، وإلا فلن تعرف قاعدة البيانات أي قيمة تعرض.',
          'يمكنك التجميع بعدة أعمدة: GROUP BY route_id, status يعطي صفًا واحدًا لكل زوج (خط، حالة).',
          'يسمح PostgreSQL بإغفال عمود من GROUP BY إذا جمّعت بالمفتاح الأساسي للجدول (الاعتماد الوظيفي)، ويتصرف MySQL مع ONLY_FULL_GROUP_BY بشكل مشابه، بينما كانت أوضاع MySQL القديمة تختار قيمة عشوائية بصمت.',
          'الصفوف التي يكون عمود التجميع فيها NULL تشكّل مجموعة واحدة خاصة بها.',
          'التجميع لا يرتّب؛ أضف ORDER BY إن أردت المجموعات بترتيب معيّن.',
        ],
      },
      code: { lang: 'sql', src: `-- Bookings per trip
SELECT trip_id, COUNT(*) AS seats_booked
FROM bookings
GROUP BY trip_id
ORDER BY seats_booked DESC, trip_id;
-- 1 | 3
-- 4 | 2
-- 2 | 1   3 | 1   5 | 1

-- Revenue per payment method
SELECT method, SUM(amount) AS total_iqd, COUNT(*) AS payments
FROM payments
GROUP BY method
ORDER BY total_iqd DESC;
-- card 50000 (3) | cash 40000 (3) | zaincash 27000 (1)` },
      sources: [PG('queries-table-expressions.html', 'Table Expressions (GROUP BY and HAVING)'), MY('group-by-handling.html', 'MySQL Handling of GROUP BY')],
    },
    {
      id: 'sq3-4', minutes: 6, title: t('HAVING vs WHERE', 'الفرق بين HAVING و WHERE'),
      points: {
        en: [
          'WHERE filters individual rows BEFORE grouping; HAVING filters whole groups AFTER the aggregates are computed.',
          'Aggregates are not allowed in WHERE: WHERE COUNT(*) > 1 is an error — use HAVING COUNT(*) > 1.',
          'Put row-level conditions in WHERE (e.g. status = \'confirmed\') so fewer rows are grouped; this is clearer and usually faster.',
          'HAVING can use any aggregate, even one that is not in the select list: HAVING SUM(amount) >= 25000.',
          'A query can use both: WHERE picks the rows, GROUP BY groups them, HAVING keeps only the interesting groups.',
        ],
        ar: [
          'يصفّي WHERE الصفوف المفردة قبل التجميع، ويصفّي HAVING المجموعات الكاملة بعد حساب الدوال التجميعية.',
          'لا يُسمح بالدوال التجميعية في WHERE: فالتعبير WHERE COUNT(*) > 1 خطأ — استخدم HAVING COUNT(*) > 1.',
          'ضع الشروط الخاصة بالصفوف في WHERE (مثل status = \'confirmed\') ليُجمَّع عدد أقل من الصفوف؛ هذا أوضح وأسرع عادة.',
          'يمكن أن يستخدم HAVING أي دالة تجميعية حتى لو لم تكن في قائمة الاختيار: HAVING SUM(amount) >= 25000.',
          'يمكن أن يستخدم الاستعلام الاثنين: يختار WHERE الصفوف، ويجمّعها GROUP BY، ويُبقي HAVING المجموعات المهمة فقط.',
        ],
      },
      example: t('"Which passengers have 2 or more confirmed bookings?" — WHERE status = \'confirmed\' removes other rows, GROUP BY passenger_id, HAVING COUNT(*) >= 2 keeps Ali (3 bookings).',
        '"أي المسافرين لديهم حجزان مؤكدان أو أكثر؟" — يحذف WHERE status = \'confirmed\' الصفوف الأخرى، ثم GROUP BY passenger_id، ثم يُبقي HAVING COUNT(*) >= 2 المسافر Ali (3 حجوزات).'),
      code: { lang: 'sql', src: `SELECT passenger_id, COUNT(*) AS confirmed_bookings
FROM bookings
WHERE status = 'confirmed'        -- row filter (before grouping)
GROUP BY passenger_id
HAVING COUNT(*) >= 2;             -- group filter (after grouping)
-- passenger_id 1 | 3

-- Trips with at least 2 bookings of any status
SELECT trip_id, COUNT(*) AS n
FROM bookings
GROUP BY trip_id
HAVING COUNT(*) >= 2;             -- trip 1 (3), trip 4 (2)` },
      sources: [PG('tutorial-agg.html', 'Aggregate Functions (WHERE vs HAVING)'), PG('queries-table-expressions.html', 'The GROUP BY and HAVING Clauses')],
    },
    {
      id: 'sq3-5', minutes: 6, title: t('Logical order of query execution', 'الترتيب المنطقي لتنفيذ الاستعلام'),
      points: {
        en: [
          'You write SELECT first, but the database evaluates a query logically in this order: FROM (and JOINs) → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/OFFSET.',
          'That is why a column alias defined in SELECT cannot be used in WHERE: WHERE runs before SELECT creates the alias.',
          'ORDER BY runs after SELECT, so it CAN use aliases: ORDER BY total_iqd DESC works.',
          'PostgreSQL does not allow output aliases in HAVING; repeat the expression (HAVING SUM(amount) > 30000). MySQL and SQLite are more lenient here.',
          'This is the LOGICAL order that defines the result; the physical plan may differ (e.g. using an index), but the answer must be the same.',
        ],
        ar: [
          'تكتب SELECT أولًا، لكن قاعدة البيانات تقيّم الاستعلام منطقيًا بهذا الترتيب: FROM (والربط JOIN) ← WHERE ← GROUP BY ← HAVING ← SELECT ← DISTINCT ← ORDER BY ← LIMIT/OFFSET.',
          'لهذا لا يمكن استخدام اسم مستعار معرّف في SELECT داخل WHERE: فـ WHERE يُنفَّذ قبل أن ينشئ SELECT الاسم المستعار.',
          'يُنفَّذ ORDER BY بعد SELECT، لذا يمكنه استخدام الأسماء المستعارة: ORDER BY total_iqd DESC يعمل.',
          'لا يسمح PostgreSQL بأسماء الناتج المستعارة في HAVING؛ كرّر التعبير (HAVING SUM(amount) > 30000). أما MySQL و SQLite فأكثر تساهلًا هنا.',
          'هذا هو الترتيب المنطقي الذي يحدد النتيجة؛ وقد تختلف الخطة الفعلية (مثل استخدام فهرس) لكن يجب أن تبقى الإجابة نفسها.',
        ],
      },
      code: { lang: 'sql', src: `-- ERROR in PostgreSQL: column "fare" does not exist
-- SELECT id, price * 1.1 AS fare FROM trips WHERE fare > 20000;

-- Fix: repeat the expression in WHERE (or use a subquery/CTE)
SELECT id, price * 1.1 AS fare
FROM trips
WHERE price * 1.1 > 20000
ORDER BY fare DESC;          -- alias is fine in ORDER BY` },
      sources: [PG('sql-select.html', 'SELECT (Description of processing order)'), LITE('lang_select.html', 'SELECT')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('6 passengers, 2 of them with email = NULL. What does SELECT COUNT(*), COUNT(email) FROM passengers; return?', 'لدينا 6 مسافرين، اثنان منهم email = NULL. ماذا يُرجع SELECT COUNT(*), COUNT(email) FROM passengers;؟'),
      options: ['6, 6', '4, 4', '6, 4', '4, 6'], answer: 2,
      why: t('COUNT(*) counts all rows (6); COUNT(email) skips NULLs (4).', 'يعدّ COUNT(*) كل الصفوف (6)، ويتخطى COUNT(email) قيم NULL (4).') },
    { type: 'tf', q: t('HAVING can filter on aggregate results, while WHERE cannot use aggregates.', 'يستطيع HAVING التصفية بنتائج الدوال التجميعية، بينما لا يستطيع WHERE استخدامها.'), answer: true,
      why: t('WHERE runs before grouping, so aggregates do not exist yet; HAVING runs after.', 'يُنفَّذ WHERE قبل التجميع فلا تكون الدوال التجميعية موجودة بعد، أما HAVING فيُنفَّذ بعده.') },
    { type: 'fill', q: t('Keep only trips with more than one booking.', 'أبقِ فقط الرحلات التي لها أكثر من حجز واحد.'),
      template: 'SELECT trip_id, COUNT(*) FROM bookings GROUP BY trip_id ___ COUNT(*) > 1;',
      options: ['WHERE', 'HAVING', 'FILTER', 'ON'], answer: 1,
      why: t('Filtering groups by an aggregate is HAVING\'s job.', 'تصفية المجموعات بدالة تجميعية هي وظيفة HAVING.') },
    { type: 'order', q: t('Order the clauses by LOGICAL evaluation (not the order you write them).', 'رتّب البنود حسب التقييم المنطقي (لا ترتيب كتابتها).'),
      items: ['FROM', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY', 'LIMIT'],
      why: t('Rows are fetched, filtered, grouped, groups filtered, columns computed, then sorted and limited.', 'تُجلب الصفوف ثم تُصفّى ثم تُجمَّع ثم تُصفّى المجموعات ثم تُحسب الأعمدة ثم تُرتَّب وتُحدّ.') },
    { type: 'bug', q: t('Which line makes this query fail?', 'أي سطر يجعل هذا الاستعلام يفشل؟'),
      lines: ['SELECT trip_id, COUNT(*) AS seats_sold', 'FROM bookings', 'WHERE COUNT(*) > 1', 'GROUP BY trip_id;'], answer: 2,
      why: t('Aggregates are not allowed in WHERE. Move the condition to HAVING COUNT(*) > 1 after GROUP BY.', 'لا يُسمح بالدوال التجميعية في WHERE. انقل الشرط إلى HAVING COUNT(*) > 1 بعد GROUP BY.') },
    { type: 'mcq', q: t('Bookings per trip are: trip 1 → 3, trip 2 → 1, trip 3 → 1, trip 4 → 2, trip 5 → 1. How many rows does ... GROUP BY trip_id HAVING COUNT(*) >= 2 return?', 'عدد الحجوزات لكل رحلة: الرحلة 1 ← 3، والرحلة 2 ← 1، والرحلة 3 ← 1، والرحلة 4 ← 2، والرحلة 5 ← 1. كم صفًا يُرجع ... GROUP BY trip_id HAVING COUNT(*) >= 2؟'),
      options: ['2', '1', '3', '5'], answer: 0,
      why: t('Only trips 1 (3) and 4 (2) have at least 2 bookings.', 'الرحلتان 1 (3) و 4 (2) فقط لديهما حجزان على الأقل.') },
    { type: 'mcq', q: t('Cash payments are 25000, 10000 and 5000; NULL amounts do not exist. What is SUM(amount) WHERE method = \'cash\'?', 'المدفوعات النقدية هي 25000 و 10000 و 5000، ولا توجد مبالغ NULL. ما قيمة SUM(amount) WHERE method = \'cash\'؟'),
      options: ['3', '13333', '25000', '40000'], answer: 3,
      why: t('SUM adds the values: 25000 + 10000 + 5000 = 40000. (COUNT would be 3, AVG ≈ 13333.)', 'يجمع SUM القيم: 25000 + 10000 + 5000 = 40000. (أما COUNT فيساوي 3 و AVG تقريبًا 13333.)') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a "daily operations dashboard" query set: (1) total trips, revenue and average price, (2) bookings per trip status, (3) revenue per payment method with COALESCE for empty results, (4) passengers with 2+ confirmed bookings, (5) per route: number of trips, cheapest and most expensive price, only for routes with more than one trip, (6) confirmed vs pending counts in one row using FILTER and the portable CASE form.',
      'ابنِ مجموعة استعلامات "لوحة العمليات اليومية": (1) إجمالي الرحلات والإيراد ومتوسط السعر، (2) الحجوزات حسب حالة الرحلة، (3) الإيراد لكل طريقة دفع مع COALESCE للنتائج الفارغة، (4) المسافرون الذين لديهم حجزان مؤكدان أو أكثر، (5) لكل خط: عدد الرحلات وأرخص وأغلى سعر، للخطوط التي فيها أكثر من رحلة فقط، (6) عدد المؤكد مقابل المعلّق في صف واحد باستخدام FILTER وصيغة CASE القابلة للنقل.'),
    checklist: t(['Every non-aggregated SELECT column appears in GROUP BY', 'Row conditions are in WHERE, aggregate conditions in HAVING', 'COUNT(*) vs COUNT(col) is chosen deliberately', 'SUM/AVG results that may be empty are wrapped in COALESCE', 'Results are sorted with ORDER BY (aliases allowed there)', 'No alias is used in WHERE or (PostgreSQL) HAVING'],
      ['كل عمود غير مجمَّع في SELECT موجود في GROUP BY', 'شروط الصفوف في WHERE وشروط الدوال التجميعية في HAVING', 'الاختيار بين COUNT(*) و COUNT(col) مقصود', 'نتائج SUM/AVG التي قد تكون فارغة مغلّفة بـ COALESCE', 'النتائج مرتبة بـ ORDER BY (والأسماء المستعارة مسموحة هناك)', 'لا يُستخدم اسم مستعار في WHERE أو في HAVING (في PostgreSQL)']),
    xp: 50,
  },
};

/* ============================== sq4 ============================== */
const sq4 = {
  id: 'sq4', level: 'intermediate', icon: 'Merge',
  title: t('Joins', 'الربط (Joins)'),
  desc: t('Combine tables with INNER, LEFT, RIGHT, FULL OUTER and CROSS joins, join a table to itself, chain 3+ tables, stack results with UNION vs UNION ALL, and avoid the classic row-multiplication mistake.',
    'اربط الجداول بـ INNER و LEFT و RIGHT و FULL OUTER و CROSS، واربط الجدول بنفسه، وسلسِل 3 جداول أو أكثر، واجمع النتائج فوق بعضها بـ UNION مقابل UNION ALL، وتجنّب الخطأ الكلاسيكي في تضاعف الصفوف.'),
  lessons: [
    {
      id: 'sq4-1', minutes: 7, title: t('INNER JOIN', 'INNER JOIN'),
      points: {
        en: [
          'A join combines rows from two tables using a condition, usually foreign key = primary key: JOIN trips t ON t.id = b.trip_id.',
          'INNER JOIN (or just JOIN) keeps only pairs that match on both sides; a route with no trips disappears from the result.',
          'Use short table aliases (b, t, r) and qualify every column (t.price) so the query is readable and unambiguous.',
          'If both tables have a column with the same name (id), an unqualified reference raises "column reference is ambiguous".',
          'USING (col) is a shortcut when both columns share the same name; NATURAL JOIN guesses columns by name and is risky — avoid it.',
          'The old comma syntax FROM a, b WHERE a.id = b.a_id still works but makes it easy to forget the condition; prefer explicit JOIN ... ON.',
        ],
        ar: [
          'يدمج الربط صفوفًا من جدولين باستخدام شرط، وعادة يكون المفتاح الأجنبي = المفتاح الأساسي: JOIN trips t ON t.id = b.trip_id.',
          'يُبقي INNER JOIN (أو JOIN فقط) الأزواج المتطابقة من الطرفين فقط، فالخط الذي لا رحلات له يختفي من النتيجة.',
          'استخدم أسماء مستعارة قصيرة للجداول (b و t و r) وأسند كل عمود إلى جدوله (t.price) ليكون الاستعلام مقروءًا وغير ملتبس.',
          'إذا كان في الجدولين عمود بالاسم نفسه (id) فإن الإشارة إليه دون تحديد الجدول تسبب الخطأ "column reference is ambiguous".',
          'الصيغة USING (col) اختصار عندما يتشارك العمودان الاسم نفسه، أما NATURAL JOIN فيخمّن الأعمدة من أسمائها وهو خطِر — تجنّبه.',
          'الصيغة القديمة بالفاصلة FROM a, b WHERE a.id = b.a_id ما زالت تعمل لكنها تسهّل نسيان الشرط؛ فضّل JOIN ... ON الصريح.',
        ],
      },
      code: { lang: 'sql', src: `-- Each booking with the passenger's name and the trip's price
SELECT b.id, p.full_name, t.departs_at, t.price
FROM bookings   b
JOIN passengers p ON p.id = b.passenger_id
JOIN trips      t ON t.id = b.trip_id
WHERE b.status = 'confirmed'
ORDER BY t.departs_at;` },
      sources: [PG('tutorial-join.html', 'Joins Between Tables'), PG('queries-table-expressions.html', 'Joined Tables')],
    },
    {
      id: 'sq4-2', minutes: 7, title: t('LEFT, RIGHT and FULL OUTER JOIN', 'LEFT و RIGHT و FULL OUTER JOIN'),
      points: {
        en: [
          'LEFT JOIN keeps every row from the left table; when there is no match, the right side\'s columns are filled with NULL.',
          'Anti-join pattern: LEFT JOIN ... WHERE right.id IS NULL finds rows with NO match — e.g. passengers who never booked (NOT EXISTS is an equivalent alternative).',
          'Careful: a condition on the right table placed in WHERE (WHERE b.status = \'confirmed\') removes the NULL rows and silently turns the LEFT JOIN into an INNER JOIN; put it in ON instead.',
          'RIGHT JOIN is the mirror of LEFT JOIN; most teams rewrite it as a LEFT JOIN by swapping the table order for readability.',
          'FULL OUTER JOIN keeps unmatched rows from both sides; PostgreSQL, SQL Server and SQLite (3.39+) support it, but MySQL does not — emulate it with LEFT JOIN UNION RIGHT JOIN.',
        ],
        ar: [
          'يُبقي LEFT JOIN كل صف من الجدول الأيسر، وعند عدم وجود تطابق تُملأ أعمدة الطرف الأيمن بـ NULL.',
          'نمط الربط العكسي (anti-join): LEFT JOIN ... WHERE right.id IS NULL يجد الصفوف التي لا تطابق لها — مثل المسافرين الذين لم يحجزوا أبدًا (و NOT EXISTS بديل مكافئ).',
          'انتبه: وضع شرط على الجدول الأيمن داخل WHERE (WHERE b.status = \'confirmed\') يحذف صفوف NULL ويحوّل LEFT JOIN بصمت إلى INNER JOIN؛ ضعه في ON بدلًا من ذلك.',
          'RIGHT JOIN صورة معكوسة لـ LEFT JOIN، ومعظم الفرق تعيد كتابته كـ LEFT JOIN بتبديل ترتيب الجداول لسهولة القراءة.',
          'يُبقي FULL OUTER JOIN الصفوف غير المتطابقة من الطرفين؛ ويدعمه PostgreSQL و SQL Server و SQLite (3.39+) لكن MySQL لا يدعمه — حاكِه بـ LEFT JOIN UNION RIGHT JOIN.',
        ],
      },
      code: { lang: 'sql', src: `-- Every trip with its number of confirmed bookings (0 if none)
SELECT t.id, COUNT(b.id) AS confirmed
FROM trips t
LEFT JOIN bookings b
       ON b.trip_id = t.id
      AND b.status = 'confirmed'      -- condition in ON keeps empty trips
GROUP BY t.id
ORDER BY t.id;
-- 1|2  2|1  3|1  4|2  5|0  6|0

-- Passengers who never booked (anti-join)
SELECT p.full_name
FROM passengers p
LEFT JOIN bookings b ON b.passenger_id = p.id
WHERE b.id IS NULL;                   -- Sara Mahmoud` },
      sources: [PG('tutorial-join.html', 'Joins Between Tables (outer joins)'), MY('join.html', 'JOIN Clause')],
    },
    {
      id: 'sq4-3', minutes: 6, title: t('CROSS JOIN and self join', 'CROSS JOIN والربط الذاتي'),
      points: {
        en: [
          'CROSS JOIN returns every combination (the Cartesian product): 4 buses × 6 cities = 24 rows.',
          'It is useful on purpose — e.g. building a schedule grid of every bus × every day — but dangerous by accident when a join condition is missing.',
          'A self join joins a table to itself with two different aliases; it answers questions about relationships inside one table.',
          'In our schema passengers.referred_by points to another passenger, so a self join shows "who referred whom".',
          'routes has two foreign keys to cities (origin_id and dest_id), so you join cities twice with two aliases to get both names.',
        ],
        ar: [
          'يُرجع CROSS JOIN كل التوليفات (الضرب الديكارتي): 4 حافلات × 6 مدن = 24 صفًا.',
          'هو مفيد عن قصد — مثل بناء جدول مواعيد لكل حافلة × كل يوم — لكنه خطِر عن غير قصد عندما يُنسى شرط الربط.',
          'الربط الذاتي يربط الجدول بنفسه باسمين مستعارين مختلفين، ويجيب عن أسئلة العلاقات داخل جدول واحد.',
          'في مخططنا يشير passengers.referred_by إلى مسافر آخر، فيُظهر الربط الذاتي "من دعا من".',
          'في routes مفتاحان أجنبيان إلى cities (origin_id و dest_id)، لذا تربط cities مرتين باسمين مستعارين لتحصل على الاسمين.',
        ],
      },
      code: { lang: 'sql', src: `-- Route names: join cities twice
SELECT r.id, o.name AS origin, d.name AS destination, r.distance_km
FROM routes r
JOIN cities o ON o.id = r.origin_id
JOIN cities d ON d.id = r.dest_id
ORDER BY r.id;
-- 1 Baghdad → Basra 545 ...

-- Self join: who referred whom (LEFT keeps people with no referrer)
SELECT p.full_name, ref.full_name AS referred_by
FROM passengers p
LEFT JOIN passengers ref ON ref.id = p.referred_by;

-- Every bus in every city (24 rows)
SELECT bu.plate, c.name FROM buses bu CROSS JOIN cities c;` },
      sources: [PG('queries-table-expressions.html', 'Joined Tables (CROSS JOIN)'), LITE('lang_select.html', 'SELECT (join operators)')],
    },
    {
      id: 'sq4-4', minutes: 7, title: t('Joining 3+ tables and row multiplication', 'ربط 3 جداول أو أكثر وتضاعف الصفوف'),
      points: {
        en: [
          'Chain joins step by step along foreign keys: bookings → trips → routes → cities; each JOIN adds one table to the growing result.',
          'In a one-to-many join, the "one" side is repeated for each matching "many" row — that is expected, but it changes what SUM and COUNT mean.',
          'Row multiplication: booking 7 has two payments, so joining bookings → trips → payments repeats trip 7\'s price twice; SUM(t.price) becomes 127,000 instead of 117,000.',
          'Fixes: aggregate the "many" table first in a subquery/CTE and join the totals, use EXISTS instead of a join for filtering, or COUNT(DISTINCT ...) when counting.',
          'Sanity-check joins: compare COUNT(*) before and after adding each JOIN; an unexpected jump means a missing or wrong condition.',
          'Joining on the wrong column (t.id = b.passenger_id) does not raise an error — it returns plausible-looking but wrong data.',
        ],
        ar: [
          'سلسِل الربط خطوة بخطوة عبر المفاتيح الأجنبية: bookings ← trips ← routes ← cities، وكل JOIN يضيف جدولًا إلى النتيجة المتنامية.',
          'في ربط واحد-إلى-متعدد يتكرر طرف "الواحد" لكل صف مطابق من طرف "المتعدد" — وهذا متوقع، لكنه يغيّر معنى SUM و COUNT.',
          'تضاعف الصفوف: للحجز 7 دفعتان، فربط bookings ← trips ← payments يكرر سعر رحلته مرتين، ويصبح SUM(t.price) مساويًا 127,000 بدل 117,000.',
          'الحلول: جمّع جدول "المتعدد" أولًا في استعلام فرعي/CTE ثم اربط المجاميع، أو استخدم EXISTS بدل الربط للتصفية، أو COUNT(DISTINCT ...) عند العدّ.',
          'افحص الربط: قارن COUNT(*) قبل كل JOIN وبعده؛ والقفزة غير المتوقعة تعني شرطًا مفقودًا أو خاطئًا.',
          'الربط على العمود الخطأ (t.id = b.passenger_id) لا يسبب خطأً — بل يُرجع بيانات تبدو معقولة لكنها خاطئة.',
        ],
      },
      code: { lang: 'sql', src: `-- WRONG: trip price counted once per payment row
SELECT SUM(t.price) AS paid_trip_value
FROM bookings b
JOIN trips    t ON t.id = b.trip_id
JOIN payments p ON p.booking_id = b.id;     -- 127000 (booking 7 twice)

-- RIGHT: filter with EXISTS, no multiplication
SELECT SUM(t.price) AS paid_trip_value
FROM bookings b
JOIN trips t ON t.id = b.trip_id
WHERE EXISTS (SELECT 1 FROM payments p WHERE p.booking_id = b.id);  -- 117000

-- 4 tables: booking → trip → route → destination city
SELECT b.id, p.full_name, c.name AS destination
FROM bookings b
JOIN passengers p ON p.id = b.passenger_id
JOIN trips      t ON t.id = b.trip_id
JOIN routes     r ON r.id = t.route_id
JOIN cities     c ON c.id = r.dest_id;` },
      sources: [PG('tutorial-join.html', 'Joins Between Tables'), PG('queries-table-expressions.html', 'Table Expressions')],
    },
    {
      id: 'sq4-5', minutes: 5, title: t('UNION vs UNION ALL', 'الفرق بين UNION و UNION ALL'),
      points: {
        en: [
          'UNION stacks the results of two queries vertically; both must have the same number of columns with compatible types, and column names come from the first query.',
          'UNION removes duplicate rows (it needs a sort or hash step); UNION ALL keeps every row and is faster.',
          'Use UNION ALL by default when duplicates are impossible or wanted; use UNION only when you really need de-duplication.',
          'One ORDER BY at the very end sorts the combined result.',
          'INTERSECT returns rows present in both queries and EXCEPT returns rows in the first but not the second (Oracle calls it MINUS); MySQL supports them from 8.0.31.',
        ],
        ar: [
          'يضع UNION نتائج استعلامين فوق بعضهما عموديًا، ويجب أن يكون لكليهما عدد الأعمدة نفسه بأنواع متوافقة، وتؤخذ أسماء الأعمدة من الاستعلام الأول.',
          'يحذف UNION الصفوف المكررة (ويحتاج خطوة ترتيب أو تجزئة)، بينما يُبقي UNION ALL كل الصفوف وهو أسرع.',
          'استخدم UNION ALL افتراضيًا عندما يكون التكرار مستحيلًا أو مرغوبًا، و UNION فقط عندما تحتاج حقًا إلى حذف المكرر.',
          'يرتّب ORDER BY واحد في النهاية تمامًا النتيجة المجمّعة.',
          'يُرجع INTERSECT الصفوف الموجودة في الاستعلامين، و EXCEPT الصفوف الموجودة في الأول دون الثاني (تسميه Oracle بـ MINUS)، ويدعمهما MySQL منذ 8.0.31.',
        ],
      },
      code: { lang: 'sql', src: `-- Every city that appears as an origin OR a destination
SELECT origin_id AS city_id FROM routes
UNION                      -- duplicates removed → 6 rows
SELECT dest_id FROM routes
ORDER BY city_id;

-- Keep duplicates: 12 rows (6 origins + 6 destinations)
SELECT origin_id FROM routes
UNION ALL
SELECT dest_id FROM routes;` },
      sources: [PG('queries-union.html', 'Combining Queries (UNION, INTERSECT, EXCEPT)'), MS('t-sql/language-elements/set-operators-union-transact-sql', 'Set Operators - UNION')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Sara is the only passenger with no bookings. What does this return? SELECT p.full_name FROM passengers p LEFT JOIN bookings b ON b.passenger_id = p.id WHERE b.id IS NULL;', 'Sara هي المسافرة الوحيدة بلا حجوزات. ماذا يُرجع هذا؟ SELECT p.full_name FROM passengers p LEFT JOIN bookings b ON b.passenger_id = p.id WHERE b.id IS NULL;'),
      options: t(['All passengers', 'Sara Mahmoud', 'No rows', 'Every passenger except Sara'], ['كل المسافرين', 'Sara Mahmoud', 'لا صفوف', 'كل المسافرين ما عدا Sara']), answer: 1,
      why: t('LEFT JOIN fills b.* with NULL for Sara, and WHERE b.id IS NULL keeps only that row — the anti-join pattern.', 'يملأ LEFT JOIN أعمدة b بـ NULL لـ Sara، ويُبقي WHERE b.id IS NULL ذلك الصف فقط — وهذا نمط الربط العكسي.') },
    { type: 'tf', q: t('UNION removes duplicate rows, while UNION ALL keeps them.', 'يحذف UNION الصفوف المكررة، بينما يُبقيها UNION ALL.'), answer: true,
      why: t('UNION de-duplicates the combined result; UNION ALL just appends and is faster.', 'يزيل UNION التكرار من النتيجة المجمّعة، أما UNION ALL فيلحق الصفوف فقط وهو أسرع.') },
    { type: 'fill', q: t('List every trip, including trips with no bookings.', 'اعرض كل الرحلات، بما فيها الرحلات التي لا حجوزات لها.'),
      template: 'SELECT t.id, COUNT(b.id) FROM trips t ___ JOIN bookings b ON b.trip_id = t.id GROUP BY t.id;',
      options: ['INNER', 'CROSS', 'LEFT', 'NATURAL'], answer: 2,
      why: t('LEFT JOIN keeps all trips; COUNT(b.id) gives 0 for trips without bookings because b.id is NULL there.', 'يُبقي LEFT JOIN كل الرحلات، ويعطي COUNT(b.id) القيمة 0 للرحلات بلا حجوزات لأن b.id هناك NULL.') },
    { type: 'mcq', q: t('buses has 4 rows and cities has 6. How many rows does SELECT * FROM buses CROSS JOIN cities; return?', 'في buses أربعة صفوف وفي cities ستة. كم صفًا يُرجع SELECT * FROM buses CROSS JOIN cities;؟'),
      options: ['10', '6', '4', '24'], answer: 3,
      why: t('A cross join is the Cartesian product: 4 × 6 = 24.', 'الربط التقاطعي هو الضرب الديكارتي: 4 × 6 = 24.') },
    { type: 'mcq', q: t('There are 6 routes but route 6 has no trips. How many routes does SELECT COUNT(DISTINCT r.id) FROM routes r JOIN trips t ON t.route_id = r.id; count?', 'هناك 6 خطوط لكن الخط 6 بلا رحلات. كم خطًا يعدّ SELECT COUNT(DISTINCT r.id) FROM routes r JOIN trips t ON t.route_id = r.id;؟'),
      options: ['5', '6', '0', '1'], answer: 0,
      why: t('INNER JOIN drops route 6 because it has no matching trip, leaving 5 distinct routes.', 'يُسقط INNER JOIN الخط 6 لعدم وجود رحلة مطابقة، فيبقى 5 خطوط مختلفة.') },
    { type: 'order', q: t('Order the lines of a query that goes from a booking to its destination city name.', 'رتّب أسطر استعلام ينتقل من الحجز إلى اسم مدينة الوجهة.'),
      items: ['SELECT b.id, c.name', 'FROM bookings b', 'JOIN trips t ON t.id = b.trip_id', 'JOIN routes r ON r.id = t.route_id', 'JOIN cities c ON c.id = r.dest_id;'],
      why: t('SELECT is written first, then follow the foreign keys: bookings.trip_id → trips.route_id → routes.dest_id → cities. Each JOIN can only use aliases introduced above it.', 'يُكتب SELECT أولًا، ثم اتبع المفاتيح الأجنبية: bookings.trip_id ← trips.route_id ← routes.dest_id ← cities. ولا يستطيع كل JOIN استخدام إلا الأسماء المستعارة المعرّفة قبله.') },
    { type: 'bug', q: t('This query returns passenger names but they belong to the wrong trips. Which line is wrong?', 'يُرجع هذا الاستعلام أسماء المسافرين لكنها مرتبطة برحلات خاطئة. أي سطر خاطئ؟'),
      lines: ['SELECT p.full_name, t.departs_at', 'FROM bookings b', 'JOIN passengers p ON p.id = b.passenger_id', 'JOIN trips t ON t.id = b.passenger_id;'], answer: 3,
      why: t('The trip must be matched by b.trip_id, not b.passenger_id. Wrong join columns give no error, just wrong data.', 'يجب مطابقة الرحلة بـ b.trip_id لا بـ b.passenger_id. أعمدة الربط الخاطئة لا تسبب خطأً بل بيانات خاطئة.') },
    { type: 'tf', q: t('Adding WHERE b.status = \'confirmed\' after a LEFT JOIN to bookings still keeps trips that have no bookings.', 'إضافة WHERE b.status = \'confirmed\' بعد LEFT JOIN إلى bookings تُبقي الرحلات التي لا حجوزات لها.'), answer: false,
      why: t('For unmatched trips b.status is NULL, so the WHERE condition is UNKNOWN and those rows are removed. Put the condition in ON.', 'للرحلات غير المتطابقة تكون b.status مساوية NULL، فيكون شرط WHERE غير معروف (UNKNOWN) وتُحذف تلك الصفوف. ضع الشرط في ON.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write a "trip manifest & route report": (1) for one trip, list passenger name, phone, seat and payment total (aggregate payments first to avoid duplication), (2) every route as "Origin → Destination" using cities twice, (3) all trips with their confirmed seat count including zero, (4) passengers who never booked, (5) a referral list via self join, (6) all city ids used anywhere in routes with UNION, and a version with UNION ALL explaining the difference in row count.',
      'اكتب "بيان الرحلة وتقرير الخطوط": (1) لرحلة واحدة اعرض اسم المسافر وهاتفه ومقعده ومجموع مدفوعاته (جمّع المدفوعات أولًا لتجنّب التكرار)، (2) كل خط بصيغة "المنطلق ← الوجهة" باستخدام cities مرتين، (3) كل الرحلات مع عدد مقاعدها المؤكدة بما فيها الصفر، (4) المسافرون الذين لم يحجزوا أبدًا، (5) قائمة الدعوات عبر الربط الذاتي، (6) كل أرقام المدن المستخدمة في routes بـ UNION، ونسخة بـ UNION ALL مع شرح اختلاف عدد الصفوف.'),
    checklist: t(['Every JOIN has an explicit ON condition on the right keys', 'All columns are qualified with table aliases', 'LEFT JOIN filters on the right table are in ON, not WHERE', 'Payments are pre-aggregated so no value is double-counted', 'Row counts were checked after adding each join', 'UNION vs UNION ALL is chosen on purpose'],
      ['لكل JOIN شرط ON صريح على المفاتيح الصحيحة', 'كل الأعمدة مسندة إلى أسماء الجداول المستعارة', 'مرشحات الجدول الأيمن في LEFT JOIN موجودة في ON لا في WHERE', 'المدفوعات مجمّعة مسبقًا فلا تُحسب أي قيمة مرتين', 'فُحص عدد الصفوف بعد إضافة كل ربط', 'الاختيار بين UNION و UNION ALL مقصود']),
    xp: 50,
  },
};

/* ============================== sq5 ============================== */
const sq5 = {
  id: 'sq5', level: 'advanced', icon: 'Layers',
  title: t('Subqueries, CTEs & Window Functions', 'الاستعلامات الفرعية و CTE ودوال النوافذ'),
  desc: t('Nest queries with scalar, IN and EXISTS subqueries, write correlated subqueries, structure logic with WITH (CTEs) and recursive CTEs, and analyse rows with window functions: ROW_NUMBER, RANK, DENSE_RANK, running totals and LAG/LEAD.',
    'ضمّن الاستعلامات داخل بعضها بالاستعلامات الفرعية العددية و IN و EXISTS، واكتب استعلامات فرعية مترابطة، ونظّم المنطق بـ WITH (CTE) و CTE العودية، وحلّل الصفوف بدوال النوافذ: ROW_NUMBER و RANK و DENSE_RANK والمجاميع التراكمية و LAG/LEAD.'),
  lessons: [
    {
      id: 'sq5-1', minutes: 7, title: t('Scalar, IN and EXISTS subqueries', 'الاستعلامات الفرعية العددية و IN و EXISTS'),
      points: {
        en: [
          'A subquery is a SELECT inside another statement, written in parentheses; it can appear in WHERE, SELECT, FROM or HAVING.',
          'A scalar subquery returns exactly one value (one row, one column): WHERE price > (SELECT AVG(price) FROM trips). If it returns more than one row, the query fails.',
          'IN (subquery) tests membership in a one-column list: passengers whose id is IN (SELECT passenger_id FROM bookings).',
          'EXISTS (subquery) is true if the subquery returns at least one row; what it selects does not matter, so SELECT 1 is the convention.',
          'NOT IN trap: if the subquery returns any NULL, x NOT IN (...) is never TRUE and the query returns no rows; NOT EXISTS has no such problem — prefer it.',
          'A subquery in FROM is a derived table and must have an alias: FROM (SELECT ...) AS totals.',
        ],
        ar: [
          'الاستعلام الفرعي هو SELECT داخل جملة أخرى يُكتب بين قوسين، ويمكن أن يظهر في WHERE أو SELECT أو FROM أو HAVING.',
          'يُرجع الاستعلام الفرعي العددي (scalar) قيمة واحدة بالضبط (صفًا واحدًا وعمودًا واحدًا): WHERE price > (SELECT AVG(price) FROM trips). وإن أرجع أكثر من صف يفشل الاستعلام.',
          'يختبر IN (subquery) الانتماء إلى قائمة من عمود واحد: المسافرون الذين يكون id عندهم IN (SELECT passenger_id FROM bookings).',
          'يكون EXISTS (subquery) صحيحًا إذا أرجع الاستعلام الفرعي صفًا واحدًا على الأقل؛ ولا يهم ما يختاره، لذا العُرف هو SELECT 1.',
          'فخ NOT IN: إذا أرجع الاستعلام الفرعي أي NULL فلن يكون x NOT IN (...) صحيحًا أبدًا ولن يُرجع الاستعلام أي صف؛ أما NOT EXISTS فلا يعاني هذه المشكلة — ففضّله.',
          'الاستعلام الفرعي في FROM جدول مشتق ويجب أن يكون له اسم مستعار: FROM (SELECT ...) AS totals.',
        ],
      },
      code: { lang: 'sql', src: `-- Trips more expensive than the average (17833.33)
SELECT id, price FROM trips
WHERE price > (SELECT AVG(price) FROM trips);      -- 1, 2, 3, 5

-- Passengers who referred nobody
-- WRONG: referred_by contains NULLs → returns 0 rows!
SELECT full_name FROM passengers
WHERE id NOT IN (SELECT referred_by FROM passengers);

-- RIGHT
SELECT p.full_name FROM passengers p
WHERE NOT EXISTS (SELECT 1 FROM passengers r WHERE r.referred_by = p.id);
-- Noor Abbas, Hussein Ali, Sara Mahmoud` },
      sources: [PG('functions-subquery.html', 'Subquery Expressions'), PG('queries-table-expressions.html', 'Subqueries in FROM')],
    },
    {
      id: 'sq5-2', minutes: 6, title: t('Correlated subqueries', 'الاستعلامات الفرعية المترابطة'),
      points: {
        en: [
          'A correlated subquery references a column of the outer query (r.referred_by = p.id), so it is logically evaluated once per outer row.',
          'Typical use: "rows that are the max/min of their group" — e.g. the most expensive trip on each route.',
          'In the SELECT list, a correlated scalar subquery can add a per-row number: (SELECT COUNT(*) FROM bookings b WHERE b.trip_id = t.id).',
          'Modern planners often rewrite EXISTS/NOT EXISTS correlated subqueries into efficient semi-/anti-joins, but a correlated subquery in SELECT over a large table can still be slow.',
          'When the same correlated logic gets complex, a JOIN with a grouped subquery or a window function is often clearer and faster.',
        ],
        ar: [
          'يشير الاستعلام الفرعي المترابط إلى عمود من الاستعلام الخارجي (r.referred_by = p.id)، لذا يُقيَّم منطقيًا مرة لكل صف خارجي.',
          'الاستخدام النموذجي: "الصفوف التي تمثل الأكبر/الأصغر في مجموعتها" — مثل أغلى رحلة على كل خط.',
          'في قائمة SELECT يمكن لاستعلام فرعي عددي مترابط أن يضيف رقمًا لكل صف: (SELECT COUNT(*) FROM bookings b WHERE b.trip_id = t.id).',
          'تعيد المخططات الحديثة غالبًا كتابة استعلامات EXISTS/NOT EXISTS المترابطة كربط نصفي/عكسي فعّال، لكن الاستعلام المترابط داخل SELECT على جدول كبير قد يبقى بطيئًا.',
          'عندما يصبح المنطق المترابط معقدًا يكون الربط مع استعلام فرعي مجمَّع أو دالة نافذة أوضح وأسرع غالبًا.',
        ],
      },
      code: { lang: 'sql', src: `-- Most expensive trip on each route
SELECT t.route_id, t.id, t.price
FROM trips t
WHERE t.price = (SELECT MAX(t2.price)
                 FROM trips t2
                 WHERE t2.route_id = t.route_id)   -- correlated
ORDER BY t.route_id;
-- route 1 → trip 2 (27000), route 2 → trip 3, ...

-- Bookings count per trip as an extra column
SELECT t.id,
       (SELECT COUNT(*) FROM bookings b WHERE b.trip_id = t.id) AS bookings
FROM trips t;` },
      sources: [PG('functions-subquery.html', 'Subquery Expressions (EXISTS)'), MY('correlated-subqueries.html', 'Correlated Subqueries')],
    },
    {
      id: 'sq5-3', minutes: 7, title: t('WITH (CTEs) and recursive CTEs', 'WITH (CTE) و CTE العودية'),
      points: {
        en: [
          'A Common Table Expression gives a subquery a name at the top: WITH paid AS (SELECT ...) SELECT ... FROM paid; it reads top-to-bottom like steps.',
          'You can define several CTEs separated by commas, and later ones can use earlier ones.',
          'CTEs are supported by PostgreSQL, SQL Server, SQLite and MySQL 8.0+; since PostgreSQL 12 simple CTEs are inlined, so they are not an "optimization fence" unless you write MATERIALIZED.',
          'WITH RECURSIVE has an anchor query, then UNION ALL, then a recursive query that references the CTE itself; it repeats until the recursive part returns no rows.',
          'Recursive CTEs walk hierarchies and graphs — e.g. the full referral chain of a passenger — or generate series of numbers/dates.',
          'Always make sure recursion ends (a WHERE that stops it, or a depth limit) to avoid infinite loops on cyclic data. SQL Server writes just WITH (no RECURSIVE keyword).',
        ],
        ar: [
          'يعطي تعبير الجدول المشترك (CTE) اسمًا لاستعلام فرعي في الأعلى: WITH paid AS (SELECT ...) SELECT ... FROM paid؛ فيُقرأ من الأعلى إلى الأسفل كخطوات.',
          'يمكنك تعريف عدة CTE تفصل بينها فواصل، ويمكن للاحق منها استخدام السابق.',
          'يدعم CTE كلٌّ من PostgreSQL و SQL Server و SQLite و MySQL 8.0+؛ ومنذ PostgreSQL 12 تُدمج تعابير CTE البسيطة في الاستعلام، فلا تكون "حاجزًا للتحسين" إلا إذا كتبت MATERIALIZED.',
          'لـ WITH RECURSIVE استعلام ابتدائي (anchor) ثم UNION ALL ثم استعلام عودي يشير إلى CTE نفسه، ويتكرر حتى لا يُرجع الجزء العودي أي صف.',
          'تتجول تعابير CTE العودية في الهرميات والمخططات البيانية — مثل سلسلة الدعوات الكاملة لمسافر — أو تولّد سلاسل من الأرقام/التواريخ.',
          'تأكد دائمًا من انتهاء العودية (شرط WHERE يوقفها أو حد للعمق) لتجنّب الحلقات اللانهائية في البيانات الدائرية. ويكتب SQL Server كلمة WITH فقط (دون RECURSIVE).',
        ],
      },
      code: { lang: 'sql', src: `-- Step-by-step report with CTEs
WITH paid AS (
  SELECT booking_id, SUM(amount) AS paid_iqd
  FROM payments GROUP BY booking_id
),
per_passenger AS (
  SELECT b.passenger_id, SUM(pd.paid_iqd) AS total_iqd
  FROM bookings b JOIN paid pd ON pd.booking_id = b.id
  GROUP BY b.passenger_id
)
SELECT p.full_name, pp.total_iqd
FROM per_passenger pp JOIN passengers p ON p.id = pp.passenger_id
ORDER BY pp.total_iqd DESC;       -- Ali Hassan 62000 ...

-- Recursive: everyone in Ali's referral tree
WITH RECURSIVE tree AS (
  SELECT id, full_name, 0 AS depth FROM passengers WHERE id = 1   -- anchor
  UNION ALL
  SELECT p.id, p.full_name, tree.depth + 1
  FROM passengers p JOIN tree ON p.referred_by = tree.id         -- recursive step
)
SELECT * FROM tree ORDER BY depth, id;
-- Ali 0, Zainab 1, Omar 1, Noor 2, Sara 2` },
      sources: [PG('queries-with.html', 'WITH Queries (Common Table Expressions)'), LITE('lang_with.html', 'The WITH Clause')],
    },
    {
      id: 'sq5-4', minutes: 7, title: t('ROW_NUMBER, RANK and DENSE_RANK', 'ROW_NUMBER و RANK و DENSE_RANK'),
      points: {
        en: [
          'A window function computes a value for each row using a "window" of related rows, WITHOUT collapsing rows like GROUP BY does.',
          'Syntax: function() OVER (PARTITION BY ... ORDER BY ...); PARTITION BY splits rows into groups, ORDER BY sets the order inside each group.',
          'ROW_NUMBER() gives 1, 2, 3, 4 — always unique, ties broken arbitrarily unless ORDER BY is fully deterministic.',
          'RANK() gives tied rows the same rank and leaves gaps (1, 2, 2, 4); DENSE_RANK() gives ties the same rank without gaps (1, 2, 2, 3).',
          'Window functions are evaluated after WHERE/GROUP BY/HAVING, so you cannot filter on them in the same query\'s WHERE — wrap the query in a CTE or subquery, then filter (WHERE rn = 1).',
          '"Top N per group" is the classic use: ROW_NUMBER() OVER (PARTITION BY route_id ORDER BY price DESC) = 1 gives the priciest trip per route.',
        ],
        ar: [
          'تحسب دالة النافذة قيمة لكل صف باستخدام "نافذة" من الصفوف المرتبطة، دون أن تدمج الصفوف كما يفعل GROUP BY.',
          'الصياغة: function() OVER (PARTITION BY ... ORDER BY ...)؛ يقسّم PARTITION BY الصفوف إلى مجموعات، ويحدد ORDER BY الترتيب داخل كل مجموعة.',
          'تعطي ROW_NUMBER() القيم 1 و2 و3 و4 — فريدة دائمًا، ويُحسم التعادل عشوائيًا ما لم يكن ORDER BY حتميًا تمامًا.',
          'تعطي RANK() الصفوف المتعادلة الرتبة نفسها وتترك فجوات (1، 2، 2، 4)، وتعطي DENSE_RANK() المتعادلين الرتبة نفسها دون فجوات (1، 2، 2، 3).',
          'تُقيَّم دوال النوافذ بعد WHERE/GROUP BY/HAVING، لذا لا يمكنك التصفية بها في WHERE الاستعلام نفسه — غلّف الاستعلام في CTE أو استعلام فرعي ثم صفِّ (WHERE rn = 1).',
          '"أعلى N في كل مجموعة" هو الاستخدام الكلاسيكي: ROW_NUMBER() OVER (PARTITION BY route_id ORDER BY price DESC) = 1 يعطي أغلى رحلة في كل خط.',
        ],
      },
      code: { lang: 'sql', src: `SELECT id, route_id, price,
       ROW_NUMBER() OVER (ORDER BY price DESC) AS row_num,
       RANK()       OVER (ORDER BY price DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY price DESC) AS dense
FROM trips;

-- Top 1 per route: filter in an outer query
WITH ranked AS (
  SELECT id, route_id, price,
         ROW_NUMBER() OVER (PARTITION BY route_id ORDER BY price DESC) AS rn
  FROM trips
)
SELECT route_id, id, price FROM ranked
WHERE rn = 1
ORDER BY route_id;` },
      sources: [PG('tutorial-window.html', 'Window Functions (Tutorial)'), PG('functions-window.html', 'Window Functions')],
    },
    {
      id: 'sq5-5', minutes: 7, title: t('Running totals, LAG and LEAD', 'المجاميع التراكمية و LAG و LEAD'),
      points: {
        en: [
          'Aggregates become window functions with OVER: SUM(amount) OVER (ORDER BY paid_at) is a running total; with PARTITION BY it restarts per group.',
          'With ORDER BY in OVER, the default frame is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW, which treats rows with equal ORDER BY values as peers; use ROWS BETWEEN ... for strict row-by-row totals or moving averages.',
          'SUM(amount) OVER () with an empty window gives the grand total on every row — handy for "percent of total".',
          'LAG(col) reads the value from the previous row and LEAD(col) from the next row in the window order; the first row\'s LAG is NULL (or a default: LAG(col, 1, 0)).',
          'LAG/LEAD answer "change since last time" questions: price difference from the previous trip, or time gap between bookings.',
          'Window functions are available in PostgreSQL, SQL Server, SQLite 3.25+ and MySQL 8.0+.',
        ],
        ar: [
          'تصبح الدوال التجميعية دوال نوافذ مع OVER: SUM(amount) OVER (ORDER BY paid_at) مجموع تراكمي، ومع PARTITION BY يبدأ من جديد في كل مجموعة.',
          'عند وجود ORDER BY في OVER يكون الإطار الافتراضي RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW، الذي يعامل الصفوف ذات قيم ORDER BY المتساوية كنظراء؛ استخدم ROWS BETWEEN ... للمجاميع صفًا بصف بدقة أو للمتوسطات المتحركة.',
          'يعطي SUM(amount) OVER () بنافذة فارغة المجموع الكلي على كل صف — وهو مفيد لحساب "النسبة من الإجمالي".',
          'تقرأ LAG(col) القيمة من الصف السابق و LEAD(col) من الصف التالي حسب ترتيب النافذة، و LAG للصف الأول تساوي NULL (أو قيمة افتراضية: LAG(col, 1, 0)).',
          'تجيب LAG/LEAD عن أسئلة "التغير منذ المرة السابقة": فرق السعر عن الرحلة السابقة، أو الفاصل الزمني بين الحجوزات.',
          'دوال النوافذ متاحة في PostgreSQL و SQL Server و SQLite 3.25+ و MySQL 8.0+.',
        ],
      },
      code: { lang: 'sql', src: `-- Running revenue and share of total
SELECT id, paid_at, amount,
       SUM(amount) OVER (ORDER BY paid_at)               AS running_iqd,
       ROUND(100.0 * amount / SUM(amount) OVER (), 1)    AS pct_of_total
FROM payments
ORDER BY paid_at;

-- Price change compared with the previous departure
SELECT id, departs_at, price,
       LAG(price)  OVER (ORDER BY departs_at)         AS prev_price,   -- NULL on first row
       price - LAG(price) OVER (ORDER BY departs_at)  AS change,
       LEAD(departs_at) OVER (ORDER BY departs_at)    AS next_departure
FROM trips;` },
      sources: [PG('tutorial-window.html', 'Window Functions (Tutorial)'), LITE('windowfunctions.html', 'Window Functions')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Prices sorted descending are 100, 90, 90, 80. What does RANK() give them?', 'الأسعار مرتبة تنازليًا هي 100 و90 و90 و80. ماذا تعطيها RANK()؟'),
      options: ['1, 2, 3, 4', '1, 2, 2, 3', '1, 2, 2, 4', '1, 1, 2, 3'], answer: 2,
      why: t('RANK gives ties the same rank and skips the next number(s). DENSE_RANK would give 1, 2, 2, 3; ROW_NUMBER 1, 2, 3, 4.', 'تعطي RANK المتعادلين الرتبة نفسها وتتخطى الرقم التالي. أما DENSE_RANK فتعطي 1، 2، 2، 3، و ROW_NUMBER تعطي 1، 2، 3، 4.') },
    { type: 'tf', q: t('A correlated subquery references a column from the outer query.', 'يشير الاستعلام الفرعي المترابط إلى عمود من الاستعلام الخارجي.'), answer: true,
      why: t('That outer reference is what makes it "correlated" — it is evaluated per outer row.', 'هذه الإشارة الخارجية هي ما يجعله "مترابطًا"، فهو يُقيَّم لكل صف خارجي.') },
    { type: 'fill', q: t('Name a CTE.', 'سمِّ تعبير CTE.'),
      template: 'WITH paid ___ (SELECT booking_id, SUM(amount) AS total FROM payments GROUP BY booking_id) SELECT * FROM paid;',
      options: ['IS', 'AS', 'ON', 'TO'], answer: 1,
      why: t('The syntax is WITH name AS (query).', 'الصياغة هي WITH name AS (query).') },
    { type: 'mcq', q: t('referred_by contains NULL for some passengers. What does WHERE id NOT IN (SELECT referred_by FROM passengers) return?', 'يحتوي referred_by على NULL لبعض المسافرين. ماذا يُرجع WHERE id NOT IN (SELECT referred_by FROM passengers)؟'),
      options: t(['Passengers who referred nobody', 'All passengers', 'An error', 'No rows'], ['المسافرون الذين لم يُحيلوا أحدًا', 'كل المسافرين', 'خطأ', 'لا صفوف']), answer: 3,
      why: t('x NOT IN (..., NULL) is never TRUE (it is FALSE or UNKNOWN), so no row passes. Use NOT EXISTS.', 'لا يكون x NOT IN (..., NULL) صحيحًا أبدًا (فهو FALSE أو UNKNOWN)، فلا يمر أي صف. استخدم NOT EXISTS.') },
    { type: 'mcq', q: t('For the first row in window order, what does LAG(price) OVER (ORDER BY departs_at) return?', 'للصف الأول في ترتيب النافذة، ماذا تُرجع LAG(price) OVER (ORDER BY departs_at)؟'),
      options: ['NULL', '0', 'The row\'s own price', 'The last row\'s price'], answer: 0,
      why: t('There is no previous row, so LAG returns NULL unless you pass a default as the third argument.', 'لا يوجد صف سابق، فتُرجع LAG القيمة NULL ما لم تمرر قيمة افتراضية كوسيط ثالث.') },
    { type: 'order', q: t('Order the parts of a recursive CTE.', 'رتّب أجزاء CTE العودي.'),
      items: ['WITH RECURSIVE tree AS (', 'SELECT ... WHERE id = 1   -- anchor', 'UNION ALL', 'SELECT ... JOIN tree ON ...   -- recursive step', ')', 'SELECT * FROM tree;'],
      why: t('The anchor runs once, UNION ALL appends the recursive step repeatedly until it returns no rows, then the outer SELECT reads the CTE.', 'يُنفَّذ الجزء الابتدائي مرة، ويلحق UNION ALL الخطوة العودية مرارًا حتى لا تُرجع صفوفًا، ثم يقرأ SELECT الخارجي التعبير CTE.') },
    { type: 'bug', q: t('Goal: the most expensive trip per route. Which line causes an error?', 'الهدف: أغلى رحلة في كل خط. أي سطر يسبب خطأ؟'),
      lines: ['SELECT id, route_id, price,', '       ROW_NUMBER() OVER (PARTITION BY route_id ORDER BY price DESC) AS rn', 'FROM trips', 'WHERE rn = 1;'], answer: 3,
      why: t('WHERE is evaluated before window functions and before the alias exists. Wrap the query in a CTE/subquery and filter rn = 1 outside.', 'يُقيَّم WHERE قبل دوال النوافذ وقبل وجود الاسم المستعار. غلّف الاستعلام في CTE أو استعلام فرعي وصفِّ rn = 1 في الخارج.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build an "analytics pack" for the bus company using CTEs: (1) trips priced above their route\'s average (correlated subquery), (2) passengers with no bookings using NOT EXISTS, (3) the top 2 most expensive trips per route with ROW_NUMBER, (4) a running revenue total by payment time, (5) the price change vs the previous departure with LAG, (6) the full referral tree of passenger 1 with WITH RECURSIVE and a depth column.',
      'ابنِ "حزمة تحليلات" لشركة النقل باستخدام CTE: (1) الرحلات التي سعرها أعلى من متوسط خطها (استعلام فرعي مترابط)، (2) المسافرون بلا حجوزات باستخدام NOT EXISTS، (3) أغلى رحلتين في كل خط بـ ROW_NUMBER، (4) مجموع الإيراد التراكمي حسب وقت الدفع، (5) تغيّر السعر مقارنة بالمغادرة السابقة بـ LAG، (6) شجرة الدعوات الكاملة للمسافر 1 بـ WITH RECURSIVE مع عمود للعمق.'),
    checklist: t(['NOT EXISTS is used instead of NOT IN on nullable columns', 'Scalar subqueries can only ever return one row', 'Window results are filtered in an outer query, not in the same WHERE', 'PARTITION BY and ORDER BY inside OVER match the question', 'The recursive CTE has an anchor, UNION ALL and a terminating condition', 'Each CTE has a clear name that describes one step'],
      ['يُستخدم NOT EXISTS بدل NOT IN على الأعمدة التي تقبل NULL', 'الاستعلامات الفرعية العددية لا يمكن أن تُرجع أكثر من صف', 'تُصفّى نتائج النوافذ في استعلام خارجي لا في WHERE نفسه', 'يطابق PARTITION BY و ORDER BY داخل OVER السؤال المطروح', 'لـ CTE العودي جزء ابتدائي و UNION ALL وشرط انتهاء', 'لكل CTE اسم واضح يصف خطوة واحدة']),
    xp: 50,
  },
};

/* ============================== sq6 ============================== */
const sq6 = {
  id: 'sq6', level: 'advanced', icon: 'Network',
  title: t('Database Design', 'تصميم قواعد البيانات'),
  desc: t('Model entities and relationships (1:1, 1:N, M:N with junction tables), choose primary and foreign keys, normalize to 1NF/2NF/3NF, enforce rules with constraints, pick the right data types and read ER diagrams.',
    'نمذِج الكيانات والعلاقات (1:1 و 1:N و M:N مع جداول الربط)، واختر المفاتيح الأساسية والأجنبية، وطبّع إلى 1NF/2NF/3NF، وافرض القواعد بالقيود، واختر أنواع البيانات الصحيحة، واقرأ مخططات ER.'),
  lessons: [
    {
      id: 'sq6-1', minutes: 7, title: t('Entities and relationships', 'الكيانات والعلاقات'),
      points: {
        en: [
          'An entity is a thing you store data about (City, Bus, Trip, Passenger); each entity usually becomes a table and its attributes become columns.',
          'One-to-many (1:N) is the most common relationship: one route has many trips; put the foreign key on the "many" side (trips.route_id).',
          'One-to-one (1:1): one bus has one insurance record; implement it with a foreign key that is also UNIQUE (or share the same primary key).',
          'Many-to-many (M:N): a passenger takes many trips and a trip carries many passengers; you need a junction table — bookings — holding trip_id and passenger_id.',
          'Junction tables often carry their own data: bookings also stores seat_no, status and booked_at, which belong to the relationship itself.',
          'Start a design by listing nouns (entities) and verbs (relationships) from the business rules: "a passenger BOOKS a seat on a trip".',
        ],
        ar: [
          'الكيان هو شيء تخزّن عنه بيانات (مدينة، حافلة، رحلة، مسافر)، وعادة يصبح كل كيان جدولًا وتصبح خصائصه أعمدة.',
          'علاقة واحد-إلى-متعدد (1:N) هي الأكثر شيوعًا: للخط الواحد رحلات كثيرة؛ ضع المفتاح الأجنبي في جهة "المتعدد" (trips.route_id).',
          'علاقة واحد-إلى-واحد (1:1): لكل حافلة سجل تأمين واحد؛ نفّذها بمفتاح أجنبي يكون UNIQUE أيضًا (أو بمشاركة المفتاح الأساسي نفسه).',
          'علاقة متعدد-إلى-متعدد (M:N): يركب المسافر رحلات كثيرة وتحمل الرحلة مسافرين كثيرين؛ فتحتاج جدول ربط — bookings — يحمل trip_id و passenger_id.',
          'غالبًا ما تحمل جداول الربط بياناتها الخاصة: يخزّن bookings أيضًا seat_no و status و booked_at التي تخص العلاقة نفسها.',
          'ابدأ التصميم بسرد الأسماء (الكيانات) والأفعال (العلاقات) من قواعد العمل: "المسافر يحجز مقعدًا في رحلة".',
        ],
      },
      example: t('Bdarbi-style apps: passengers ↔ trips is M:N through bookings; drivers → trips is 1:N; a driver ↔ driving licence record is 1:1.',
        'في تطبيقات مثل حجز الرحلات بين المحافظات: العلاقة بين المسافرين والرحلات M:N عبر bookings، والسائق ← الرحلات 1:N، والسائق ↔ سجل إجازة السوق 1:1.'),
      code: { lang: 'sql', src: `-- M:N passengers <-> trips through the junction table bookings
CREATE TABLE bookings (
  id           integer PRIMARY KEY,
  trip_id      integer NOT NULL REFERENCES trips(id),
  passenger_id integer NOT NULL REFERENCES passengers(id),
  seat_no      integer NOT NULL,
  status       text    NOT NULL DEFAULT 'pending',
  booked_at    timestamp NOT NULL DEFAULT now(),
  UNIQUE (trip_id, seat_no)          -- a seat is sold once per trip
);

-- 1:1 bus <-> insurance (UNIQUE foreign key)
CREATE TABLE bus_insurance (
  bus_id     integer PRIMARY KEY REFERENCES buses(id),
  company    text NOT NULL,
  expires_on date NOT NULL
);` },
      sources: [PG('ddl-constraints.html', 'Constraints'), PG('tutorial-fk.html', 'Foreign Keys (Tutorial)')],
    },
    {
      id: 'sq6-2', minutes: 7, title: t('Primary keys and foreign keys', 'المفاتيح الأساسية والأجنبية'),
      points: {
        en: [
          'A primary key uniquely identifies each row; it is automatically NOT NULL and UNIQUE, and every table should have one.',
          'Surrogate keys (an auto-generated id) are stable and small; natural keys (a phone number, a plate) can change, so keep them as UNIQUE columns instead.',
          'Auto-increment differs by dialect: PostgreSQL uses GENERATED ALWAYS AS IDENTITY (modern) or SERIAL (legacy), MySQL uses AUTO_INCREMENT, SQL Server uses IDENTITY(1,1), and SQLite uses INTEGER PRIMARY KEY.',
          'A foreign key (REFERENCES) guarantees that bookings.trip_id always points to an existing trip; inserting trip_id = 999 fails.',
          'Foreign keys also control deletes: the default (NO ACTION / RESTRICT) blocks deleting a trip that still has bookings; ON DELETE CASCADE or SET NULL change that.',
          'Indexes are created automatically for primary keys and UNIQUE constraints, but NOT for foreign key columns in PostgreSQL — add them yourself for faster joins and deletes.',
        ],
        ar: [
          'يعرّف المفتاح الأساسي كل صف بشكل فريد، وهو تلقائيًا NOT NULL و UNIQUE، ويجب أن يكون لكل جدول مفتاح أساسي.',
          'المفاتيح البديلة (رقم id مولَّد تلقائيًا) ثابتة وصغيرة، أما المفاتيح الطبيعية (رقم الهاتف أو لوحة الحافلة) فقد تتغير، لذا أبقِها أعمدة UNIQUE.',
          'يختلف الترقيم التلقائي حسب اللهجة: يستخدم PostgreSQL الصيغة GENERATED ALWAYS AS IDENTITY (الحديثة) أو SERIAL (القديمة)، و MySQL يستخدم AUTO_INCREMENT، و SQL Server يستخدم IDENTITY(1,1)، و SQLite يستخدم INTEGER PRIMARY KEY.',
          'يضمن المفتاح الأجنبي (REFERENCES) أن يشير bookings.trip_id دائمًا إلى رحلة موجودة؛ فإدخال trip_id = 999 يفشل.',
          'تتحكم المفاتيح الأجنبية بالحذف أيضًا: السلوك الافتراضي (NO ACTION / RESTRICT) يمنع حذف رحلة ما زالت لها حجوزات، و ON DELETE CASCADE أو SET NULL يغيّران ذلك.',
          'تُنشأ الفهارس تلقائيًا للمفاتيح الأساسية وقيود UNIQUE، لكنها لا تُنشأ لأعمدة المفاتيح الأجنبية في PostgreSQL — أضفها بنفسك لتسريع الربط والحذف.',
        ],
      },
      code: { lang: 'sql', src: `-- PostgreSQL (modern identity column)
CREATE TABLE buses (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  plate text    NOT NULL UNIQUE,        -- natural key kept UNIQUE
  model text    NOT NULL,
  seats integer NOT NULL
);
CREATE INDEX trips_bus_id_idx ON trips (bus_id);   -- index the FK

-- MySQL:       id INT AUTO_INCREMENT PRIMARY KEY
-- SQL Server:  id INT IDENTITY(1,1) PRIMARY KEY
-- SQLite:      id INTEGER PRIMARY KEY` },
      sources: [PG('ddl-constraints.html', 'Constraints (Primary and Foreign Keys)'), MY('example-auto-increment.html', 'Using AUTO_INCREMENT')],
    },
    {
      id: 'sq6-3', minutes: 8, title: t('Normalization: 1NF, 2NF, 3NF', 'التطبيع: 1NF و 2NF و 3NF'),
      points: {
        en: [
          'Normalization removes duplicated data so each fact is stored once; this prevents update, insert and delete anomalies.',
          '1NF: every column holds one atomic value and there are no repeating groups — no "5,6,7" list of seats in one cell and no seat1, seat2, seat3 columns.',
          '2NF: (applies to composite keys) every non-key column depends on the WHOLE key; in a table keyed by (trip_id, seat_no), storing the trip\'s departs_at depends only on trip_id, so it belongs in trips.',
          '3NF: no transitive dependencies — non-key columns depend only on the key; storing origin_city_name in routes next to origin_id duplicates cities.name and breaks 3NF.',
          'Rule of thumb: "every non-key attribute must provide a fact about the key, the whole key, and nothing but the key".',
          'Denormalize deliberately, not by accident: a cached total or a reporting table can be fine if you know how it is kept in sync.',
        ],
        ar: [
          'يزيل التطبيع البيانات المكررة بحيث تُخزَّن كل حقيقة مرة واحدة، وهذا يمنع شذوذ التحديث والإدراج والحذف.',
          '1NF: كل عمود يحمل قيمة ذرية واحدة ولا توجد مجموعات متكررة — لا قائمة "5,6,7" للمقاعد في خلية واحدة ولا أعمدة seat1 و seat2 و seat3.',
          '2NF: (ينطبق على المفاتيح المركبة) يعتمد كل عمود غير مفتاحي على المفتاح كاملًا؛ ففي جدول مفتاحه (trip_id, seat_no) يعتمد departs_at للرحلة على trip_id وحده، لذا مكانه في trips.',
          '3NF: لا اعتماديات متعدية — تعتمد الأعمدة غير المفتاحية على المفتاح فقط؛ فتخزين origin_city_name في routes بجانب origin_id يكرر cities.name ويخالف 3NF.',
          'قاعدة عملية: "كل خاصية غير مفتاحية يجب أن تقدّم حقيقة عن المفتاح، والمفتاح كله، ولا شيء غير المفتاح".',
          'ألغِ التطبيع عن قصد لا عن غير قصد: فالمجموع المخزَّن مؤقتًا أو جدول التقارير قد يكون مقبولًا إذا عرفت كيف يبقى متزامنًا.',
        ],
      },
      example: t('If a city is renamed and its name is copied into routes, bookings and receipts, some copies will be missed — the classic update anomaly. Storing only city_id avoids it.',
        'إذا تغيّر اسم مدينة وكان اسمها منسوخًا في routes و bookings والإيصالات فستُنسى بعض النسخ — وهذا شذوذ التحديث الكلاسيكي. تخزين city_id فقط يتجنّبه.'),
      code: { lang: 'sql', src: `-- NOT normalized (violates 1NF and 3NF)
-- trips_flat(id, route_text, seats_sold, origin_city_name)
--   1 | 'Baghdad-Basra' | '5,6,7' | 'Baghdad'

-- Normalized
-- cities(id, name)
-- routes(id, origin_id → cities, dest_id → cities, distance_km)
-- trips(id, route_id → routes, departs_at, price)
-- bookings(id, trip_id → trips, passenger_id → passengers, seat_no)

-- Get the "flat" view back with joins when you need it
SELECT t.id, o.name || '-' || d.name AS route_text
FROM trips t
JOIN routes r ON r.id = t.route_id
JOIN cities o ON o.id = r.origin_id
JOIN cities d ON d.id = r.dest_id;` },
      sources: [PG('ddl.html', 'Data Definition'), MS('relational-databases/tables/primary-and-foreign-key-constraints', 'Primary and Foreign Key Constraints')],
    },
    {
      id: 'sq6-4', minutes: 6, title: t('Constraints: NOT NULL, UNIQUE, CHECK, DEFAULT', 'القيود: NOT NULL و UNIQUE و CHECK و DEFAULT'),
      points: {
        en: [
          'Constraints let the database reject bad data no matter which app, script or person writes it — the last line of defence.',
          'NOT NULL makes a column required; UNIQUE forbids duplicates (multiple NULLs are allowed in UNIQUE columns in PostgreSQL unless you add NULLS NOT DISTINCT in v15+).',
          'Multi-column UNIQUE (trip_id, seat_no) means the same seat cannot be sold twice on one trip, while seat 5 can exist on different trips.',
          'CHECK enforces a rule per row: CHECK (seats > 0), CHECK (status IN (\'pending\', \'confirmed\', \'cancelled\')), CHECK (origin_id <> dest_id).',
          'DEFAULT fills a value when the INSERT omits the column: status text NOT NULL DEFAULT \'pending\', booked_at timestamptz DEFAULT now().',
          'Name your constraints (CONSTRAINT seats_positive CHECK (seats > 0)) so error messages and migrations are easier to understand. MySQL enforces CHECK only from 8.0.16.',
        ],
        ar: [
          'تتيح القيود لقاعدة البيانات رفض البيانات السيئة أيًا كان التطبيق أو السكربت أو الشخص الذي يكتبها — فهي خط الدفاع الأخير.',
          'يجعل NOT NULL العمود إلزاميًا، ويمنع UNIQUE التكرار (ويُسمح بعدة قيم NULL في أعمدة UNIQUE في PostgreSQL ما لم تضف NULLS NOT DISTINCT في الإصدار 15+).',
          'يعني UNIQUE متعدد الأعمدة (trip_id, seat_no) أنه لا يمكن بيع المقعد نفسه مرتين في رحلة واحدة، بينما يمكن أن يوجد المقعد 5 في رحلات مختلفة.',
          'يفرض CHECK قاعدة على كل صف: CHECK (seats > 0) و CHECK (status IN (\'pending\', \'confirmed\', \'cancelled\')) و CHECK (origin_id <> dest_id).',
          'يملأ DEFAULT قيمة عندما يُغفل INSERT العمود: status text NOT NULL DEFAULT \'pending\' و booked_at timestamptz DEFAULT now().',
          'سمِّ قيودك (CONSTRAINT seats_positive CHECK (seats > 0)) لتصبح رسائل الخطأ والترحيلات أسهل فهمًا. ولا يفرض MySQL قيود CHECK إلا منذ 8.0.16.',
        ],
      },
      code: { lang: 'sql', src: `CREATE TABLE routes (
  id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  origin_id   integer NOT NULL REFERENCES cities(id),
  dest_id     integer NOT NULL REFERENCES cities(id),
  distance_km integer NOT NULL CHECK (distance_km > 0),
  base_price  integer NOT NULL CHECK (base_price >= 0),
  CONSTRAINT different_cities CHECK (origin_id <> dest_id),
  CONSTRAINT one_route_per_pair UNIQUE (origin_id, dest_id)
);

CREATE TABLE payments (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  booking_id integer NOT NULL REFERENCES bookings(id),
  amount     integer NOT NULL CHECK (amount > 0),
  method     text    NOT NULL CHECK (method IN ('cash', 'card', 'zaincash')),
  paid_at    timestamptz NOT NULL DEFAULT now()
);` },
      sources: [PG('ddl-constraints.html', 'Constraints'), PG('ddl-default.html', 'Default Values')],
    },
    {
      id: 'sq6-5', minutes: 6, title: t('Choosing data types and ER diagrams', 'اختيار أنواع البيانات ومخططات ER'),
      points: {
        en: [
          'Pick the narrowest type that safely fits: integer for seat numbers, bigint for ids that may exceed 2.1 billion, numeric(12,2) or integer minor units for money.',
          'Phone numbers, national IDs and postal codes are text, not numbers: they have leading zeros and you never do arithmetic on them.',
          'In PostgreSQL prefer text (or varchar(n) only when there is a real business limit) and timestamptz for moments in time so time zones are handled correctly.',
          'Use boolean for yes/no flags, date for birthdays, and consider an enum-like CHECK or a lookup table for statuses.',
          'An ER (entity–relationship) diagram draws tables as boxes and relationships as lines; crow\'s-foot notation marks the "many" end with a three-pronged foot.',
          'Tools like dbdiagram.io, draw.io or pgAdmin\'s ERD tool can generate diagrams — keep the diagram next to your migrations and update it with them.',
        ],
        ar: [
          'اختر أضيق نوع يتسع للبيانات بأمان: integer لأرقام المقاعد، و bigint للمعرّفات التي قد تتجاوز 2.1 مليار، و numeric(12,2) أو وحدات صغرى صحيحة للمال.',
          'أرقام الهواتف وأرقام الهوية والرموز البريدية نصوص لا أرقام: ففيها أصفار بادئة ولا تُجري عليها عمليات حسابية أبدًا.',
          'في PostgreSQL فضّل text (أو varchar(n) فقط عند وجود حد حقيقي في العمل) و timestamptz للحظات الزمنية كي تُعالَج المناطق الزمنية بشكل صحيح.',
          'استخدم boolean لأعلام نعم/لا، و date لتواريخ الميلاد، وفكّر في CHECK شبيه بالتعداد أو جدول مرجعي للحالات.',
          'يرسم مخطط ER (الكيان–العلاقة) الجداول كمربعات والعلاقات كخطوط، ويعلّم ترميز "قدم الغراب" طرف "المتعدد" بقدم ثلاثية الشعب.',
          'يمكن لأدوات مثل dbdiagram.io و draw.io وأداة ERD في pgAdmin توليد المخططات — احتفظ بالمخطط بجانب ملفات الترحيل وحدّثه معها.',
        ],
      },
      code: { lang: 'text', src: `ER diagram (crow's foot, simplified)

cities ──< routes >── cities        (origin_id, dest_id)
routes ──< trips  >── buses
trips  ──< bookings >── passengers  (M:N via bookings)
bookings ──< payments
passengers ──< passengers           (referred_by, self relation)

──<  means "one ... to many"` },
      sources: [PG('datatype.html', 'Data Types'), PG('datatype-datetime.html', 'Date/Time Types')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('How do you implement "a passenger can take many trips and a trip carries many passengers"?', 'كيف تنفّذ "يمكن للمسافر أن يركب رحلات كثيرة وتحمل الرحلة مسافرين كثيرين"؟'),
      options: t(['Add a trip_ids text column to passengers', 'A junction table (bookings) with trip_id and passenger_id', 'Add passenger_id to trips', 'Put everything in one table'],
        ['أضف عمودًا نصيًا trip_ids إلى passengers', 'جدول ربط (bookings) فيه trip_id و passenger_id', 'أضف passenger_id إلى trips', 'ضع كل شيء في جدول واحد']), answer: 1,
      why: t('M:N relationships need a junction table with a foreign key to each side.', 'تحتاج علاقة M:N جدول ربط فيه مفتاح أجنبي لكل طرف.') },
    { type: 'tf', q: t('A seats column storing "5,6,7" in one cell satisfies First Normal Form (1NF).', 'عمود seats يخزّن "5,6,7" في خلية واحدة يحقق الشكل الطبيعي الأول (1NF).'), answer: false,
      why: t('1NF requires atomic values; a comma-separated list should be separate rows in a related table.', 'يتطلب 1NF قيمًا ذرية، والقائمة المفصولة بفواصل يجب أن تكون صفوفًا منفصلة في جدول مرتبط.') },
    { type: 'fill', q: t('Make trips.bus_id a foreign key.', 'اجعل trips.bus_id مفتاحًا أجنبيًا.'),
      template: 'bus_id integer NOT NULL ___ buses(id),',
      options: ['REFERENCES', 'UNIQUE', 'CHECK', 'DEFAULT'], answer: 0,
      why: t('REFERENCES table(column) declares a foreign key constraint inline.', 'يصرّح REFERENCES table(column) عن قيد مفتاح أجنبي ضمن تعريف العمود.') },
    { type: 'mcq', q: t('Which constraint stops the same seat being sold twice on one trip, but allows seat 5 on different trips?', 'أي قيد يمنع بيع المقعد نفسه مرتين في رحلة واحدة ويسمح بالمقعد 5 في رحلات مختلفة؟'),
      options: ['UNIQUE (seat_no)', 'CHECK (seat_no > 0)', 'PRIMARY KEY (trip_id)', 'UNIQUE (trip_id, seat_no)'], answer: 3,
      why: t('A composite UNIQUE makes the pair unique; UNIQUE (seat_no) alone would forbid seat 5 on every other trip.', 'يجعل UNIQUE المركّب الزوج فريدًا، أما UNIQUE (seat_no) وحده فيمنع المقعد 5 في كل الرحلات الأخرى.') },
    { type: 'mcq', q: t('routes has (id, origin_id, origin_city_name, dest_id). Which normal form does origin_city_name break?', 'الجدول routes فيه (id, origin_id, origin_city_name, dest_id). أي شكل طبيعي يخالفه origin_city_name؟'),
      options: t(['3NF — it depends on origin_id, not directly on the key', '1NF — it is not atomic', 'None — it is fine', '2NF — the key is composite'],
        ['3NF — يعتمد على origin_id لا على المفتاح مباشرة', '1NF — قيمته غير ذرية', 'لا شيء — التصميم سليم', '2NF — المفتاح مركّب']), answer: 0,
      why: t('id → origin_id → city name is a transitive dependency; the name belongs in cities.', 'العلاقة id ← origin_id ← اسم المدينة اعتمادية متعدية؛ ومكان الاسم في cities.') },
    { type: 'order', q: t('Order the steps of designing a new schema.', 'رتّب خطوات تصميم مخطط جديد.'),
      items: t(['List entities from the business rules', 'Define each entity\'s attributes and types', 'Choose primary keys', 'Add relationships with foreign keys / junction tables', 'Normalize to 3NF', 'Add constraints and indexes'],
        ['استخرج الكيانات من قواعد العمل', 'عرّف خصائص كل كيان وأنواعها', 'اختر المفاتيح الأساسية', 'أضف العلاقات بالمفاتيح الأجنبية / جداول الربط', 'طبّع حتى 3NF', 'أضف القيود والفهارس']),
      why: t('Model the things first, then their keys and links, then clean up duplication and lock in the rules.', 'نمذِج الأشياء أولًا ثم مفاتيحها وروابطها، ثم أزل التكرار وثبّت القواعد.') },
    { type: 'bug', q: t('Iraqi phone numbers start with 0 (e.g. 07701234567). Which line will lose data?', 'تبدأ أرقام الهواتف العراقية بـ 0 (مثل 07701234567). أي سطر سيفقد بيانات؟'),
      lines: ['CREATE TABLE passengers (', '  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,', '  full_name text NOT NULL,', '  phone bigint NOT NULL UNIQUE,', '  email text', ');'], answer: 3,
      why: t('Storing the phone as a number drops the leading zero (07701234567 becomes 7701234567). Use text.', 'تخزين الهاتف كرقم يحذف الصفر البادئ (يصبح 07701234567 هو 7701234567). استخدم text.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Design the full schema for the bus company (cities, routes, buses, drivers, trips, passengers, bookings, payments) as a PostgreSQL migration file. Draw a crow\'s-foot ER diagram, then write CREATE TABLE statements with identity primary keys, foreign keys, indexes on foreign keys and constraints for every business rule (positive prices, valid statuses, one seat per trip, origin ≠ destination). Add a comment with the MySQL/SQL Server spelling of the identity column.',
      'صمّم المخطط الكامل لشركة النقل (cities و routes و buses و drivers و trips و passengers و bookings و payments) كملف ترحيل PostgreSQL. ارسم مخطط ER بترميز قدم الغراب، ثم اكتب جمل CREATE TABLE بمفاتيح أساسية من نوع identity ومفاتيح أجنبية وفهارس على المفاتيح الأجنبية وقيود لكل قاعدة عمل (أسعار موجبة، حالات صالحة، مقعد واحد لكل رحلة، المنطلق ≠ الوجهة). أضف تعليقًا بصيغة عمود الترقيم التلقائي في MySQL و SQL Server.'),
    checklist: t(['Every table has a primary key', 'M:N relationships use a junction table', 'The schema is in 3NF (no names copied next to their ids)', 'Phones/plates are text with UNIQUE', 'CHECK constraints encode the business rules and are named', 'Foreign key columns have indexes', 'The ER diagram matches the SQL'],
      ['لكل جدول مفتاح أساسي', 'تستخدم علاقات M:N جدول ربط', 'المخطط في 3NF (لا أسماء منسوخة بجانب معرّفاتها)', 'الهواتف واللوحات نصوص مع UNIQUE', 'قيود CHECK تعبّر عن قواعد العمل ولها أسماء', 'لأعمدة المفاتيح الأجنبية فهارس', 'يطابق مخطط ER شيفرة SQL']),
    xp: 50,
  },
};

/* ============================== sq7 ============================== */
const sq7 = {
  id: 'sq7', level: 'pro', icon: 'FilePen',
  title: t('Modifying Data & Transactions', 'تعديل البيانات والمعاملات'),
  desc: t('Create, alter and drop tables, insert single and multiple rows (and INSERT ... SELECT), update and delete safely, upsert with ON CONFLICT / MERGE, and group changes in ACID transactions with the right isolation level and ON DELETE rules.',
    'أنشئ الجداول وعدّلها واحذفها، وأدرج صفًا أو عدة صفوف (و INSERT ... SELECT)، وحدّث واحذف بأمان، ونفّذ الإدراج أو التحديث (upsert) بـ ON CONFLICT / MERGE، واجمع التغييرات في معاملات ACID بمستوى العزل المناسب وقواعد ON DELETE.'),
  lessons: [
    {
      id: 'sq7-1', minutes: 7, title: t('CREATE, ALTER and DROP TABLE', 'CREATE و ALTER و DROP TABLE'),
      points: {
        en: [
          'CREATE TABLE defines columns, types and constraints; IF NOT EXISTS avoids an error when the table is already there.',
          'ALTER TABLE changes a live table: ADD COLUMN, DROP COLUMN, ALTER COLUMN ... TYPE, ADD CONSTRAINT, RENAME COLUMN.',
          'Adding a NOT NULL column to a table that has rows needs a DEFAULT (or a backfill first), otherwise existing rows would violate the constraint.',
          'DROP TABLE deletes the table AND all its data permanently; DROP TABLE ... CASCADE also drops dependent views and foreign keys — use with great care.',
          'TRUNCATE empties a table quickly without row-by-row deletes; DELETE without WHERE does the same logically but slower (and fires row triggers).',
          'In real projects schema changes live in versioned migration files (Flyway, Liquibase, Alembic, Prisma, EF Core migrations) — never hand-edited in production.',
        ],
        ar: [
          'يعرّف CREATE TABLE الأعمدة والأنواع والقيود، و IF NOT EXISTS يتجنّب الخطأ إذا كان الجدول موجودًا أصلًا.',
          'يغيّر ALTER TABLE جدولًا قائمًا: ADD COLUMN و DROP COLUMN و ALTER COLUMN ... TYPE و ADD CONSTRAINT و RENAME COLUMN.',
          'إضافة عمود NOT NULL إلى جدول فيه صفوف تحتاج DEFAULT (أو تعبئة البيانات أولًا)، وإلا خالفت الصفوف الموجودة القيد.',
          'يحذف DROP TABLE الجدول وكل بياناته نهائيًا، و DROP TABLE ... CASCADE يحذف أيضًا العروض والمفاتيح الأجنبية المعتمدة عليه — استخدمه بحذر شديد.',
          'يفرّغ TRUNCATE الجدول بسرعة دون حذف صف بصف، و DELETE بدون WHERE يفعل الشيء نفسه منطقيًا لكن أبطأ (ويطلق محفزات الصفوف).',
          'في المشاريع الحقيقية تعيش تغييرات المخطط في ملفات ترحيل مرقّمة (Flyway أو Liquibase أو Alembic أو Prisma أو ترحيلات EF Core) — ولا تُعدَّل يدويًا في بيئة الإنتاج أبدًا.',
        ],
      },
      code: { lang: 'sql', src: `CREATE TABLE IF NOT EXISTS drivers (
  id        integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name text NOT NULL,
  phone     text NOT NULL UNIQUE
);

ALTER TABLE trips ADD COLUMN driver_id integer REFERENCES drivers(id);
ALTER TABLE buses ADD COLUMN has_wifi boolean NOT NULL DEFAULT false;
ALTER TABLE passengers RENAME COLUMN full_name TO name;
ALTER TABLE routes ADD CONSTRAINT price_positive CHECK (base_price > 0);

DROP TABLE IF EXISTS temp_import;     -- gone, with its data` },
      sources: [PG('ddl-alter.html', 'Modifying Tables'), PG('sql-createtable.html', 'CREATE TABLE')],
    },
    {
      id: 'sq7-2', minutes: 7, title: t('INSERT: single, multi-row and INSERT ... SELECT', 'INSERT: صف واحد وعدة صفوف و INSERT ... SELECT'),
      points: {
        en: [
          'Always list the target columns: INSERT INTO cities (name, governorate) VALUES (\'Kirkuk\', \'Kirkuk\'); — the number of values must match the number of columns.',
          'Multi-row VALUES inserts many rows in one statement, which is much faster than one INSERT per row.',
          'Omitted columns get their DEFAULT (or NULL); identity columns are generated automatically, so you do not pass the id.',
          'INSERT INTO ... SELECT ... copies the result of a query into a table — e.g. archiving completed trips or seeding a report table.',
          'RETURNING (PostgreSQL, SQLite 3.35+; OUTPUT in SQL Server) gives back generated values: INSERT ... RETURNING id; MySQL uses LAST_INSERT_ID().',
        ],
        ar: [
          'اذكر الأعمدة الهدف دائمًا: INSERT INTO cities (name, governorate) VALUES (\'Kirkuk\', \'Kirkuk\'); — ويجب أن يطابق عدد القيم عدد الأعمدة.',
          'يُدرج VALUES متعدد الصفوف صفوفًا كثيرة في جملة واحدة، وهذا أسرع بكثير من INSERT لكل صف.',
          'الأعمدة المُغفلة تأخذ قيمتها الافتراضية DEFAULT (أو NULL)، وأعمدة identity تُولَّد تلقائيًا فلا تمرر id.',
          'ينسخ INSERT INTO ... SELECT ... نتيجة استعلام إلى جدول — مثل أرشفة الرحلات المكتملة أو تعبئة جدول تقارير.',
          'يُرجع RETURNING (في PostgreSQL و SQLite 3.35+، و OUTPUT في SQL Server) القيم المولَّدة: INSERT ... RETURNING id؛ ويستخدم MySQL الدالة LAST_INSERT_ID().',
        ],
      },
      code: { lang: 'sql', src: `-- Several rows at once, get the new ids back
INSERT INTO cities (name, governorate)
VALUES ('Kirkuk', 'Kirkuk'),
       ('Hilla', 'Babil'),
       ('Nasiriyah', 'Dhi Qar')
RETURNING id, name;

-- Copy completed trips into an archive table
INSERT INTO trips_archive (trip_id, route_id, departs_at, price)
SELECT id, route_id, departs_at, price
FROM trips
WHERE status = 'completed';` },
      sources: [PG('sql-insert.html', 'INSERT'), PG('dml-returning.html', 'Returning Data from Modified Rows')],
    },
    {
      id: 'sq7-3', minutes: 7, title: t('UPDATE, DELETE and UPSERT', 'UPDATE و DELETE و UPSERT'),
      points: {
        en: [
          'UPDATE table SET col = value WHERE ...; changes matching rows; without WHERE it changes EVERY row — run the same WHERE as a SELECT first.',
          'DELETE FROM table WHERE ...; removes matching rows; without WHERE it empties the table.',
          'Wrap risky changes in a transaction so you can check the affected row count and ROLLBACK if it is wrong.',
          'UPSERT = insert, or update if the row already exists. PostgreSQL and SQLite: INSERT ... ON CONFLICT (phone) DO UPDATE SET ... (EXCLUDED.col is the proposed value) or DO NOTHING.',
          'MySQL uses INSERT ... ON DUPLICATE KEY UPDATE; SQL Server (and PostgreSQL 15+) use MERGE INTO target USING source ON ... WHEN MATCHED THEN UPDATE WHEN NOT MATCHED THEN INSERT.',
          'ON CONFLICT needs a UNIQUE constraint or primary key on the conflict columns, otherwise PostgreSQL raises an error.',
        ],
        ar: [
          'يغيّر UPDATE table SET col = value WHERE ...; الصفوف المطابقة، وبدون WHERE يغيّر كل الصفوف — نفّذ شرط WHERE نفسه في SELECT أولًا.',
          'يحذف DELETE FROM table WHERE ...; الصفوف المطابقة، وبدون WHERE يفرّغ الجدول.',
          'غلّف التغييرات الخطرة في معاملة كي تتحقق من عدد الصفوف المتأثرة وتنفّذ ROLLBACK إذا كان خاطئًا.',
          'UPSERT = أدرج، أو حدّث إن كان الصف موجودًا. في PostgreSQL و SQLite: INSERT ... ON CONFLICT (phone) DO UPDATE SET ... (حيث EXCLUDED.col هي القيمة المقترحة) أو DO NOTHING.',
          'يستخدم MySQL الصيغة INSERT ... ON DUPLICATE KEY UPDATE، ويستخدم SQL Server (و PostgreSQL 15+) الصيغة MERGE INTO target USING source ON ... WHEN MATCHED THEN UPDATE WHEN NOT MATCHED THEN INSERT.',
          'يحتاج ON CONFLICT قيد UNIQUE أو مفتاحًا أساسيًا على أعمدة التعارض، وإلا أطلق PostgreSQL خطأ.',
        ],
      },
      code: { lang: 'sql', src: `-- 10% price rise on route 1 only (check with SELECT first!)
UPDATE trips
SET price = price * 110 / 100
WHERE route_id = 1 AND status = 'scheduled';

-- Remove cancelled bookings older than 2026-01-08
DELETE FROM bookings
WHERE status = 'cancelled' AND booked_at < '2026-01-08';

-- Upsert a passenger by phone (PostgreSQL / SQLite)
INSERT INTO passengers (full_name, phone, email)
VALUES ('Zainab Kareem', '07801112222', 'zainab@example.com')
ON CONFLICT (phone)
DO UPDATE SET email = EXCLUDED.email;

-- MySQL 8.0.19+: INSERT ... VALUES (...) AS new
--                ON DUPLICATE KEY UPDATE email = new.email;` },
      sources: [PG('sql-insert.html', 'INSERT (ON CONFLICT)'), LITE('lang_upsert.html', 'UPSERT')],
    },
    {
      id: 'sq7-4', minutes: 8, title: t('Transactions and ACID', 'المعاملات و ACID'),
      points: {
        en: [
          'A transaction groups statements into one unit: BEGIN; ... COMMIT; makes all changes permanent together, ROLLBACK; undoes all of them.',
          'ACID: Atomicity (all or nothing), Consistency (constraints always hold), Isolation (concurrent transactions do not see each other\'s half-done work), Durability (committed data survives a crash).',
          'Booking a seat and recording its payment must be one transaction: if the payment insert fails, the seat must not stay booked.',
          'If any statement fails inside a PostgreSQL transaction, the transaction is aborted and only ROLLBACK (or rollback to a SAVEPOINT) is accepted.',
          'Outside an explicit transaction each statement auto-commits; once COMMIT has run, ROLLBACK cannot undo it.',
          'Keep transactions short: long transactions hold locks and block other users. Syntax: BEGIN (PostgreSQL), START TRANSACTION (MySQL/standard), BEGIN TRANSACTION (SQL Server).',
        ],
        ar: [
          'تجمع المعاملة الجمل في وحدة واحدة: BEGIN; ... COMMIT; يجعل كل التغييرات دائمة معًا، و ROLLBACK; يتراجع عنها كلها.',
          'ACID: الذرية Atomicity (كل شيء أو لا شيء)، والاتساق Consistency (تبقى القيود متحققة دائمًا)، والعزل Isolation (لا ترى المعاملات المتزامنة عمل بعضها غير المكتمل)، والديمومة Durability (تصمد البيانات المثبتة أمام الأعطال).',
          'حجز مقعد وتسجيل دفعته يجب أن يكونا في معاملة واحدة: فإذا فشل إدراج الدفعة يجب ألا يبقى المقعد محجوزًا.',
          'إذا فشلت أي جملة داخل معاملة في PostgreSQL تُلغى المعاملة ولا يُقبل إلا ROLLBACK (أو التراجع إلى SAVEPOINT).',
          'خارج المعاملة الصريحة تُثبَّت كل جملة تلقائيًا (auto-commit)، وبعد تنفيذ COMMIT لا يستطيع ROLLBACK التراجع عنه.',
          'اجعل المعاملات قصيرة: فالمعاملات الطويلة تحتفظ بالأقفال وتعطّل المستخدمين الآخرين. الصياغة: BEGIN في PostgreSQL، و START TRANSACTION في MySQL والمعيار، و BEGIN TRANSACTION في SQL Server.',
        ],
      },
      code: { lang: 'sql', src: `BEGIN;

INSERT INTO bookings (trip_id, passenger_id, seat_no, status, booked_at)
VALUES (6, 6, 1, 'confirmed', now())
RETURNING id;                       -- say it returns 9

INSERT INTO payments (booking_id, amount, method, paid_at)
VALUES (9, 7000, 'zaincash', now());

-- everything OK?
COMMIT;
-- on any error instead:  ROLLBACK;` },
      sources: [PG('tutorial-transactions.html', 'Transactions (Tutorial)'), MY('commit.html', 'START TRANSACTION, COMMIT, and ROLLBACK')],
    },
    {
      id: 'sq7-5', minutes: 7, title: t('Isolation levels and ON DELETE rules', 'مستويات العزل وقواعد ON DELETE'),
      points: {
        en: [
          'Isolation levels trade safety for concurrency: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE.',
          'PostgreSQL and SQL Server default to READ COMMITTED (each statement sees data committed before it started); MySQL InnoDB defaults to REPEATABLE READ.',
          'Anomalies to know: dirty read (seeing uncommitted data — never possible in PostgreSQL), non-repeatable read, phantom read, and lost update when two clerks sell the last seat at once.',
          'Prevent double booking with constraints (UNIQUE (trip_id, seat_no)), row locks (SELECT ... FOR UPDATE), or SERIALIZABLE with retry on serialization failure.',
          'Foreign key actions: ON DELETE CASCADE deletes child rows automatically (deleting a booking deletes its payments), ON DELETE SET NULL clears the reference, RESTRICT / NO ACTION blocks the delete.',
          'Use CASCADE only where children truly cannot exist without the parent; for financial records prefer RESTRICT plus a soft-delete status.',
        ],
        ar: [
          'توازن مستويات العزل بين الأمان والتزامن: READ UNCOMMITTED و READ COMMITTED و REPEATABLE READ و SERIALIZABLE.',
          'المستوى الافتراضي في PostgreSQL و SQL Server هو READ COMMITTED (ترى كل جملة البيانات المثبتة قبل بدئها)، وفي MySQL InnoDB هو REPEATABLE READ.',
          'شذوذات يجب معرفتها: القراءة القذرة (رؤية بيانات غير مثبتة — مستحيلة دائمًا في PostgreSQL)، والقراءة غير القابلة للتكرار، والقراءة الشبحية، والتحديث المفقود عندما يبيع موظفان آخر مقعد في اللحظة نفسها.',
          'امنع الحجز المزدوج بالقيود (UNIQUE (trip_id, seat_no)) أو بأقفال الصفوف (SELECT ... FOR UPDATE) أو بـ SERIALIZABLE مع إعادة المحاولة عند فشل التسلسل.',
          'إجراءات المفتاح الأجنبي: ON DELETE CASCADE يحذف الصفوف الفرعية تلقائيًا (حذف حجز يحذف مدفوعاته)، و ON DELETE SET NULL يمسح المرجع، و RESTRICT / NO ACTION يمنع الحذف.',
          'استخدم CASCADE فقط حيث لا يمكن للصفوف الفرعية أن توجد دون الأصل، وللسجلات المالية فضّل RESTRICT مع حالة "حذف ناعم".',
        ],
      },
      code: { lang: 'sql', src: `-- Lock the trip row while checking free seats
BEGIN;
SELECT id FROM trips WHERE id = 1 FOR UPDATE;   -- other sellers wait here
SELECT COUNT(*) FROM bookings
WHERE trip_id = 1 AND status <> 'cancelled';
-- ... insert the booking only if a seat is still free ...
COMMIT;

-- Stricter isolation for a transaction
BEGIN ISOLATION LEVEL SERIALIZABLE;
-- ...
COMMIT;

-- Child rows follow the parent
ALTER TABLE payments
  DROP CONSTRAINT payments_booking_id_fkey,
  ADD CONSTRAINT payments_booking_id_fkey
      FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE;` },
      sources: [PG('transaction-iso.html', 'Transaction Isolation'), PG('ddl-constraints.html', 'Constraints (ON DELETE actions)')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What happens when you run UPDATE trips SET price = 0; with no WHERE clause?', 'ماذا يحدث عند تنفيذ UPDATE trips SET price = 0; بدون WHERE؟'),
      options: t(['An error: WHERE is required', 'Only the first row changes', 'Every row in trips gets price 0', 'Nothing until you COMMIT twice'],
        ['خطأ: WHERE إلزامي', 'يتغير الصف الأول فقط', 'يصبح السعر 0 في كل صفوف trips', 'لا شيء حتى تنفّذ COMMIT مرتين']), answer: 2,
      why: t('Without WHERE, UPDATE affects every row. Always test the WHERE with a SELECT first, ideally inside a transaction.', 'بدون WHERE يؤثر UPDATE في كل الصفوف. اختبر شرط WHERE دائمًا بـ SELECT أولًا، ويُفضَّل داخل معاملة.') },
    { type: 'tf', q: t('After COMMIT, running ROLLBACK undoes the committed changes.', 'بعد COMMIT، يتراجع تنفيذ ROLLBACK عن التغييرات المثبتة.'), answer: false,
      why: t('COMMIT makes changes durable and ends the transaction; ROLLBACK only undoes an open transaction.', 'يجعل COMMIT التغييرات دائمة وينهي المعاملة، و ROLLBACK يتراجع فقط عن معاملة مفتوحة.') },
    { type: 'fill', q: t('Upsert a passenger by phone in PostgreSQL.', 'نفّذ upsert لمسافر حسب الهاتف في PostgreSQL.'),
      template: "INSERT INTO passengers (full_name, phone) VALUES ('Ali Hassan', '07701234567') ON ___ (phone) DO UPDATE SET full_name = EXCLUDED.full_name;",
      options: ['DUPLICATE', 'CONFLICT', 'MATCH', 'ERROR'], answer: 1,
      why: t('PostgreSQL/SQLite use ON CONFLICT (...) DO UPDATE/DO NOTHING; ON DUPLICATE KEY UPDATE is MySQL syntax.', 'يستخدم PostgreSQL و SQLite الصيغة ON CONFLICT (...) DO UPDATE/DO NOTHING، أما ON DUPLICATE KEY UPDATE فصياغة MySQL.') },
    { type: 'mcq', q: t('Which ACID property means "either all statements of the transaction take effect or none do"?', 'أي خاصية من ACID تعني "إما أن تنفذ كل جمل المعاملة أو لا ينفذ شيء منها"؟'),
      options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'], answer: 0,
      why: t('Atomicity = all or nothing. Durability is about surviving crashes after COMMIT.', 'الذرية = كل شيء أو لا شيء. أما الديمومة فتتعلق بالصمود أمام الأعطال بعد COMMIT.') },
    { type: 'mcq', q: t('What is the default transaction isolation level in PostgreSQL?', 'ما مستوى عزل المعاملات الافتراضي في PostgreSQL؟'),
      options: ['READ UNCOMMITTED', 'REPEATABLE READ', 'SERIALIZABLE', 'READ COMMITTED'], answer: 3,
      why: t('PostgreSQL (and SQL Server) default to READ COMMITTED; MySQL InnoDB defaults to REPEATABLE READ.', 'المستوى الافتراضي في PostgreSQL (و SQL Server) هو READ COMMITTED، وفي MySQL InnoDB هو REPEATABLE READ.') },
    { type: 'order', q: t('Order the statements to book a seat and record its payment safely.', 'رتّب الجمل لحجز مقعد وتسجيل دفعته بأمان.'),
      items: ['BEGIN;', 'INSERT INTO bookings (...) VALUES (...) RETURNING id;', 'INSERT INTO payments (booking_id, ...) VALUES (...);', 'COMMIT;'],
      why: t('Open the transaction, insert the booking to get its id, insert the payment that references it, then commit both together.', 'افتح المعاملة، وأدرج الحجز لتحصل على رقمه، وأدرج الدفعة التي تشير إليه، ثم ثبّت الاثنين معًا.') },
    { type: 'bug', q: t('Which line makes this INSERT fail?', 'أي سطر يجعل جملة INSERT هذه تفشل؟'),
      lines: ['INSERT INTO cities (id, name, governorate)', "VALUES (7, 'Kirkuk');", "INSERT INTO cities (id, name, governorate)", "VALUES (8, 'Hilla', 'Babil');"], answer: 1,
      why: t('Three columns are listed but only two values are given; the counts must match.', 'ذُكرت ثلاثة أعمدة لكن أُعطيت قيمتان فقط؛ ويجب أن يتطابق العددان.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write a "booking service" SQL script: (1) a migration that adds a drivers table and trips.driver_id, (2) seed 3 cities and 2 routes with one multi-row INSERT each using RETURNING, (3) a transaction that books a seat and records the payment, rolling back on any error, (4) an upsert of a passenger by phone in PostgreSQL syntax plus the MySQL and MERGE equivalents as comments, (5) a safe UPDATE and DELETE each preceded by the matching SELECT, (6) change payments → bookings to ON DELETE CASCADE and explain in a comment why bookings → trips should stay RESTRICT.',
      'اكتب سكربت SQL لـ "خدمة الحجز": (1) ترحيل يضيف جدول drivers والعمود trips.driver_id، (2) أدخل 3 مدن وخطين بجملة INSERT متعددة الصفوف لكل منهما مع RETURNING، (3) معاملة تحجز مقعدًا وتسجّل الدفعة وتتراجع عند أي خطأ، (4) upsert لمسافر حسب الهاتف بصياغة PostgreSQL مع مكافئي MySQL و MERGE كتعليقات، (5) UPDATE و DELETE آمنين يسبق كلًا منهما SELECT المطابق، (6) غيّر العلاقة payments ← bookings إلى ON DELETE CASCADE واشرح في تعليق لماذا يجب أن تبقى العلاقة bookings ← trips على RESTRICT.'),
    checklist: t(['Every INSERT lists its columns explicitly', 'Every UPDATE/DELETE has a WHERE tested with SELECT first', 'The booking + payment pair runs inside BEGIN ... COMMIT/ROLLBACK', 'ON CONFLICT targets a column with a UNIQUE constraint', 'Dialect equivalents (ON DUPLICATE KEY, MERGE) are noted', 'CASCADE is used only where children cannot exist without the parent', 'New NOT NULL columns have a DEFAULT or a backfill'],
      ['كل INSERT يذكر أعمدته صراحة', 'لكل UPDATE/DELETE شرط WHERE مُختبر بـ SELECT أولًا', 'يُنفَّذ زوج الحجز والدفعة داخل BEGIN ... COMMIT/ROLLBACK', 'يستهدف ON CONFLICT عمودًا عليه قيد UNIQUE', 'مكافئات اللهجات (ON DUPLICATE KEY و MERGE) مذكورة', 'يُستخدم CASCADE فقط حيث لا يمكن للصفوف الفرعية أن توجد دون الأصل', 'لأعمدة NOT NULL الجديدة DEFAULT أو تعبئة مسبقة']),
    xp: 50,
  },
};

/* ============================== sq8 ============================== */
const sq8 = {
  id: 'sq8', level: 'pro', icon: 'Gauge',
  title: t('Performance & Real-world SQL', 'الأداء و SQL في العالم الحقيقي'),
  desc: t('Speed up queries with B-tree and composite indexes, read plans with EXPLAIN / EXPLAIN ANALYZE, write sargable conditions, use views and materialized views, stop SQL injection with parameterized queries, handle backups and roles, and keep a dialect cheat sheet.',
    'سرّع الاستعلامات بفهارس B-tree والفهارس المركبة، واقرأ الخطط بـ EXPLAIN / EXPLAIN ANALYZE، واكتب شروطًا قابلة للاستفادة من الفهارس (sargable)، واستخدم العروض والعروض المادية، وأوقف حقن SQL بالاستعلامات ذات المعاملات، وتعامل مع النسخ الاحتياطي والأدوار، واحتفظ بملخص لفروق اللهجات.'),
  lessons: [
    {
      id: 'sq8-1', minutes: 8, title: t('Indexes: B-tree and composite', 'الفهارس: B-tree والمركبة'),
      points: {
        en: [
          'An index is a separate sorted structure (usually a B-tree) that lets the database find rows without scanning the whole table — like the index at the back of a book.',
          'B-tree indexes help =, <, >, BETWEEN, IN, ORDER BY and prefix LIKE \'abc%\'; PostgreSQL also has Hash, GIN (arrays, JSONB, full-text), GiST and BRIN indexes.',
          'A composite index (route_id, departs_at) works for WHERE route_id = ? and for WHERE route_id = ? AND departs_at >= ?, but generally not for departs_at alone — column order matters (leftmost prefix).',
          'Indexes are not free: every INSERT/UPDATE/DELETE must update them, and they use disk and memory; do not index every column.',
          'Indexes help most on selective conditions in large tables; on tiny tables, or when a query returns most rows, a sequential scan is often faster and the planner will choose it.',
          'Good candidates: foreign key columns, columns in frequent WHERE/JOIN/ORDER BY, and UNIQUE business keys. Partial indexes (WHERE status = \'scheduled\') keep them small.',
        ],
        ar: [
          'الفهرس بنية مرتبة منفصلة (B-tree عادة) تتيح لقاعدة البيانات إيجاد الصفوف دون فحص الجدول كله — كالفهرس في آخر الكتاب.',
          'تساعد فهارس B-tree مع = و < و > و BETWEEN و IN و ORDER BY و LIKE \'abc%\' ذي البادئة؛ ولدى PostgreSQL أيضًا فهارس Hash و GIN (للمصفوفات و JSONB والبحث النصي الكامل) و GiST و BRIN.',
          'يعمل الفهرس المركب (route_id, departs_at) مع WHERE route_id = ? ومع WHERE route_id = ? AND departs_at >= ?، لكنه لا يعمل عمومًا مع departs_at وحده — فترتيب الأعمدة مهم (البادئة اليسرى).',
          'الفهارس ليست مجانية: فكل INSERT/UPDATE/DELETE يجب أن يحدّثها، وهي تستهلك القرص والذاكرة؛ فلا تفهرس كل عمود.',
          'تفيد الفهارس أكثر مع الشروط الانتقائية في الجداول الكبيرة؛ أما في الجداول الصغيرة أو عندما يُرجع الاستعلام معظم الصفوف فالفحص التسلسلي أسرع غالبًا وسيختاره المخطِّط.',
          'المرشحون الجيدون: أعمدة المفاتيح الأجنبية، والأعمدة المتكررة في WHERE/JOIN/ORDER BY، ومفاتيح العمل الفريدة. والفهارس الجزئية (WHERE status = \'scheduled\') تُبقيها صغيرة.',
        ],
      },
      code: { lang: 'sql', src: `-- Foreign keys used in joins
CREATE INDEX bookings_trip_id_idx      ON bookings (trip_id);
CREATE INDEX bookings_passenger_id_idx ON bookings (passenger_id);

-- "Trips on route X from date Y" → composite, equality column first
CREATE INDEX trips_route_departs_idx ON trips (route_id, departs_at);

-- Partial index: only the rows the app searches
CREATE INDEX trips_scheduled_idx ON trips (departs_at)
WHERE status = 'scheduled';

-- Uses trips_route_departs_idx:
SELECT id, departs_at FROM trips
WHERE route_id = 1 AND departs_at >= '2026-01-10';` },
      sources: [PG('indexes.html', 'Indexes'), PG('indexes-multicolumn.html', 'Multicolumn Indexes')],
    },
    {
      id: 'sq8-2', minutes: 8, title: t('EXPLAIN, EXPLAIN ANALYZE and sargable queries', 'EXPLAIN و EXPLAIN ANALYZE والاستعلامات القابلة للفهرسة'),
      points: {
        en: [
          'EXPLAIN shows the plan the planner chose (Seq Scan, Index Scan, Bitmap Heap Scan, Hash Join, Nested Loop, Sort...) with ESTIMATED costs and row counts.',
          'EXPLAIN ANALYZE actually RUNS the query and adds real times and row counts — wrap it in BEGIN ... ROLLBACK when analysing an UPDATE or DELETE.',
          'Compare estimated vs actual rows: big differences mean stale statistics (run ANALYZE) or a condition the planner cannot estimate well.',
          'A sargable condition lets the index be used: compare the bare column to a value. WHERE departs_at >= \'2026-01-10\' AND departs_at < \'2026-01-11\' is sargable; WHERE date(departs_at) = \'2026-01-10\' wraps the column in a function and is not.',
          'Other non-sargable patterns: LOWER(email) = ... (fix with an expression index on LOWER(email)), LIKE \'%text\', price * 1.1 > 20000 (rewrite as price > 20000 / 1.1), and comparing a column to a value of a different type.',
          'Dialects: MySQL has EXPLAIN and EXPLAIN ANALYZE (8.0.18+), SQLite has EXPLAIN QUERY PLAN, SQL Server shows the execution plan (SET SHOWPLAN_XML / "Include Actual Execution Plan").',
        ],
        ar: [
          'يعرض EXPLAIN الخطة التي اختارها المخطِّط (Seq Scan و Index Scan و Bitmap Heap Scan و Hash Join و Nested Loop و Sort...) مع تكاليف وأعداد صفوف تقديرية.',
          'ينفّذ EXPLAIN ANALYZE الاستعلام فعلًا ويضيف الأزمنة وأعداد الصفوف الحقيقية — غلّفه في BEGIN ... ROLLBACK عند تحليل UPDATE أو DELETE.',
          'قارن الصفوف المقدّرة بالفعلية: الفروق الكبيرة تعني إحصاءات قديمة (نفّذ ANALYZE) أو شرطًا لا يحسن المخطِّط تقديره.',
          'الشرط القابل للفهرسة (sargable) يتيح استخدام الفهرس: قارن العمود المجرّد بقيمة. فالشرط WHERE departs_at >= \'2026-01-10\' AND departs_at < \'2026-01-11\' قابل للفهرسة، أما WHERE date(departs_at) = \'2026-01-10\' فيغلّف العمود بدالة فلا يكون كذلك.',
          'أنماط أخرى غير قابلة للفهرسة: LOWER(email) = ... (يُصلح بفهرس تعبيري على LOWER(email))، و LIKE \'%text\'، و price * 1.1 > 20000 (أعد كتابته price > 20000 / 1.1)، ومقارنة عمود بقيمة من نوع مختلف.',
          'اللهجات: لدى MySQL الأمران EXPLAIN و EXPLAIN ANALYZE (8.0.18+)، ولدى SQLite الأمر EXPLAIN QUERY PLAN، ويعرض SQL Server خطة التنفيذ (SET SHOWPLAN_XML أو "Include Actual Execution Plan").',
        ],
      },
      code: { lang: 'sql', src: `EXPLAIN ANALYZE
SELECT id, departs_at FROM trips
WHERE route_id = 1 AND departs_at >= '2026-01-10';
-- On a big trips table with trips_route_departs_idx you should see:
--   Index Scan using trips_route_departs_idx on trips (... actual ... rows=...)
--     Index Cond: ((route_id = 1) AND (departs_at >= '2026-01-10 ...'))
-- On a tiny table the planner may still choose a Seq Scan — that is fine.

-- NOT sargable: function on the column
SELECT * FROM trips WHERE date(departs_at) = '2026-01-10';
-- Sargable rewrite
SELECT * FROM trips
WHERE departs_at >= '2026-01-10' AND departs_at < '2026-01-11';

-- Expression index for case-insensitive email lookups
CREATE INDEX passengers_email_lower_idx ON passengers (LOWER(email));
SELECT id FROM passengers WHERE LOWER(email) = 'ali@example.com';` },
      sources: [PG('using-explain.html', 'Using EXPLAIN'), PG('indexes-expressional.html', 'Indexes on Expressions')],
    },
    {
      id: 'sq8-3', minutes: 6, title: t('Views and materialized views', 'العروض والعروض المادية'),
      points: {
        en: [
          'A view is a saved query with a name: CREATE VIEW trip_details AS SELECT ...; you query it like a table, but it is re-run every time.',
          'Views hide complex joins, give a stable interface to apps, and can expose only some columns to a role (e.g. no phone numbers).',
          'A materialized view (PostgreSQL, Oracle) stores the query result physically, so reads are fast, but the data is a snapshot until you run REFRESH MATERIALIZED VIEW.',
          'REFRESH MATERIALIZED VIEW CONCURRENTLY avoids blocking readers but requires a UNIQUE index on the materialized view.',
          'MySQL and SQLite have no materialized views (emulate with a table filled by a scheduled job); SQL Server has "indexed views".',
        ],
        ar: [
          'العرض (view) استعلام محفوظ باسم: CREATE VIEW trip_details AS SELECT ...؛ تستعلم منه كجدول، لكنه يُعاد تنفيذه في كل مرة.',
          'تخفي العروض عمليات الربط المعقدة، وتقدّم واجهة ثابتة للتطبيقات، ويمكنها كشف بعض الأعمدة فقط لدور معيّن (مثلًا دون أرقام الهواتف).',
          'يخزّن العرض المادي (materialized view في PostgreSQL و Oracle) نتيجة الاستعلام فعليًا، فتكون القراءة سريعة، لكن البيانات لقطة ثابتة حتى تنفّذ REFRESH MATERIALIZED VIEW.',
          'يتجنّب REFRESH MATERIALIZED VIEW CONCURRENTLY حجب القرّاء لكنه يتطلب فهرس UNIQUE على العرض المادي.',
          'لا توجد عروض مادية في MySQL و SQLite (حاكِها بجدول تملؤه مهمة مجدولة)، ولدى SQL Server "العروض المفهرسة" (indexed views).',
        ],
      },
      code: { lang: 'sql', src: `CREATE VIEW trip_details AS
SELECT t.id, o.name AS origin, d.name AS destination,
       t.departs_at, t.price, t.status
FROM trips t
JOIN routes r ON r.id = t.route_id
JOIN cities o ON o.id = r.origin_id
JOIN cities d ON d.id = r.dest_id;

SELECT * FROM trip_details WHERE origin = 'Baghdad';

-- Daily revenue snapshot for dashboards
CREATE MATERIALIZED VIEW daily_revenue AS
SELECT date_trunc('day', paid_at) AS day, SUM(amount) AS total_iqd
FROM payments GROUP BY 1;
CREATE UNIQUE INDEX ON daily_revenue (day);

REFRESH MATERIALIZED VIEW CONCURRENTLY daily_revenue;` },
      sources: [PG('tutorial-views.html', 'Views (Tutorial)'), PG('rules-materializedviews.html', 'Materialized Views')],
    },
    {
      id: 'sq8-4', minutes: 8, title: t('SQL injection and parameterized queries', 'حقن SQL والاستعلامات ذات المعاملات'),
      points: {
        en: [
          'SQL injection happens when user input is concatenated into SQL text: a phone value of \' OR \'1\'=\'1 turns the WHERE into "always true" and leaks every row.',
          'The fix is parameterized queries (prepared statements): the SQL text has placeholders and values are sent separately, so input can never change the query structure.',
          'Placeholders differ by driver: $1 (node-postgres), %s (psycopg), ? (JDBC, SQLite, mysql2), @phone (ADO.NET / SQL Server), :phone (named in many ORMs).',
          'Escaping by hand or "blocking quotes" is not a defence; ORMs (Prisma, EF Core, SQLAlchemy) parameterize for you — but raw SQL strings in them still need parameters.',
          'Identifiers (table/column names, ORDER BY direction) cannot be parameters: validate them against an allow-list.',
          'Defence in depth: give the app a least-privilege database role, never show raw database errors to users, and validate input types.',
        ],
        ar: [
          'يحدث حقن SQL عندما يُدمج إدخال المستخدم في نص SQL: فقيمة هاتف مثل \' OR \'1\'=\'1 تحوّل WHERE إلى "صحيح دائمًا" وتسرّب كل الصفوف.',
          'الحل هو الاستعلامات ذات المعاملات (prepared statements): يحتوي نص SQL على عناصر نائبة وتُرسل القيم منفصلة، فلا يستطيع الإدخال تغيير بنية الاستعلام أبدًا.',
          'تختلف العناصر النائبة حسب المشغّل: $1 (في node-postgres) و %s (في psycopg) و ? (في JDBC و SQLite و mysql2) و @phone (في ADO.NET / SQL Server) و :phone (المسمّاة في كثير من ORM).',
          'التهريب اليدوي أو "منع علامات الاقتباس" ليس دفاعًا؛ وأدوات ORM (مثل Prisma و EF Core و SQLAlchemy) تستخدم المعاملات نيابة عنك — لكن نصوص SQL الخام فيها ما زالت تحتاج معاملات.',
          'لا يمكن أن تكون المعرّفات (أسماء الجداول والأعمدة واتجاه ORDER BY) معاملات: تحقق منها مقابل قائمة مسموح بها.',
          'الدفاع المتعدد الطبقات: امنح التطبيق دور قاعدة بيانات بأقل الصلاحيات، ولا تعرض أخطاء قاعدة البيانات الخام للمستخدمين، وتحقق من أنواع المدخلات.',
        ],
      },
      code: { lang: 'text', src: `# Python + psycopg — VULNERABLE (string building)
cur.execute(f"SELECT * FROM passengers WHERE phone = '{phone}'")
# phone = "' OR '1'='1"  →  WHERE phone = '' OR '1'='1'  → every row

# SAFE — parameter sent separately
cur.execute("SELECT id, full_name FROM passengers WHERE phone = %s", (phone,))

// Node.js + node-postgres — SAFE
await pool.query('SELECT id, full_name FROM passengers WHERE phone = $1', [phone]);

// C# + SqlClient (SQL Server) — SAFE
var cmd = new SqlCommand("SELECT id FROM passengers WHERE phone = @phone", conn);
cmd.Parameters.AddWithValue("@phone", phone);` },
      sources: [OWASP('SQL_Injection_Prevention_Cheat_Sheet.html', 'SQL Injection Prevention'), OWASP('Query_Parameterization_Cheat_Sheet.html', 'Query Parameterization')],
    },
    {
      id: 'sq8-5', minutes: 7, title: t('Backups, roles and permissions', 'النسخ الاحتياطي والأدوار والصلاحيات'),
      points: {
        en: [
          'Logical backups export SQL or an archive: pg_dump for one PostgreSQL database (restore with psql or pg_restore), mysqldump for MySQL, .backup / VACUUM INTO for SQLite, BACKUP DATABASE in SQL Server.',
          'A backup you have never restored is only a hope: schedule restore tests to a separate server.',
          'For large production databases combine base backups with continuous WAL archiving (point-in-time recovery) or a managed service\'s automated snapshots.',
          'Roles and privileges: CREATE ROLE app_user LOGIN; GRANT SELECT, INSERT, UPDATE ON bookings TO app_user; — the app should not connect as a superuser.',
          'Give read-only reporting users only SELECT (ideally on views), and revoke what is not needed with REVOKE.',
          'Never commit database passwords to git; load connection strings from environment variables or a secrets manager.',
        ],
        ar: [
          'تصدّر النسخ الاحتياطية المنطقية ملف SQL أو أرشيفًا: pg_dump لقاعدة PostgreSQL واحدة (والاستعادة بـ psql أو pg_restore)، و mysqldump لـ MySQL، و .backup / VACUUM INTO لـ SQLite، و BACKUP DATABASE في SQL Server.',
          'النسخة الاحتياطية التي لم تستعدها أبدًا مجرد أمل: جدول اختبارات استعادة على خادم منفصل.',
          'لقواعد الإنتاج الكبيرة اجمع النسخ الأساسية مع الأرشفة المستمرة لسجل WAL (الاستعادة إلى نقطة زمنية) أو اللقطات التلقائية للخدمة المُدارة.',
          'الأدوار والصلاحيات: CREATE ROLE app_user LOGIN; GRANT SELECT, INSERT, UPDATE ON bookings TO app_user; — ولا ينبغي أن يتصل التطبيق كمستخدم خارق (superuser).',
          'امنح مستخدمي التقارير القرائية SELECT فقط (ويُفضَّل على العروض)، واسحب ما لا يلزم بـ REVOKE.',
          'لا تضع كلمات مرور قاعدة البيانات في git أبدًا؛ حمّل سلاسل الاتصال من متغيرات البيئة أو من مدير الأسرار.',
        ],
      },
      code: { lang: 'sql', src: `-- Shell (not SQL):
--   pg_dump -Fc -d buscompany -f buscompany.dump
--   pg_restore -d buscompany_test buscompany.dump

-- Least-privilege application role
CREATE ROLE booking_app LOGIN PASSWORD 'from-secrets-manager';
GRANT CONNECT ON DATABASE buscompany TO booking_app;
GRANT SELECT ON cities, routes, trips TO booking_app;
GRANT SELECT, INSERT, UPDATE ON bookings, payments, passengers TO booking_app;

-- Reporting role sees only a view
CREATE ROLE analyst LOGIN PASSWORD 'from-secrets-manager';
GRANT SELECT ON trip_details TO analyst;
REVOKE ALL ON passengers FROM analyst;` },
      sources: [PG('backup-dump.html', 'SQL Dump'), PG('ddl-priv.html', 'Privileges')],
    },
    {
      id: 'sq8-6', minutes: 6, title: t('Dialect differences cheat sheet', 'ملخص فروق اللهجات'),
      points: {
        en: [
          'Row limits: LIMIT n OFFSET k (PostgreSQL, MySQL, SQLite) vs SELECT TOP (n) or OFFSET k ROWS FETCH NEXT n ROWS ONLY (SQL Server; FETCH is standard and also works in PostgreSQL).',
          'Auto ids: GENERATED ... AS IDENTITY / SERIAL (PostgreSQL), AUTO_INCREMENT (MySQL), IDENTITY(1,1) (SQL Server), INTEGER PRIMARY KEY (SQLite).',
          'Strings: || concatenates in PostgreSQL/SQLite/Oracle, CONCAT() everywhere, + in SQL Server; identifiers are quoted with "x" (standard), `x` (MySQL), [x] (SQL Server).',
          'NULL helpers: COALESCE everywhere; IFNULL (MySQL/SQLite), ISNULL (SQL Server), NVL (Oracle). Case-insensitive match: ILIKE (PostgreSQL) vs default collations (MySQL, SQL Server).',
          'Upsert: ON CONFLICT (PostgreSQL, SQLite), ON DUPLICATE KEY UPDATE (MySQL), MERGE (SQL Server, Oracle, PostgreSQL 15+). Returning rows: RETURNING (PostgreSQL, SQLite, MariaDB) vs OUTPUT (SQL Server).',
          'Booleans and dates: boolean (PostgreSQL), TINYINT(1) (MySQL), BIT (SQL Server), integers 0/1 (SQLite); now() / CURRENT_TIMESTAMP / GETDATE() and very different date functions — check the docs when porting.',
        ],
        ar: [
          'تحديد الصفوف: LIMIT n OFFSET k (في PostgreSQL و MySQL و SQLite) مقابل SELECT TOP (n) أو OFFSET k ROWS FETCH NEXT n ROWS ONLY (في SQL Server؛ و FETCH قياسية وتعمل في PostgreSQL أيضًا).',
          'المعرّفات التلقائية: GENERATED ... AS IDENTITY / SERIAL (في PostgreSQL)، و AUTO_INCREMENT (في MySQL)، و IDENTITY(1,1) (في SQL Server)، و INTEGER PRIMARY KEY (في SQLite).',
          'النصوص: يدمج || في PostgreSQL و SQLite و Oracle، و CONCAT() في كل مكان، و + في SQL Server؛ وتُقتبس المعرّفات بـ "x" (القياسي) و `x` (في MySQL) و [x] (في SQL Server).',
          'مساعدات NULL: COALESCE في كل مكان، و IFNULL (في MySQL و SQLite)، و ISNULL (في SQL Server)، و NVL (في Oracle). المطابقة غير الحساسة لحالة الأحرف: ILIKE (في PostgreSQL) مقابل الترتيبات الافتراضية (في MySQL و SQL Server).',
          'الإدراج أو التحديث: ON CONFLICT (في PostgreSQL و SQLite)، و ON DUPLICATE KEY UPDATE (في MySQL)، و MERGE (في SQL Server و Oracle و PostgreSQL 15+). إرجاع الصفوف: RETURNING (في PostgreSQL و SQLite و MariaDB) مقابل OUTPUT (في SQL Server).',
          'القيم المنطقية والتواريخ: boolean (في PostgreSQL)، و TINYINT(1) (في MySQL)، و BIT (في SQL Server)، وأعداد 0/1 (في SQLite)؛ و now() / CURRENT_TIMESTAMP / GETDATE() ودوال تاريخ مختلفة جدًا — راجع التوثيق عند النقل.',
        ],
      },
      code: { lang: 'sql', src: `-- "5 most expensive trips" in four dialects
-- PostgreSQL / MySQL / SQLite
SELECT id, price FROM trips ORDER BY price DESC LIMIT 5;
-- SQL Server
SELECT TOP (5) id, price FROM trips ORDER BY price DESC;
-- Standard (PostgreSQL, SQL Server 2012+, Oracle 12c+)
SELECT id, price FROM trips ORDER BY price DESC
OFFSET 0 ROWS FETCH NEXT 5 ROWS ONLY;

-- Full name label
-- PostgreSQL/SQLite: full_name || ' (' || phone || ')'
-- MySQL:             CONCAT(full_name, ' (', phone, ')')
-- SQL Server:        full_name + ' (' + phone + ')'   or CONCAT(...)` },
      sources: [MS('t-sql/queries/top-transact-sql', 'TOP (Transact-SQL)'), MY('select.html', 'SELECT Statement')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('There is an index on trips (route_id, departs_at). Which WHERE clause can use it best?', 'يوجد فهرس على trips (route_id, departs_at). أي شرط WHERE يستفيد منه أكثر؟'),
      options: ["WHERE departs_at >= '2026-01-10'", "WHERE route_id = 1 AND departs_at >= '2026-01-10'", 'WHERE price > 20000', "WHERE date(departs_at) = '2026-01-10'"], answer: 1,
      why: t('A composite B-tree index is used from its leftmost column: equality on route_id, then a range on departs_at.', 'يُستخدم الفهرس المركب من عموده الأيسر: مساواة على route_id ثم مدى على departs_at.') },
    { type: 'tf', q: t('EXPLAIN ANALYZE actually executes the query.', 'ينفّذ EXPLAIN ANALYZE الاستعلام فعليًا.'), answer: true,
      why: t('It runs the statement to measure real timings — wrap data-changing statements in BEGIN ... ROLLBACK.', 'ينفّذ الجملة ليقيس الأزمنة الحقيقية — لذا غلّف الجمل التي تغيّر البيانات في BEGIN ... ROLLBACK.') },
    { type: 'fill', q: t('Make this psycopg (Python) query safe from SQL injection.', 'اجعل استعلام psycopg (بايثون) هذا آمنًا من حقن SQL.'),
      template: 'cur.execute("SELECT id FROM passengers WHERE phone = ___", (phone,))',
      options: ['%s', "'\" + phone + \"'", "'{phone}'", '"phone"'], answer: 0,
      why: t('%s is psycopg\'s placeholder; the value is passed separately in the tuple, so it cannot change the SQL.', '%s هو العنصر النائب في psycopg، وتُمرَّر القيمة منفصلة في الصف (tuple) فلا تستطيع تغيير SQL.') },
    { type: 'order', q: t('Order the steps of tuning a slow query.', 'رتّب خطوات تحسين استعلام بطيء.'),
      items: t(['Find the slow query (logs / pg_stat_statements)', 'Run EXPLAIN ANALYZE and read the plan', 'Fix the cause (index, sargable rewrite, fresh statistics)', 'Run EXPLAIN ANALYZE again', 'Compare timings and keep the change only if it helps'],
        ['اعثر على الاستعلام البطيء (السجلات / pg_stat_statements)', 'نفّذ EXPLAIN ANALYZE واقرأ الخطة', 'أصلح السبب (فهرس، إعادة كتابة قابلة للفهرسة، إحصاءات محدّثة)', 'نفّذ EXPLAIN ANALYZE مرة أخرى', 'قارن الأزمنة واحتفظ بالتغيير فقط إن كان مفيدًا']),
      why: t('Measure, diagnose, change one thing, re-measure — never add indexes blindly.', 'قِس، ثم شخّص، ثم غيّر شيئًا واحدًا، ثم أعد القياس — ولا تضف فهارس عشوائيًا.') },
    { type: 'bug', q: t('Which line is vulnerable to SQL injection?', 'أي سطر معرّض لحقن SQL؟'),
      lines: ['def find_passenger(cur, phone):', '    query = "SELECT id, full_name FROM passengers WHERE phone = \'" + phone + "\'"', '    cur.execute(query)', '    return cur.fetchone()'], answer: 1,
      why: t('Concatenating user input into the SQL string lets input like \' OR \'1\'=\'1 change the query. Use a placeholder and pass phone as a parameter.', 'دمج إدخال المستخدم في نص SQL يتيح لمدخل مثل \' OR \'1\'=\'1 تغيير الاستعلام. استخدم عنصرًا نائبًا ومرّر phone كمعامل.') },
    { type: 'mcq', q: t('How do you get the 5 most expensive trips in SQL Server?', 'كيف تحصل على أغلى 5 رحلات في SQL Server؟'),
      options: ['SELECT id FROM trips ORDER BY price DESC LIMIT 5', 'SELECT FIRST 5 id FROM trips ORDER BY price DESC', 'SELECT TOP (5) id FROM trips ORDER BY price DESC', 'SELECT id FROM trips WHERE ROWNUM <= 5'], answer: 2,
      why: t('SQL Server uses TOP (n) (or OFFSET ... FETCH). LIMIT is PostgreSQL/MySQL/SQLite; ROWNUM is old Oracle.', 'يستخدم SQL Server الصيغة TOP (n) (أو OFFSET ... FETCH). أما LIMIT ففي PostgreSQL و MySQL و SQLite، و ROWNUM من Oracle القديمة.') },
    { type: 'mcq', q: t('A materialized view daily_revenue shows yesterday\'s numbers. What do you run to update it?', 'يعرض العرض المادي daily_revenue أرقام الأمس. ماذا تنفّذ لتحديثه؟'),
      options: t(['Nothing — it updates automatically', 'REFRESH MATERIALIZED VIEW daily_revenue;', 'UPDATE daily_revenue SET ...;', 'ANALYZE daily_revenue;'],
        ['لا شيء — يتحدّث تلقائيًا', 'REFRESH MATERIALIZED VIEW daily_revenue;', 'UPDATE daily_revenue SET ...;', 'ANALYZE daily_revenue;']), answer: 1,
      why: t('Materialized views store a snapshot; REFRESH MATERIALIZED VIEW re-runs the query (CONCURRENTLY needs a unique index).', 'تخزّن العروض المادية لقطة ثابتة، و REFRESH MATERIALIZED VIEW يعيد تنفيذ الاستعلام (ويحتاج CONCURRENTLY فهرسًا فريدًا).') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: ship the database for an Iraqi intercity bus booking app. Deliver (1) a migration with the full normalized schema, constraints and FK indexes, (2) seed data (≥ 6 cities, 8 routes, 20 trips, 15 passengers, 30 bookings, payments), (3) a trip_details view and a daily_revenue materialized view, (4) 8 report queries using joins, GROUP BY/HAVING, a CTE and window functions (top route per month, running revenue, repeat passengers), (5) a booking transaction that prevents double-booking, (6) EXPLAIN ANALYZE before/after adding one composite index, (7) a tiny backend endpoint (Flask, Node or .NET) that searches trips with a parameterized query, plus least-privilege roles and a pg_dump/pg_restore test.',
      'المشروع الختامي: سلّم قاعدة البيانات لتطبيق حجز رحلات بين المحافظات العراقية. قدّم (1) ترحيلًا بالمخطط المطبَّع الكامل مع القيود وفهارس المفاتيح الأجنبية، (2) بيانات أولية (6 مدن و8 خطوط و20 رحلة و15 مسافرًا و30 حجزًا على الأقل مع المدفوعات)، (3) العرض trip_details والعرض المادي daily_revenue، (4) ثمانية استعلامات تقارير تستخدم الربط و GROUP BY/HAVING و CTE ودوال النوافذ (أفضل خط في كل شهر، الإيراد التراكمي، المسافرون المتكررون)، (5) معاملة حجز تمنع الحجز المزدوج، (6) EXPLAIN ANALYZE قبل إضافة فهرس مركب واحد وبعدها، (7) نقطة نهاية خلفية صغيرة (Flask أو Node أو .NET) تبحث عن الرحلات باستعلام ذي معاملات، مع أدوار بأقل الصلاحيات واختبار pg_dump/pg_restore.'),
    checklist: t(['Schema is in 3NF with PKs, FKs, UNIQUE and CHECK constraints', 'Every report query was run and its output checked by hand on the seed data', 'Window/CTE queries filter ranks in an outer query', 'The booking transaction cannot double-book a seat (constraint or lock)', 'EXPLAIN ANALYZE shows the plan change after the new index', 'All app SQL uses parameters — no string concatenation', 'The app connects with a least-privilege role and a backup was restored successfully'],
      ['المخطط في 3NF مع مفاتيح أساسية وأجنبية وقيود UNIQUE و CHECK', 'نُفّذ كل استعلام تقرير وفُحص ناتجه يدويًا على البيانات الأولية', 'تُصفّى الرتب في استعلامات النوافذ/CTE في استعلام خارجي', 'لا تستطيع معاملة الحجز حجز مقعد مرتين (قيد أو قفل)', 'يُظهر EXPLAIN ANALYZE تغيّر الخطة بعد الفهرس الجديد', 'كل SQL في التطبيق يستخدم المعاملات — لا دمج للنصوص', 'يتصل التطبيق بدور بأقل الصلاحيات وتمت استعادة نسخة احتياطية بنجاح']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS3[u.id] || [] });

export const SQL = {
  id: 'sql',
  title: t('SQL', 'SQL'),
  subtitle: t('From your first SELECT to designing, securing and tuning real databases', 'من أول SELECT إلى تصميم قواعد بيانات حقيقية وتأمينها وتحسين أدائها'),
  levels: LEVELS,
  units: [sq1, sq2, sq3, sq4, sq5, sq6, sq7, sq8].map(withVideos),
};

export default SQL;
