// SkillForge — Docker learning path (beginner → pro)
// Modern Docker (late 2026): Docker Engine & Docker Desktop, BuildKit/buildx, Compose (`docker compose`, compose.yaml),
// registries & CI, image hardening and running containers in production.
// Running example across the course: "Darb" — a small Node.js bus-booking API for Iraqi intercity trips + PostgreSQL.
import { VIDEOS5 } from './videos5.js';

const t = (en, ar) => ({ en, ar });
const $ = '$'; // lets snippets contain ${...} / ${{ ... }} inside String.raw templates
const DD = (path, label) => ({ label: `Docker Docs — ${label}`, url: `https://docs.docker.com/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== dk1 ============================== */
const dk1 = {
  id: 'dk1', level: 'beginner', icon: 'Box',
  title: t('Containers & Docker Basics', 'الحاويات وأساسيات Docker'),
  desc: t('The problem containers solve, containers vs virtual machines, images vs containers, registries and Docker Hub, the Docker client/daemon architecture, installing Docker Desktop or Docker Engine, your first docker run and the OCI standard.',
    'المشكلة التي تحلّها الحاويات، والفرق بين الحاويات والأجهزة الافتراضية، والصور مقابل الحاويات، والسجلات وDocker Hub، وبنية Docker (العميل والخادم الخلفي)، وتثبيت Docker Desktop أو Docker Engine، وأول أمر docker run، ومعيار OCI.'),
  lessons: [
    {
      id: 'dk1-1', minutes: 6, title: t('The problem containers solve', 'المشكلة التي تحلّها الحاويات'),
      points: {
        en: [
          '"It works on my machine" happens because an app depends on far more than its code: a runtime version (Node 24, Python 3.13), system libraries, environment variables, config files and OS packages.',
          'A container packages the app together with everything it needs to run into one unit that behaves the same on a laptop, a test server and a production VPS.',
          'Containers are isolated processes: each one gets its own filesystem, process list, network interfaces and hostname, so two apps needing different library versions never conflict.',
          'Because a container starts in about a second and uses only the memory its process needs, you can run many of them on one machine — e.g. an API, a database and a cache side by side.',
          'Docker is the toolset that made containers easy: one command builds an image from a recipe (Dockerfile), and another runs it anywhere Docker is installed.',
          'Containers are the building block of modern DevOps: CI pipelines build them, registries store them, and orchestrators like Kubernetes and OpenShift run them at scale.',
        ],
        ar: [
          'تحدث مشكلة "تعمل على جهازي فقط" لأن التطبيق يعتمد على أكثر بكثير من شيفرته: إصدار بيئة التشغيل (Node 24 أو Python 3.13)، ومكتبات النظام، ومتغيرات البيئة، وملفات الإعداد، وحزم نظام التشغيل.',
          'تجمع الحاوية (container) التطبيق مع كل ما يحتاجه للتشغيل في وحدة واحدة تتصرف بالطريقة نفسها على الحاسوب المحمول وخادم الاختبار وخادم VPS للإنتاج.',
          'الحاويات عمليات معزولة: لكل منها نظام ملفات وقائمة عمليات وواجهات شبكة واسم مضيف خاص بها، لذا لا يتعارض تطبيقان يحتاجان إصدارين مختلفين من مكتبة ما.',
          'لأن الحاوية تبدأ خلال ثانية تقريبًا وتستهلك فقط الذاكرة التي تحتاجها عمليتها، يمكنك تشغيل الكثير منها على جهاز واحد، مثل واجهة API وقاعدة بيانات وذاكرة تخزين مؤقت جنبًا إلى جنب.',
          'Docker هي مجموعة الأدوات التي جعلت الحاويات سهلة: أمر واحد يبني صورة من وصفة (Dockerfile)، وأمر آخر يشغّلها في أي مكان مثبّت فيه Docker.',
          'الحاويات هي حجر الأساس في DevOps الحديث: تبنيها خطوط CI، وتخزنها السجلات (registries)، وتشغّلها أنظمة التنسيق مثل Kubernetes وOpenShift على نطاق واسع.',
        ],
      },
      example: t('The Darb bus-booking API runs on Node 24 and needs PostgreSQL 17. A new teammate in Basra clones the repo and runs one command — the same versions start on their laptop as on the production server in Baghdad.',
        'تعمل واجهة حجز الباصات Darb على Node 24 وتحتاج PostgreSQL 17. ينسخ زميل جديد في البصرة المستودع ويشغّل أمرًا واحدًا، فتعمل الإصدارات نفسها على حاسوبه كما على خادم الإنتاج في بغداد.'),
      sources: [DD('get-started/docker-overview/', 'What is Docker?'), DD('get-started/docker-concepts/the-basics/what-is-a-container/', 'What is a container?')],
    },
    {
      id: 'dk1-2', minutes: 6, title: t('Containers vs virtual machines', 'الحاويات مقابل الأجهزة الافتراضية'),
      points: {
        en: [
          'A virtual machine (VM) emulates a whole computer: a hypervisor runs a full guest OS with its own kernel, so each VM needs gigabytes of disk and takes tens of seconds to boot.',
          'A container shares the host\'s kernel and isolates only the user space, using Linux kernel features: namespaces (what a process can see) and cgroups (how much CPU and memory it can use).',
          'Result: container images are often tens of megabytes, start in about a second, and dozens fit where only a few VMs would.',
          'The trade-off is isolation strength: VMs isolate at the hardware level, containers at the kernel level, so a kernel vulnerability can affect all containers on a host.',
          'Linux containers need a Linux kernel. On Windows and macOS, Docker Desktop runs a small, managed Linux VM behind the scenes and your containers run inside it.',
          'They are not rivals: in the cloud you usually run containers inside VMs, getting VM-level isolation between customers and container-level speed for your apps.',
        ],
        ar: [
          'يحاكي الجهاز الافتراضي (VM) حاسوبًا كاملًا: يشغّل الـ hypervisor نظام تشغيل ضيفًا كاملًا بنواة خاصة، لذا يحتاج كل VM إلى عدة غيغابايتات من القرص وعشرات الثواني للإقلاع.',
          'تتشارك الحاوية نواة (kernel) المضيف وتعزل مساحة المستخدم فقط، مستخدمة ميزات نواة Linux: مساحات الأسماء namespaces (ما يمكن للعملية أن تراه) وcgroups (كم يمكنها أن تستهلك من المعالج والذاكرة).',
          'النتيجة: صور الحاويات غالبًا بعشرات الميغابايتات، وتبدأ خلال ثانية تقريبًا، ويتسع المكان لعشرات منها حيث لا يتسع إلا لبضعة أجهزة افتراضية.',
          'المقابل هو قوة العزل: تعزل الأجهزة الافتراضية على مستوى العتاد، والحاويات على مستوى النواة، لذا قد تؤثر ثغرة في النواة على كل الحاويات في المضيف.',
          'تحتاج حاويات Linux إلى نواة Linux. في Windows وmacOS يشغّل Docker Desktop جهازًا افتراضيًا صغيرًا مُدارًا من Linux في الخلفية، وتعمل حاوياتك داخله.',
          'ليسا متنافسين: في السحابة تشغّل عادةً الحاويات داخل أجهزة افتراضية، فتحصل على عزل الـ VM بين العملاء وسرعة الحاويات لتطبيقاتك.',
        ],
      },
      example: t('A small VPS with 2 GB RAM could host maybe two VMs, but it comfortably runs the Darb API, PostgreSQL, Redis and an Nginx reverse proxy as four containers.',
        'خادم VPS صغير بذاكرة 2 GB قد يستضيف جهازين افتراضيين فقط، لكنه يشغّل بارتياح واجهة Darb وPostgreSQL وRedis ووكيلًا عكسيًا Nginx كأربع حاويات.'),
      sources: [DD('get-started/docker-overview/', 'Docker overview'), DD('get-started/docker-concepts/the-basics/what-is-a-container/', 'Containers vs VMs')],
    },
    {
      id: 'dk1-3', minutes: 7, title: t('Images, containers and registries', 'الصور والحاويات والسجلات'),
      points: {
        en: [
          'An image is a read-only template: a stack of filesystem layers plus metadata (default command, environment, exposed ports). Think of it as a class or a recipe.',
          'A container is a running (or stopped) instance of an image with its own thin writable layer on top. One image can start many containers, like many objects from one class.',
          'Images are named repository:tag, e.g. postgres:17 or node:24-slim. If you omit the tag Docker uses latest, which is just a default label, not "the newest version".',
          'A registry stores and distributes images. Docker Hub is the default public registry; others include GitHub Container Registry (ghcr.io), Quay.io, and cloud registries like Amazon ECR.',
          'docker pull downloads an image from a registry and docker push uploads one; a full name like ghcr.io/darb/api:1.2.0 includes the registry host, the repository path and the tag.',
          'Docker Official Images (nginx, postgres, node, python, redis…) are curated and regularly patched, so prefer them as starting points over random community images.',
        ],
        ar: [
          'الصورة (image) قالب للقراءة فقط: مجموعة طبقات من نظام الملفات مع بيانات وصفية (الأمر الافتراضي، ومتغيرات البيئة، والمنافذ المعلنة). فكّر فيها كصنف (class) أو كوصفة.',
          'الحاوية نسخة قيد التشغيل (أو متوقفة) من صورة، مع طبقة رقيقة قابلة للكتابة فوقها. يمكن لصورة واحدة أن تشغّل حاويات كثيرة، كما تُنشأ كائنات كثيرة من صنف واحد.',
          'تُسمّى الصور بصيغة repository:tag مثل postgres:17 أو node:24-slim. إذا حذفت الوسم (tag) يستخدم Docker الوسم latest، وهو مجرد تسمية افتراضية وليس "أحدث إصدار" بالضرورة.',
          'السجل (registry) يخزّن الصور ويوزّعها. Docker Hub هو السجل العام الافتراضي، ومن غيره GitHub Container Registry (ghcr.io) وQuay.io والسجلات السحابية مثل Amazon ECR.',
          'يحمّل docker pull صورة من سجل ويرفع docker push صورة إليه؛ والاسم الكامل مثل ghcr.io/darb/api:1.2.0 يتضمن مضيف السجل ومسار المستودع والوسم.',
          'الصور الرسمية Docker Official Images (مثل nginx وpostgres وnode وpython وredis) منتقاة وتُحدَّث بانتظام، لذا فضّلها كنقطة بداية على صور المجتمع العشوائية.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker pull postgres:17          # download an image (repository:tag)
docker image ls                   # list local images
docker run -d --name db -e POSTGRES_PASSWORD=dev postgres:17   # image -> container
docker ps                         # running containers
# full name = registry/namespace/repository:tag
docker pull ghcr.io/example/darb-api:1.2.0` },
      sources: [DD('get-started/docker-concepts/the-basics/what-is-an-image/', 'What is an image?'), DD('get-started/docker-concepts/the-basics/what-is-a-registry/', 'What is a registry?')],
    },
    {
      id: 'dk1-4', minutes: 6, title: t('Docker architecture: client, daemon, engine', 'بنية Docker: العميل والخادم الخلفي والمحرك'),
      points: {
        en: [
          'Docker uses a client–server design: the docker CLI (client) sends requests over a REST API to the Docker daemon (dockerd), which does the real work.',
          'The daemon builds images, pulls and pushes them, creates networks and volumes, and manages containers. Locally it listens on a Unix socket, /var/run/docker.sock on Linux.',
          'Under dockerd, containerd manages the container lifecycle and runc (an OCI runtime) actually creates the isolated process using namespaces and cgroups.',
          'Docker Engine is this server-side stack (dockerd + containerd + runc) plus the CLI. Builds go through BuildKit, the default builder, which you drive with docker build or docker buildx.',
          'Because the client only talks to an API, the same CLI can control a remote daemon: docker context lets you switch between your laptop and a server.',
          'Access to the Docker socket is effectively root access to the host, so only trusted users should be in the docker group and you should never expose the API to the internet unprotected.',
        ],
        ar: [
          'يستخدم Docker تصميم عميل–خادم: ترسل أداة سطر الأوامر docker (العميل) الطلبات عبر REST API إلى خادم Docker الخلفي (dockerd) الذي يقوم بالعمل الحقيقي.',
          'يبني الخادم الخلفي الصور ويسحبها ويرفعها، وينشئ الشبكات ووحدات التخزين (volumes)، ويدير الحاويات. محليًا يستمع على مقبس Unix، وهو /var/run/docker.sock في Linux.',
          'تحت dockerd يدير containerd دورة حياة الحاويات، ويقوم runc (بيئة تشغيل OCI) فعليًا بإنشاء العملية المعزولة باستخدام namespaces وcgroups.',
          'Docker Engine هو هذه الحزمة على جانب الخادم (dockerd + containerd + runc) مع أداة CLI. وتمر عمليات البناء عبر BuildKit، الباني الافتراضي، الذي تستخدمه عبر docker build أو docker buildx.',
          'لأن العميل يتحدث فقط مع API، يمكن لنفس الأداة التحكم في خادم بعيد: يتيح لك docker context التبديل بين حاسوبك وخادم ما.',
          'الوصول إلى مقبس Docker يعادل فعليًا صلاحية root على المضيف، لذا يجب أن يكون في مجموعة docker مستخدمون موثوقون فقط، ولا تكشف الـ API للإنترنت دون حماية أبدًا.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker version        # shows Client and Server (Engine) versions
docker info            # daemon details: storage driver, cgroup version, containers count
docker context ls      # which daemon the CLI is talking to
docker buildx ls       # available BuildKit builders` },
      sources: [DD('get-started/docker-overview/', 'Docker architecture')],
    },
    {
      id: 'dk1-5', minutes: 7, title: t('Installing Docker and your first container', 'تثبيت Docker وأول حاوية'),
      points: {
        en: [
          'On Windows and macOS install Docker Desktop: it bundles the Engine, CLI, Compose, BuildKit and a GUI. On Windows it uses the WSL 2 backend; Apple Silicon Macs run arm64 images natively.',
          'On a Linux server install Docker Engine from Docker\'s official apt/dnf repository (not the often-outdated distro package), then enable the service with sudo systemctl enable --now docker.',
          'Docker Desktop is free for personal use, education and small businesses; larger companies need a paid subscription. Docker Engine on Linux is open source.',
          'Verify the setup with docker run hello-world: the CLI asks the daemon, the daemon pulls the image from Docker Hub because it is not local, creates a container, runs it and streams its output.',
          'Optional on Linux: add your user to the docker group (sudo usermod -aG docker $USER, then log out and in) to avoid typing sudo — remembering it grants root-equivalent power.',
          'Try something real: docker run -d -p 8080:80 nginx starts a web server; open http://localhost:8080 and you are serving a page from a container.',
        ],
        ar: [
          'في Windows وmacOS ثبّت Docker Desktop: فهو يضم المحرك وأداة CLI وCompose وBuildKit وواجهة رسومية. في Windows يستخدم واجهة WSL 2 الخلفية، وتشغّل أجهزة Mac بمعالجات Apple Silicon صور arm64 مباشرة.',
          'على خادم Linux ثبّت Docker Engine من مستودع apt/dnf الرسمي الخاص بـ Docker (وليس حزمة التوزيعة التي تكون قديمة غالبًا)، ثم فعّل الخدمة بالأمر sudo systemctl enable --now docker.',
          'Docker Desktop مجاني للاستخدام الشخصي والتعليم والشركات الصغيرة، أما الشركات الأكبر فتحتاج اشتراكًا مدفوعًا. وDocker Engine على Linux مفتوح المصدر.',
          'تحقق من الإعداد بالأمر docker run hello-world: يطلب العميل من الخادم الخلفي، فيسحب الخادم الصورة من Docker Hub لأنها غير موجودة محليًا، وينشئ حاوية ويشغّلها ويعرض مخرجاتها.',
          'اختياري في Linux: أضف مستخدمك إلى مجموعة docker (sudo usermod -aG docker $USER ثم سجّل الخروج والدخول) لتتجنب كتابة sudo، مع تذكّر أن ذلك يمنح صلاحية تعادل root.',
          'جرّب شيئًا حقيقيًا: الأمر docker run -d -p 8080:80 nginx يشغّل خادم ويب؛ افتح http://localhost:8080 وستجد صفحة تُخدَّم من حاوية.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# Ubuntu server: after adding Docker's official apt repository
sudo apt-get install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo systemctl enable --now docker

docker run hello-world             # pulls, creates, runs, prints a greeting
docker run -d -p 8080:80 nginx     # web server on http://localhost:8080` },
      sources: [DD('get-started/get-docker/', 'Get Docker'), DD('engine/install/', 'Install Docker Engine')],
    },
    {
      id: 'dk1-6', minutes: 5, title: t('The OCI standard and the container ecosystem', 'معيار OCI ومنظومة الحاويات'),
      points: {
        en: [
          'The Open Container Initiative (OCI), under the Linux Foundation, defines open standards so containers are not locked to one vendor.',
          'The OCI image spec defines the image format (layers + manifest + config); the runtime spec defines how to run one; the distribution spec defines how registries serve them.',
          'Because of OCI, an image built with Docker runs on Podman, containerd, CRI-O (used by OpenShift) or Kubernetes, and can be stored in any OCI-compliant registry.',
          'Kubernetes does not need Docker Engine on its nodes: it talks to containerd or CRI-O through the Container Runtime Interface, yet it runs your Docker-built images unchanged.',
          'So Docker skills transfer: the Dockerfile and image you create in this course are exactly what you will deploy to Kubernetes and OpenShift later in this DevOps path.',
        ],
        ar: [
          'تضع مبادرة الحاويات المفتوحة Open Container Initiative (OCI)، التابعة لمؤسسة Linux، معايير مفتوحة حتى لا تكون الحاويات مقيّدة بمورّد واحد.',
          'تحدد مواصفة OCI للصور صيغة الصورة (الطبقات + الـ manifest + الإعداد)، وتحدد مواصفة التشغيل كيفية تشغيلها، وتحدد مواصفة التوزيع كيف تقدّمها السجلات.',
          'بفضل OCI تعمل الصورة المبنية بـ Docker على Podman وcontainerd وCRI-O (الذي يستخدمه OpenShift) وKubernetes، ويمكن تخزينها في أي سجل متوافق مع OCI.',
          'لا يحتاج Kubernetes إلى Docker Engine على عُقده: فهو يتحدث مع containerd أو CRI-O عبر واجهة Container Runtime Interface، ومع ذلك يشغّل صورك المبنية بـ Docker دون تغيير.',
          'لذلك تنتقل مهارات Docker معك: الـ Dockerfile والصورة التي تنشئها في هذه الدورة هي بالضبط ما ستنشره لاحقًا على Kubernetes وOpenShift في مسار DevOps هذا.',
        ],
      },
      sources: [{ label: 'Open Container Initiative', url: 'https://opencontainers.org/' }, DD('get-started/docker-overview/', 'Docker overview')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What do containers share with the host that virtual machines do not?', 'ما الذي تتشاركه الحاويات مع المضيف ولا تتشاركه الأجهزة الافتراضية؟'),
      options: t(['The host\'s hard disk partitions', 'The host\'s kernel', 'The host\'s BIOS', 'Nothing — they are identical to VMs'], ['أقسام القرص الصلب للمضيف', 'نواة (kernel) المضيف', 'BIOS المضيف', 'لا شيء، فهي مطابقة للأجهزة الافتراضية']), answer: 1,
      why: t('Containers are isolated processes on the host kernel; each VM boots its own kernel.', 'الحاويات عمليات معزولة على نواة المضيف، بينما يُقلع كل جهاز افتراضي نواته الخاصة.') },
    { type: 'tf', q: t('The tag latest always points to the newest released version of an image.', 'يشير الوسم latest دائمًا إلى أحدث إصدار منشور من الصورة.'), answer: false,
      why: t('latest is only the default tag name; publishers decide what it points to, and it can be stale.', 'latest مجرد اسم الوسم الافتراضي، والناشر يقرر إلى ماذا يشير، وقد يكون قديمًا.') },
    { type: 'mcq', q: t('Which component actually builds images and runs containers?', 'أي مكوّن يبني الصور ويشغّل الحاويات فعليًا؟'),
      options: t(['The docker CLI', 'Docker Hub', 'The Docker daemon (dockerd)', 'The Dockerfile'], ['أداة docker CLI', 'Docker Hub', 'خادم Docker الخلفي (dockerd)', 'ملف Dockerfile']), answer: 2,
      why: t('The CLI only sends API requests; dockerd (with containerd and runc) does the work.', 'العميل يرسل طلبات API فقط، ويقوم dockerd (مع containerd وrunc) بالعمل.') },
    { type: 'fill', q: t('Complete the command that verifies a fresh Docker installation.', 'أكمل الأمر الذي يتحقق من تثبيت Docker جديد.'),
      template: 'docker ___ hello-world',
      options: ['run', 'start', 'exec', 'boot'], answer: 0,
      why: t('docker run pulls the image if needed, creates a container and starts it.', 'يسحب docker run الصورة عند الحاجة، وينشئ حاوية ويشغّلها.') },
    { type: 'order', q: t('Order what happens when you run docker run hello-world for the first time.', 'رتّب ما يحدث عند تشغيل docker run hello-world لأول مرة.'),
      items: t(['The CLI sends the request to the daemon', 'The daemon finds no local image', 'The daemon pulls the image from Docker Hub', 'The daemon creates and starts a container', 'The output is streamed back to your terminal'],
        ['يرسل العميل الطلب إلى الخادم الخلفي', 'لا يجد الخادم صورة محلية', 'يسحب الخادم الصورة من Docker Hub', 'ينشئ الخادم حاوية ويشغّلها', 'تُعرض المخرجات في الطرفية لديك']),
      why: t('Client → daemon → pull (only if missing) → create/start → output.', 'العميل ← الخادم ← السحب (فقط إن لم تكن موجودة) ← الإنشاء والتشغيل ← المخرجات.') },
    { type: 'bug', q: t('A student writes notes about images. Which line is wrong?', 'كتب طالب ملاحظات عن الصور. أي سطر خاطئ؟'),
      lines: t(['An image is a read-only template made of layers.', 'One image can start many containers.', 'A container adds a thin writable layer on top of the image.', 'Deleting a container also deletes its image.'],
        ['الصورة قالب للقراءة فقط مكوّن من طبقات.', 'يمكن لصورة واحدة أن تشغّل حاويات كثيرة.', 'تضيف الحاوية طبقة رقيقة قابلة للكتابة فوق الصورة.', 'حذف الحاوية يحذف صورتها أيضًا.']), answer: 3,
      why: t('Removing a container keeps the image; you delete images separately with docker image rm.', 'حذف الحاوية يُبقي الصورة، وتحذف الصور بشكل منفصل بالأمر docker image rm.') },
    { type: 'mcq', q: t('Why can an image built with Docker run on Podman or CRI-O?', 'لماذا يمكن تشغيل صورة مبنية بـ Docker على Podman أو CRI-O؟'),
      options: t(['They all copy Docker\'s source code', 'Docker Hub converts it automatically', 'Only if you rebuild it for each runtime', 'They all follow the OCI image and runtime specs'], ['لأنها كلها تنسخ شيفرة Docker المصدرية', 'لأن Docker Hub يحوّلها تلقائيًا', 'فقط إذا أعدت بناءها لكل بيئة تشغيل', 'لأنها كلها تتبع مواصفات OCI للصور والتشغيل']), answer: 3,
      why: t('OCI standards make images and runtimes interchangeable.', 'معايير OCI تجعل الصور وبيئات التشغيل قابلة للتبادل.') },
    { type: 'tf', q: t('On macOS, Docker Desktop runs Linux containers inside a lightweight Linux VM.', 'في macOS يشغّل Docker Desktop حاويات Linux داخل جهاز افتراضي خفيف من Linux.'), answer: true,
      why: t('Linux containers need a Linux kernel, so Desktop provides one in a managed VM.', 'تحتاج حاويات Linux إلى نواة Linux، لذا يوفّر Desktop واحدة في جهاز افتراضي مُدار.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Set up Docker on your machine and explore it. Install Docker Desktop (or Docker Engine on Linux), run hello-world, then run nginx on port 8080 and a postgres:17 container. Write a short "docker-notes.md" explaining, in your own words, image vs container, what the daemon does, and how containers differ from VMs, with the output of docker version and docker ps pasted in.',
      'جهّز Docker على جهازك واستكشفه. ثبّت Docker Desktop (أو Docker Engine على Linux)، وشغّل hello-world، ثم شغّل nginx على المنفذ 8080 وحاوية postgres:17. اكتب ملفًا قصيرًا "docker-notes.md" يشرح بكلماتك الفرق بين الصورة والحاوية، وما يفعله الخادم الخلفي، وكيف تختلف الحاويات عن الأجهزة الافتراضية، مع لصق مخرجات docker version وdocker ps.'),
    checklist: t(['docker version shows both Client and Server sections', 'hello-world printed its greeting message', 'http://localhost:8080 shows the nginx welcome page', 'The postgres container is listed in docker ps', 'Notes explain image vs container with an analogy', 'Notes mention namespaces/cgroups and the shared kernel'],
      ['يُظهر docker version قسمي Client وServer', 'طبعت hello-world رسالة الترحيب', 'تعرض http://localhost:8080 صفحة الترحيب الخاصة بـ nginx', 'تظهر حاوية postgres في docker ps', 'تشرح الملاحظات الفرق بين الصورة والحاوية بتشبيه', 'تذكر الملاحظات namespaces وcgroups والنواة المشتركة']),
    xp: 50,
  },
};

/* ============================== dk2 ============================== */
const dk2 = {
  id: 'dk2', level: 'beginner', icon: 'Terminal',
  title: t('Running Containers', 'تشغيل الحاويات'),
  desc: t('docker run and its key flags (-d, -it, --name, --rm, -p, -e), listing containers, reading logs, exec into a running container, stop/start/rm, inspect, the container lifecycle and exit codes, and cleaning up with prune.',
    'الأمر docker run وأهم خياراته (-d و-it و--name و--rm و-p و-e)، وعرض الحاويات، وقراءة السجلات، والدخول إلى حاوية تعمل بـ exec، وstop/start/rm، وinspect، ودورة حياة الحاوية ورموز الخروج، والتنظيف بـ prune.'),
  lessons: [
    {
      id: 'dk2-1', minutes: 7, title: t('docker run and its essential flags', 'الأمر docker run وخياراته الأساسية'),
      points: {
        en: [
          'docker run IMAGE [COMMAND] creates a new container from an image and starts it; anything after the image name replaces the image\'s default command.',
          '-d (detached) runs the container in the background and prints its ID; without it your terminal is attached to the container\'s output until it exits.',
          '-it combines -i (keep STDIN open) and -t (allocate a terminal) for interactive shells: docker run -it ubuntu:24.04 bash.',
          '--name gives a readable name (darb-db) instead of a random one like "eager_tesla"; names must be unique among existing containers.',
          '--rm deletes the container automatically when it exits — perfect for one-off commands and experiments that should leave nothing behind.',
          'Flags go before the image name: docker run -d --name web nginx works, but docker run nginx -d passes -d to nginx as an argument.',
        ],
        ar: [
          'ينشئ docker run IMAGE [COMMAND] حاوية جديدة من صورة ويشغّلها، وأي شيء بعد اسم الصورة يحل محل الأمر الافتراضي للصورة.',
          'يشغّل الخيار -d (الوضع المنفصل detached) الحاوية في الخلفية ويطبع معرّفها، ودونه تبقى طرفيتك مرتبطة بمخرجات الحاوية حتى تنتهي.',
          'يجمع -it بين -i (إبقاء STDIN مفتوحًا) و-t (تخصيص طرفية) للأصداف التفاعلية: docker run -it ubuntu:24.04 bash.',
          'يعطي --name اسمًا مقروءًا (مثل darb-db) بدل اسم عشوائي مثل "eager_tesla"، ويجب أن تكون الأسماء فريدة بين الحاويات الموجودة.',
          'يحذف --rm الحاوية تلقائيًا عند خروجها، وهو مثالي للأوامر لمرة واحدة والتجارب التي يجب ألا تترك أثرًا.',
          'تأتي الخيارات قبل اسم الصورة: docker run -d --name web nginx يعمل، أما docker run nginx -d فيمرّر -d إلى nginx كوسيط.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker run -d --name web nginx:1.27          # background web server
docker run -it --rm ubuntu:24.04 bash         # throwaway interactive shell
docker run --rm node:24-slim node -e "console.log(2 + 3)"   # override the command
docker run --rm alpine:3.21 cat /etc/os-release` },
      sources: [DD('reference/cli/docker/container/run/', 'docker container run'), DD('get-started/docker-concepts/running-containers/overriding-container-defaults/', 'Overriding container defaults')],
    },
    {
      id: 'dk2-2', minutes: 7, title: t('Publishing ports and passing environment variables', 'نشر المنافذ وتمرير متغيرات البيئة'),
      points: {
        en: [
          'A container has its own network namespace, so a server listening on port 3000 inside it is unreachable from your browser until you publish the port.',
          '-p HOST:CONTAINER maps a host port to a container port: -p 8080:3000 sends localhost:8080 to the app\'s port 3000. Repeat -p for several ports.',
          'By default -p binds on all host interfaces (0.0.0.0), exposing the service to your network; use -p 127.0.0.1:5432:5432 to keep a database reachable only from the host itself.',
          '-e NAME=value sets an environment variable; --env-file .env loads many from a file. Twelve-factor apps read config such as DATABASE_URL and PORT from the environment.',
          'Many official images are configured through variables: postgres needs POSTGRES_PASSWORD and accepts POSTGRES_USER and POSTGRES_DB.',
          'Two containers cannot publish the same host port; if 8080 is taken, docker run fails with "port is already allocated" — pick another host port.',
        ],
        ar: [
          'للحاوية مساحة أسماء شبكية خاصة بها، لذا لا يمكن لمتصفحك الوصول إلى خادم يستمع على المنفذ 3000 داخلها حتى تنشر المنفذ.',
          'يربط -p HOST:CONTAINER منفذًا في المضيف بمنفذ في الحاوية: -p 8080:3000 يحوّل localhost:8080 إلى المنفذ 3000 في التطبيق. كرّر -p لعدة منافذ.',
          'افتراضيًا يربط -p على كل واجهات المضيف (0.0.0.0) فيكشف الخدمة لشبكتك؛ استخدم -p 127.0.0.1:5432:5432 لتبقى قاعدة البيانات متاحة من المضيف نفسه فقط.',
          'يضبط -e NAME=value متغير بيئة، ويحمّل --env-file .env متغيرات كثيرة من ملف. تقرأ تطبيقات twelve-factor إعداداتها مثل DATABASE_URL وPORT من البيئة.',
          'تُضبط صور رسمية كثيرة عبر المتغيرات: تحتاج postgres إلى POSTGRES_PASSWORD وتقبل POSTGRES_USER وPOSTGRES_DB.',
          'لا يمكن لحاويتين نشر المنفذ نفسه في المضيف؛ فإذا كان 8080 مستخدمًا يفشل docker run برسالة "port is already allocated"، فاختر منفذًا آخر.',
        ],
      },
      example: t('Darb\'s database for local development: only your laptop can reach it, and the API container reads its connection string from DATABASE_URL.',
        'قاعدة بيانات Darb للتطوير المحلي: لا يصل إليها إلا حاسوبك، وتقرأ حاوية الواجهة سلسلة الاتصال من DATABASE_URL.'),
      code: { lang: 'bash', src: String.raw`docker run -d --name darb-db \
  -e POSTGRES_USER=darb -e POSTGRES_PASSWORD=devpass -e POSTGRES_DB=darb \
  -p 127.0.0.1:5432:5432 \
  postgres:17

docker run -d --name darb-api -p 8080:3000 --env-file .env darb-api:dev
curl http://localhost:8080/health` },
      sources: [DD('get-started/docker-concepts/running-containers/publishing-ports/', 'Publishing and exposing ports'), DD('reference/cli/docker/container/run/', 'docker container run')],
    },
    {
      id: 'dk2-3', minutes: 6, title: t('Listing containers and reading logs', 'عرض الحاويات وقراءة السجلات'),
      points: {
        en: [
          'docker ps lists running containers with ID, image, command, status, ports and name; docker ps -a also shows stopped ones, which still exist until removed.',
          'You can refer to a container by its name or by a unique prefix of its ID: docker logs 3f2a works if no other ID starts with 3f2a.',
          'docker logs NAME prints what the main process wrote to stdout/stderr. That is why containerized apps should log to the console, not to files inside the container.',
          'docker logs -f follows new output live (like tail -f); add --tail 100 to start from the last 100 lines and -t or --since 10m to add timestamps or limit the time window.',
          'docker stats shows live CPU, memory, network and disk I/O per container, and docker top NAME lists the processes running inside one.',
        ],
        ar: [
          'يعرض docker ps الحاويات العاملة مع المعرّف والصورة والأمر والحالة والمنافذ والاسم، ويعرض docker ps -a أيضًا الحاويات المتوقفة، التي تبقى موجودة حتى تُحذف.',
          'يمكنك الإشارة إلى الحاوية باسمها أو ببادئة فريدة من معرّفها: docker logs 3f2a يعمل إذا لم يبدأ معرّف آخر بـ 3f2a.',
          'يطبع docker logs NAME ما كتبته العملية الرئيسية إلى stdout/stderr، ولهذا يجب أن تكتب التطبيقات في الحاويات سجلاتها إلى الطرفية وليس إلى ملفات داخل الحاوية.',
          'يتابع docker logs -f المخرجات الجديدة مباشرة (مثل tail -f)؛ أضف --tail 100 للبدء من آخر 100 سطر، و-t أو --since 10m لإضافة الطوابع الزمنية أو تحديد الفترة.',
          'يعرض docker stats استهلاك المعالج والذاكرة والشبكة والقرص لكل حاوية مباشرة، ويعرض docker top NAME العمليات التي تعمل داخل حاوية.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker ps                        # running only
docker ps -a                     # include stopped containers
docker logs darb-api             # everything written to stdout/stderr
docker logs -f --tail 50 darb-api    # follow, starting from the last 50 lines
docker stats --no-stream         # one snapshot of resource usage` },
      sources: [DD('reference/cli/docker/container/logs/', 'docker container logs'), DD('reference/cli/docker/container/ls/', 'docker container ls')],
    },
    {
      id: 'dk2-4', minutes: 7, title: t('exec, inspect and debugging a running container', 'الأوامر exec وinspect وتصحيح حاوية تعمل'),
      points: {
        en: [
          'docker exec runs an extra command inside an already-running container: docker exec -it darb-db psql -U darb opens a PostgreSQL shell in the database container.',
          'docker exec -it NAME sh (or bash if the image has it) gives you a shell to look at files, env and network from inside — slim images often only include sh, and distroless images have no shell at all.',
          'exec differs from run: run creates a new container, exec joins an existing one, and the extra process ends without stopping the container.',
          'docker inspect NAME prints the full JSON config and state: IP address, mounts, environment, restart policy, exit code and health status.',
          'Use --format with a Go template to extract one field, e.g. docker inspect -f "{{.State.ExitCode}}" darb-api, which is handy in scripts.',
          'docker cp copies files between host and container in either direction, useful to grab a log or a generated report.',
        ],
        ar: [
          'ينفّذ docker exec أمرًا إضافيًا داخل حاوية تعمل بالفعل: docker exec -it darb-db psql -U darb يفتح صدفة PostgreSQL داخل حاوية قاعدة البيانات.',
          'يمنحك docker exec -it NAME sh (أو bash إن وُجد في الصورة) صدفة لتفحص الملفات والبيئة والشبكة من الداخل؛ والصور النحيفة غالبًا تحتوي sh فقط، أما صور distroless فلا تحتوي صدفة إطلاقًا.',
          'يختلف exec عن run: ينشئ run حاوية جديدة، بينما ينضم exec إلى حاوية موجودة، وتنتهي العملية الإضافية دون إيقاف الحاوية.',
          'يطبع docker inspect NAME الإعداد والحالة الكاملين بصيغة JSON: عنوان IP، ونقاط الربط، والبيئة، وسياسة إعادة التشغيل، ورمز الخروج، وحالة الصحة.',
          'استخدم --format مع قالب Go لاستخراج حقل واحد، مثل docker inspect -f "{{.State.ExitCode}}" darb-api، وهذا مفيد في السكربتات.',
          'ينسخ docker cp الملفات بين المضيف والحاوية في الاتجاهين، وهو مفيد لأخذ ملف سجل أو تقرير مولَّد.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker exec -it darb-db psql -U darb -d darb    # SQL shell inside the DB container
docker exec -it darb-api sh                       # look around inside the API container
docker exec darb-api printenv DATABASE_URL        # non-interactive one-off command
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' darb-db
docker cp darb-api:/app/report.csv ./report.csv` },
      sources: [DD('reference/cli/docker/container/exec/', 'docker container exec'), DD('reference/cli/docker/inspect/', 'docker inspect')],
    },
    {
      id: 'dk2-5', minutes: 7, title: t('Lifecycle, exit codes and cleanup', 'دورة الحياة ورموز الخروج والتنظيف'),
      points: {
        en: [
          'A container moves through states: created → running → (paused) → exited; docker stop, start and restart move it between them, and docker rm deletes an exited one.',
          'A container lives exactly as long as its main process (PID 1). When that process ends, the container exits — so a container running "sleep 5" stops after five seconds.',
          'docker stop sends SIGTERM, waits a grace period (10 seconds by default) and then sends SIGKILL; apps should handle SIGTERM to close database connections cleanly.',
          'Exit codes tell you why it stopped: 0 = success, 1 = application error, 137 = killed by SIGKILL (often out of memory or a stop timeout), 143 = terminated by SIGTERM.',
          'docker rm -f removes even a running container; docker container prune deletes all stopped containers and docker image prune removes dangling images.',
          'docker system df shows disk usage, and docker system prune cleans stopped containers, unused networks, dangling images and build cache — add -a (and --volumes) only when you are sure.',
        ],
        ar: [
          'تنتقل الحاوية بين حالات: created ← running ← (paused) ← exited؛ وتنقلها الأوامر docker stop وstart وrestart بينها، ويحذف docker rm الحاوية المتوقفة.',
          'تعيش الحاوية ما دامت عمليتها الرئيسية (PID 1) تعمل. عند انتهاء هذه العملية تخرج الحاوية، لذا تتوقف حاوية تشغّل "sleep 5" بعد خمس ثوانٍ.',
          'يرسل docker stop إشارة SIGTERM وينتظر مهلة (10 ثوانٍ افتراضيًا) ثم يرسل SIGKILL؛ وعلى التطبيقات معالجة SIGTERM لإغلاق اتصالات قاعدة البيانات بشكل نظيف.',
          'تخبرك رموز الخروج بسبب التوقف: 0 = نجاح، 1 = خطأ في التطبيق، 137 = قُتلت بإشارة SIGKILL (غالبًا نفاد الذاكرة أو انتهاء مهلة الإيقاف)، 143 = أُنهيت بإشارة SIGTERM.',
          'يحذف docker rm -f حتى الحاوية العاملة؛ ويحذف docker container prune كل الحاويات المتوقفة، ويزيل docker image prune الصور المعلّقة (dangling).',
          'يعرض docker system df استهلاك القرص، وينظّف docker system prune الحاويات المتوقفة والشبكات غير المستخدمة والصور المعلّقة وذاكرة البناء المؤقتة؛ أضف -a (و--volumes) فقط عندما تكون متأكدًا.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker stop darb-api          # SIGTERM, then SIGKILL after 10s
docker ps -a --filter name=darb-api   # STATUS: Exited (143) ...
docker inspect -f '{{.State.ExitCode}}' darb-api
docker start darb-api         # same container, same writable layer
docker rm darb-api            # delete it (must be stopped, or use -f)

docker system df              # what is using disk space?
docker container prune        # remove all stopped containers` },
      sources: [DD('reference/cli/docker/container/stop/', 'docker container stop'), DD('reference/cli/docker/system/prune/', 'docker system prune')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which command starts nginx in the background, named web, with host port 8080 mapped to container port 80?', 'أي أمر يشغّل nginx في الخلفية باسم web مع ربط المنفذ 8080 في المضيف بالمنفذ 80 في الحاوية؟'),
      options: ['docker run nginx -d --name web -p 8080:80', 'docker run -d --name web -p 8080:80 nginx', 'docker run -d --name web -p 80:8080 nginx', 'docker start -d web -p 8080:80 nginx'], answer: 1,
      why: t('Flags come before the image, and -p is HOST:CONTAINER.', 'تأتي الخيارات قبل اسم الصورة، وصيغة -p هي HOST:CONTAINER.') },
    { type: 'tf', q: t('docker exec creates a new container from the image.', 'ينشئ docker exec حاوية جديدة من الصورة.'), answer: false,
      why: t('exec runs a command inside an existing running container; run creates new ones.', 'ينفّذ exec أمرًا داخل حاوية موجودة تعمل، أما run فينشئ حاويات جديدة.') },
    { type: 'mcq', q: t('A container exited with code 137. What is the most likely cause?', 'خرجت حاوية برمز 137. ما السبب الأرجح؟'),
      options: t(['It finished successfully', 'A syntax error in the Dockerfile', 'The image was not found', 'It was killed with SIGKILL, e.g. out of memory'], ['انتهت بنجاح', 'خطأ صياغي في Dockerfile', 'لم يُعثر على الصورة', 'قُتلت بإشارة SIGKILL، مثلًا لنفاد الذاكرة']), answer: 3,
      why: t('137 = 128 + 9 (SIGKILL): the OOM killer or a stop timeout.', '137 = 128 + 9 (SIGKILL): قاتل نفاد الذاكرة OOM أو انتهاء مهلة الإيقاف.') },
    { type: 'fill', q: t('Follow the API logs live.', 'تابع سجلات الواجهة مباشرة.'),
      template: 'docker logs ___ darb-api',
      options: ['-f', '-d', '-it', '--rm'], answer: 0,
      why: t('-f (--follow) streams new log lines as they are written.', 'يعرض -f (--follow) أسطر السجل الجديدة لحظة كتابتها.') },
    { type: 'order', q: t('Order the lifecycle of a container you run, stop and delete.', 'رتّب دورة حياة حاوية تشغّلها ثم توقفها ثم تحذفها.'),
      items: t(['docker run creates and starts it', 'It is running', 'docker stop sends SIGTERM', 'It is exited', 'docker rm deletes it'], ['ينشئها docker run ويشغّلها', 'تكون في حالة تشغيل', 'يرسل docker stop إشارة SIGTERM', 'تكون في حالة خروج (exited)', 'يحذفها docker rm']),
      why: t('A container must exist and be stopped before a plain docker rm removes it.', 'يجب أن تكون الحاوية موجودة ومتوقفة قبل أن يحذفها docker rm العادي.') },
    { type: 'bug', q: t('This should start PostgreSQL reachable only from the host. Which line is wrong?', 'يجب أن يشغّل هذا PostgreSQL بحيث لا يصل إليه إلا المضيف. أي سطر خاطئ؟'),
      lines: ['docker run -d --name darb-db \\', '  -e POSTGRES_PASSWORD=devpass \\', '  -p 0.0.0.0:5432:5432 \\', '  postgres:17'], answer: 2,
      why: t('0.0.0.0 binds on all interfaces; use 127.0.0.1:5432:5432 for host-only access.', '0.0.0.0 يربط على كل الواجهات؛ استخدم 127.0.0.1:5432:5432 للوصول من المضيف فقط.') },
    { type: 'mcq', q: t('Why does docker run alpine:3.21 echo hi exit immediately?', 'لماذا يخرج docker run alpine:3.21 echo hi فورًا؟'),
      options: t(['Alpine is broken', 'The main process (echo) finished, so the container stops', 'You forgot -d', 'Containers time out after 1 second'], ['لأن Alpine معطوبة', 'لأن العملية الرئيسية (echo) انتهت فتتوقف الحاوية', 'لأنك نسيت -d', 'لأن الحاويات تنتهي مهلتها بعد ثانية']), answer: 1,
      why: t('A container lives only as long as its PID 1 process.', 'تعيش الحاوية فقط ما دامت عملية PID 1 تعمل.') },
    { type: 'tf', q: t('docker ps -a also lists containers that have exited.', 'يعرض docker ps -a أيضًا الحاويات التي خرجت.'), answer: true,
      why: t('-a (--all) includes stopped containers, which remain until removed.', 'يضم -a (--all) الحاويات المتوقفة، التي تبقى حتى تُحذف.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Run Darb\'s local infrastructure by hand with the Docker CLI: a postgres:17 container (named, host-only port, env vars for user/password/db), an adminer or pgAdmin container on port 8081, and an nginx container on 8080. Create a table with docker exec + psql, follow logs, stop and restart the DB, record the exit codes you see, then clean everything up. Save every command in "run-commands.sh" with a comment per line.',
      'شغّل البنية المحلية لـ Darb يدويًا بأداة Docker CLI: حاوية postgres:17 (مسمّاة، بمنفذ للمضيف فقط، ومتغيرات بيئة للمستخدم وكلمة المرور وقاعدة البيانات)، وحاوية adminer أو pgAdmin على المنفذ 8081، وحاوية nginx على 8080. أنشئ جدولًا عبر docker exec وpsql، وتابع السجلات، وأوقف قاعدة البيانات وأعد تشغيلها، وسجّل رموز الخروج التي تراها، ثم نظّف كل شيء. احفظ كل الأوامر في "run-commands.sh" مع تعليق لكل سطر.'),
    checklist: t(['Every container has a meaningful --name', 'PostgreSQL publishes 127.0.0.1:5432 only', 'A table was created via docker exec -it ... psql', 'docker logs -f was used to watch startup', 'Exit codes after docker stop are recorded and explained', 'Cleanup uses docker rm / prune and docker ps -a ends empty'],
      ['لكل حاوية اسم ذو معنى عبر --name', 'ينشر PostgreSQL المنفذ 127.0.0.1:5432 فقط', 'أُنشئ جدول عبر docker exec -it ... psql', 'استُخدم docker logs -f لمراقبة الإقلاع', 'رموز الخروج بعد docker stop مسجلة ومشروحة', 'التنظيف يستخدم docker rm / prune وتكون نتيجة docker ps -a فارغة في النهاية']),
    xp: 50,
  },
};

/* ============================== dk3 ============================== */
const dk3 = {
  id: 'dk3', level: 'intermediate', icon: 'Layers',
  title: t('Images & the Dockerfile', 'الصور وملف Dockerfile'),
  desc: t('Writing a Dockerfile: FROM, WORKDIR, COPY vs ADD, RUN, ENV, ARG, EXPOSE, CMD vs ENTRYPOINT in exec form, layers and build-cache ordering, .dockerignore, docker build -t, tags and the latest pitfall, and docker history.',
    'كتابة Dockerfile: التعليمات FROM وWORKDIR وCOPY مقابل ADD وRUN وENV وARG وEXPOSE وCMD مقابل ENTRYPOINT بصيغة exec، والطبقات وترتيب ذاكرة البناء المؤقتة، و.dockerignore، وdocker build -t، والوسوم ومشكلة latest، وdocker history.'),
  lessons: [
    {
      id: 'dk3-1', minutes: 8, title: t('Your first Dockerfile', 'أول ملف Dockerfile لك'),
      points: {
        en: [
          'A Dockerfile is a text file of instructions that BuildKit executes top to bottom to produce an image; by convention it is named Dockerfile and lives at the project root.',
          'FROM picks the base image and must come first (only ARG and comments/parser directives may precede it). Choose an official image with a specific tag, e.g. FROM node:24-slim.',
          'WORKDIR /app sets the working directory for the following RUN, COPY, CMD and ENTRYPOINT instructions, creating it if needed — avoid scattered cd commands.',
          'COPY src dest copies files from the build context (the folder you pass to docker build) into the image; RUN executes a shell command at build time, e.g. installing dependencies.',
          'EXPOSE 3000 documents which port the app listens on; it does not publish anything — you still need -p when running.',
          'CMD sets the default command the container runs when it starts. Use the exec (JSON array) form: CMD ["node", "src/server.js"].',
        ],
        ar: [
          'ملف Dockerfile ملف نصي من التعليمات ينفّذها BuildKit من الأعلى إلى الأسفل لإنتاج صورة، ويُسمّى عُرفًا Dockerfile ويوضع في جذر المشروع.',
          'تختار FROM الصورة الأساسية ويجب أن تأتي أولًا (لا يسبقها إلا ARG والتعليقات وتوجيهات المحلّل). اختر صورة رسمية بوسم محدد، مثل FROM node:24-slim.',
          'يضبط WORKDIR /app مجلد العمل لتعليمات RUN وCOPY وCMD وENTRYPOINT التي تليه، وينشئه عند الحاجة، فتجنّب أوامر cd المتفرقة.',
          'ينسخ COPY src dest الملفات من سياق البناء (المجلد الذي تمرّره إلى docker build) إلى الصورة، وينفّذ RUN أمر صدفة وقت البناء، مثل تثبيت الاعتماديات.',
          'يوثّق EXPOSE 3000 المنفذ الذي يستمع عليه التطبيق، لكنه لا ينشر شيئًا، فما زلت تحتاج -p عند التشغيل.',
          'يضبط CMD الأمر الافتراضي الذي تشغّله الحاوية عند بدئها. استخدم صيغة exec (مصفوفة JSON): CMD ["node", "src/server.js"].',
        ],
      },
      code: { lang: 'dockerfile', src: String.raw`# Dockerfile — Darb bus-booking API (Node.js)
FROM node:24-slim
WORKDIR /app

# dependencies first (better caching — see next lessons)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# then the application code
COPY src/ ./src/

ENV NODE_ENV=production PORT=3000
EXPOSE 3000
CMD ["node", "src/server.js"]` },
      sources: [DD('reference/dockerfile/', 'Dockerfile reference'), DD('get-started/docker-concepts/building-images/writing-a-dockerfile/', 'Writing a Dockerfile')],
    },
    {
      id: 'dk3-2', minutes: 7, title: t('COPY vs ADD, ENV vs ARG', 'COPY مقابل ADD، وENV مقابل ARG'),
      points: {
        en: [
          'COPY does one thing: copy files/folders from the build context. Prefer it for almost everything because its behaviour is obvious.',
          'ADD can also download a remote URL or a Git repository and auto-extracts local tar archives. Use it only when you need those features, otherwise it surprises readers.',
          'ENV KEY=value sets an environment variable that exists during the build and in every container started from the image (e.g. NODE_ENV=production).',
          'ARG NAME=default declares a build-time variable you set with docker build --build-arg NAME=value; it is not present in the running container.',
          'An ARG declared before FROM is only usable in FROM lines (e.g. ARG NODE_VERSION=24 then FROM node:${NODE_VERSION}-slim); redeclare it after FROM to use it inside the stage.',
          'Never pass passwords or tokens with ARG or ENV: their values end up in the image metadata and history. Use build secrets instead (covered in dk6).',
        ],
        ar: [
          'يقوم COPY بشيء واحد: نسخ الملفات والمجلدات من سياق البناء. فضّله في كل شيء تقريبًا لأن سلوكه واضح.',
          'يستطيع ADD أيضًا تنزيل رابط بعيد أو مستودع Git ويفك أرشيفات tar المحلية تلقائيًا. استخدمه فقط عندما تحتاج هذه الميزات، وإلا فإنه يفاجئ القرّاء.',
          'يضبط ENV KEY=value متغير بيئة موجودًا أثناء البناء وفي كل حاوية تُشغَّل من الصورة (مثل NODE_ENV=production).',
          'يعلن ARG NAME=default متغيرًا لوقت البناء تضبطه بالأمر docker build --build-arg NAME=value، ولا يوجد في الحاوية العاملة.',
          'الـ ARG المعلن قبل FROM لا يُستخدم إلا في أسطر FROM (مثل ARG NODE_VERSION=24 ثم FROM node:${NODE_VERSION}-slim)، وأعد إعلانه بعد FROM لاستخدامه داخل المرحلة.',
          'لا تمرّر كلمات المرور أو الرموز عبر ARG أو ENV أبدًا، لأن قيمها تنتهي في بيانات الصورة الوصفية وسجلها. استخدم أسرار البناء بدلًا من ذلك (في الوحدة dk6).',
        ],
      },
      code: { lang: 'dockerfile', src: String.raw`ARG NODE_VERSION=24
FROM node:${$}{NODE_VERSION}-slim

# ARG: build-time only
ARG APP_VERSION=dev
# ENV: build time AND runtime
ENV NODE_ENV=production
LABEL org.opencontainers.image.version=${$}{APP_VERSION}

WORKDIR /app
# COPY: plain and predictable
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src/ ./src/
CMD ["node", "src/server.js"]

# docker build --build-arg APP_VERSION=1.4.0 -t darb-api:1.4.0 .` },
      sources: [DD('reference/dockerfile/', 'Dockerfile reference — COPY, ADD, ENV, ARG'), DD('build/building/variables/', 'Build variables')],
    },
    {
      id: 'dk3-3', minutes: 7, title: t('CMD vs ENTRYPOINT and the exec form', 'CMD مقابل ENTRYPOINT وصيغة exec'),
      points: {
        en: [
          'CMD supplies the default command, and anything you type after the image name in docker run replaces it completely.',
          'ENTRYPOINT sets the executable that always runs; arguments from docker run (or CMD) are appended to it. Together, ENTRYPOINT is the program and CMD the default arguments.',
          'Exec form ["node", "server.js"] runs the program directly as PID 1, so it receives SIGTERM from docker stop and can shut down gracefully.',
          'Shell form (CMD node server.js) wraps the command in /bin/sh -c; the shell becomes PID 1 and usually does not forward signals, so docker stop waits 10 seconds and then kills your app.',
          'If an image defines several CMD instructions only the last one counts; override ENTRYPOINT at run time with docker run --entrypoint.',
          'A common pattern is a small entrypoint script that prepares things (e.g. waits for config) and ends with exec "$@" so the real process replaces the shell.',
        ],
        ar: [
          'يوفّر CMD الأمر الافتراضي، وأي شيء تكتبه بعد اسم الصورة في docker run يستبدله بالكامل.',
          'يحدد ENTRYPOINT البرنامج الذي يعمل دائمًا، وتُلحق به الوسائط القادمة من docker run (أو من CMD). معًا يكون ENTRYPOINT هو البرنامج وCMD هو الوسائط الافتراضية.',
          'تشغّل صيغة exec ["node", "server.js"] البرنامج مباشرة كعملية PID 1، فيستقبل إشارة SIGTERM من docker stop ويستطيع الإغلاق بأمان.',
          'تغلّف صيغة shell (CMD node server.js) الأمر داخل /bin/sh -c، فتصبح الصدفة هي PID 1 ولا تمرّر الإشارات عادةً، فينتظر docker stop عشر ثوانٍ ثم يقتل تطبيقك.',
          'إذا عرّفت الصورة عدة تعليمات CMD فلا يُحتسب إلا الأخير، ويمكنك تجاوز ENTRYPOINT وقت التشغيل بالخيار docker run --entrypoint.',
          'من الأنماط الشائعة سكربت entrypoint صغير يجهّز الأمور (مثل انتظار الإعدادات) وينتهي بـ exec "$@" لتحل العملية الحقيقية محل الصدفة.',
        ],
      },
      code: { lang: 'dockerfile', src: String.raw`FROM node:24-slim
WORKDIR /app
COPY . .
# program + default arguments
ENTRYPOINT ["node", "src/cli.js"]
CMD ["--help"]

# docker run darb-cli                 -> node src/cli.js --help
# docker run darb-cli seed --trips 50 -> node src/cli.js seed --trips 50` },
      sources: [DD('reference/dockerfile/', 'Dockerfile reference — CMD and ENTRYPOINT'), DD('build/building/best-practices/', 'Building best practices')],
    },
    {
      id: 'dk3-4', minutes: 8, title: t('Layers and build-cache ordering', 'الطبقات وترتيب ذاكرة البناء المؤقتة'),
      points: {
        en: [
          'Each RUN, COPY and ADD instruction creates a filesystem layer; other instructions such as ENV, CMD or EXPOSE only change image metadata.',
          'BuildKit caches every step. On a rebuild a step is reused if the instruction and its inputs (for COPY, the checksums of the copied files) are unchanged.',
          'Once one step\'s cache is invalidated, every step after it is rebuilt too. So put things that change rarely first and things that change often last.',
          'The classic pattern: copy only package.json and package-lock.json, run npm ci, and only then COPY the source. Editing code then reuses the cached dependency layer.',
          'Files deleted in a later layer still take space in the earlier layer, so clean up in the same RUN: apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*.',
          'Use docker build --no-cache to force a full rebuild, e.g. to pick up security updates in OS packages.',
        ],
        ar: [
          'تُنشئ كل تعليمة RUN وCOPY وADD طبقة في نظام الملفات، أما التعليمات الأخرى مثل ENV وCMD وEXPOSE فتغيّر بيانات الصورة الوصفية فقط.',
          'يخزّن BuildKit كل خطوة مؤقتًا. عند إعادة البناء يُعاد استخدام الخطوة إذا لم تتغير التعليمة ومدخلاتها (وفي COPY: البصمات checksums للملفات المنسوخة).',
          'بمجرد إبطال ذاكرة خطوة ما، يُعاد بناء كل الخطوات بعدها أيضًا. لذا ضع ما يتغير نادرًا أولًا وما يتغير كثيرًا أخيرًا.',
          'النمط الكلاسيكي: انسخ package.json وpackage-lock.json فقط، ونفّذ npm ci، ثم انسخ الشيفرة بـ COPY. عندها يعيد تعديل الشيفرة استخدام طبقة الاعتماديات المخزنة.',
          'الملفات المحذوفة في طبقة لاحقة تبقى تشغل مساحة في الطبقة السابقة، لذا نظّف في تعليمة RUN نفسها: apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*.',
          'استخدم docker build --no-cache لفرض إعادة بناء كاملة، مثلًا للحصول على تحديثات الأمان في حزم النظام.',
        ],
      },
      example: t('Before reordering, every typo fix in Darb\'s code re-ran npm ci (about 40 seconds). After copying the lockfile first, a code-only rebuild takes 2–3 seconds.',
        'قبل إعادة الترتيب كان كل تصحيح خطأ إملائي في شيفرة Darb يعيد تشغيل npm ci (نحو 40 ثانية). بعد نسخ ملف القفل أولًا صارت إعادة البناء للشيفرة فقط تستغرق 2–3 ثوانٍ.'),
      code: { lang: 'dockerfile', src: String.raw`FROM node:24-slim
WORKDIR /app

# BAD: COPY . . here would invalidate npm ci on every code change

# changes rarely
COPY package.json package-lock.json ./
# cached until the lockfile changes
RUN npm ci --omit=dev
# changes often -> last
COPY src/ ./src/
CMD ["node", "src/server.js"]` },
      sources: [DD('build/cache/', 'Docker build cache'), DD('build/building/best-practices/', 'Building best practices')],
    },
    {
      id: 'dk3-5', minutes: 6, title: t('The build context and .dockerignore', 'سياق البناء و.dockerignore'),
      points: {
        en: [
          'In docker build -t darb-api:dev . the final dot is the build context: the files BuildKit may access. COPY can only read files inside it.',
          'A .dockerignore file next to the Dockerfile excludes paths from the context, using patterns similar to .gitignore.',
          'Always ignore node_modules (dependencies are installed inside the image), .git, logs, local build output and especially .env files with secrets.',
          'A smaller context means faster builds and fewer accidental cache invalidations — a changed log file can no longer bust the cache of a COPY . . step.',
          'Use -f to point at a Dockerfile with another name or location, e.g. docker build -f docker/api.Dockerfile -t darb-api:dev .',
        ],
        ar: [
          'في الأمر docker build -t darb-api:dev . تمثل النقطة الأخيرة سياق البناء (build context): الملفات التي يمكن لـ BuildKit الوصول إليها، ولا يقرأ COPY إلا الملفات داخله.',
          'يستثني ملف .dockerignore الموضوع بجانب Dockerfile مسارات من السياق، بأنماط مشابهة لـ .gitignore.',
          'تجاهل دائمًا node_modules (فالاعتماديات تُثبَّت داخل الصورة) و.git والسجلات ومخرجات البناء المحلية، وخصوصًا ملفات .env التي تحتوي أسرارًا.',
          'السياق الأصغر يعني بناءً أسرع وإبطالًا عرضيًا أقل للذاكرة المؤقتة، فلن يُبطل تغيّرُ ملف سجل ذاكرةَ خطوة COPY . . بعد الآن.',
          'استخدم -f للإشارة إلى Dockerfile باسم أو مكان آخر، مثل docker build -f docker/api.Dockerfile -t darb-api:dev .',
        ],
      },
      code: { lang: 'bash', src: String.raw`# .dockerignore
node_modules
npm-debug.log
.git
.env
.env.*
dist
coverage
Dockerfile
compose*.yaml` },
      sources: [DD('build/concepts/context/', 'Build context and .dockerignore')],
    },
    {
      id: 'dk3-6', minutes: 7, title: t('Building, tagging and docker history', 'البناء والوسم وdocker history'),
      points: {
        en: [
          'docker build -t darb-api:1.0.0 . builds and tags in one step; add more -t flags to apply several tags, e.g. -t darb-api:1.0.0 -t darb-api:1.0.',
          'docker tag SOURCE TARGET adds another name to the same image ID — no copy is made. Retagging is how you prepare an image for a registry: docker tag darb-api:1.0.0 ghcr.io/darb/api:1.0.0.',
          'The latest pitfall: latest is mutable and implicit. Two servers that pulled "latest" a week apart can run different code, and a rollback has nothing precise to roll back to.',
          'Use immutable, meaningful tags for deployments: a version (1.4.2) and/or the Git commit SHA. Keep latest only as a convenience for humans.',
          'docker history IMAGE lists each layer with the instruction that created it and its size, revealing what makes an image large.',
          'docker image inspect shows the final config (Cmd, Entrypoint, Env, ExposedPorts) and the image ID; IDs are content-addressed, so identical content means the same ID.',
        ],
        ar: [
          'يبني docker build -t darb-api:1.0.0 . الصورة ويَسِمها في خطوة واحدة، وأضف خيارات -t أخرى لتطبيق عدة وسوم، مثل -t darb-api:1.0.0 -t darb-api:1.0.',
          'يضيف docker tag SOURCE TARGET اسمًا آخر لمعرّف الصورة نفسه دون إنشاء نسخة. وإعادة الوسم هي طريقة تجهيز الصورة للسجل: docker tag darb-api:1.0.0 ghcr.io/darb/api:1.0.0.',
          'مشكلة latest: هذا الوسم قابل للتغيير وضمني. خادمان سحبا "latest" بفارق أسبوع قد يشغّلان شيفرة مختلفة، ولا يوجد شيء محدد للرجوع إليه عند التراجع.',
          'استخدم وسومًا ثابتة وذات معنى للنشر: رقم الإصدار (1.4.2) و/أو بصمة الـ commit في Git (SHA)، واحتفظ بـ latest فقط كاختصار للبشر.',
          'يعرض docker history IMAGE كل طبقة مع التعليمة التي أنشأتها وحجمها، فيكشف ما الذي يجعل الصورة كبيرة.',
          'يعرض docker image inspect الإعداد النهائي (Cmd وEntrypoint وEnv وExposedPorts) ومعرّف الصورة؛ والمعرّفات مبنية على المحتوى، فالمحتوى المتطابق يعني المعرّف نفسه.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker build -t darb-api:1.0.0 -t darb-api:latest .
docker image ls darb-api
docker history darb-api:1.0.0          # layer sizes and the instruction behind each
docker tag darb-api:1.0.0 ghcr.io/darb/api:1.0.0
docker image inspect -f '{{json .Config.Cmd}}' darb-api:1.0.0
docker run -d -p 8080:3000 --name darb-api darb-api:1.0.0` },
      sources: [DD('reference/cli/docker/buildx/build/', 'docker buildx build'), DD('reference/cli/docker/image/history/', 'docker image history')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What does EXPOSE 3000 do?', 'ماذا تفعل التعليمة EXPOSE 3000؟'),
      options: t(['Publishes port 3000 on the host', 'Documents that the app listens on 3000; you still need -p', 'Opens the firewall on port 3000', 'Makes the container listen on 3000'], ['تنشر المنفذ 3000 في المضيف', 'توثّق أن التطبيق يستمع على 3000، وما زلت تحتاج -p', 'تفتح الجدار الناري على المنفذ 3000', 'تجعل الحاوية تستمع على 3000']), answer: 1,
      why: t('EXPOSE is metadata only; publishing happens with -p (or ports: in Compose).', 'EXPOSE بيانات وصفية فقط، والنشر يتم بالخيار -p (أو ports: في Compose).') },
    { type: 'tf', q: t('With CMD in shell form, the app may not receive SIGTERM, so docker stop waits for the timeout before killing it.', 'مع CMD بصيغة shell قد لا يستقبل التطبيق SIGTERM، فينتظر docker stop انتهاء المهلة قبل قتله.'), answer: true,
      why: t('/bin/sh becomes PID 1 and usually does not forward signals; use the exec form.', 'تصبح /bin/sh هي PID 1 ولا تمرّر الإشارات عادةً، فاستخدم صيغة exec.') },
    { type: 'mcq', q: t('Which instruction is the right choice to copy your source code into the image?', 'أي تعليمة هي الخيار الصحيح لنسخ شيفرتك المصدرية إلى الصورة؟'),
      options: ['ADD . .', 'RUN cp -r . /app', 'IMPORT ./src', 'COPY . .'], answer: 3,
      why: t('COPY is explicit; ADD adds URL fetching and archive extraction you do not need here.', 'COPY صريح، أما ADD فيضيف تنزيل الروابط وفك الأرشيفات التي لا تحتاجها هنا.') },
    { type: 'fill', q: t('Pass a build-time value to the Dockerfile.', 'مرّر قيمة لوقت البناء إلى Dockerfile.'),
      template: 'docker build ___ APP_VERSION=1.4.0 -t darb-api:1.4.0 .',
      options: ['--build-arg', '--env', '-e', '--arg'], answer: 0,
      why: t('--build-arg sets an ARG declared in the Dockerfile.', 'يضبط --build-arg قيمة ARG معلنًا في Dockerfile.') },
    { type: 'order', q: t('Order these Dockerfile instructions for the best build caching of a Node API.', 'رتّب تعليمات Dockerfile هذه لأفضل استفادة من الذاكرة المؤقتة لواجهة Node.'),
      items: ['FROM node:24-slim', 'WORKDIR /app', 'COPY package.json package-lock.json ./', 'RUN npm ci --omit=dev', 'COPY src/ ./src/', 'CMD ["node", "src/server.js"]'],
      why: t('Base and workdir first, dependencies before the frequently changing source, the default command last.', 'الصورة الأساسية ومجلد العمل أولًا، ثم الاعتماديات قبل الشيفرة كثيرة التغيّر، ثم الأمر الافتراضي أخيرًا.') },
    { type: 'bug', q: t('Every code change reinstalls all npm packages. Which line causes it?', 'كل تعديل في الشيفرة يعيد تثبيت كل حزم npm. أي سطر يسبب ذلك؟'),
      lines: ['FROM node:24-slim', 'WORKDIR /app', 'COPY . .', 'RUN npm ci --omit=dev', 'CMD ["node", "src/server.js"]'], answer: 2,
      why: t('COPY . . before npm ci means any file change invalidates the install step; copy the lockfile first.', 'وضع COPY . . قبل npm ci يعني أن أي تغيير في ملف يُبطل خطوة التثبيت؛ انسخ ملف القفل أولًا.') },
    { type: 'mcq', q: t('Why is deploying with the latest tag risky?', 'لماذا يُعد النشر بالوسم latest خطرًا؟'),
      options: t(['latest images are always unsigned', 'latest is mutable, so servers can run different code and rollbacks are unclear', 'latest cannot be pushed to registries', 'Docker refuses to run latest in production'], ['صور latest دائمًا غير موقّعة', 'latest قابل للتغيير، فقد تشغّل الخوادم شيفرة مختلفة ويصبح التراجع غير واضح', 'لا يمكن رفع latest إلى السجلات', 'يرفض Docker تشغيل latest في الإنتاج']), answer: 1,
      why: t('Use immutable version or SHA tags for deployments.', 'استخدم وسوم إصدار أو SHA ثابتة للنشر.') },
    { type: 'tf', q: t('An ARG value is available as an environment variable inside the running container.', 'قيمة ARG متاحة كمتغير بيئة داخل الحاوية العاملة.'), answer: false,
      why: t('ARG exists only during the build; use ENV for runtime variables.', 'يوجد ARG أثناء البناء فقط، واستخدم ENV لمتغيرات وقت التشغيل.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Containerize the Darb API (a small Express app with GET /health and GET /trips?from=Baghdad&to=Basra). Write a Dockerfile and .dockerignore, build it with version and latest tags, run it with -p and -e PORT, and measure: change one line of code and rebuild, recording how long it took and which steps were CACHED. Include the docker history output in your README.',
      'حوّل واجهة Darb إلى حاوية (تطبيق Express صغير فيه GET /health وGET /trips?from=Baghdad&to=Basra). اكتب Dockerfile و.dockerignore، وابنِ الصورة بوسم إصدار ووسم latest، وشغّلها بـ -p و-e PORT، ثم قِس: غيّر سطرًا واحدًا في الشيفرة وأعد البناء، وسجّل كم استغرق وأي الخطوات كانت CACHED. ضمّن مخرجات docker history في ملف README.'),
    checklist: t(['FROM uses a specific tag (e.g. node:24-slim), not latest', 'The lockfile is copied and npm ci runs before COPY of the source', '.dockerignore excludes node_modules, .git and .env', 'CMD uses the exec (JSON array) form', 'The image has a version tag such as 1.0.0', 'A code-only rebuild shows the npm ci step as CACHED', 'The container stops quickly on docker stop (signals handled)'],
      ['تستخدم FROM وسمًا محددًا (مثل node:24-slim) وليس latest', 'يُنسخ ملف القفل ويُنفَّذ npm ci قبل نسخ الشيفرة', 'يستثني .dockerignore المجلد node_modules و.git و.env', 'يستخدم CMD صيغة exec (مصفوفة JSON)', 'للصورة وسم إصدار مثل 1.0.0', 'تُظهر إعادة البناء للشيفرة فقط خطوة npm ci بحالة CACHED', 'تتوقف الحاوية بسرعة عند docker stop (الإشارات تُعالج)']),
    xp: 50,
  },
};

/* ============================== dk4 ============================== */
const dk4 = {
  id: 'dk4', level: 'intermediate', icon: 'Network',
  title: t('Volumes & Networking', 'وحدات التخزين والشبكات'),
  desc: t('Why the container filesystem is ephemeral, named volumes vs bind mounts vs tmpfs, -v vs --mount, backing up volumes, user-defined bridge networks with DNS by container name, port publishing in depth and the host network.',
    'لماذا نظام ملفات الحاوية مؤقت، ووحدات التخزين المسمّاة مقابل الربط المباشر (bind mounts) مقابل tmpfs، والفرق بين -v و--mount، والنسخ الاحتياطي لوحدات التخزين، وشبكات bridge المعرّفة من المستخدم مع DNS باسم الحاوية، ونشر المنافذ بالتفصيل، وشبكة المضيف.'),
  lessons: [
    {
      id: 'dk4-1', minutes: 6, title: t('The ephemeral container filesystem', 'نظام ملفات الحاوية المؤقت'),
      points: {
        en: [
          'Every container gets a thin writable layer on top of the read-only image layers; files your app creates or edits land in that layer.',
          'The writable layer lives and dies with the container: docker rm deletes it, and a new container from the same image starts clean.',
          'That is a feature — containers are disposable and reproducible — but it means a database in a plain container loses all rows when you recreate it to upgrade.',
          'Writing a lot to the writable layer is also slower than a volume because it goes through the storage driver (overlay2); docker diff NAME shows what changed.',
          'Rule of thumb: the image holds code, the environment holds config, and volumes hold data that must survive (databases, uploads).',
        ],
        ar: [
          'تحصل كل حاوية على طبقة رقيقة قابلة للكتابة فوق طبقات الصورة المخصصة للقراءة فقط، والملفات التي ينشئها تطبيقك أو يعدّلها تُكتب في هذه الطبقة.',
          'تعيش الطبقة القابلة للكتابة وتموت مع الحاوية: يحذفها docker rm، وتبدأ الحاوية الجديدة من الصورة نفسها نظيفة.',
          'هذه ميزة، فالحاويات قابلة للاستبدال وقابلة للتكرار، لكنها تعني أن قاعدة بيانات في حاوية عادية تفقد كل صفوفها عند إعادة إنشائها للترقية.',
          'الكتابة الكثيفة في الطبقة القابلة للكتابة أبطأ أيضًا من وحدة التخزين لأنها تمر عبر مشغّل التخزين (overlay2)، ويعرض docker diff NAME ما تغيّر.',
          'قاعدة عامة: الصورة تحمل الشيفرة، والبيئة تحمل الإعدادات، ووحدات التخزين تحمل البيانات التي يجب أن تبقى (قواعد البيانات والملفات المرفوعة).',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker run -d --name tmpdb -e POSTGRES_PASSWORD=dev postgres:17
docker exec tmpdb psql -U postgres -c "CREATE TABLE trips(id int);"
docker rm -f tmpdb
docker run -d --name tmpdb -e POSTGRES_PASSWORD=dev postgres:17
docker exec tmpdb psql -U postgres -c "\dt"     # Did not find any relations. Data is gone.` },
      sources: [DD('engine/storage/', 'Storage overview')],
    },
    {
      id: 'dk4-2', minutes: 8, title: t('Named volumes, bind mounts and tmpfs', 'وحدات التخزين المسمّاة والربط المباشر وtmpfs'),
      points: {
        en: [
          'A named volume is storage managed by Docker (under /var/lib/docker/volumes on Linux). It survives container removal and is the recommended way to persist database data.',
          'A bind mount maps an exact host path into the container. It is ideal in development — edit code on your laptop and the container sees it instantly — but it depends on the host\'s folder layout and permissions.',
          'A tmpfs mount lives only in memory and disappears when the container stops — good for temporary files or sensitive scratch data that must never touch disk.',
          'Mounting over a path hides whatever the image had there. An empty named volume is first populated with the image\'s files at that path; a bind mount never is.',
          'Append :ro to make a mount read-only inside the container, e.g. for config files: -v ./nginx.conf:/etc/nginx/nginx.conf:ro.',
          'Manage volumes with docker volume create, ls, inspect and rm; docker volume prune removes volumes not used by any container — carefully, because that is real data.',
        ],
        ar: [
          'وحدة التخزين المسمّاة (named volume) مساحة يديرها Docker (تحت /var/lib/docker/volumes في Linux)، وتبقى بعد حذف الحاوية، وهي الطريقة الموصى بها لحفظ بيانات قواعد البيانات.',
          'يربط الربط المباشر (bind mount) مسارًا محددًا من المضيف داخل الحاوية. وهو مثالي في التطوير، فتعدّل الشيفرة على حاسوبك وتراها الحاوية فورًا، لكنه يعتمد على بنية مجلدات المضيف وصلاحياته.',
          'يعيش tmpfs في الذاكرة فقط ويختفي عند توقف الحاوية، وهو مناسب للملفات المؤقتة أو البيانات الحساسة التي يجب ألا تلمس القرص أبدًا.',
          'الربط فوق مسار ما يخفي ما كان في الصورة عنده. وحدة التخزين المسمّاة الفارغة تُملأ أولًا بملفات الصورة في ذلك المسار، أما الربط المباشر فلا يحدث فيه ذلك أبدًا.',
          'أضف :ro لجعل الربط للقراءة فقط داخل الحاوية، كما في ملفات الإعداد: -v ./nginx.conf:/etc/nginx/nginx.conf:ro.',
          'أدِر وحدات التخزين بالأوامر docker volume create وls وinspect وrm؛ ويحذف docker volume prune الوحدات غير المستخدمة من أي حاوية، فاستخدمه بحذر لأنها بيانات حقيقية.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# named volume: database data survives container re-creation
docker volume create darb-pgdata
docker run -d --name darb-db -e POSTGRES_PASSWORD=dev \
  -v darb-pgdata:/var/lib/postgresql/data postgres:17

# bind mount: live-edit code in development
docker run -d --name darb-api-dev -p 8080:3000 \
  -v "$(pwd)/src:/app/src" darb-api:dev

# tmpfs: in-memory scratch space
docker run --rm --tmpfs /tmp:size=64m alpine:3.21 df -h /tmp` },
      sources: [DD('engine/storage/volumes/', 'Volumes'), DD('engine/storage/bind-mounts/', 'Bind mounts')],
    },
    {
      id: 'dk4-3', minutes: 6, title: t('-v vs --mount and backing up a volume', 'الفرق بين -v و--mount ونسخ وحدة التخزين احتياطيًا'),
      points: {
        en: [
          '-v source:target[:options] is short; Docker decides the type: a name means a named volume, a path starting with / or . means a bind mount.',
          '--mount type=volume|bind|tmpfs,source=…,target=…,readonly is verbose but explicit, and the docs recommend it for clarity.',
          'One real difference: with -v a missing host path for a bind mount is silently created as an empty folder, while --mount fails with an error — catching typos early.',
          'Back up a named volume by mounting it into a throwaway container together with a host folder and archiving it with tar.',
          'For databases prefer the database\'s own tool for consistent backups, e.g. docker exec darb-db pg_dump -U darb darb > backup.sql.',
        ],
        ar: [
          'الصيغة -v source:target[:options] قصيرة، ويقرر Docker النوع: الاسم يعني وحدة تخزين مسمّاة، والمسار الذي يبدأ بـ / أو . يعني ربطًا مباشرًا.',
          'الصيغة --mount type=volume|bind|tmpfs,source=…,target=…,readonly مطوّلة لكنها صريحة، وتوصي بها الوثائق من أجل الوضوح.',
          'فرق حقيقي واحد: مع -v يُنشأ مسار المضيف المفقود في الربط المباشر بصمت كمجلد فارغ، بينما يفشل --mount بخطأ، فتكتشف الأخطاء الإملائية مبكرًا.',
          'انسخ وحدة تخزين مسمّاة احتياطيًا بربطها في حاوية مؤقتة مع مجلد من المضيف، ثم أرشفتها بأداة tar.',
          'لقواعد البيانات فضّل أداة قاعدة البيانات نفسها لنسخ احتياطي متسق، مثل docker exec darb-db pg_dump -U darb darb > backup.sql.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# same named volume, two syntaxes
docker run -d -v darb-pgdata:/var/lib/postgresql/data postgres:17
docker run -d --mount type=volume,source=darb-pgdata,target=/var/lib/postgresql/data postgres:17

# read-only bind mount with --mount
docker run -d --mount type=bind,source="$(pwd)/nginx.conf",target=/etc/nginx/nginx.conf,readonly nginx:1.27

# archive a volume into ./backup/pgdata.tar.gz
docker run --rm -v darb-pgdata:/data:ro -v "$(pwd)/backup:/backup" \
  alpine:3.21 tar czf /backup/pgdata.tar.gz -C /data .` },
      sources: [DD('engine/storage/volumes/', 'Volumes — back up, restore, or migrate'), DD('engine/storage/bind-mounts/', 'Bind mounts — -v vs --mount')],
    },
    {
      id: 'dk4-4', minutes: 8, title: t('User-defined bridge networks and DNS', 'شبكات bridge المعرّفة من المستخدم وDNS'),
      points: {
        en: [
          'Without options a container joins the default bridge network. Containers there can reach each other only by IP address, and IPs change when containers are recreated.',
          'Create your own network with docker network create darb-net. On a user-defined bridge, Docker\'s embedded DNS resolves container names, so the API reaches the database at host darb-db.',
          'User-defined networks also isolate: only containers attached to darb-net can talk to each other, which keeps the database away from unrelated containers.',
          'Containers on the same network talk on the container port directly (darb-db:5432) — publishing with -p is only needed for traffic coming from outside Docker.',
          'Connect a running container with docker network connect, and add --network-alias to give it extra DNS names; docker network inspect shows who is attached.',
          'Other drivers exist: host (share the host\'s network stack), none (no network), and overlay/macvlan for multi-host or special setups.',
        ],
        ar: [
          'دون خيارات تنضم الحاوية إلى شبكة bridge الافتراضية، وهناك لا تتواصل الحاويات إلا بعناوين IP التي تتغير عند إعادة إنشاء الحاويات.',
          'أنشئ شبكتك الخاصة بالأمر docker network create darb-net. على شبكة bridge معرّفة من المستخدم يحلّ خادم DNS المدمج في Docker أسماء الحاويات، فتصل الواجهة إلى قاعدة البيانات عبر المضيف darb-db.',
          'تعزل الشبكات المعرّفة من المستخدم أيضًا: لا تتواصل إلا الحاويات المتصلة بـ darb-net، مما يُبعد قاعدة البيانات عن الحاويات غير المعنية.',
          'تتواصل الحاويات على الشبكة نفسها عبر منفذ الحاوية مباشرة (darb-db:5432)، ولا حاجة للنشر بـ -p إلا لحركة المرور القادمة من خارج Docker.',
          'اربط حاوية تعمل بالأمر docker network connect، وأضف --network-alias لمنحها أسماء DNS إضافية، ويعرض docker network inspect الحاويات المتصلة.',
          'توجد مشغّلات أخرى: host (مشاركة حزمة الشبكة الخاصة بالمضيف)، وnone (دون شبكة)، وoverlay/macvlan للإعدادات متعددة المضيفين أو الخاصة.',
        ],
      },
      example: t('Darb\'s API connection string becomes postgres://darb:devpass@darb-db:5432/darb — no IP addresses, and the database publishes no port at all.',
        'تصبح سلسلة اتصال واجهة Darb هي postgres://darb:devpass@darb-db:5432/darb، دون عناوين IP، ودون أن تنشر قاعدة البيانات أي منفذ إطلاقًا.'),
      code: { lang: 'bash', src: String.raw`docker network create darb-net

docker run -d --name darb-db --network darb-net \
  -e POSTGRES_USER=darb -e POSTGRES_PASSWORD=devpass -e POSTGRES_DB=darb \
  -v darb-pgdata:/var/lib/postgresql/data postgres:17      # no -p: internal only

docker run -d --name darb-api --network darb-net -p 8080:3000 \
  -e DATABASE_URL=postgres://darb:devpass@darb-db:5432/darb darb-api:1.0.0

docker exec darb-api getent hosts darb-db     # resolved by Docker's embedded DNS` },
      sources: [DD('engine/network/', 'Networking overview'), DD('engine/network/drivers/bridge/', 'Bridge network driver')],
    },
    {
      id: 'dk4-5', minutes: 6, title: t('Port publishing in depth and the host network', 'نشر المنافذ بالتفصيل وشبكة المضيف'),
      points: {
        en: [
          '-p 8080:3000 publishes on all interfaces; -p 127.0.0.1:8080:3000 limits it to localhost; -p 8080:3000/udp publishes a UDP port.',
          '-p 3000 (container port only) lets Docker pick a random free host port; -P publishes every EXPOSEd port randomly. Find them with docker port NAME.',
          'On Linux, Docker writes firewall rules (iptables/nftables) for published ports, which can bypass ufw rules — so a published port may be reachable even if ufw "blocks" it. Bind to 127.0.0.1 and put a reverse proxy in front.',
          '--network host removes network isolation: the container uses the host\'s interfaces directly, -p is ignored, and the app\'s port must be free on the host.',
          'Host networking can help for high-performance or many-port apps, but it reduces isolation; prefer bridges plus explicit port publishing by default.',
        ],
        ar: [
          'ينشر -p 8080:3000 على كل الواجهات، ويقصره -p 127.0.0.1:8080:3000 على localhost، وينشر -p 8080:3000/udp منفذ UDP.',
          'يترك -p 3000 (منفذ الحاوية فقط) لـ Docker اختيار منفذ مضيف حر عشوائي، وينشر -P كل منفذ معلن بـ EXPOSE عشوائيًا. اعرفها بالأمر docker port NAME.',
          'في Linux يكتب Docker قواعد جدار ناري (iptables/nftables) للمنافذ المنشورة، وقد تتجاوز هذه القواعد قواعد ufw، فقد يكون المنفذ المنشور متاحًا حتى لو "حجبه" ufw. اربط على 127.0.0.1 وضع وكيلًا عكسيًا في الأمام.',
          'يزيل --network host العزل الشبكي: تستخدم الحاوية واجهات المضيف مباشرة، ويُتجاهل -p، ويجب أن يكون منفذ التطبيق حرًا في المضيف.',
          'قد تفيد شبكة المضيف للتطبيقات عالية الأداء أو كثيرة المنافذ، لكنها تقلل العزل؛ ففضّل شبكات bridge مع نشر صريح للمنافذ افتراضيًا.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker run -d --name web1 -p 127.0.0.1:8080:80 nginx:1.27   # localhost only
docker run -d --name web2 -P nginx:1.27                      # random host port for EXPOSE 80
docker port web2                                             # 80/tcp -> 0.0.0.0:32768
docker run -d --name web3 --network host nginx:1.27          # listens on host port 80 directly (Linux)` },
      sources: [DD('engine/network/port-publishing/', 'Port publishing and mapping'), DD('engine/network/drivers/host/', 'Host network driver')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What is the recommended way to persist PostgreSQL data in Docker?', 'ما الطريقة الموصى بها لحفظ بيانات PostgreSQL في Docker؟'),
      options: t(['Rely on the container\'s writable layer', 'A tmpfs mount', 'A named volume mounted at the data directory', 'Commit the container to a new image'], ['الاعتماد على الطبقة القابلة للكتابة في الحاوية', 'ربط tmpfs', 'وحدة تخزين مسمّاة مربوطة على مجلد البيانات', 'حفظ الحاوية كصورة جديدة بـ commit']), answer: 2,
      why: t('Named volumes are managed by Docker and survive container re-creation.', 'وحدات التخزين المسمّاة يديرها Docker وتبقى بعد إعادة إنشاء الحاوية.') },
    { type: 'tf', q: t('On a user-defined bridge network, containers can reach each other by container name.', 'على شبكة bridge معرّفة من المستخدم يمكن للحاويات الوصول إلى بعضها باسم الحاوية.'), answer: true,
      why: t('Docker\'s embedded DNS resolves names on user-defined networks (not on the default bridge).', 'يحلّ DNS المدمج في Docker الأسماء على الشبكات المعرّفة من المستخدم (وليس على bridge الافتراضية).') },
    { type: 'mcq', q: t('The API and the DB share the network darb-net. Which host:port should the API use?', 'الواجهة وقاعدة البيانات على الشبكة darb-net. أي مضيف ومنفذ يجب أن تستخدمه الواجهة؟'),
      options: ['localhost:5432', 'darb-db:5432', '127.0.0.1:15432', 'host.docker.internal:80'], answer: 1,
      why: t('Inside the network use the container name and the container port; localhost is the API container itself.', 'داخل الشبكة استخدم اسم الحاوية ومنفذ الحاوية؛ فـ localhost هو حاوية الواجهة نفسها.') },
    { type: 'fill', q: t('Mount the config file read-only.', 'اربط ملف الإعداد للقراءة فقط.'),
      template: 'docker run -d -v ./nginx.conf:/etc/nginx/nginx.conf:___ nginx:1.27',
      options: ['ro', 'rw', 'z', 'readonly=1'], answer: 0,
      why: t(':ro makes the mount read-only inside the container.', 'يجعل :ro الربط للقراءة فقط داخل الحاوية.') },
    { type: 'order', q: t('Order the steps to run the API and database on a private network with persistent data.', 'رتّب خطوات تشغيل الواجهة وقاعدة البيانات على شبكة خاصة مع بيانات دائمة.'),
      items: t(['docker network create darb-net', 'docker volume create darb-pgdata', 'Run darb-db on darb-net with the volume', 'Run darb-api on darb-net with -p 8080:3000', 'curl http://localhost:8080/health'],
        ['docker network create darb-net', 'docker volume create darb-pgdata', 'شغّل darb-db على darb-net مع وحدة التخزين', 'شغّل darb-api على darb-net مع -p 8080:3000', 'curl http://localhost:8080/health']),
      why: t('Create the network and volume, start the database the API depends on, then the API, then test it.', 'أنشئ الشبكة ووحدة التخزين، ثم شغّل قاعدة البيانات التي تعتمد عليها الواجهة، ثم الواجهة، ثم اختبرها.') },
    { type: 'bug', q: t('After docker rm -f darb-db and running it again, all trips are gone. Which line is the problem?', 'بعد docker rm -f darb-db وتشغيلها مجددًا اختفت كل الرحلات. أي سطر هو المشكلة؟'),
      lines: ['docker run -d --name darb-db \\', '  --network darb-net \\', '  -e POSTGRES_PASSWORD=devpass \\', '  --tmpfs /var/lib/postgresql/data \\', '  postgres:17'], answer: 3,
      why: t('tmpfs is in-memory and is discarded with the container; mount a named volume there instead.', 'tmpfs في الذاكرة ويُتخلّص منه مع الحاوية؛ اربط وحدة تخزين مسمّاة هناك بدلًا منه.') },
    { type: 'mcq', q: t('What happens to -p flags when a container uses --network host?', 'ماذا يحدث لخيارات -p عندما تستخدم الحاوية --network host؟'),
      options: t(['They are doubled', 'They are required', 'They map to random ports', 'They are ignored; the app binds host ports directly'], ['تتضاعف', 'تصبح إلزامية', 'تُربط بمنافذ عشوائية', 'تُتجاهل، ويربط التطبيق منافذ المضيف مباشرة']), answer: 3,
      why: t('With host networking there is no separate network namespace to map ports into.', 'مع شبكة المضيف لا توجد مساحة أسماء شبكية منفصلة لربط المنافذ بها.') },
    { type: 'tf', q: t('With -v, a missing host path for a bind mount makes Docker fail with an error.', 'مع -v يؤدي مسار المضيف المفقود في الربط المباشر إلى فشل Docker بخطأ.'), answer: false,
      why: t('-v silently creates an empty directory; --mount is the one that errors.', 'ينشئ -v مجلدًا فارغًا بصمت، أما --mount فهو الذي يُظهر الخطأ.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Run Darb as a two-container system using only the CLI: create darb-net and the darb-pgdata volume, run PostgreSQL with no published port, run the API connected by container name, and seed a few Baghdad–Basra and Erbil–Najaf trips. Prove persistence by deleting and recreating the DB container, back the volume up to a tar.gz, and run a development API container with a bind mount so code edits appear without rebuilding.',
      'شغّل Darb كنظام من حاويتين باستخدام CLI فقط: أنشئ الشبكة darb-net ووحدة التخزين darb-pgdata، وشغّل PostgreSQL دون نشر أي منفذ، وشغّل الواجهة متصلة باسم الحاوية، وأدخل بضع رحلات بغداد–البصرة وأربيل–النجف. أثبت الاستمرارية بحذف حاوية قاعدة البيانات وإعادة إنشائها، وانسخ وحدة التخزين احتياطيًا إلى ملف tar.gz، وشغّل حاوية واجهة للتطوير بربط مباشر لتظهر تعديلات الشيفرة دون إعادة البناء.'),
    checklist: t(['The database has no -p flag and is reachable only via darb-net', 'DATABASE_URL uses the container name darb-db', 'Trips still exist after docker rm -f darb-db and re-running it', 'A backup archive of the volume exists on the host', 'The dev container uses a bind mount for src/', 'Config files are mounted read-only (:ro or readonly)'],
      ['لا تحتوي قاعدة البيانات على خيار -p ولا يُوصل إليها إلا عبر darb-net', 'يستخدم DATABASE_URL اسم الحاوية darb-db', 'تبقى الرحلات بعد docker rm -f darb-db وإعادة تشغيلها', 'يوجد أرشيف نسخة احتياطية لوحدة التخزين في المضيف', 'تستخدم حاوية التطوير ربطًا مباشرًا للمجلد src/', 'تُربط ملفات الإعداد للقراءة فقط (:ro أو readonly)']),
    xp: 50,
  },
};

/* ============================== dk5 ============================== */
const dk5 = {
  id: 'dk5', level: 'advanced', icon: 'Boxes',
  title: t('Docker Compose', 'Docker Compose'),
  desc: t('Describing a multi-container app in compose.yaml: services, image vs build, ports, environment and env_file, volumes and networks, depends_on with service_healthy, the docker compose up/down/logs/ps/exec workflow, profiles, override files and scaling.',
    'وصف تطبيق متعدد الحاويات في compose.yaml: الخدمات، وimage مقابل build، والمنافذ، وenvironment وenv_file، ووحدات التخزين والشبكات، وdepends_on مع service_healthy، وسير عمل docker compose up/down/logs/ps/exec، والملفات الشخصية profiles، وملفات التجاوز، والتوسيع.'),
  lessons: [
    {
      id: 'dk5-1', minutes: 7, title: t('Why Compose and your first compose.yaml', 'لماذا Compose وأول ملف compose.yaml'),
      points: {
        en: [
          'Long docker run commands for every container are hard to remember and share. Compose describes the whole app — services, networks, volumes — in one YAML file you commit to Git.',
          'Compose today is a Docker CLI plugin: you type docker compose (with a space). The old Python docker-compose (with a hyphen) is end-of-life.',
          'The default file name is compose.yaml (docker-compose.yml is still accepted). The top-level version: key is obsolete — modern Compose ignores it and warns, so leave it out.',
          'Each entry under services: becomes one or more containers. Compose creates a default network for the project, so services reach each other by service name (db, api).',
          'The project name defaults to the folder name and prefixes resources (darb-api-1, darb_default); override it with -p or a top-level name: key.',
        ],
        ar: [
          'أوامر docker run الطويلة لكل حاوية صعبة التذكر والمشاركة. يصف Compose التطبيق كاملًا (الخدمات والشبكات ووحدات التخزين) في ملف YAML واحد تحفظه في Git.',
          'أصبح Compose اليوم إضافة (plugin) لأداة Docker CLI: تكتب docker compose (بمسافة). أما docker-compose القديم المكتوب ببايثون (بشرطة) فقد انتهى دعمه.',
          'اسم الملف الافتراضي compose.yaml (وما زال docker-compose.yml مقبولًا). المفتاح العلوي version: أصبح قديمًا، فـ Compose الحديث يتجاهله ويُظهر تحذيرًا، لذا لا تكتبه.',
          'كل عنصر تحت services: يصبح حاوية أو أكثر. ينشئ Compose شبكة افتراضية للمشروع، فتصل الخدمات إلى بعضها باسم الخدمة (db وapi).',
          'اسم المشروع افتراضيًا هو اسم المجلد ويُضاف كبادئة للموارد (darb-api-1 وdarb_default)، ويمكنك تغييره بالخيار -p أو بالمفتاح العلوي name:.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# compose.yaml — Darb (no "version:" needed)
name: darb
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: darb
      POSTGRES_PASSWORD: devpass
      POSTGRES_DB: darb
    volumes:
      - pgdata:/var/lib/postgresql/data

  api:
    build: .
    ports:
      - "8080:3000"
    environment:
      DATABASE_URL: postgres://darb:devpass@db:5432/darb
    depends_on:
      - db

volumes:
  pgdata:` },
      sources: [DD('compose/', 'Docker Compose overview'), DD('compose/intro/compose-application-model/', 'How Compose works')],
    },
    {
      id: 'dk5-2', minutes: 8, title: t('Services: image, build, ports, environment, env_file', 'الخدمات: image وbuild وports وenvironment وenv_file'),
      points: {
        en: [
          'image: runs an existing image; build: builds one from a Dockerfile. With both, Compose builds and tags the result with the image: name — handy for pushing later.',
          'build can be a path (build: .) or an object with context, dockerfile, args and target (the stage to build in a multi-stage Dockerfile).',
          'ports: uses the same HOST:CONTAINER syntax as -p; always quote it ("8080:3000") because YAML can misread some number:number pairs.',
          'environment: sets variables inline (map or list form); env_file: loads them from files such as .env.api. Keep secret-bearing env files out of Git.',
          'Compose also interpolates ${VAR} in the YAML itself from your shell and from a .env file next to compose.yaml; ${VAR:-default} provides a fallback and ${VAR:?message} fails fast if it is missing.',
          'restart: unless-stopped, command:, healthcheck: and user: mirror the docker run options you already know.',
        ],
        ar: [
          'يشغّل image: صورة موجودة، ويبني build: صورة من Dockerfile. وإذا وُجدا معًا يبني Compose الصورة ويَسِمها باسم image:، وهذا مفيد لرفعها لاحقًا.',
          'يمكن أن يكون build مسارًا (build: .) أو كائنًا فيه context وdockerfile وargs وtarget (المرحلة المراد بناؤها في Dockerfile متعدد المراحل).',
          'يستخدم ports: صيغة HOST:CONTAINER نفسها التي في -p؛ ضعها دائمًا بين علامتي تنصيص ("8080:3000") لأن YAML قد يسيء قراءة بعض أزواج رقم:رقم.',
          'يضبط environment: المتغيرات مباشرة (بصيغة قاموس أو قائمة)، ويحمّلها env_file: من ملفات مثل .env.api. أبقِ ملفات البيئة التي تحتوي أسرارًا خارج Git.',
          'يستبدل Compose أيضًا ${VAR} داخل ملف YAML نفسه بقيم من الصدفة ومن ملف .env بجانب compose.yaml؛ ويوفّر ${VAR:-default} قيمة احتياطية، ويُفشل ${VAR:?message} العملية فورًا إن كان مفقودًا.',
          'تحاكي الخيارات restart: unless-stopped وcommand: وhealthcheck: وuser: خيارات docker run التي تعرفها.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`services:
  api:
    image: ghcr.io/darb/api:${$}{API_TAG:-dev}   # tag used for the built image
    build:
      context: .
      dockerfile: Dockerfile
      args:
        APP_VERSION: ${$}{API_TAG:-dev}
    ports:
      - "8080:3000"
    env_file:
      - .env.api                 # DATABASE_URL, JWT_SECRET... (not in Git)
    environment:
      NODE_ENV: production
      LOG_LEVEL: ${$}{LOG_LEVEL:-info}
    restart: unless-stopped` },
      sources: [DD('reference/compose-file/services/', 'Compose file reference — services'), DD('compose/how-tos/environment-variables/', 'Environment variables in Compose')],
    },
    {
      id: 'dk5-3', minutes: 8, title: t('Volumes, networks and startup order with healthchecks', 'وحدات التخزين والشبكات وترتيب الإقلاع مع فحوص الصحة'),
      points: {
        en: [
          'Top-level volumes: declares named volumes (pgdata:) that services mount by name; a relative path like ./src:/app/src is a bind mount.',
          'Top-level networks: lets you split traffic, e.g. a frontend network for proxy↔api and a backend network for api↔db, so the proxy can never reach the database.',
          'depends_on: [db] only waits for the db container to start, not for PostgreSQL to accept connections — the API may crash on its first connection attempt.',
          'Give the database a healthcheck (pg_isready) and use the long form depends_on: db: condition: service_healthy; Compose then starts the API only after db reports healthy.',
          'Other conditions: service_started (the default) and service_completed_successfully, useful for a one-shot migration service that must finish before the API starts.',
          'Your app should still retry connections: in production a database can restart at any time, and healthchecks only order the first start.',
        ],
        ar: [
          'يعلن المفتاح العلوي volumes: وحدات التخزين المسمّاة (pgdata:) التي تربطها الخدمات بالاسم، أما المسار النسبي مثل ./src:/app/src فهو ربط مباشر.',
          'يتيح المفتاح العلوي networks: تقسيم حركة المرور، مثل شبكة frontend بين الوكيل والواجهة وشبكة backend بين الواجهة وقاعدة البيانات، فلا يصل الوكيل إلى قاعدة البيانات أبدًا.',
          'ينتظر depends_on: [db] فقط بدء حاوية db، وليس استعداد PostgreSQL لقبول الاتصالات، لذا قد تنهار الواجهة عند أول محاولة اتصال.',
          'أعطِ قاعدة البيانات فحص صحة (pg_isready) واستخدم الصيغة الطويلة depends_on: db: condition: service_healthy، فيشغّل Compose الواجهة فقط بعد أن تصبح db سليمة (healthy).',
          'شروط أخرى: service_started (الافتراضي) وservice_completed_successfully، المفيد لخدمة ترحيل (migration) لمرة واحدة يجب أن تنتهي قبل بدء الواجهة.',
          'يجب أن يعيد تطبيقك محاولة الاتصال مع ذلك: ففي الإنتاج قد تُعاد قاعدة البيانات في أي وقت، وفحوص الصحة ترتّب الإقلاع الأول فقط.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`services:
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: darb
      POSTGRES_PASSWORD: devpass
      POSTGRES_DB: darb
    volumes:
      - pgdata:/var/lib/postgresql/data
    networks: [backend]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U darb -d darb"]
      interval: 5s
      timeout: 3s
      retries: 10

  migrate:
    build: .
    command: ["node", "src/migrate.js"]
    environment:
      DATABASE_URL: postgres://darb:devpass@db:5432/darb
    networks: [backend]
    depends_on:
      db:
        condition: service_healthy

  api:
    build: .
    ports:
      - "8080:3000"
    environment:
      DATABASE_URL: postgres://darb:devpass@db:5432/darb
    networks: [frontend, backend]
    depends_on:
      db:
        condition: service_healthy
      migrate:
        condition: service_completed_successfully

networks:
  frontend:
  backend:

volumes:
  pgdata:` },
      sources: [DD('compose/how-tos/startup-order/', 'Control startup order'), DD('compose/how-tos/networking/', 'Networking in Compose')],
    },
    {
      id: 'dk5-4', minutes: 7, title: t('The everyday Compose workflow', 'سير العمل اليومي مع Compose'),
      points: {
        en: [
          'docker compose up -d builds missing images, creates networks and volumes, and starts every service in the background; run it again after editing the YAML and only changed services are recreated.',
          'docker compose up -d --build forces a rebuild of services with a build: section — use it after changing code or the Dockerfile.',
          'docker compose ps shows the project\'s containers with state and health; docker compose logs -f api follows one service\'s logs.',
          'docker compose exec db psql -U darb runs a command in a running service container; docker compose run --rm api npm test starts a fresh one-off container.',
          'docker compose down stops and removes containers and the default network but keeps named volumes; down -v also deletes volumes, which wipes the database.',
          'docker compose config prints the fully resolved file (variables interpolated, overrides merged) and validates it — the first thing to run when something looks wrong.',
        ],
        ar: [
          'يبني docker compose up -d الصور الناقصة وينشئ الشبكات ووحدات التخزين ويشغّل كل الخدمات في الخلفية؛ وشغّله مجددًا بعد تعديل YAML فلا يُعاد إنشاء إلا الخدمات التي تغيّرت.',
          'يفرض docker compose up -d --build إعادة بناء الخدمات التي فيها قسم build:، فاستخدمه بعد تغيير الشيفرة أو Dockerfile.',
          'يعرض docker compose ps حاويات المشروع مع الحالة والصحة، ويتابع docker compose logs -f api سجلات خدمة واحدة.',
          'ينفّذ docker compose exec db psql -U darb أمرًا في حاوية خدمة تعمل، بينما يشغّل docker compose run --rm api npm test حاوية جديدة لمرة واحدة.',
          'يوقف docker compose down الحاويات ويحذفها مع الشبكة الافتراضية لكنه يُبقي وحدات التخزين المسمّاة، أما down -v فيحذف وحدات التخزين أيضًا، فيمسح قاعدة البيانات.',
          'يطبع docker compose config الملف بعد حلّه بالكامل (استبدال المتغيرات ودمج ملفات التجاوز) ويتحقق من صحته، وهو أول ما تشغّله عندما يبدو شيء خاطئًا.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker compose up -d              # start everything in the background
docker compose ps                 # state + health of each service
docker compose logs -f api        # follow the API logs
docker compose exec db psql -U darb -d darb
docker compose up -d --build api  # rebuild and recreate only the API
docker compose run --rm api npm test
docker compose config             # validate and show the resolved file
docker compose down               # remove containers + network, keep volumes` },
      sources: [DD('reference/cli/docker/compose/', 'docker compose CLI reference'), DD('compose/gettingstarted/', 'Docker Compose quickstart')],
    },
    {
      id: 'dk5-5', minutes: 8, title: t('Profiles, override files and scaling', 'الملفات الشخصية وملفات التجاوز والتوسيع'),
      points: {
        en: [
          'profiles: [tools] marks optional services (pgAdmin, a mail catcher). They start only when you enable the profile: docker compose --profile tools up -d.',
          'If compose.override.yaml exists next to compose.yaml, Compose merges it automatically — the usual place for development tweaks like bind mounts and debug ports.',
          'Combine files explicitly with -f: docker compose -f compose.yaml -f compose.prod.yaml up -d. Later files override single values and extend lists such as ports.',
          'Alternatively, include: pulls other Compose files into one project, useful when separate teams own parts of the stack.',
          'docker compose up -d --scale worker=3 runs three replicas of a service. A service that publishes a fixed host port cannot scale (the port clashes) — put a proxy in front instead.',
          'Compose is great for development, CI and single-host deployments; for multi-node clusters with self-healing and rolling updates you graduate to Kubernetes.',
        ],
        ar: [
          'يعلّم profiles: [tools] الخدمات الاختيارية (مثل pgAdmin أو ملتقط البريد)، ولا تبدأ إلا عند تفعيل الملف الشخصي: docker compose --profile tools up -d.',
          'إذا وُجد compose.override.yaml بجانب compose.yaml يدمجه Compose تلقائيًا، وهو المكان المعتاد لتعديلات التطوير مثل الربط المباشر ومنافذ التصحيح.',
          'ادمج الملفات صراحة بالخيار -f: docker compose -f compose.yaml -f compose.prod.yaml up -d. تتجاوز الملفات اللاحقة القيم المفردة وتوسّع القوائم مثل ports.',
          'وبديلًا عن ذلك يضم include: ملفات Compose أخرى في مشروع واحد، وهو مفيد عندما تمتلك فرق منفصلة أجزاءً من النظام.',
          'يشغّل docker compose up -d --scale worker=3 ثلاث نسخ من خدمة. ولا يمكن توسيع خدمة تنشر منفذ مضيف ثابتًا (لتعارض المنفذ)، فضع وكيلًا في الأمام بدلًا من ذلك.',
          'يتميز Compose في التطوير وCI والنشر على مضيف واحد، أما للعناقيد متعددة العُقد مع الإصلاح الذاتي والتحديثات المتدرجة فتنتقل إلى Kubernetes.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# compose.yaml (additions)
services:
  worker:                      # sends booking SMS; scale with --scale worker=3
    build: .
    command: ["node", "src/worker.js"]

  pgadmin:
    image: dpage/pgadmin4
    profiles: [tools]          # only with: docker compose --profile tools up -d
    ports:
      - "127.0.0.1:8081:80"
    environment:
      PGADMIN_DEFAULT_EMAIL: dev@darb.local
      PGADMIN_DEFAULT_PASSWORD: devpass

# compose.override.yaml (auto-merged in development)
# services:
#   api:
#     volumes:
#       - ./src:/app/src
#     command: ["node", "--watch", "src/server.js"]` },
      sources: [DD('compose/how-tos/profiles/', 'Using profiles with Compose'), DD('compose/how-tos/multiple-compose-files/merge/', 'Merge Compose files')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What should the first line of a modern compose.yaml be?', 'ماذا يجب أن يكون السطر الأول في ملف compose.yaml حديث؟'),
      options: t(['version: "3.8"', 'version: "2"', 'compose: v2', 'No version key is needed — start with services: (or name:)'], ['version: "3.8"', 'version: "2"', 'compose: v2', 'لا حاجة لمفتاح version، ابدأ بـ services: (أو name:)']), answer: 3,
      why: t('The top-level version key is obsolete; Compose ignores it and warns.', 'المفتاح العلوي version قديم، ويتجاهله Compose ويُظهر تحذيرًا.') },
    { type: 'tf', q: t('depends_on: [db] on its own guarantees PostgreSQL is ready to accept connections before the API starts.', 'يضمن depends_on: [db] وحده أن PostgreSQL جاهز لقبول الاتصالات قبل بدء الواجهة.'), answer: false,
      why: t('It only waits for the container to start; use a healthcheck with condition: service_healthy.', 'ينتظر بدء الحاوية فقط؛ استخدم فحص صحة مع condition: service_healthy.') },
    { type: 'mcq', q: t('Which command removes the containers and network but keeps the database volume?', 'أي أمر يحذف الحاويات والشبكة لكنه يُبقي وحدة تخزين قاعدة البيانات؟'),
      options: ['docker compose down', 'docker compose down -v', 'docker compose rm -v', 'docker system prune --volumes'], answer: 0,
      why: t('down keeps named volumes unless you add -v.', 'يُبقي down وحدات التخزين المسمّاة إلا إذا أضفت -v.') },
    { type: 'fill', q: t('Start the API only after the database is healthy.', 'شغّل الواجهة فقط بعد أن تصبح قاعدة البيانات سليمة.'),
      template: 'depends_on:\n  db:\n    condition: ___',
      options: ['service_healthy', 'service_started', 'healthy', 'service_ready'], answer: 0,
      why: t('service_healthy waits for the dependency\'s healthcheck to pass.', 'ينتظر service_healthy نجاح فحص الصحة الخاص بالخدمة المعتمد عليها.') },
    { type: 'order', q: t('Order a typical change-and-verify loop with Compose.', 'رتّب حلقة تعديل وتحقق نموذجية مع Compose.'),
      items: t(['Edit compose.yaml', 'docker compose config to validate it', 'docker compose up -d --build', 'docker compose ps to check health', 'docker compose logs -f api'],
        ['عدّل compose.yaml', 'docker compose config للتحقق منه', 'docker compose up -d --build', 'docker compose ps لفحص الصحة', 'docker compose logs -f api']),
      why: t('Validate before applying, apply, then check state and logs.', 'تحقق قبل التطبيق، ثم طبّق، ثم افحص الحالة والسجلات.') },
    { type: 'bug', q: t('The API cannot connect to the database. Which line is wrong?', 'لا تستطيع الواجهة الاتصال بقاعدة البيانات. أي سطر خاطئ؟'),
      lines: ['services:', '  db:', '    image: postgres:17', '  api:', '    build: .', '    environment:', '      DATABASE_URL: postgres://darb:devpass@localhost:5432/darb'], answer: 6,
      why: t('Inside the API container localhost is the API itself; use the service name: @db:5432.', 'داخل حاوية الواجهة يشير localhost إلى الواجهة نفسها؛ استخدم اسم الخدمة: @db:5432.') },
    { type: 'mcq', q: t('How do you start the optional pgadmin service that has profiles: [tools]?', 'كيف تشغّل الخدمة الاختيارية pgadmin التي تحمل profiles: [tools]؟'),
      options: ['docker compose up -d --tools', 'docker compose up -d --scale pgadmin=1', 'docker compose --profile tools up -d', 'docker compose start tools'], answer: 2,
      why: t('Services with a profile start only when that profile is enabled.', 'لا تبدأ الخدمات ذات الملف الشخصي إلا عند تفعيل ذلك الملف.') },
    { type: 'tf', q: t('compose.override.yaml is merged automatically when it sits next to compose.yaml.', 'يُدمج compose.override.yaml تلقائيًا عندما يكون بجانب compose.yaml.'), answer: true,
      why: t('Compose reads compose.yaml and then compose.override.yaml by default.', 'يقرأ Compose الملف compose.yaml ثم compose.override.yaml افتراضيًا.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write the full compose.yaml for Darb: db (postgres:17 with a healthcheck and named volume), a one-shot migrate service, api (built from your Dockerfile, waits for db healthy and migrate completed), a worker you can scale to 3, and pgAdmin behind a tools profile. Split frontend/backend networks, load secrets from an env file that is git-ignored, and add a compose.override.yaml for live-reload development.',
      'اكتب ملف compose.yaml الكامل لـ Darb: الخدمة db (postgres:17 مع فحص صحة ووحدة تخزين مسمّاة)، وخدمة migrate لمرة واحدة، والخدمة api (مبنية من Dockerfile الخاص بك، تنتظر سلامة db واكتمال migrate)، وworker يمكن توسيعه إلى 3، وpgAdmin خلف الملف الشخصي tools. قسّم الشبكات إلى frontend وbackend، وحمّل الأسرار من ملف بيئة مستثنى من Git، وأضف compose.override.yaml للتطوير مع إعادة التحميل المباشر.'),
    checklist: t(['No top-level version: key; docker compose config passes', 'db has a pg_isready healthcheck and api uses condition: service_healthy', 'migrate uses condition: service_completed_successfully', 'The database is only on the backend network and publishes no port', 'Secrets come from an env file listed in .gitignore', 'docker compose up -d --scale worker=3 works', 'docker compose down keeps data; down -v is documented as destructive'],
      ['لا يوجد مفتاح علوي version: وينجح docker compose config', 'لـ db فحص صحة pg_isready وتستخدم api الشرط condition: service_healthy', 'تستخدم migrate الشرط condition: service_completed_successfully', 'قاعدة البيانات على شبكة backend فقط ولا تنشر أي منفذ', 'تأتي الأسرار من ملف بيئة مدرج في .gitignore', 'يعمل docker compose up -d --scale worker=3', 'يُبقي docker compose down البيانات، وموثّق أن down -v مُتلف للبيانات']),
    xp: 50,
  },
};

/* ============================== dk6 ============================== */
const dk6 = {
  id: 'dk6', level: 'advanced', icon: 'Package',
  title: t('Building Better Images', 'بناء صور أفضل'),
  desc: t('Multi-stage builds, choosing slim, Alpine or distroless bases, running as a non-root USER, HEALTHCHECK, shrinking image size, pinning versions and digests, buildx multi-platform builds for amd64/arm64, and build secrets with --mount=type=secret.',
    'البناء متعدد المراحل، واختيار صور slim أو Alpine أو distroless كأساس، والتشغيل بمستخدم غير root عبر USER، وHEALTHCHECK، وتصغير حجم الصورة، وتثبيت الإصدارات والبصمات (digests)، والبناء متعدد المنصات لـ amd64/arm64 بـ buildx، وأسرار البناء بـ --mount=type=secret.'),
  lessons: [
    {
      id: 'dk6-1', minutes: 8, title: t('Multi-stage builds', 'البناء متعدد المراحل'),
      points: {
        en: [
          'A multi-stage Dockerfile has several FROM lines. Each starts a new stage; only the last stage (or the one you pick with --target) becomes the final image.',
          'Name stages with AS (FROM node:24-slim AS build) and copy just the results into a later stage with COPY --from=build /app/dist ./dist.',
          'Compilers, dev dependencies, test tools and source files stay in the build stage, so the final image is smaller and has far less attack surface.',
          'BuildKit builds independent stages in parallel and skips stages the target does not need, so a separate test stage costs nothing in a normal build.',
          'docker build --target test . builds only up to a given stage — handy to run tests in CI with the same Dockerfile.',
          'COPY --from can also pull files from any image, e.g. COPY --from=busybox:1.37 /bin/wget /usr/local/bin/wget.',
        ],
        ar: [
          'يحتوي Dockerfile متعدد المراحل على عدة أسطر FROM، وكل منها يبدأ مرحلة جديدة، ولا تصبح الصورة النهائية إلا المرحلة الأخيرة (أو التي تختارها بـ --target).',
          'سمِّ المراحل بـ AS (مثل FROM node:24-slim AS build) وانسخ النتائج فقط إلى مرحلة لاحقة بـ COPY --from=build /app/dist ./dist.',
          'تبقى المترجمات واعتماديات التطوير وأدوات الاختبار والملفات المصدرية في مرحلة البناء، فتكون الصورة النهائية أصغر وسطح الهجوم فيها أقل بكثير.',
          'يبني BuildKit المراحل المستقلة بالتوازي ويتخطى المراحل التي لا يحتاجها الهدف، لذا لا تكلّف مرحلة اختبار منفصلة شيئًا في البناء العادي.',
          'يبني docker build --target test . حتى مرحلة معينة فقط، وهذا مفيد لتشغيل الاختبارات في CI بالـ Dockerfile نفسه.',
          'يمكن لـ COPY --from أيضًا سحب ملفات من أي صورة، مثل COPY --from=busybox:1.37 /bin/wget /usr/local/bin/wget.',
        ],
      },
      example: t('Darb\'s TypeScript API: the single-stage image with dev dependencies and sources was about 1.1 GB; a build stage plus a slim runtime stage holding only dist/ and production modules brought it to about 220 MB.',
        'واجهة Darb المكتوبة بـ TypeScript: كانت الصورة أحادية المرحلة مع اعتماديات التطوير والمصادر نحو 1.1 GB، وبمرحلة بناء ومرحلة تشغيل slim تحمل dist/ ووحدات الإنتاج فقط انخفضت إلى نحو 220 MB.'),
      code: { lang: 'dockerfile', src: String.raw`# syntax=docker/dockerfile:1
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM deps AS build
COPY tsconfig.json ./
COPY src/ ./src/
RUN npm run build                # TypeScript -> dist/

FROM deps AS test
COPY . .
RUN npm test                     # docker build --target test .

FROM node:24-slim AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.js"]` },
      sources: [DD('build/building/multi-stage/', 'Multi-stage builds')],
    },
    {
      id: 'dk6-2', minutes: 7, title: t('Choosing a base: slim, Alpine, distroless', 'اختيار الأساس: slim وAlpine وdistroless'),
      points: {
        en: [
          'Full images (node:24, python:3.13) are Debian-based with build tools and many packages: convenient for building, but large and with more CVEs to patch.',
          '-slim variants keep Debian and glibc but drop most extras. They are the safest default for runtime stages because almost all native packages just work.',
          'Alpine images (node:24-alpine) are tiny thanks to musl libc and BusyBox, but musl can break or slow native modules and some prebuilt binaries; test before you switch.',
          'Distroless images (gcr.io/distroless/nodejs…) contain only the runtime and its libraries — no shell or package manager — which minimizes attack surface but makes docker exec debugging harder.',
          'scratch is an empty image for fully static binaries (Go, Rust): the final image is just your executable plus CA certificates if needed.',
          'Docker Hardened Images and vendor minimal images are another option: maintained, low-CVE bases. Whatever you choose, pick it deliberately and rebuild regularly.',
        ],
        ar: [
          'الصور الكاملة (node:24 وpython:3.13) مبنية على Debian مع أدوات البناء وحزم كثيرة: مريحة للبناء لكنها كبيرة وفيها ثغرات CVE أكثر تحتاج للترقيع.',
          'تحتفظ نسخ -slim بـ Debian وglibc لكنها تحذف معظم الإضافات، وهي الخيار الافتراضي الأكثر أمانًا لمراحل التشغيل لأن كل الحزم الأصلية تقريبًا تعمل دون مشاكل.',
          'صور Alpine (مثل node:24-alpine) صغيرة جدًا بفضل musl libc وBusyBox، لكن musl قد يكسر أو يبطئ الوحدات الأصلية (native modules) وبعض الملفات التنفيذية الجاهزة، فاختبر قبل التحويل.',
          'تحتوي صور distroless (مثل gcr.io/distroless/nodejs…) على بيئة التشغيل ومكتباتها فقط دون صدفة أو مدير حزم، مما يقلل سطح الهجوم لكنه يصعّب التصحيح بـ docker exec.',
          'الصورة scratch فارغة تمامًا وتُستخدم للملفات التنفيذية الساكنة بالكامل (Go وRust)، فتكون الصورة النهائية ملفك التنفيذي فقط مع شهادات CA عند الحاجة.',
          'تعد Docker Hardened Images والصور المصغرة من المورّدين خيارًا آخر: أسس مُصانة بثغرات قليلة. وأيًا كان اختيارك، فاختره عن وعي وأعد البناء بانتظام.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker pull node:24 && docker pull node:24-slim && docker pull node:24-alpine
docker image ls node --format '{{.Tag}}\t{{.Size}}'
# typical result: the full image is several times larger than -slim, and -alpine is smallest` },
      sources: [DD('build/building/best-practices/', 'Best practices — choose the right base image'), { label: 'GoogleContainerTools — distroless', url: 'https://github.com/GoogleContainerTools/distroless' }],
    },
    {
      id: 'dk6-3', minutes: 7, title: t('Non-root USER and HEALTHCHECK', 'مستخدم غير root وHEALTHCHECK'),
      points: {
        en: [
          'By default the process in a container runs as root (UID 0). If the app is compromised, root inside the container makes escaping and tampering much easier.',
          'Add USER to drop privileges. Official Node images already include a user named node (UID 1000); in other images create one with useradd or adduser.',
          'Files copied with COPY are owned by root; use COPY --chown=node:node so the app user can read them, and only give write access to directories that need it.',
          'Docker Engine 20.10+ lets any user bind low ports inside a container (it sets net.ipv4.ip_unprivileged_port_start=0), but Kubernetes, OpenShift and other runtimes usually do not, so the portable habit is to listen on 3000 or 8080 and map it with -p 80:3000.',
          'HEALTHCHECK tells Docker how to test the app: CMD runs every interval, and after the given retries Docker marks the container unhealthy, visible in docker ps.',
          'Health status powers Compose\'s service_healthy and helps you spot a "running but broken" container; the check command must exist in the image (curl, wget or a small node script).',
        ],
        ar: [
          'افتراضيًا تعمل العملية في الحاوية بصلاحية root (UID 0). وإذا اختُرق التطبيق فإن root داخل الحاوية يسهّل الهروب والعبث كثيرًا.',
          'أضف USER لخفض الصلاحيات. تتضمن صور Node الرسمية مستخدمًا اسمه node (UID 1000)، وفي الصور الأخرى أنشئ واحدًا بـ useradd أو adduser.',
          'الملفات المنسوخة بـ COPY يملكها root، فاستخدم COPY --chown=node:node ليتمكن مستخدم التطبيق من قراءتها، ولا تمنح صلاحية الكتابة إلا للمجلدات التي تحتاجها.',
          'يسمح Docker Engine 20.10+ لأي مستخدم بربط المنافذ المنخفضة داخل الحاوية (فهو يضبط net.ipv4.ip_unprivileged_port_start=0)، لكن Kubernetes و OpenShift وبيئات التشغيل الأخرى لا تفعل ذلك عادةً، لذا فالعادة القابلة للنقل هي الاستماع على 3000 أو 8080 وربطه بـ -p 80:3000.',
          'يخبر HEALTHCHECK الـ Docker كيف يختبر التطبيق: يُنفَّذ CMD كل فترة، وبعد عدد المحاولات المحدد يعلّم Docker الحاوية بأنها unhealthy، وهذا يظهر في docker ps.',
          'تشغّل حالة الصحة شرط service_healthy في Compose وتساعدك على اكتشاف حاوية "تعمل لكنها معطلة"؛ ويجب أن يوجد أمر الفحص في الصورة (curl أو wget أو سكربت node صغير).',
        ],
      },
      code: { lang: 'dockerfile', src: String.raw`FROM node:24-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --chown=node:node dist/ ./dist/

# UID 1000, provided by the official image
USER node
EXPOSE 3000

# slim has no curl: use Node's built-in fetch for the check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

CMD ["node", "dist/server.js"]` },
      sources: [DD('reference/dockerfile/', 'Dockerfile reference — USER and HEALTHCHECK'), DD('build/building/best-practices/', 'Building best practices — USER')],
    },
    {
      id: 'dk6-4', minutes: 7, title: t('Smaller images and pinned versions', 'صور أصغر وإصدارات مثبّتة'),
      points: {
        en: [
          'Size is not just disk: smaller images pull faster on deploys and autoscaling, and every package you leave out is one less thing to patch.',
          'Install only what runs in production (npm ci --omit=dev, pip install --no-cache-dir, apt-get install --no-install-recommends) and clean caches in the same RUN.',
          'Chain related commands in one RUN with && so temporary files never become a layer, but keep steps that change at different rates in separate layers for caching.',
          'Pin the base image tag precisely (node:24.11-slim rather than node), and for full reproducibility pin the digest: FROM node:24-slim@sha256:… — a digest can never change.',
          'Pinned digests do not update themselves, so let a bot such as Dependabot or Renovate open pull requests when a new base image is published.',
          'Inspect where the bytes go with docker history or the dive tool, and compare variants with docker image ls.',
        ],
        ar: [
          'الحجم ليس مسألة قرص فقط: الصور الأصغر تُسحب أسرع عند النشر والتوسيع التلقائي، وكل حزمة تتركها خارجًا شيء أقل يحتاج للترقيع.',
          'ثبّت فقط ما يعمل في الإنتاج (npm ci --omit=dev وpip install --no-cache-dir وapt-get install --no-install-recommends) ونظّف الذاكرات المؤقتة في تعليمة RUN نفسها.',
          'اربط الأوامر المترابطة في RUN واحد بـ && حتى لا تصبح الملفات المؤقتة طبقة أبدًا، لكن أبقِ الخطوات التي تتغير بمعدلات مختلفة في طبقات منفصلة من أجل الذاكرة المؤقتة.',
          'ثبّت وسم الصورة الأساسية بدقة (node:24.11-slim بدل node)، وللتكرار الكامل ثبّت البصمة: FROM node:24-slim@sha256:…، فالبصمة لا يمكن أن تتغير أبدًا.',
          'البصمات المثبّتة لا تتحدث من تلقاء نفسها، لذا دع أداة آلية مثل Dependabot أو Renovate تفتح طلبات دمج عند نشر صورة أساسية جديدة.',
          'افحص أين تذهب البايتات بـ docker history أو بأداة dive، وقارن النسخ المختلفة بـ docker image ls.',
        ],
      },
      code: { lang: 'dockerfile', src: String.raw`# pin by tag AND digest (get it with: docker buildx imagetools inspect node:24-slim)
FROM node:24-slim@sha256:<digest-from-imagetools-inspect>

# one RUN: install, then clean in the same layer
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates tzdata \
 && rm -rf /var/lib/apt/lists/*

ENV TZ=Asia/Baghdad` },
      sources: [DD('build/building/best-practices/', 'Best practices — pin base image versions'), DD('reference/cli/docker/buildx/imagetools/inspect/', 'docker buildx imagetools inspect')],
    },
    {
      id: 'dk6-5', minutes: 8, title: t('buildx and multi-platform images', 'الأداة buildx والصور متعددة المنصات'),
      points: {
        en: [
          'CPUs differ: most servers are linux/amd64, while Apple Silicon Macs, Raspberry Pi and AWS Graviton are linux/arm64. An image built on one runs on the other only via slow emulation, if at all.',
          'A multi-platform image is one tag pointing to an index (manifest list) of per-architecture images; docker pull picks the right one automatically.',
          'docker buildx build --platform linux/amd64,linux/arm64 builds both. Builds for a foreign architecture use QEMU emulation (slow) unless you cross-compile or use native builder nodes.',
          'The classic image store of Docker Engine cannot keep multi-platform images locally, so push them directly with --push, or enable the containerd image store (the default in recent Docker Desktop and new Engine installs).',
          'docker buildx create --use makes a docker-container builder with full BuildKit features; docker buildx ls lists builders and the platforms they support.',
          'In a multi-stage Dockerfile you can use FROM --platform=$BUILDPLATFORM plus the TARGETOS and TARGETARCH build args to cross-compile natively and fast.',
        ],
        ar: [
          'تختلف المعالجات: معظم الخوادم linux/amd64، بينما أجهزة Mac بمعالجات Apple Silicon وRaspberry Pi وAWS Graviton هي linux/arm64. والصورة المبنية على واحدة لا تعمل على الأخرى إلا بمحاكاة بطيئة، إن عملت أصلًا.',
          'الصورة متعددة المنصات وسم واحد يشير إلى فهرس (manifest list) لصور لكل معمارية، ويختار docker pull الصورة الصحيحة تلقائيًا.',
          'يبني docker buildx build --platform linux/amd64,linux/arm64 الاثنتين. وتستخدم البناءات لمعمارية مختلفة محاكاة QEMU (البطيئة) إلا إذا استخدمت الترجمة التبادلية (cross-compile) أو عُقد بناء أصلية.',
          'لا يستطيع مخزن الصور الكلاسيكي في Docker Engine الاحتفاظ بالصور متعددة المنصات محليًا، فارفعها مباشرة بـ --push أو فعّل مخزن صور containerd (الافتراضي في إصدارات Docker Desktop الحديثة وتثبيتات Engine الجديدة).',
          'ينشئ docker buildx create --use بانيًا من نوع docker-container بكل ميزات BuildKit، ويعرض docker buildx ls البناة والمنصات التي يدعمونها.',
          'في Dockerfile متعدد المراحل يمكنك استخدام FROM --platform=$BUILDPLATFORM مع وسائط البناء TARGETOS وTARGETARCH للترجمة التبادلية بسرعة وبشكل أصلي.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker buildx create --name multi --driver docker-container --use
docker buildx ls

docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t ghcr.io/darb/api:1.4.0 \
  --push .

docker buildx imagetools inspect ghcr.io/darb/api:1.4.0   # shows both platforms` },
      sources: [DD('build/building/multi-platform/', 'Multi-platform builds'), DD('build/builders/', 'Builders')],
    },
    {
      id: 'dk6-6', minutes: 7, title: t('Build secrets with --mount=type=secret', 'أسرار البناء بـ --mount=type=secret'),
      points: {
        en: [
          'Sometimes the build needs a secret: a private npm token, a pip index password or an SSH key for a private Git dependency.',
          'ARG, ENV or COPY of a secret file leaks it: it stays in image layers or metadata and shows in docker history, even if a later step deletes it.',
          'BuildKit secret mounts expose the secret as a file only during one RUN step: RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci. Nothing is written to a layer.',
          'Pass the secret at build time with docker buildx build --secret id=npmrc,src=$HOME/.npmrc . (or env=VAR to read from an environment variable); in CI, the build-push-action has a secrets input.',
          'For SSH, use RUN --mount=type=ssh with --ssh default so Git can use your agent without the key ever entering the image.',
          'Cache mounts are related: RUN --mount=type=cache,target=/root/.npm npm ci keeps the npm cache between builds without bloating the image.',
        ],
        ar: [
          'أحيانًا يحتاج البناء إلى سر: رمز npm خاص، أو كلمة مرور فهرس pip، أو مفتاح SSH لاعتمادية Git خاصة.',
          'تسريب السر يحدث عبر ARG أو ENV أو نسخ ملف السر بـ COPY: إذ يبقى في طبقات الصورة أو بياناتها الوصفية ويظهر في docker history، حتى لو حذفته خطوة لاحقة.',
          'تكشف أربطة الأسرار في BuildKit السر كملف أثناء خطوة RUN واحدة فقط: RUN --mount=type=secret,id=npmrc,target=/root/.npmrc npm ci، ولا يُكتب شيء في أي طبقة.',
          'مرّر السر وقت البناء بالأمر docker buildx build --secret id=npmrc,src=$HOME/.npmrc . (أو env=VAR للقراءة من متغير بيئة)، وفي CI يملك build-push-action مدخلًا اسمه secrets.',
          'لـ SSH استخدم RUN --mount=type=ssh مع --ssh default ليستخدم Git الوكيل (agent) لديك دون أن يدخل المفتاح الصورة أبدًا.',
          'أربطة الذاكرة المؤقتة مرتبطة بذلك: RUN --mount=type=cache,target=/root/.npm npm ci تحفظ ذاكرة npm بين البناءات دون تضخيم الصورة.',
        ],
      },
      code: { lang: 'dockerfile', src: String.raw`# syntax=docker/dockerfile:1
FROM node:24-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# the token file exists only during this RUN; the cache mount speeds up rebuilds
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc \
    --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev

# build:  docker buildx build --secret id=npmrc,src=$HOME/.npmrc -t darb-api:1.4.0 .` },
      sources: [DD('build/building/secrets/', 'Build secrets'), DD('build/cache/optimize/', 'Optimize cache usage in builds')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('In a multi-stage build, what ends up in the final image?', 'في البناء متعدد المراحل، ما الذي ينتهي في الصورة النهائية؟'),
      options: t(['Everything from every stage', 'Only the last (or --target) stage and what it copies in', 'Only the first stage', 'Only files listed in .dockerignore'], ['كل شيء من كل المراحل', 'المرحلة الأخيرة (أو --target) فقط وما تنسخه إليها', 'المرحلة الأولى فقط', 'الملفات المدرجة في .dockerignore فقط']), answer: 1,
      why: t('Earlier stages are discarded except for files copied with COPY --from.', 'يُتخلّص من المراحل السابقة باستثناء الملفات المنسوخة بـ COPY --from.') },
    { type: 'tf', q: t('Deleting a secret file in a later RUN removes it from the image history.', 'حذف ملف سر في تعليمة RUN لاحقة يزيله من سجل الصورة.'), answer: false,
      why: t('The earlier layer still contains it. Use RUN --mount=type=secret instead.', 'ما زالت الطبقة السابقة تحتويه، فاستخدم RUN --mount=type=secret بدلًا من ذلك.') },
    { type: 'mcq', q: t('Which base trades debuggability for the smallest attack surface by shipping no shell or package manager?', 'أي صورة أساس تضحي بسهولة التصحيح مقابل أصغر سطح هجوم لأنها لا تحتوي صدفة ولا مدير حزم؟'),
      options: ['node:24', 'node:24-slim', 'ubuntu:24.04', 'distroless'], answer: 3,
      why: t('Distroless images contain only the runtime and its libraries.', 'تحتوي صور distroless على بيئة التشغيل ومكتباتها فقط.') },
    { type: 'fill', q: t('Copy the compiled output from the build stage.', 'انسخ المخرجات المترجمة من مرحلة البناء.'),
      template: 'COPY ___ /app/dist ./dist',
      options: ['--from=build', '--stage=build', 'FROM build', '--target=build'], answer: 0,
      why: t('COPY --from=<stage> copies files from a named stage (or an image).', 'ينسخ COPY --from=<stage> الملفات من مرحلة مسمّاة (أو من صورة).') },
    { type: 'order', q: t('Order the stages of a typical production multi-stage Dockerfile.', 'رتّب مراحل Dockerfile إنتاجي نموذجي متعدد المراحل.'),
      items: t(['FROM node:24-slim AS deps — install all dependencies', 'FROM deps AS build — compile TypeScript', 'FROM node:24-slim AS runtime — fresh slim base', 'COPY --from=build the dist folder', 'USER node and CMD'],
        ['FROM node:24-slim AS deps — تثبيت كل الاعتماديات', 'FROM deps AS build — ترجمة TypeScript', 'FROM node:24-slim AS runtime — أساس slim جديد', 'COPY --from=build للمجلد dist', 'USER node ثم CMD']),
      why: t('Each stage builds on the previous output; the runtime copies only results and drops privileges last.', 'كل مرحلة تعتمد على مخرجات السابقة، ومرحلة التشغيل تنسخ النتائج فقط وتخفض الصلاحيات في النهاية.') },
    { type: 'bug', q: t('This image leaks the npm token. Which line is the problem?', 'تسرّب هذه الصورة رمز npm. أي سطر هو المشكلة؟'),
      lines: ['FROM node:24-slim', 'WORKDIR /app', 'ARG NPM_TOKEN', 'COPY package.json package-lock.json ./', 'RUN echo "//registry.npmjs.org/:_authToken=$NPM_TOKEN" > .npmrc && npm ci && rm .npmrc'], answer: 2,
      why: t('Build arg values are recorded in the image history; pass the token as a secret mount instead.', 'تُسجَّل قيم وسائط البناء في سجل الصورة؛ مرّر الرمز كربط سر بدلًا من ذلك.') },
    { type: 'mcq', q: t('Why push a multi-platform image with --push instead of loading it locally?', 'لماذا تُرفع صورة متعددة المنصات بـ --push بدل تحميلها محليًا؟'),
      options: t(['--push is faster for single-arch images', 'Registries convert it to one platform', 'The classic local image store cannot hold multi-platform images', 'Docker forbids local multi-arch images on Linux'], ['لأن --push أسرع للصور أحادية المعمارية', 'لأن السجلات تحوّلها إلى منصة واحدة', 'لأن مخزن الصور المحلي الكلاسيكي لا يستطيع الاحتفاظ بالصور متعددة المنصات', 'لأن Docker يمنع الصور متعددة المعماريات محليًا في Linux']), answer: 2,
      why: t('Without the containerd image store, push directly so the registry stores the index and all variants.', 'دون مخزن صور containerd ارفعها مباشرة ليحفظ السجل الفهرس وكل النسخ.') },
    { type: 'tf', q: t('On Kubernetes and OpenShift, a container running as a non-root user can always bind port 80 without extra capabilities.', 'في Kubernetes و OpenShift تستطيع الحاوية التي تعمل بمستخدم غير root دائمًا ربط المنفذ 80 دون صلاحيات إضافية.'), answer: false,
      why: t('Ports below 1024 normally need NET_BIND_SERVICE there (Docker Engine relaxes this inside its own containers); listen on 3000/8080 and map with -p 80:3000.', 'المنافذ الأقل من 1024 تحتاج عادةً NET_BIND_SERVICE هناك (يخفف Docker Engine هذا داخل حاوياته فقط)؛ استمع على 3000/8080 واربط بـ -p 80:3000.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Turn Darb\'s Dockerfile into a production-grade multi-stage build: deps, build (TypeScript), test and a slim runtime stage running as the node user with a HEALTHCHECK. Install a private package through a BuildKit secret, use a cache mount for npm, pin the base by digest, then build for linux/amd64 and linux/arm64. Report image size before and after.',
      'حوّل Dockerfile الخاص بـ Darb إلى بناء متعدد المراحل بمستوى الإنتاج: مراحل deps وbuild (TypeScript) وtest ومرحلة تشغيل slim تعمل بالمستخدم node مع HEALTHCHECK. ثبّت حزمة خاصة عبر سر BuildKit، واستخدم ربط ذاكرة مؤقتة لـ npm، وثبّت الأساس بالبصمة، ثم ابنِ لمنصتي linux/amd64 وlinux/arm64. اذكر حجم الصورة قبل وبعد.'),
    checklist: t(['At least three named stages and a --target test build that runs the tests', 'The runtime image contains no dev dependencies or TypeScript sources', 'USER node with COPY --chown; the app listens on a port above 1024', 'HEALTHCHECK works and docker ps shows (healthy)', 'The npm token is passed with --secret and is absent from docker history', 'The base image is pinned with @sha256 digest', 'docker buildx imagetools inspect shows amd64 and arm64'],
      ['ثلاث مراحل مسمّاة على الأقل وبناء --target test يشغّل الاختبارات', 'لا تحتوي صورة التشغيل اعتماديات تطوير أو مصادر TypeScript', 'USER node مع COPY --chown، ويستمع التطبيق على منفذ أعلى من 1024', 'يعمل HEALTHCHECK ويُظهر docker ps الحالة (healthy)', 'يُمرَّر رمز npm بـ --secret ولا يظهر في docker history', 'الصورة الأساسية مثبّتة ببصمة @sha256', 'يُظهر docker buildx imagetools inspect المنصتين amd64 وarm64']),
    xp: 50,
  },
};

/* ============================== dk7 ============================== */
const dk7 = {
  id: 'dk7', level: 'pro', icon: 'Workflow',
  title: t('Registries & CI', 'السجلات والتكامل المستمر'),
  desc: t('docker login, tag and push to Docker Hub and GitHub Container Registry, semantic and SHA tagging, private registries, building and pushing in GitHub Actions with docker/build-push-action and caching, scanning images with Docker Scout or Trivy, and SBOMs.',
    'الأوامر docker login وtag وpush إلى Docker Hub وGitHub Container Registry، والوسم الدلالي ووسم SHA، والسجلات الخاصة، والبناء والرفع في GitHub Actions باستخدام docker/build-push-action مع التخزين المؤقت، وفحص الصور بـ Docker Scout أو Trivy، وقوائم مكوّنات البرمجيات SBOM.'),
  lessons: [
    {
      id: 'dk7-1', minutes: 7, title: t('Pushing to Docker Hub and GHCR', 'الرفع إلى Docker Hub وGHCR'),
      points: {
        en: [
          'To push you need an account and a repository name you own: Docker Hub uses USERNAME/REPO (docker.io is implied); GHCR uses ghcr.io/OWNER/REPO.',
          'docker login authenticates the CLI; for Docker Hub use a personal access token instead of your password, and for GHCR a GitHub token with the write:packages scope.',
          'Pipe tokens through --password-stdin so they never appear in shell history or process lists: echo "$TOKEN" | docker login ghcr.io -u USER --password-stdin.',
          'Tag the local image with the full target name, then push: docker tag darb-api:1.4.0 ghcr.io/darb/api:1.4.0 && docker push ghcr.io/darb/api:1.4.0.',
          'Pushes are incremental: layers the registry already has (for example the node:24-slim base) are skipped, so later pushes only upload changed layers.',
          'Repository visibility matters: public images can be pulled by anyone; keep company images private, and note that a newly published GHCR package is private by default until you change its visibility.',
        ],
        ar: [
          'لكي ترفع تحتاج إلى حساب واسم مستودع تملكه: يستخدم Docker Hub الصيغة USERNAME/REPO (مع docker.io ضمنيًا)، ويستخدم GHCR الصيغة ghcr.io/OWNER/REPO.',
          'يوثّق docker login أداة CLI؛ ففي Docker Hub استخدم رمز وصول شخصيًا (personal access token) بدل كلمة المرور، وفي GHCR رمز GitHub بصلاحية write:packages.',
          'مرّر الرموز عبر --password-stdin حتى لا تظهر في سجل الصدفة أو قوائم العمليات: echo "$TOKEN" | docker login ghcr.io -u USER --password-stdin.',
          'سِم الصورة المحلية بالاسم الكامل للوجهة ثم ارفعها: docker tag darb-api:1.4.0 ghcr.io/darb/api:1.4.0 && docker push ghcr.io/darb/api:1.4.0.',
          'الرفع تزايدي: تُتخطى الطبقات الموجودة في السجل مسبقًا (مثل أساس node:24-slim)، فلا ترفع المرات اللاحقة إلا الطبقات التي تغيّرت.',
          'رؤية المستودع مهمة: يمكن لأي أحد سحب الصور العامة، فأبقِ صور الشركة خاصة، ولاحظ أن حزمة GHCR المنشورة حديثًا تكون خاصة افتراضيًا حتى تغيّر رؤيتها.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# GitHub Container Registry
echo "$GHCR_TOKEN" | docker login ghcr.io -u darb-bot --password-stdin
docker tag darb-api:1.4.0 ghcr.io/darb/api:1.4.0
docker push ghcr.io/darb/api:1.4.0

# Docker Hub (docker.io is the default registry)
docker login -u darbteam            # paste a personal access token when prompted
docker tag darb-api:1.4.0 darbteam/api:1.4.0
docker push darbteam/api:1.4.0` },
      sources: [DD('reference/cli/docker/login/', 'docker login'), { label: 'GitHub Docs — Working with the Container registry', url: 'https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry' }],
    },
    {
      id: 'dk7-2', minutes: 7, title: t('Tagging strategy and private registries', 'استراتيجية الوسم والسجلات الخاصة'),
      points: {
        en: [
          'Semantic version tags communicate intent: publish 1.4.2 and also move 1.4 and 1 to it, so users can choose how strictly to pin.',
          'Add an immutable tag per commit, such as sha-3f2a9c1, so every running container can be traced back to the exact source that built it.',
          'Deploy by version or SHA, never by latest or by branch names like main, which move constantly. For the strongest guarantee, deploy by digest (@sha256:…).',
          'Docker Hub limits anonymous and free-tier pulls, so CI servers should log in (or use a pull-through cache/mirror) to avoid hitting rate limits during deploys.',
          'Private options: cloud registries (Amazon ECR, Google Artifact Registry, Azure Container Registry), GHCR or Docker Hub private repos, Harbor or GitLab self-hosted, or the open-source registry:2 image for a simple local registry.',
          'Registries need retention policies: delete untagged images and old SHA tags automatically, but keep released versions for rollbacks.',
        ],
        ar: [
          'تنقل وسوم الإصدار الدلالي (semantic versioning) القصد بوضوح: انشر 1.4.2 وحرّك أيضًا 1.4 و1 إليه، ليختار المستخدمون مدى صرامة التثبيت.',
          'أضف وسمًا ثابتًا لكل commit مثل sha-3f2a9c1، لتتمكن من تتبع كل حاوية عاملة إلى المصدر الدقيق الذي بناها.',
          'انشر بالإصدار أو بـ SHA، ولا تنشر أبدًا بـ latest أو بأسماء الفروع مثل main التي تتحرك باستمرار. وللضمان الأقوى انشر بالبصمة (@sha256:…).',
          'يحدّ Docker Hub من عمليات السحب المجهولة وعمليات الخطة المجانية، لذا يجب أن تسجّل خوادم CI الدخول (أو تستخدم ذاكرة سحب وسيطة/مرآة) لتجنب حدود المعدل أثناء النشر.',
          'خيارات خاصة: السجلات السحابية (Amazon ECR وGoogle Artifact Registry وAzure Container Registry)، أو مستودعات GHCR أو Docker Hub الخاصة، أو Harbor أو GitLab المستضافين ذاتيًا، أو صورة registry:2 مفتوحة المصدر لسجل محلي بسيط.',
          'تحتاج السجلات إلى سياسات احتفاظ: احذف الصور غير الموسومة ووسوم SHA القديمة تلقائيًا، لكن احتفظ بالإصدارات المنشورة من أجل التراجع.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# one image, several tags
docker tag darb-api:build ghcr.io/darb/api:1.4.2
docker tag darb-api:build ghcr.io/darb/api:1.4
docker tag darb-api:build ghcr.io/darb/api:sha-3f2a9c1
docker push --all-tags ghcr.io/darb/api

# a throwaway local registry for experiments
docker run -d -p 127.0.0.1:5000:5000 --name registry registry:2
docker tag darb-api:build localhost:5000/darb/api:dev
docker push localhost:5000/darb/api:dev` },
      sources: [DD('docker-hub/usage/', 'Docker Hub usage and limits'), DD('reference/cli/docker/image/push/', 'docker image push')],
    },
    {
      id: 'dk7-3', minutes: 9, title: t('Build and push in GitHub Actions', 'البناء والرفع في GitHub Actions'),
      points: {
        en: [
          'Docker maintains official actions that compose a pipeline: docker/login-action, docker/setup-qemu-action, docker/setup-buildx-action, docker/metadata-action and docker/build-push-action.',
          'For GHCR you do not need a personal token in CI: grant the job permissions: packages: write and log in with the built-in GITHUB_TOKEN.',
          'docker/metadata-action generates tags and OCI labels from Git context: semver tags on v1.4.2 releases, sha-… for each commit, and branch or PR tags.',
          'build-push-action builds with BuildKit; set push: true only on main or tags so pull requests build and test without publishing.',
          'Layer caching makes CI fast: cache-from: type=gha and cache-to: type=gha,mode=max store BuildKit cache in the GitHub Actions cache service.',
          'Pin action versions (e.g. @v6) and review updates, because a CI pipeline with registry credentials is a high-value target for supply-chain attacks.',
        ],
        ar: [
          'يصون Docker إجراءات (actions) رسمية تتكوّن منها خطوط العمل: docker/login-action وdocker/setup-qemu-action وdocker/setup-buildx-action وdocker/metadata-action وdocker/build-push-action.',
          'لا تحتاج في CI إلى رمز شخصي لـ GHCR: امنح المهمة permissions: packages: write وسجّل الدخول بالرمز المدمج GITHUB_TOKEN.',
          'يولّد docker/metadata-action الوسوم وعلامات OCI من سياق Git: وسوم semver عند إصدارات v1.4.2، ووسم sha-… لكل commit، ووسوم الفروع وطلبات الدمج.',
          'يبني build-push-action بـ BuildKit؛ اضبط push: true فقط على main أو الوسوم، حتى تُبنى طلبات الدمج وتُختبر دون نشر.',
          'التخزين المؤقت للطبقات يجعل CI سريعًا: يخزّن cache-from: type=gha وcache-to: type=gha,mode=max ذاكرة BuildKit المؤقتة في خدمة ذاكرة GitHub Actions.',
          'ثبّت إصدارات الإجراءات (مثل @v6) وراجع تحديثاتها، لأن خط CI الذي يملك بيانات اعتماد السجل هدف ثمين لهجمات سلسلة التوريد.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# .github/workflows/docker.yml
name: docker
on:
  push:
    branches: [main]
    tags: ["v*.*.*"]
  pull_request:

jobs:
  image:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-qemu-action@v3
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        if: github.event_name != 'pull_request'
        with:
          registry: ghcr.io
          username: ${$}{{ github.actor }}
          password: ${$}{{ secrets.GITHUB_TOKEN }}
      - id: meta
        uses: docker/metadata-action@v5
        with:
          images: ghcr.io/${$}{{ github.repository }}
          tags: |
            type=semver,pattern={{version}}
            type=semver,pattern={{major}}.{{minor}}
            type=sha
            type=ref,event=branch
      - uses: docker/build-push-action@v6
        with:
          context: .
          platforms: linux/amd64,linux/arm64
          push: ${$}{{ github.event_name != 'pull_request' }}
          tags: ${$}{{ steps.meta.outputs.tags }}
          labels: ${$}{{ steps.meta.outputs.labels }}
          cache-from: type=gha
          cache-to: type=gha,mode=max` },
      sources: [DD('build/ci/github-actions/', 'GitHub Actions'), DD('build/ci/github-actions/cache/', 'Cache management with GitHub Actions')],
    },
    {
      id: 'dk7-4', minutes: 7, title: t('Scanning images: Docker Scout and Trivy', 'فحص الصور: Docker Scout وTrivy'),
      points: {
        en: [
          'Images inherit vulnerabilities (CVEs) from the base OS packages and from your language dependencies; scanning finds them before attackers do.',
          'Docker Scout is built into Docker Desktop and the CLI: docker scout quickview gives a summary, docker scout cves lists vulnerabilities and docker scout recommendations suggests better base images.',
          'Trivy is a popular open-source scanner from Aqua Security that scans images, filesystems, IaC and Kubernetes manifests: trivy image ghcr.io/darb/api:1.4.0.',
          'In CI, fail the build on serious findings: docker scout cves --exit-code --only-severity critical,high, or trivy image --exit-code 1 --severity CRITICAL,HIGH.',
          'Most findings are fixed by rebuilding on an updated base image, upgrading a dependency, or switching to a slimmer base — not by patching inside a running container.',
          'Treat scanning as continuous: an image that was clean last month can have new CVEs today, so rescan stored images on a schedule.',
        ],
        ar: [
          'ترث الصور الثغرات (CVEs) من حزم نظام التشغيل الأساسية ومن اعتماديات لغتك، والفحص يجدها قبل أن يجدها المهاجمون.',
          'Docker Scout مدمج في Docker Desktop وأداة CLI: يعطي docker scout quickview ملخصًا، ويسرد docker scout cves الثغرات، ويقترح docker scout recommendations صورًا أساسية أفضل.',
          'Trivy فاحص مفتوح المصدر شائع من Aqua Security يفحص الصور وأنظمة الملفات وملفات البنية التحتية كشيفرة (IaC) وملفات Kubernetes: trivy image ghcr.io/darb/api:1.4.0.',
          'في CI أفشل البناء عند النتائج الخطيرة: docker scout cves --exit-code --only-severity critical,high، أو trivy image --exit-code 1 --severity CRITICAL,HIGH.',
          'تُصلح معظم النتائج بإعادة البناء على صورة أساسية محدّثة، أو ترقية اعتمادية، أو التحويل إلى أساس أنحف، وليس بالترقيع داخل حاوية عاملة.',
          'تعامل مع الفحص كعملية مستمرة: صورة كانت نظيفة الشهر الماضي قد تحمل ثغرات جديدة اليوم، فأعد فحص الصور المخزنة دوريًا.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker scout quickview ghcr.io/darb/api:1.4.0
docker scout cves --only-severity critical,high ghcr.io/darb/api:1.4.0
docker scout recommendations ghcr.io/darb/api:1.4.0

# Trivy: non-zero exit code fails the CI job on serious issues
trivy image --exit-code 1 --severity CRITICAL,HIGH --ignore-unfixed ghcr.io/darb/api:1.4.0` },
      sources: [DD('scout/', 'Docker Scout'), { label: 'Trivy — GitHub repository', url: 'https://github.com/aquasecurity/trivy' }],
    },
    {
      id: 'dk7-5', minutes: 6, title: t('SBOMs and provenance', 'قوائم SBOM وبيانات المصدر (provenance)'),
      points: {
        en: [
          'An SBOM (Software Bill of Materials) is an inventory of every package and version inside an image — like the ingredients label on food.',
          'With an SBOM, when a new vulnerability is announced you can answer "which of our images contain this library?" in seconds instead of rebuilding everything to check.',
          'BuildKit can attach attestations to an image: docker buildx build --sbom=true --provenance=mode=max --push adds an SBOM and build provenance (how, where and from what source it was built).',
          'In build-push-action set sbom: true and provenance: mode=max. Common SBOM formats are SPDX and CycloneDX, and scanners like Scout and Trivy can read them.',
          'Provenance and image signing (for example with Sigstore cosign) let a deployment verify that an image really came from your CI pipeline — the basis of supply-chain security frameworks like SLSA.',
        ],
        ar: [
          'قائمة SBOM (قائمة مكوّنات البرمجيات) جرد لكل حزمة وإصدارها داخل الصورة، مثل ملصق المكونات على المنتجات الغذائية.',
          'مع SBOM، عند الإعلان عن ثغرة جديدة يمكنك الإجابة عن سؤال "أي صورنا تحتوي هذه المكتبة؟" خلال ثوانٍ بدل إعادة بناء كل شيء للتحقق.',
          'يستطيع BuildKit إرفاق شهادات (attestations) بالصورة: يضيف docker buildx build --sbom=true --provenance=mode=max --push قائمة SBOM وبيانات مصدر البناء (كيف وأين ومن أي مصدر بُنيت).',
          'في build-push-action اضبط sbom: true وprovenance: mode=max. ومن صيغ SBOM الشائعة SPDX وCycloneDX، ويمكن لفاحصات مثل Scout وTrivy قراءتها.',
          'تتيح بيانات المصدر وتوقيع الصور (مثلًا بأداة cosign من Sigstore) لعملية النشر التحقق من أن الصورة جاءت فعلًا من خط CI الخاص بك، وهذا أساس أطر أمان سلسلة التوريد مثل SLSA.',
        ],
      },
      code: { lang: 'bash', src: String.raw`docker buildx build \
  --sbom=true --provenance=mode=max \
  -t ghcr.io/darb/api:1.4.2 --push .

# read the attached SBOM back from the registry
docker buildx imagetools inspect ghcr.io/darb/api:1.4.2 --format '{{json .SBOM}}'
docker scout sbom ghcr.io/darb/api:1.4.2` },
      sources: [DD('build/metadata/attestations/sbom/', 'SBOM attestations'), DD('build/metadata/attestations/slsa-provenance/', 'Provenance attestations')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What is the safest way to log in to a registry from a CI script?', 'ما الطريقة الأكثر أمانًا لتسجيل الدخول إلى سجل من سكربت CI؟'),
      options: ['docker login -u bot -p $TOKEN', 'echo "$TOKEN" | docker login -u bot --password-stdin', 'Write the token into the Dockerfile', 'Store the password in compose.yaml'], answer: 1,
      why: t('--password-stdin keeps the token out of process lists and shell history.', 'يُبقي --password-stdin الرمز خارج قوائم العمليات وسجل الصدفة.') },
    { type: 'tf', q: t('For GHCR in GitHub Actions you can authenticate with the built-in GITHUB_TOKEN if the job has packages: write.', 'في GitHub Actions يمكنك التوثيق مع GHCR بالرمز المدمج GITHUB_TOKEN إذا كانت للمهمة صلاحية packages: write.'), answer: true,
      why: t('No personal token needed; grant the permission in the workflow.', 'لا حاجة لرمز شخصي، امنح الصلاحية في سير العمل.') },
    { type: 'mcq', q: t('Which tag best identifies the exact code a production container runs?', 'أي وسم يحدد بأفضل شكل الشيفرة الدقيقة التي تشغّلها حاوية الإنتاج؟'),
      options: ['latest', 'main', 'stable', 'sha-3f2a9c1'], answer: 3,
      why: t('A commit-SHA tag is unique and never moved to other code.', 'وسم بصمة الـ commit فريد ولا يُنقل أبدًا إلى شيفرة أخرى.') },
    { type: 'fill', q: t('Reuse BuildKit cache between GitHub Actions runs.', 'أعد استخدام ذاكرة BuildKit المؤقتة بين تشغيلات GitHub Actions.'),
      template: 'cache-from: type=___\ncache-to: type=gha,mode=max',
      options: ['gha', 'local', 'github', 'registry-only'], answer: 0,
      why: t('type=gha uses the GitHub Actions cache service.', 'يستخدم type=gha خدمة الذاكرة المؤقتة في GitHub Actions.') },
    { type: 'order', q: t('Order the steps of a Docker image job in GitHub Actions.', 'رتّب خطوات مهمة صورة Docker في GitHub Actions.'),
      items: ['actions/checkout', 'docker/setup-buildx-action', 'docker/login-action', 'docker/metadata-action', 'docker/build-push-action'],
      why: t('Get the code, prepare the builder, authenticate, compute tags, then build and push.', 'اجلب الشيفرة، وجهّز الباني، ووثّق، واحسب الوسوم، ثم ابنِ وارفع.') },
    { type: 'bug', q: t('Pull requests from forks are publishing images. Which line should change?', 'طلبات الدمج من النسخ المتفرعة تنشر صورًا. أي سطر يجب تغييره؟'),
      lines: ['- uses: docker/build-push-action@v6', '  with:', '    context: .', '    push: true', '    tags: ${{ steps.meta.outputs.tags }}'], answer: 3,
      why: t('Push only outside PRs: push: ${{ github.event_name != \'pull_request\' }}.', 'ارفع فقط خارج طلبات الدمج: push: ${{ github.event_name != \'pull_request\' }}.') },
    { type: 'mcq', q: t('What does an SBOM attached to an image give you?', 'ماذا تمنحك قائمة SBOM المرفقة بالصورة؟'),
      options: t(['A list of the packages and versions inside the image', 'A digital signature of the author', 'A smaller image size', 'Automatic CVE fixes'], ['قائمة بالحزم وإصداراتها داخل الصورة', 'توقيعًا رقميًا للمؤلف', 'حجم صورة أصغر', 'إصلاحات تلقائية للثغرات']), answer: 0,
      why: t('An SBOM is an inventory; scanners use it to match known CVEs.', 'قائمة SBOM جرد للمكونات، وتستخدمها الفاحصات لمطابقة الثغرات المعروفة.') },
    { type: 'tf', q: t('An image that passed a vulnerability scan never needs to be scanned again.', 'الصورة التي اجتازت فحص الثغرات لا تحتاج أبدًا إلى فحص جديد.'), answer: false,
      why: t('New CVEs are published constantly; rescan stored images on a schedule.', 'تُنشر ثغرات جديدة باستمرار، فأعد فحص الصور المخزنة دوريًا.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build the Darb CI pipeline: a GitHub Actions workflow that, on every pull request, builds the image and runs the test stage; on main pushes a multi-platform image to GHCR tagged with sha and branch; and on v*.*.* tags publishes semver tags with SBOM and provenance. Add a scan step (Docker Scout or Trivy) that fails on critical vulnerabilities, and document the tagging scheme in the README.',
      'ابنِ خط CI لـ Darb: سير عمل GitHub Actions يبني الصورة ويشغّل مرحلة الاختبار عند كل طلب دمج، ويرفع عند الدفع إلى main صورة متعددة المنصات إلى GHCR موسومة بـ sha واسم الفرع، وينشر عند وسوم v*.*.* وسوم semver مع SBOM وبيانات المصدر. أضف خطوة فحص (Docker Scout أو Trivy) تُفشل العمل عند الثغرات الحرجة، ووثّق نظام الوسم في README.'),
    checklist: t(['Login uses GITHUB_TOKEN with permissions: packages: write', 'Pull requests build and test but never push', 'metadata-action produces semver, sha and branch tags', 'BuildKit cache uses type=gha', 'Images include SBOM and provenance attestations', 'The scan step fails the job on CRITICAL findings', 'All actions are pinned to a major version or commit SHA'],
      ['يستخدم تسجيل الدخول GITHUB_TOKEN مع permissions: packages: write', 'تُبنى طلبات الدمج وتُختبر لكنها لا تُرفع أبدًا', 'يُنتج metadata-action وسوم semver وsha والفرع', 'تستخدم ذاكرة BuildKit المؤقتة type=gha', 'تتضمن الصور شهادات SBOM وبيانات المصدر', 'تُفشل خطوة الفحص المهمة عند نتائج CRITICAL', 'كل الإجراءات مثبّتة على إصدار رئيسي أو بصمة commit']),
    xp: 50,
  },
};

/* ============================== dk8 ============================== */
const dk8 = {
  id: 'dk8', level: 'pro', icon: 'ShieldCheck',
  title: t('Docker in Production & Security', 'Docker في الإنتاج والأمان'),
  desc: t('Restart policies, memory and CPU limits, logging drivers, handling secrets safely, rootless mode and Podman, read-only filesystems and dropped capabilities, reverse proxies, deploying a Compose app to a VPS, and knowing when to move to Kubernetes.',
    'سياسات إعادة التشغيل، وحدود الذاكرة والمعالج، ومشغّلات السجلات، والتعامل الآمن مع الأسرار، والوضع rootless وPodman، وأنظمة الملفات للقراءة فقط وإسقاط الصلاحيات (capabilities)، والوكلاء العكسيون، ونشر تطبيق Compose على خادم VPS، ومعرفة متى تنتقل إلى Kubernetes.'),
  lessons: [
    {
      id: 'dk8-1', minutes: 7, title: t('Restart policies and resource limits', 'سياسات إعادة التشغيل وحدود الموارد'),
      points: {
        en: [
          'Restart policies keep services alive: no (default), on-failure[:N] (only after a non-zero exit), always, and unless-stopped (like always, but respects a manual docker stop across daemon restarts).',
          'unless-stopped is a good default for long-running services on a single host; with restart policies and the Docker service enabled at boot, containers come back after a server reboot.',
          'Without limits one container can eat all the host\'s RAM. --memory 512m sets a hard cap: if the process exceeds it, the kernel OOM-kills it (exit code 137).',
          '--cpus 1.5 limits CPU time to one and a half cores; --pids-limit stops fork bombs. In Compose use mem_limit/cpus or deploy.resources.limits.',
          'Language runtimes size their heaps from available memory, so when memory is tight set an explicit heap limit below the container limit (NODE_OPTIONS=--max-old-space-size=384 for a 512M cap) to leave room for non-heap memory.',
          'Watch real usage with docker stats before choosing numbers, and leave headroom for the database, which benefits from memory for caching.',
        ],
        ar: [
          'تُبقي سياسات إعادة التشغيل الخدمات حية: no (الافتراضي)، وon-failure[:N] (فقط بعد خروج برمز غير صفري)، وalways، وunless-stopped (مثل always لكنها تحترم docker stop اليدوي عبر إعادة تشغيل الخادم الخلفي).',
          'تعد unless-stopped خيارًا افتراضيًا جيدًا للخدمات طويلة التشغيل على مضيف واحد؛ ومع سياسات إعادة التشغيل وتفعيل خدمة Docker عند الإقلاع تعود الحاويات بعد إعادة تشغيل الخادم.',
          'دون حدود يمكن لحاوية واحدة التهام كل ذاكرة المضيف. يضع --memory 512m سقفًا صارمًا: إذا تجاوزته العملية تقتلها النواة بقاتل OOM (رمز الخروج 137).',
          'يحدّ --cpus 1.5 زمن المعالج بنواة ونصف، ويوقف --pids-limit هجمات fork bomb. وفي Compose استخدم mem_limit/cpus أو deploy.resources.limits.',
          'تحدد بيئات تشغيل اللغات حجم الكومة (heap) من الذاكرة المتاحة، لذا عندما تكون الذاكرة محدودة اضبط حدًا صريحًا للكومة أقل من حد الحاوية (NODE_OPTIONS=--max-old-space-size=384 لسقف 512M) لتترك مساحة للذاكرة خارج الكومة.',
          'راقب الاستهلاك الفعلي بـ docker stats قبل اختيار الأرقام، واترك هامشًا لقاعدة البيانات التي تستفيد من الذاكرة للتخزين المؤقت.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`services:
  api:
    image: ghcr.io/darb/api:1.4.2
    restart: unless-stopped
    deploy:
      resources:
        limits:
          cpus: "1.0"
          memory: 512M
    environment:
      NODE_OPTIONS: --max-old-space-size=384
  db:
    image: postgres:17
    restart: unless-stopped
    deploy:
      resources:
        limits:
          memory: 1G` },
      sources: [DD('engine/containers/start-containers-automatically/', 'Start containers automatically'), DD('engine/containers/resource_constraints/', 'Resource constraints')],
    },
    {
      id: 'dk8-2', minutes: 6, title: t('Logging drivers', 'مشغّلات السجلات'),
      points: {
        en: [
          'Docker captures each container\'s stdout/stderr through a logging driver. The default json-file driver writes to disk on the host and is what docker logs reads.',
          'By default json-file does not rotate, so a chatty container can fill the disk over weeks. Set max-size and max-file per container or globally in /etc/docker/daemon.json.',
          'The local driver is more compact and rotates by default; other drivers ship logs elsewhere: journald, syslog, fluentd, gelf, awslogs, gcplogs.',
          'With remote drivers docker logs may not work unless dual logging is available, so many teams keep json-file/local and run a collector (Fluent Bit, Promtail/Alloy, Vector) that ships the files.',
          'Log structured JSON lines from the app (level, message, request id) so they are searchable once they reach Loki, Elasticsearch or a cloud log service.',
        ],
        ar: [
          'يلتقط Docker مخرجات stdout/stderr لكل حاوية عبر مشغّل سجلات (logging driver). والمشغّل الافتراضي json-file يكتب على قرص المضيف، وهو ما يقرؤه docker logs.',
          'افتراضيًا لا يدوّر json-file السجلات، فقد تملأ حاوية كثيرة الكلام القرص خلال أسابيع. اضبط max-size وmax-file لكل حاوية أو بشكل عام في /etc/docker/daemon.json.',
          'المشغّل local أكثر إحكامًا ويدوّر السجلات افتراضيًا، ومشغّلات أخرى ترسل السجلات إلى أماكن أخرى: journald وsyslog وfluentd وgelf وawslogs وgcplogs.',
          'مع المشغّلات البعيدة قد لا يعمل docker logs ما لم تتوفر ميزة التسجيل المزدوج، لذا تُبقي فرق كثيرة json-file/local وتشغّل جامعًا (Fluent Bit أو Promtail/Alloy أو Vector) يرسل الملفات.',
          'اكتب من التطبيق أسطر JSON منظمة (المستوى والرسالة ومعرّف الطلب) لتكون قابلة للبحث عندما تصل إلى Loki أو Elasticsearch أو خدمة سجلات سحابية.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# compose.yaml — rotate API logs: at most 3 files of 10 MB
services:
  api:
    image: ghcr.io/darb/api:1.4.2
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"

# or for every container, /etc/docker/daemon.json:
# { "log-driver": "local", "log-opts": { "max-size": "10m", "max-file": "3" } }` },
      sources: [DD('engine/logging/configure/', 'Configure logging drivers')],
    },
    {
      id: 'dk8-3', minutes: 7, title: t('Handling secrets', 'التعامل مع الأسرار'),
      points: {
        en: [
          'Never bake secrets into images: anything in a layer, ENV or ARG can be read by anyone who can pull the image, forever, including from old tags.',
          'Never commit secrets to Git either: keep .env files git-ignored, provide an .env.example with dummy values, and rotate any secret that was ever pushed.',
          'Environment variables are simple but leak easily — through docker inspect, crash dumps, child processes and logs that print the environment.',
          'Compose secrets mount files at /run/secrets/NAME inside the container. Apps (or images like postgres via POSTGRES_PASSWORD_FILE) read the file instead of an env var.',
          'In production, source secrets from a manager (Vault, AWS Secrets Manager, Doppler, 1Password) or your orchestrator — Kubernetes and OpenShift have Secret objects.',
          'Restrict the secret files on the host (chmod 600, owned by the deploy user) and give each service only the secrets it actually needs.',
        ],
        ar: [
          'لا تضع الأسرار داخل الصور أبدًا: أي شيء في طبقة أو ENV أو ARG يمكن أن يقرأه كل من يستطيع سحب الصورة، وإلى الأبد، بما في ذلك من الوسوم القديمة.',
          'ولا تحفظ الأسرار في Git أيضًا: أبقِ ملفات .env مستثناة من Git، ووفّر ملف .env.example بقيم وهمية، وغيّر أي سر سبق أن رُفع.',
          'متغيرات البيئة بسيطة لكنها تتسرب بسهولة: عبر docker inspect، وتفريغات الانهيار (crash dumps)، والعمليات الفرعية، والسجلات التي تطبع البيئة.',
          'تربط أسرار Compose ملفات على المسار /run/secrets/NAME داخل الحاوية، وتقرأ التطبيقات (أو صور مثل postgres عبر POSTGRES_PASSWORD_FILE) الملف بدل متغير البيئة.',
          'في الإنتاج اجلب الأسرار من مدير أسرار (Vault أو AWS Secrets Manager أو Doppler أو 1Password) أو من نظام التنسيق، ففي Kubernetes وOpenShift كائنات Secret.',
          'قيّد ملفات الأسرار في المضيف (chmod 600 ومملوكة لمستخدم النشر)، وامنح كل خدمة الأسرار التي تحتاجها فعلًا فقط.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`services:
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: darb
      POSTGRES_DB: darb
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    secrets: [db_password]

  api:
    image: ghcr.io/darb/api:1.4.2
    environment:
      DB_PASSWORD_FILE: /run/secrets/db_password   # the app reads this file
    secrets: [db_password, jwt_secret]

secrets:
  db_password:
    file: ./secrets/db_password.txt     # chmod 600, git-ignored
  jwt_secret:
    environment: JWT_SECRET             # taken from the deploy shell` },
      sources: [DD('compose/how-tos/use-secrets/', 'Secrets in Compose'), DD('build/building/secrets/', 'Build secrets')],
    },
    {
      id: 'dk8-4', minutes: 8, title: t('Hardening: read-only, capabilities, rootless and Podman', 'التحصين: القراءة فقط والصلاحيات وrootless وPodman'),
      points: {
        en: [
          'read_only: true (or --read-only) makes the container\'s root filesystem immutable, so an attacker cannot drop tools or modify code; add tmpfs for /tmp and volumes for real data.',
          'Linux capabilities split root\'s power into pieces. Drop them all with cap_drop: [ALL] and add back only what is needed, e.g. NET_BIND_SERVICE for ports below 1024.',
          'security_opt: ["no-new-privileges:true"] stops setuid binaries from gaining privileges; and never use --privileged or mount /var/run/docker.sock into app containers.',
          'Rootless mode runs the Docker daemon and containers as an ordinary user, so even a container escape lands as a non-root user on the host; install it with dockerd-rootless-setuptool.sh install.',
          'Podman is a daemonless, rootless-by-default engine from Red Hat with a Docker-compatible CLI (alias docker=podman mostly works). It runs the same OCI images and is the default on RHEL — useful for the RHCSA and OpenShift tracks.',
          'Combine layers of defence: non-root USER + read-only + dropped capabilities + resource limits + scanned, minimal images.',
        ],
        ar: [
          'يجعل read_only: true (أو --read-only) نظام الملفات الجذري للحاوية غير قابل للتعديل، فلا يستطيع المهاجم وضع أدوات أو تعديل الشيفرة؛ وأضف tmpfs للمجلد /tmp ووحدات تخزين للبيانات الحقيقية.',
          'تقسّم صلاحيات Linux (capabilities) قوة root إلى أجزاء. أسقطها كلها بـ cap_drop: [ALL] وأعد فقط ما تحتاجه، مثل NET_BIND_SERVICE للمنافذ الأقل من 1024.',
          'يمنع security_opt: ["no-new-privileges:true"] الملفات التنفيذية ذات setuid من رفع الصلاحيات؛ ولا تستخدم --privileged أبدًا ولا تربط /var/run/docker.sock داخل حاويات التطبيقات.',
          'يشغّل الوضع rootless الخادم الخلفي لـ Docker والحاويات بمستخدم عادي، فحتى الهروب من الحاوية ينتهي بمستخدم غير root على المضيف؛ وثبّته بالأمر dockerd-rootless-setuptool.sh install.',
          'Podman محرك حاويات من Red Hat دون خادم خلفي وrootless افتراضيًا، بأداة CLI متوافقة مع Docker (الاسم البديل alias docker=podman يعمل غالبًا). يشغّل صور OCI نفسها وهو الافتراضي في RHEL، وهذا مفيد لمساري RHCSA وOpenShift.',
          'اجمع طبقات الدفاع: مستخدم غير root + قراءة فقط + صلاحيات مُسقطة + حدود للموارد + صور مصغرة ومفحوصة.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`services:
  api:
    image: ghcr.io/darb/api:1.4.2
    user: "1000:1000"
    read_only: true
    tmpfs:
      - /tmp
    cap_drop: [ALL]
    security_opt:
      - no-new-privileges:true
    pids_limit: 200` },
      sources: [DD('engine/security/rootless/', 'Rootless mode'), DD('engine/security/', 'Docker Engine security')],
    },
    {
      id: 'dk8-5', minutes: 9, title: t('Reverse proxy and deploying Compose to a VPS', 'الوكيل العكسي ونشر Compose على خادم VPS'),
      points: {
        en: [
          'A reverse proxy (Caddy, Nginx, Traefik) is the only service exposed on ports 80/443: it terminates TLS, routes darb.iq to the API container, and adds compression and security headers.',
          'Caddy obtains and renews Let\'s Encrypt certificates automatically, so a three-line Caddyfile gives you HTTPS; the API and DB publish no host ports at all.',
          'On the VPS: install Docker Engine, create a non-root deploy user, open only 22/80/443 in the firewall, and put compose.yaml plus a git-ignored secrets folder in /opt/darb.',
          'Deploy by pulling pre-built images from your registry (never building on the server): docker compose pull && docker compose up -d. Compose recreates only services whose image or config changed.',
          'Roll back by setting the previous version tag (API_TAG=1.4.1) and running up -d again; back up the database volume (pg_dump) before migrations.',
          'Automate it: a CI job can SSH in and run the same commands, or you can point the CLI at the server with docker context create --docker "host=ssh://deploy@vps".',
        ],
        ar: [
          'الوكيل العكسي (Caddy أو Nginx أو Traefik) هو الخدمة الوحيدة المكشوفة على المنفذين 80/443: ينهي اتصال TLS، ويوجّه darb.iq إلى حاوية الواجهة، ويضيف الضغط وترويسات الأمان.',
          'يحصل Caddy على شهادات Let\'s Encrypt ويجددها تلقائيًا، فيمنحك ملف Caddyfile من ثلاثة أسطر اتصال HTTPS، ولا تنشر الواجهة ولا قاعدة البيانات أي منفذ في المضيف إطلاقًا.',
          'على الخادم VPS: ثبّت Docker Engine، وأنشئ مستخدم نشر غير root، وافتح فقط المنافذ 22/80/443 في الجدار الناري، وضع compose.yaml مع مجلد أسرار مستثنى من Git في /opt/darb.',
          'انشر بسحب صور جاهزة من سجلك (لا تبنِ على الخادم أبدًا): docker compose pull && docker compose up -d. ويعيد Compose إنشاء الخدمات التي تغيّرت صورتها أو إعداداتها فقط.',
          'تراجع بضبط وسم الإصدار السابق (API_TAG=1.4.1) وتشغيل up -d مرة أخرى، وانسخ وحدة تخزين قاعدة البيانات احتياطيًا (pg_dump) قبل عمليات الترحيل.',
          'أتمت العملية: يمكن لمهمة CI الدخول عبر SSH وتشغيل الأوامر نفسها، أو يمكنك توجيه أداة CLI إلى الخادم بالأمر docker context create --docker "host=ssh://deploy@vps".',
        ],
      },
      example: t('Darb in production: one 4 GB VPS in Baghdad runs caddy, api (two replicas behind Caddy), worker and db; a release is a new tag in GHCR plus docker compose pull && docker compose up -d.',
        'Darb في الإنتاج: خادم VPS واحد بذاكرة 4 GB في بغداد يشغّل caddy وapi (نسختين خلف Caddy) وworker وdb؛ والإصدار الجديد هو وسم جديد في GHCR ثم docker compose pull && docker compose up -d.'),
      code: { lang: 'yaml', src: String.raw`# /opt/darb/compose.yaml (production)
services:
  caddy:
    image: caddy:2
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
    depends_on: [api]

  api:
    image: ghcr.io/darb/api:${$}{API_TAG:?set API_TAG}
    restart: unless-stopped
    env_file: [./secrets/api.env]
    deploy:
      replicas: 2

  db:
    image: postgres:17
    restart: unless-stopped
    env_file: [./secrets/db.env]
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  caddy_data:
  pgdata:

# Caddyfile:
#   darb.iq {
#     reverse_proxy api:3000
#   }` },
      sources: [DD('compose/how-tos/production/', 'Use Compose in production'), { label: 'Caddy Docs — Reverse proxy quick-start', url: 'https://caddyserver.com/docs/quick-starts/reverse-proxy' }],
    },
    {
      id: 'dk8-6', minutes: 6, title: t('When to move to Kubernetes', 'متى تنتقل إلى Kubernetes'),
      points: {
        en: [
          'Docker + Compose on one well-run server is enough for many real products: simple to operate, cheap, and easy to reason about.',
          'Its limits appear when you need several machines: Compose does not schedule containers across hosts, survive a host failure, or roll out new versions gradually with automatic rollback.',
          'Signals it is time for Kubernetes: high availability requirements, traffic that needs autoscaling, many services and teams, or zero-downtime rolling deploys as a must.',
          'Kubernetes (and OpenShift, Red Hat\'s enterprise distribution) adds scheduling, self-healing, service discovery, rolling updates, ConfigMaps/Secrets and declarative YAML for everything.',
          'Everything you built here carries over: the same OCI images, registries, healthchecks (as probes), resource limits (requests/limits), and non-root, read-only hardening.',
          'Next in this DevOps path: the Kubernetes track, where you will deploy the same Darb images as Deployments and Services.',
        ],
        ar: [
          'يكفي Docker وCompose على خادم واحد مُدار جيدًا لكثير من المنتجات الحقيقية: بسيط التشغيل ورخيص وسهل الفهم.',
          'تظهر حدوده عندما تحتاج عدة أجهزة: لا يوزّع Compose الحاويات على مضيفين متعددين، ولا ينجو من تعطل المضيف، ولا ينشر الإصدارات الجديدة تدريجيًا مع تراجع تلقائي.',
          'علامات أن الوقت حان لـ Kubernetes: متطلبات إتاحة عالية، وحركة مرور تحتاج توسيعًا تلقائيًا، وخدمات وفرق كثيرة، أو ضرورة النشر المتدرج دون توقف.',
          'يضيف Kubernetes (وOpenShift، توزيعة Red Hat للمؤسسات) الجدولة والإصلاح الذاتي واكتشاف الخدمات والتحديثات المتدرجة وConfigMaps/Secrets وYAML تصريحيًا لكل شيء.',
          'كل ما بنيته هنا ينتقل معك: صور OCI نفسها، والسجلات، وفحوص الصحة (كـ probes)، وحدود الموارد (requests/limits)، والتحصين بمستخدم غير root ونظام ملفات للقراءة فقط.',
          'التالي في مسار DevOps هذا: مسار Kubernetes، حيث ستنشر صور Darb نفسها كـ Deployments وServices.',
        ],
      },
      sources: [{ label: 'Kubernetes Docs — Overview', url: 'https://kubernetes.io/docs/concepts/overview/' }, DD('get-started/docker-overview/', 'Docker overview')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which restart policy restarts a crashed service but respects a manual docker stop, even after the daemon restarts?', 'أي سياسة إعادة تشغيل تعيد تشغيل خدمة منهارة لكنها تحترم docker stop اليدوي حتى بعد إعادة تشغيل الخادم الخلفي؟'),
      options: ['no', 'always', 'unless-stopped', 'on-failure:0'], answer: 2,
      why: t('always would start a manually stopped container again when the daemon restarts; unless-stopped does not.', 'تعيد always تشغيل الحاوية المتوقفة يدويًا عند إعادة تشغيل الخادم الخلفي، أما unless-stopped فلا.') },
    { type: 'tf', q: t('With the default json-file logging driver, logs are rotated automatically.', 'مع مشغّل السجلات الافتراضي json-file تُدوَّر السجلات تلقائيًا.'), answer: false,
      why: t('json-file does not rotate unless you set max-size/max-file (the local driver does).', 'لا يدوّر json-file السجلات ما لم تضبط max-size/max-file (أما المشغّل local فيفعل).') },
    { type: 'mcq', q: t('Where do Compose secrets appear inside a container?', 'أين تظهر أسرار Compose داخل الحاوية؟'),
      options: t(['As files under /run/secrets/', 'As environment variables', 'In the image\'s history', 'In /etc/docker/daemon.json'], ['كملفات تحت /run/secrets/', 'كمتغيرات بيئة', 'في سجل الصورة', 'في /etc/docker/daemon.json']), answer: 0,
      why: t('Each secret is mounted as a file at /run/secrets/NAME.', 'يُربط كل سر كملف على المسار /run/secrets/NAME.') },
    { type: 'fill', q: t('Drop every Linux capability from the API container.', 'أسقط كل صلاحيات Linux من حاوية الواجهة.'),
      template: 'cap_drop: [___]',
      options: ['ALL', 'ROOT', 'NONE', '*'], answer: 0,
      why: t('cap_drop: [ALL] removes all capabilities; add back only what is needed with cap_add.', 'يزيل cap_drop: [ALL] كل الصلاحيات، وأعد فقط ما تحتاجه بـ cap_add.') },
    { type: 'order', q: t('Order a safe production release of Darb on the VPS.', 'رتّب إصدارًا آمنًا لـ Darb في الإنتاج على خادم VPS.'),
      items: t(['CI pushes ghcr.io/darb/api:1.4.2', 'Back up the database with pg_dump', 'Set API_TAG=1.4.2 on the server', 'docker compose pull', 'docker compose up -d', 'Check docker compose ps and logs'],
        ['يرفع CI الصورة ghcr.io/darb/api:1.4.2', 'انسخ قاعدة البيانات احتياطيًا بـ pg_dump', 'اضبط API_TAG=1.4.2 على الخادم', 'docker compose pull', 'docker compose up -d', 'افحص docker compose ps والسجلات']),
      why: t('Image first, backup before change, select the version, pull, apply, verify.', 'الصورة أولًا، ثم النسخ الاحتياطي قبل التغيير، ثم اختيار الإصدار، ثم السحب، ثم التطبيق، ثم التحقق.') },
    { type: 'bug', q: t('A production compose service. Which line is a serious security risk?', 'خدمة Compose في الإنتاج. أي سطر يمثل خطرًا أمنيًا جسيمًا؟'),
      lines: ['  api:', '    image: ghcr.io/darb/api:1.4.2', '    read_only: true', '    volumes:', '      - /var/run/docker.sock:/var/run/docker.sock'], answer: 4,
      why: t('Mounting the Docker socket gives the container root-level control of the host.', 'ربط مقبس Docker يمنح الحاوية تحكمًا بمستوى root في المضيف.') },
    { type: 'mcq', q: t('What does rootless mode change?', 'ماذا يغيّر الوضع rootless؟'),
      options: t(['Images no longer need a USER instruction', 'Containers cannot use networks', 'Images become smaller', 'The daemon and containers run as an unprivileged host user'], ['لم تعد الصور تحتاج تعليمة USER', 'لا تستطيع الحاويات استخدام الشبكات', 'تصبح الصور أصغر', 'يعمل الخادم الخلفي والحاويات بمستخدم غير مميز في المضيف']), answer: 3,
      why: t('Rootless mode limits the damage of a daemon or container escape.', 'يحدّ الوضع rootless من ضرر اختراق الخادم الخلفي أو الهروب من الحاوية.') },
    { type: 'tf', q: t('A container exceeding its --memory limit is killed and typically exits with code 137.', 'تُقتل الحاوية التي تتجاوز حد --memory وتخرج عادةً برمز 137.'), answer: true,
      why: t('The kernel OOM killer sends SIGKILL: 128 + 9 = 137.', 'يرسل قاتل OOM في النواة إشارة SIGKILL: 128 + 9 = 137.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: ship Darb to production. Containerize the full app (API, worker, PostgreSQL, Caddy) with multi-stage, non-root images and healthchecks; describe it in compose.yaml with healthy startup order, resource limits, log rotation, Compose secrets and hardening (read_only, cap_drop, no-new-privileges). Build, scan and push multi-platform images to GHCR from GitHub Actions, then deploy to a VPS behind HTTPS with docker compose pull && up -d, perform an upgrade and a rollback, and write a short runbook.',
      'المشروع الختامي: أطلق Darb في الإنتاج. حوّل التطبيق الكامل (الواجهة وworker وPostgreSQL وCaddy) إلى حاويات بصور متعددة المراحل وغير root ومع فحوص صحة؛ وصِفه في compose.yaml مع ترتيب إقلاع يعتمد على السلامة، وحدود للموارد، وتدوير للسجلات، وأسرار Compose، وتحصين (read_only وcap_drop وno-new-privileges). ابنِ الصور متعددة المنصات وافحصها وارفعها إلى GHCR من GitHub Actions، ثم انشرها على خادم VPS خلف HTTPS بـ docker compose pull && up -d، ونفّذ ترقية وتراجعًا، واكتب دليل تشغيل (runbook) قصيرًا.'),
    checklist: t(['Multi-stage Dockerfile; runtime runs as non-root with a HEALTHCHECK', 'compose.yaml uses service_healthy, restart: unless-stopped, limits and log rotation', 'No secrets in images or Git; Compose secrets or a git-ignored env folder on the server', 'API and DB publish no host ports; only Caddy exposes 80/443 with HTTPS', 'CI builds amd64+arm64, scans (fails on CRITICAL) and pushes semver + sha tags to GHCR', 'Deploy and rollback work by changing API_TAG and running docker compose up -d', 'The runbook covers backup (pg_dump), deploy, rollback and reading logs'],
      ['Dockerfile متعدد المراحل، ومرحلة التشغيل تعمل بمستخدم غير root مع HEALTHCHECK', 'يستخدم compose.yaml الشرط service_healthy وrestart: unless-stopped والحدود وتدوير السجلات', 'لا أسرار في الصور أو Git، بل أسرار Compose أو مجلد بيئة مستثنى من Git على الخادم', 'لا تنشر الواجهة ولا قاعدة البيانات أي منفذ في المضيف، وCaddy وحده يكشف 80/443 مع HTTPS', 'يبني CI للمنصتين amd64 وarm64 ويفحص (ويفشل عند CRITICAL) ويرفع وسوم semver وsha إلى GHCR', 'يعمل النشر والتراجع بتغيير API_TAG وتشغيل docker compose up -d', 'يغطي دليل التشغيل النسخ الاحتياطي (pg_dump) والنشر والتراجع وقراءة السجلات']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS5[u.id] || [] });

export const DOCKER = {
  id: 'docker',
  title: t('Docker', 'Docker'),
  subtitle: t('From your first container to secure, CI-built images running in production', 'من أول حاوية إلى صور آمنة مبنية عبر CI وتعمل في الإنتاج'),
  levels: LEVELS,
  units: [dk1, dk2, dk3, dk4, dk5, dk6, dk7, dk8].map(withVideos),
};

export default DOCKER;
