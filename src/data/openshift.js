// SkillForge — OpenShift path (beginner → pro)
// Red Hat OpenShift Container Platform 4.x for learners who finished the Kubernetes track:
// what OpenShift adds on top of Kubernetes, the oc CLI, S2I builds, Routes, security (SCC), CI/CD and operations.
import { VIDEOS5 } from './videos5.js';

const t = (en, ar) => ({ en, ar });
const OCP = (book, label) => ({ label: `OpenShift Docs — ${label}`, url: `https://docs.redhat.com/en/documentation/openshift_container_platform/4.16/html/${book}/index` });
const K8S = (path, label) => ({ label: `Kubernetes Docs — ${label}`, url: `https://kubernetes.io/docs/${path}` });
const TEKTON = (path, label) => ({ label: `Tekton Docs — ${label}`, url: `https://tekton.dev/docs/${path}` });
const ARGO = (path, label) => ({ label: `Argo CD Docs — ${label}`, url: `https://argo-cd.readthedocs.io/en/stable/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== op1 ============================== */
const op1 = {
  id: 'op1', level: 'beginner', icon: 'Cloud',
  title: t('What OpenShift Is', 'ما هو OpenShift'),
  desc: t('OpenShift as an enterprise Kubernetes distribution and what it adds, OCP vs OKD, editions and managed services (ROSA, ARO, OpenShift Dedicated), the architecture (control plane, workers, RHCOS, operators managing the platform) and how to get a cluster: Developer Sandbox or OpenShift Local.',
    'OpenShift كتوزيعة Kubernetes مؤسسية وما يضيفه، والفرق بين OCP وOKD، والإصدارات والخدمات المُدارة (ROSA وARO وOpenShift Dedicated)، والمعمارية (مستوى التحكم والعُقد العاملة وRHCOS والمشغّلات التي تدير المنصة)، وكيف تحصل على عنقود: Developer Sandbox أو OpenShift Local.'),
  lessons: [
    {
      id: 'op1-1', minutes: 7, title: t('Kubernetes, plus: what OpenShift adds', 'Kubernetes وأكثر: ماذا يضيف OpenShift'),
      points: {
        en: [
          'Red Hat OpenShift Container Platform (OCP) is a Kubernetes distribution: every Pod, Deployment, Service, ConfigMap and kubectl skill from the Kubernetes track still works unchanged.',
          'What it adds is an opinionated, integrated platform: a built-in container image registry, source-to-image builds (BuildConfig, S2I), Routes for exposing apps through a bundled HAProxy router, and a full web console.',
          'Security is stricter by default: Security Context Constraints (SCC) stop containers from running as root, and an OAuth server plugs the cluster into identity providers such as LDAP, GitHub or OpenID Connect.',
          'A Project is a Kubernetes namespace with extra metadata and a self-service request flow: developers run oc new-project and get a namespace with default roles and quotas applied.',
          'Day-2 operations are built in: monitoring (Prometheus, Alertmanager), cluster upgrades over the air, and OperatorHub for installing add-ons like OpenShift Pipelines (Tekton) and OpenShift GitOps (Argo CD).',
          'The trade-off: you get a supported, consistent platform across data centre and clouds, but it is heavier than plain Kubernetes and the full product requires a Red Hat subscription.',
        ],
        ar: [
          'Red Hat OpenShift Container Platform (OCP) توزيعة من Kubernetes: كل ما تعلمته في مسار Kubernetes من Pod وDeployment وService وConfigMap وأوامر kubectl يعمل كما هو دون تغيير.',
          'ما يضيفه هو منصة متكاملة ذات رأي واضح: سجل صور حاويات مدمج، وبناء الصور من الشيفرة المصدرية (BuildConfig وS2I)، وكائنات Route لإتاحة التطبيقات عبر موجّه HAProxy مرفق، وواجهة ويب كاملة.',
          'الأمان أشد افتراضيًا: تمنع قيود سياق الأمان (SCC) تشغيل الحاويات بصلاحية root، ويربط خادم OAuth العنقود بمزوّدي الهوية مثل LDAP وGitHub وOpenID Connect.',
          'الـ Project هو namespace في Kubernetes مع بيانات إضافية وآلية طلب ذاتية: ينفّذ المطوّر oc new-project فيحصل على namespace مع أدوار وحصص افتراضية مطبّقة.',
          'عمليات ما بعد التنصيب مدمجة: المراقبة (Prometheus وAlertmanager)، وترقية العنقود عبر الشبكة، وOperatorHub لتثبيت الإضافات مثل OpenShift Pipelines (Tekton) وOpenShift GitOps (Argo CD).',
          'المقايضة: تحصل على منصة مدعومة ومتسقة بين مركز البيانات والسحابات، لكنها أثقل من Kubernetes المجرّد والمنتج الكامل يتطلب اشتراك Red Hat.',
        ],
      },
      example: t('A Baghdad bank that must pass audits picks OpenShift so that every team gets the same secured cluster, the same registry and the same upgrade path, instead of assembling ingress, registry and auth pieces by hand.',
        'مصرف في بغداد يخضع للتدقيق يختار OpenShift لكي يحصل كل فريق على العنقود المؤمَّن نفسه والسجل نفسه ومسار الترقية نفسه، بدل تجميع مكوّنات الـ ingress والسجل والمصادقة يدويًا.'),
      code: { lang: 'bash', src: String.raw`# Kubernetes objects work as-is on OpenShift
oc create deployment web --image=registry.access.redhat.com/ubi9/httpd-24
oc get deployment,pod

# ...and OpenShift adds its own resource types
oc api-resources --api-group=route.openshift.io     # Route
oc api-resources --api-group=build.openshift.io     # BuildConfig, Build
oc api-resources --api-group=image.openshift.io     # ImageStream` },
      sources: [OCP('architecture', 'Architecture'), { label: 'Red Hat — What is OpenShift?', url: 'https://www.redhat.com/en/technologies/cloud-computing/openshift' }],
    },
    {
      id: 'op1-2', minutes: 7, title: t('OCP vs OKD, editions and managed services', 'OCP مقابل OKD والإصدارات والخدمات المُدارة'),
      points: {
        en: [
          'OKD is the free, community distribution of OpenShift built from the same upstream projects; it has no Red Hat support and moves faster. Historically it ran on Fedora CoreOS and has since moved to CentOS Stream CoreOS.',
          'OpenShift Container Platform (OCP) is the supported product you install yourself (bare metal, VMware, OpenStack or public cloud); it is versioned 4.x and runs on Red Hat Enterprise Linux CoreOS (RHCOS).',
          'Red Hat sells tiers on top of the same core: OpenShift Kubernetes Engine (the base platform), OpenShift Container Platform (adds developer and ops tooling) and OpenShift Platform Plus (adds multicluster management, security and registry products).',
          'Managed services let a cloud and Red Hat run the control plane for you: Red Hat OpenShift Service on AWS (ROSA), Azure Red Hat OpenShift (ARO), and OpenShift Dedicated; billing and support are shared with the cloud provider.',
          'For learning you can use the free Developer Sandbox (a hosted project for a limited time) or OpenShift Local on your laptop; skills transfer because the APIs and oc CLI are the same everywhere.',
        ],
        ar: [
          'OKD هي التوزيعة المجتمعية المجانية من OpenShift ومبنية من المشاريع المصدرية نفسها، بلا دعم من Red Hat وتتحرك أسرع. كانت تعمل تاريخيًا على Fedora CoreOS ثم انتقلت إلى CentOS Stream CoreOS.',
          'OpenShift Container Platform (OCP) هو المنتج المدعوم الذي تنصّبه بنفسك (خوادم فعلية أو VMware أو OpenStack أو سحابة عامة)، وإصداراته 4.x ويعمل على Red Hat Enterprise Linux CoreOS (RHCOS).',
          'تبيع Red Hat مستويات فوق النواة نفسها: OpenShift Kubernetes Engine (المنصة الأساسية)، وOpenShift Container Platform (يضيف أدوات المطوّرين والتشغيل)، وOpenShift Platform Plus (يضيف إدارة العناقيد المتعددة ومنتجات الأمان والسجل).',
          'تتيح الخدمات المُدارة أن تدير السحابة وRed Hat مستوى التحكم نيابة عنك: Red Hat OpenShift Service on AWS (ROSA) وAzure Red Hat OpenShift (ARO) وOpenShift Dedicated، والفوترة والدعم مشتركان مع مزوّد السحابة.',
          'للتعلّم يمكنك استخدام Developer Sandbox المجاني (مشروع مستضاف لمدة محدودة) أو OpenShift Local على حاسوبك، والمهارات تنتقل لأن الواجهات البرمجية وأداة oc هي نفسها في كل مكان.',
        ],
      },
      example: t('A startup in Erbil prototypes on OKD in its own lab, then moves production to ROSA so it does not have to staff a 24/7 platform team.',
        'شركة ناشئة في أربيل تبني نموذجها الأولي على OKD في مختبرها، ثم تنقل الإنتاج إلى ROSA كي لا تحتاج إلى فريق منصة يعمل على مدار الساعة.'),
      sources: [{ label: 'OKD — The Community Distribution of Kubernetes', url: 'https://www.okd.io/' }, { label: 'AWS — Red Hat OpenShift Service on AWS (ROSA)', url: 'https://aws.amazon.com/rosa/' }],
    },
    {
      id: 'op1-3', minutes: 8, title: t('Architecture: control plane, workers and RHCOS', 'المعمارية: مستوى التحكم والعُقد العاملة وRHCOS'),
      points: {
        en: [
          'A standard cluster has three control plane nodes running etcd, kube-apiserver, the scheduler and controller managers, plus OpenShift-specific API servers and the OAuth server; three gives etcd a quorum.',
          'Compute (worker) nodes run your applications; many clusters also label a few workers as infrastructure nodes to host the router, registry and monitoring so they do not compete with apps.',
          'Control plane nodes must run Red Hat Enterprise Linux CoreOS (RHCOS): an immutable, container-optimised OS with CRI-O as the container runtime and kubelet preconfigured.',
          'You do not SSH in and edit RHCOS by hand: it is configured through Ignition at first boot and afterwards through MachineConfig objects, applied node by node by the Machine Config Operator.',
          'On installer-provisioned infrastructure (IPI) the installer creates machines for you and the Machine API keeps them as MachineSets; on user-provisioned infrastructure (UPI) you create the machines yourself.',
          'Compact three-node clusters (masters schedulable for workloads) and single-node OpenShift (SNO) exist for edge sites and small labs.',
        ],
        ar: [
          'يتكوّن العنقود القياسي من ثلاث عُقد لمستوى التحكم تشغّل etcd وkube-apiserver والمجدول ومديري المتحكمات، إضافة إلى خوادم API خاصة بـ OpenShift وخادم OAuth، والعدد ثلاثة يمنح etcd نصابًا (quorum).',
          'العُقد الحسابية (العاملة) تشغّل تطبيقاتك، وكثير من العناقيد يوسم بعض العُقد العاملة كعُقد بنية تحتية (infra) لاستضافة الموجّه والسجل والمراقبة حتى لا تنافس التطبيقات.',
          'يجب أن تعمل عُقد مستوى التحكم على Red Hat Enterprise Linux CoreOS (RHCOS): نظام غير قابل للتعديل ومحسَّن للحاويات، يستخدم CRI-O كبيئة تشغيل حاويات ومعه kubelet مُعدّ مسبقًا.',
          'لا تدخل بـ SSH لتعدّل RHCOS يدويًا: يُعدّ عبر Ignition عند الإقلاع الأول، ثم عبر كائنات MachineConfig التي يطبّقها Machine Config Operator عقدةً بعد عقدة.',
          'في البنية التي يجهّزها المثبّت (IPI) ينشئ المثبّت الأجهزة بنفسه وتحافظ عليها Machine API على شكل MachineSets، أما في البنية التي يجهّزها المستخدم (UPI) فتنشئ الأجهزة بنفسك.',
          'توجد عناقيد مضغوطة من ثلاث عُقد (عُقد التحكم تقبل تشغيل التطبيقات) وOpenShift أحادي العقدة (SNO) للمواقع الطرفية والمختبرات الصغيرة.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc get nodes                      # roles: control-plane,master / worker
oc get nodes -l node-role.kubernetes.io/worker
oc get machinesets -n openshift-machine-api   # IPI clusters
oc get machineconfigpools          # master and worker pools (MCO)
oc debug node/worker-0 -- chroot /host cat /etc/os-release   # shows RHCOS` },
      sources: [OCP('architecture', 'Architecture'), OCP('machine_management', 'Machine management')],
    },
    {
      id: 'op1-4', minutes: 7, title: t('Operators run the platform itself', 'المشغّلات (Operators) تدير المنصة نفسها'),
      points: {
        en: [
          'An Operator is a controller plus custom resources that encode how to install, configure and heal a piece of software; OpenShift 4 is built almost entirely out of them.',
          'The Cluster Version Operator (CVO) is at the top: it reads the ClusterVersion resource and makes sure every platform component matches the release payload for that version.',
          'Each platform component is a cluster operator (authentication, ingress, image-registry, monitoring, dns, network and more) reporting Available, Progressing and Degraded conditions.',
          'You change platform behaviour by editing configuration resources (for example the cluster OAuth or the default IngressController), not by editing the operator\'s Deployments, which it would revert.',
          'Add-on operators (Pipelines, GitOps, logging, databases) come from OperatorHub and are managed by Operator Lifecycle Manager (OLM), covered in the last unit.',
        ],
        ar: [
          'الـ Operator هو متحكم مع موارد مخصصة يرمّز طريقة تثبيت برنامج ما وإعداده ومعالجة أعطاله، وOpenShift 4 مبني بالكامل تقريبًا منها.',
          'في القمة يقف Cluster Version Operator (CVO): يقرأ مورد ClusterVersion ويتأكد أن كل مكوّن في المنصة يطابق حزمة الإصدار لتلك النسخة.',
          'كل مكوّن في المنصة هو cluster operator (authentication وingress وimage-registry وmonitoring وdns وnetwork وغيرها) يبلّغ عن حالاته Available وProgressing وDegraded.',
          'تغيّر سلوك المنصة بتعديل موارد الإعداد (مثل مورد OAuth الخاص بالعنقود أو الـ IngressController الافتراضي)، لا بتعديل Deployments التابعة للمشغّل، لأنه سيعيدها إلى حالتها.',
          'المشغّلات الإضافية (Pipelines وGitOps والسجلات وقواعد البيانات) تأتي من OperatorHub ويديرها Operator Lifecycle Manager (OLM)، وسنغطيها في الوحدة الأخيرة.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc get clusterversion            # current version and update status
oc get clusteroperators          # short name: oc get co
#  NAME            VERSION  AVAILABLE  PROGRESSING  DEGRADED
#  authentication  4.16.x   True       False        False
oc describe co ingress           # read the conditions when something is Degraded` },
      sources: [OCP('architecture', 'Architecture — Operators'), OCP('operators', 'Operators')],
    },
    {
      id: 'op1-5', minutes: 8, title: t('Getting a cluster: Developer Sandbox and OpenShift Local', 'الحصول على عنقود: Developer Sandbox وOpenShift Local'),
      points: {
        en: [
          'Developer Sandbox is a free hosted OpenShift environment from Red Hat: sign in with a Red Hat account and you get one or more projects with quotas for a limited period that you can renew; there is no cluster-admin access.',
          'OpenShift Local (formerly CodeReady Containers, CLI command crc) runs a single-node OpenShift cluster in a virtual machine on Linux, macOS or Windows; it needs several CPU cores, roughly 10 GB of RAM or more, and the pull secret from console.redhat.com.',
          'crc setup prepares the host (hypervisor, networking), crc start boots the VM and prints the console URL plus the developer and kubeadmin credentials.',
          'OpenShift Local gives you cluster-admin as kubeadmin, so it is the place to practise SCCs, operators and identity providers; the Sandbox is ideal for developer-side tasks like builds, Routes and pipelines.',
          'Both expose the same oc CLI and console, so everything in this track runs on either one, except admin-only steps which need OpenShift Local or a real cluster.',
        ],
        ar: [
          'Developer Sandbox بيئة OpenShift مستضافة ومجانية من Red Hat: سجّل الدخول بحساب Red Hat فتحصل على مشروع أو أكثر بحصص محددة لمدة محدودة يمكنك تجديدها، ولا توجد صلاحية cluster-admin.',
          'OpenShift Local (سابقًا CodeReady Containers وأمرها crc) يشغّل عنقود OpenShift أحادي العقدة داخل آلة افتراضية على Linux أو macOS أو Windows، ويحتاج عدة أنوية معالج وحوالي 10 GB من الذاكرة أو أكثر و pull secret من console.redhat.com.',
          'الأمر crc setup يهيّئ الجهاز (المحاكي الافتراضي والشبكة)، والأمر crc start يُقلع الآلة الافتراضية ويطبع رابط الواجهة وبيانات دخول المستخدمَين developer وkubeadmin.',
          'يمنحك OpenShift Local صلاحية cluster-admin عبر kubeadmin، لذا فهو مكان التدرّب على SCC والمشغّلات ومزوّدي الهوية، أما Sandbox فمثالي لمهام المطوّر مثل البناء وRoutes والـ pipelines.',
          'كلاهما يوفّر أداة oc والواجهة نفسها، لذا يعمل كل ما في هذا المسار على أيٍّ منهما، باستثناء خطوات المسؤول التي تحتاج OpenShift Local أو عنقودًا حقيقيًا.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# OpenShift Local on your laptop
crc setup
crc start                       # paste the pull secret from console.redhat.com
eval $(crc oc-env)              # put the bundled oc on your PATH
crc console --credentials       # prints developer / kubeadmin logins
oc login -u developer https://api.crc.testing:6443` },
      sources: [{ label: 'Red Hat Developer — Developer Sandbox', url: 'https://developers.redhat.com/developer-sandbox' }, { label: 'Red Hat Developer — OpenShift Local', url: 'https://developers.redhat.com/products/openshift-local/overview' }],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which statement best describes OpenShift Container Platform?', 'أي عبارة تصف OpenShift Container Platform بأفضل شكل؟'),
      options: t(['A replacement for Kubernetes with its own incompatible API', 'A Kubernetes distribution that adds builds, Routes, a registry, stricter security and a console', 'A Linux distribution for desktops', 'A managed database service'],
        ['بديل لـ Kubernetes بواجهة برمجية خاصة غير متوافقة', 'توزيعة Kubernetes تضيف البناء وRoutes والسجل وأمانًا أشد وواجهة ويب', 'توزيعة Linux لأجهزة سطح المكتب', 'خدمة قواعد بيانات مُدارة']), answer: 1,
      why: t('OpenShift is certified Kubernetes plus integrated extras; standard Kubernetes objects work unchanged.', 'OpenShift هو Kubernetes معتمد مع إضافات متكاملة، والكائنات القياسية تعمل دون تغيير.') },
    { type: 'tf', q: t('OKD is the community distribution of OpenShift and comes without Red Hat support.', 'OKD هي التوزيعة المجتمعية من OpenShift وتأتي دون دعم من Red Hat.'), answer: true,
      why: t('OKD is free and community-supported; OCP is the supported product.', 'OKD مجانية ومدعومة من المجتمع، أما OCP فهو المنتج المدعوم.') },
    { type: 'mcq', q: t('Which operator makes sure every platform component matches the installed release?', 'أي مشغّل يتأكد من أن كل مكوّن في المنصة يطابق الإصدار المثبّت؟'),
      options: t(['Machine Config Operator', 'Ingress Operator', 'Operator Lifecycle Manager', 'Cluster Version Operator'],
        ['Machine Config Operator', 'Ingress Operator', 'Operator Lifecycle Manager', 'Cluster Version Operator']), answer: 3,
      why: t('The CVO reconciles the cluster against the release payload named in ClusterVersion.', 'يوائم CVO العنقود مع حزمة الإصدار المذكورة في ClusterVersion.') },
    { type: 'fill', q: t('List the health of every platform operator.', 'اعرض حالة كل مشغّل من مشغّلات المنصة.'),
      template: 'oc get ___', options: ['clusteroperators', 'pods', 'operatorhub', 'projects'], answer: 0,
      why: t('oc get clusteroperators (short: co) shows Available/Progressing/Degraded for each component.', 'يعرض oc get clusteroperators (اختصارًا co) حالات Available/Progressing/Degraded لكل مكوّن.') },
    { type: 'mcq', q: t('Which managed offering runs OpenShift on Microsoft Azure?', 'أي خدمة مُدارة تشغّل OpenShift على Microsoft Azure؟'),
      options: t(['ROSA', 'ARO', 'OKD', 'OpenShift Local'], ['ROSA', 'ARO', 'OKD', 'OpenShift Local']), answer: 1,
      why: t('ARO is Azure Red Hat OpenShift; ROSA is the AWS service.', 'ARO هي Azure Red Hat OpenShift، أما ROSA فهي خدمة AWS.') },
    { type: 'order', q: t('Order the steps to start OpenShift Local for the first time.', 'رتّب خطوات تشغيل OpenShift Local لأول مرة.'),
      items: ['crc setup', 'crc start', 'eval $(crc oc-env)', 'oc login -u developer https://api.crc.testing:6443'],
      why: t('Prepare the host, boot the VM, put oc on PATH, then log in.', 'هيّئ الجهاز، ثم أقلع الآلة الافتراضية، ثم أضف oc إلى PATH، ثم سجّل الدخول.') },
    { type: 'bug', q: t('Which line fails?', 'أي سطر يفشل؟'),
      lines: ['crc start', 'eval $(crc oc-env)', 'kubectl login -u developer https://api.crc.testing:6443', 'oc whoami'], answer: 2,
      why: t('kubectl has no login command; OpenShift\'s OAuth login is done with oc login.', 'لا يملك kubectl أمر login، وتسجيل الدخول عبر OAuth في OpenShift يتم بـ oc login.') },
    { type: 'tf', q: t('On RHCOS nodes you normally SSH in and edit configuration files by hand.', 'على عُقد RHCOS تدخل عادةً بـ SSH وتعدّل ملفات الإعداد يدويًا.'), answer: false,
      why: t('RHCOS is managed declaratively with MachineConfig objects applied by the Machine Config Operator.', 'تُدار RHCOS تصريحيًا بكائنات MachineConfig يطبّقها Machine Config Operator.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Get your own OpenShift: create a Developer Sandbox account (or install OpenShift Local), log in with oc, and write a short "cluster report" text file for a Basra logistics team: the OpenShift version, your username, your project(s), the nodes you can see (or why you cannot), and the API groups that exist on OpenShift but not on plain Kubernetes.',
      'احصل على OpenShift خاص بك: أنشئ حساب Developer Sandbox (أو ثبّت OpenShift Local)، وسجّل الدخول بـ oc، واكتب ملفًا نصيًا قصيرًا "تقرير العنقود" لفريق لوجستيات في البصرة: نسخة OpenShift واسم مستخدمك ومشاريعك والعُقد التي تراها (أو سبب عدم رؤيتها) ومجموعات API الموجودة في OpenShift وليست في Kubernetes المجرّد.'),
    checklist: t(['oc whoami and oc whoami --show-console output are included', 'The OpenShift version comes from oc version or oc get clusterversion', 'oc projects output lists your project(s)', 'You explain why oc get nodes is forbidden on the Sandbox (no cluster-admin)', 'At least three OpenShift API groups are listed (route, build, image)', 'The report says whether you used OCP, OKD or a managed service'],
      ['يتضمن التقرير مخرجات oc whoami وoc whoami --show-console', 'تأتي نسخة OpenShift من oc version أو oc get clusterversion', 'تظهر مخرجات oc projects مشاريعك', 'تشرح لماذا يُرفض oc get nodes على Sandbox (لا توجد صلاحية cluster-admin)', 'تُذكر ثلاث مجموعات API خاصة بـ OpenShift على الأقل (route وbuild وimage)', 'يوضح التقرير هل استخدمت OCP أو OKD أو خدمة مُدارة']),
    xp: 50,
  },
};

/* ============================== op2 ============================== */
const op2 = {
  id: 'op2', level: 'beginner', icon: 'Terminal',
  title: t('The oc CLI & Web Console', 'أداة oc وواجهة الويب'),
  desc: t('Logging in with oc, projects, how oc relates to kubectl, the web console and its developer views (topology), and the everyday inspection commands: get, describe, logs, rsh, debug and explain.',
    'تسجيل الدخول بـ oc، والمشاريع، وعلاقة oc بـ kubectl، وواجهة الويب وعروضها للمطوّر (Topology)، وأوامر الفحص اليومية: get وdescribe وlogs وrsh وdebug وexplain.'),
  lessons: [
    {
      id: 'op2-1', minutes: 7, title: t('oc login, whoami and projects', 'oc login وwhoami والمشاريع'),
      points: {
        en: [
          'oc login authenticates against the cluster OAuth server: with a username and password (oc login -u alice https://api.cluster.example.com:6443) or with a token copied from the console menu "Copy login command".',
          'The login is saved in ~/.kube/config as a context, so oc and kubectl both use it; oc logout revokes the token and removes it.',
          'oc whoami prints your user, oc whoami -t prints the current token, and oc whoami --show-console prints the web console URL.',
          'oc new-project shop-dev creates a project (namespace) and switches to it; oc project shop-dev switches, oc project with no argument shows the current one and oc projects lists all you can access.',
          'oc status gives a quick human summary of the current project: services, deployments, builds and warnings such as missing probes.',
          'Newly created projects get default role bindings and any quota or limit range defined by the cluster\'s project request template.',
        ],
        ar: [
          'يصادق oc login مع خادم OAuth في العنقود: إما باسم مستخدم وكلمة مرور (oc login -u alice https://api.cluster.example.com:6443) أو برمز (token) منسوخ من قائمة الواجهة "Copy login command".',
          'يُحفظ تسجيل الدخول في ~/.kube/config كسياق (context)، لذا تستخدمه oc وkubectl معًا، والأمر oc logout يُلغي الرمز ويحذفه.',
          'يطبع oc whoami اسم مستخدمك، ويطبع oc whoami -t الرمز الحالي، ويطبع oc whoami --show-console رابط واجهة الويب.',
          'ينشئ oc new-project shop-dev مشروعًا (namespace) وينتقل إليه، وينقلك oc project shop-dev إليه، ويعرض oc project دون وسيط المشروع الحالي، ويسرد oc projects كل المشاريع المتاحة لك.',
          'يعطي oc status ملخصًا سريعًا مقروءًا للمشروع الحالي: الخدمات والنشرات وعمليات البناء والتحذيرات مثل غياب الـ probes.',
          'تحصل المشاريع الجديدة على ربط أدوار افتراضي وعلى أي حصة أو حدود موارد معرَّفة في قالب طلب المشاريع (project request template) الخاص بالعنقود.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc login --token=sha256~XXXX --server=https://api.sandbox.example.com:6443
oc whoami                 # alice
oc whoami --show-console  # https://console-openshift-console.apps...
oc new-project shop-dev --display-name="Shop (dev)"
oc projects               # * marks the current project
oc status` },
      sources: [OCP('cli_tools', 'Getting started with the OpenShift CLI')],
    },
    {
      id: 'op2-2', minutes: 6, title: t('oc vs kubectl', 'oc مقابل kubectl'),
      points: {
        en: [
          'oc is built on the same code as kubectl, so every kubectl command works with oc: oc get pods, oc apply -f, oc scale, oc rollout status and so on.',
          'oc adds OpenShift-specific commands: login, new-project, new-app, new-build, start-build, expose, rsh, set (env, volume, triggers), process, adm (cluster administration) and more.',
          'kubectl also works against OpenShift, including on OpenShift resources (kubectl get routes), because they are normal API resources; only the extra workflow commands are missing.',
          'A Project and a Namespace are the same object for kubectl; the difference is that regular users create projects through oc new-project (a ProjectRequest) instead of creating namespaces directly.',
          'Keep oc and the cluster close in version; download oc from the console help menu (?) > Command Line Tools to get a matching build.',
        ],
        ar: [
          'أداة oc مبنية على شيفرة kubectl نفسها، لذا يعمل كل أمر kubectl مع oc: oc get pods وoc apply -f وoc scale وoc rollout status وغيرها.',
          'تضيف oc أوامر خاصة بـ OpenShift: login وnew-project وnew-app وnew-build وstart-build وexpose وrsh وset (env وvolume وtriggers) وprocess وadm (إدارة العنقود) وغيرها.',
          'يعمل kubectl أيضًا مع OpenShift، حتى على موارده (kubectl get routes)، لأنها موارد API عادية، وكل ما ينقصه هو أوامر سير العمل الإضافية.',
          'الـ Project والـ Namespace هما الكائن نفسه بالنسبة لـ kubectl، والفرق أن المستخدمين العاديين ينشئون المشاريع عبر oc new-project (أي ProjectRequest) بدل إنشاء namespaces مباشرة.',
          'اجعل نسخة oc قريبة من نسخة العنقود، ونزّل oc من قائمة المساعدة (?) في الواجهة > Command Line Tools لتحصل على نسخة مطابقة.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# identical
kubectl get pods -n shop-dev
oc get pods -n shop-dev

# OpenShift resources are plain API objects for kubectl too
kubectl get routes,imagestreams,buildconfigs

# only oc has the workflow helpers
oc new-app --image=quay.io/example/web:1.0
oc expose service/web` },
      sources: [OCP('cli_tools', 'Usage of oc and kubectl commands')],
    },
    {
      id: 'op2-3', minutes: 7, title: t('The web console and the Topology view', 'واجهة الويب وعرض Topology'),
      points: {
        en: [
          'The console is a full UI for the cluster; its URL is usually https://console-openshift-console.apps.<cluster-domain>, printed by oc whoami --show-console.',
          'Older 4.x consoles had two perspectives you switched between: Administrator (nodes, operators, cluster settings, all resources) and Developer (add, topology, builds, pipelines). Newer releases fold the developer pages into a single navigation, so the switcher may be hidden or turned off by your admin.',
          'Topology draws the current project as a graph: each workload is a node with a status ring (running, pending, failed), a build badge, and a link icon that opens its Route.',
          'The +Add page creates apps from a Git repository, a container image, a Dockerfile, a Helm chart or a YAML file; it generates the same objects that oc new-app would.',
          'Every resource page has a YAML tab, so you can learn the object shape in the console and then commit the same YAML to Git.',
        ],
        ar: [
          'الواجهة هي واجهة مستخدم كاملة للعنقود، ورابطها غالبًا https://console-openshift-console.apps.<cluster-domain>، ويطبعه oc whoami --show-console.',
          'كانت واجهات 4.x الأقدم تملك منظورين تتنقل بينهما: Administrator (العُقد والمشغّلات وإعدادات العنقود وكل الموارد) وDeveloper (الإضافة وTopology والبناء والـ pipelines). أما الإصدارات الأحدث فتدمج صفحات المطوّر في تنقّل واحد، لذا قد يكون المبدّل مخفيًا أو معطلًا من المسؤول.',
          'يرسم Topology المشروع الحالي كمخطط: كل حِمل عمل عقدة عليها حلقة حالة (يعمل، قيد الانتظار، فشل)، وشارة بناء، وأيقونة رابط تفتح الـ Route الخاص به.',
          'تنشئ صفحة +Add التطبيقات من مستودع Git أو صورة حاوية أو Dockerfile أو مخطط Helm أو ملف YAML، وتولّد الكائنات نفسها التي يولّدها oc new-app.',
          'لكل صفحة مورد تبويب YAML، فتتعلم شكل الكائن من الواجهة ثم ترفع ملف YAML نفسه إلى Git.',
        ],
      },
      example: t('A new developer in a Najaf software house imports a Git repo from +Add, watches the build ring turn green in Topology, then copies the generated Deployment YAML into the team repo.',
        'مطوّر جديد في شركة برمجيات في النجف يستورد مستودع Git من +Add، ويراقب حلقة البناء تتحول إلى الأخضر في Topology، ثم ينسخ ملف YAML الخاص بالـ Deployment المولَّد إلى مستودع الفريق.'),
      sources: [OCP('web_console', 'Web console')],
    },
    {
      id: 'op2-4', minutes: 8, title: t('Inspecting workloads: get, describe, logs, rsh, debug', 'فحص أحمال العمل: get وdescribe وlogs وrsh وdebug'),
      points: {
        en: [
          'oc get pods -o wide, oc get all and oc get events --sort-by=.lastTimestamp are your first look; -o yaml or -o jsonpath pulls exact fields.',
          'oc describe pod/web-abc shows conditions, container states, restart counts and the events at the bottom, which usually explain image pull or scheduling failures.',
          'oc logs deployment/web picks a Pod of the Deployment; add -f to follow, -c for a container and --previous for the crashed instance.',
          'oc rsh web-abc opens a shell inside a running container (like kubectl exec -it ... -- sh); oc rsync copies files to or from a Pod.',
          'oc debug deployment/web starts a copy of the Pod with the command replaced by a shell, so you can explore a container that crashes on start; oc debug node/<name> gives a privileged shell on a node, then chroot /host.',
          'Node debugging needs cluster-admin; on the Developer Sandbox you can still use oc debug on your own workloads.',
        ],
        ar: [
          'الأوامر oc get pods -o wide وoc get all وoc get events --sort-by=.lastTimestamp هي نظرتك الأولى، ويستخرج -o yaml أو -o jsonpath حقولًا محددة بدقة.',
          'يعرض oc describe pod/web-abc الحالات (conditions) وحالات الحاويات وعدد إعادات التشغيل والأحداث في الأسفل، وهي غالبًا تشرح أعطال سحب الصورة أو الجدولة.',
          'يختار oc logs deployment/web أحد Pods التابعة للـ Deployment، وأضف -f للمتابعة و-c لتحديد حاوية و--previous للنسخة التي انهارت.',
          'يفتح oc rsh web-abc صدفة (shell) داخل حاوية تعمل (مثل kubectl exec -it ... -- sh)، وينسخ oc rsync الملفات من Pod أو إليه.',
          'يشغّل oc debug deployment/web نسخة من الـ Pod مع استبدال أمرها بصدفة، فتستكشف حاوية تنهار عند البدء، ويعطيك oc debug node/<name> صدفة بصلاحيات على العقدة ثم تنفذ chroot /host.',
          'يحتاج تصحيح العُقد إلى cluster-admin، لكن على Developer Sandbox يمكنك استخدام oc debug على أحمال عملك الخاصة.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc get pods -o wide
oc describe pod web-7d9f8c-x2k4p | tail -20      # events
oc logs deployment/web -f
oc logs web-7d9f8c-x2k4p --previous              # after a crash
oc rsh web-7d9f8c-x2k4p                          # shell in the container
oc debug deployment/web                          # shell in a copy of the Pod
oc get events --sort-by=.lastTimestamp` },
      sources: [OCP('cli_tools', 'OpenShift CLI developer command reference'), OCP('support', 'Support — troubleshooting')],
    },
    {
      id: 'op2-5', minutes: 6, title: t('oc explain and finding your way', 'oc explain والوصول إلى ما تحتاجه'),
      points: {
        en: [
          'oc explain route prints the schema of a resource straight from the cluster API; oc explain route.spec.tls drills into one field with its type and description.',
          'Add --recursive to see the whole tree of fields at once, which is the fastest way to write YAML without a browser.',
          'oc api-resources lists every kind with its short name and API group (for example is for imagestreams, bc for buildconfigs, co for clusteroperators).',
          'oc <command> --help shows examples for every command; oc new-app --help is particularly rich.',
          'oc get <kind> -o yaml on an existing object, plus the console YAML tab, are the quickest templates for your own manifests; remove status and the server-generated metadata before committing.',
        ],
        ar: [
          'يطبع oc explain route مخطط المورد مباشرة من واجهة العنقود، ويتعمق oc explain route.spec.tls في حقل واحد مع نوعه ووصفه.',
          'أضف --recursive لترى شجرة الحقول كاملة دفعة واحدة، وهي أسرع طريقة لكتابة YAML دون متصفح.',
          'يسرد oc api-resources كل الأنواع مع أسمائها المختصرة ومجموعات API (مثلًا is لـ imagestreams وbc لـ buildconfigs وco لـ clusteroperators).',
          'يعرض oc <command> --help أمثلة لكل أمر، وoc new-app --help غني بالأمثلة بشكل خاص.',
          'الأمر oc get <kind> -o yaml على كائن موجود، مع تبويب YAML في الواجهة، هما أسرع قالب لملفاتك، واحذف status والبيانات التي يولّدها الخادم في metadata قبل رفعها.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc explain route.spec.tls
oc explain buildconfig.spec.strategy --recursive | less
oc api-resources | grep -E 'routes|imagestreams|buildconfigs'
oc get route web -o yaml > route.yaml` },
      sources: [OCP('cli_tools', 'OpenShift CLI (oc)')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which command prints the web console URL of the cluster you are logged in to?', 'أي أمر يطبع رابط واجهة الويب للعنقود الذي سجّلت الدخول إليه؟'),
      options: ['oc status', 'oc whoami --show-console', 'oc get console', 'oc project'], answer: 1,
      why: t('oc whoami --show-console prints the console route for the current server.', 'يطبع oc whoami --show-console رابط الواجهة للخادم الحالي.') },
    { type: 'tf', q: t('Every kubectl command also works with oc.', 'كل أمر kubectl يعمل أيضًا مع oc.'), answer: true,
      why: t('oc embeds kubectl\'s commands and adds OpenShift-specific ones.', 'تتضمن oc أوامر kubectl وتضيف أوامر خاصة بـ OpenShift.') },
    { type: 'fill', q: t('Open a shell inside the running Pod web-7d9f8c-x2k4p.', 'افتح صدفة داخل الـ Pod العامل web-7d9f8c-x2k4p.'),
      template: 'oc ___ web-7d9f8c-x2k4p', options: ['rsh', 'debug', 'explain', 'expose'], answer: 0,
      why: t('oc rsh runs a remote shell in an existing container.', 'يشغّل oc rsh صدفة عن بُعد في حاوية موجودة.') },
    { type: 'mcq', q: t('A container crashes immediately at start. Which command lets you explore it with a shell?', 'حاوية تنهار فور بدئها. أي أمر يتيح لك استكشافها بصدفة؟'),
      options: ['oc rsh deployment/web', 'oc logs -f deployment/web', 'oc explain deployment', 'oc debug deployment/web'], answer: 3,
      why: t('oc debug starts a copy of the Pod with a shell instead of the failing command; rsh needs a running container.', 'يشغّل oc debug نسخة من الـ Pod مع صدفة بدل الأمر الفاشل، أما rsh فيحتاج حاوية تعمل.') },
    { type: 'mcq', q: t('Which command shows the documented fields under route.spec.tls?', 'أي أمر يعرض الحقول الموثّقة تحت route.spec.tls؟'),
      options: ['oc get route.spec.tls', 'oc describe route tls', 'oc explain route.spec.tls', 'oc api-resources route'], answer: 2,
      why: t('oc explain reads the schema from the API server.', 'يقرأ oc explain المخطط من خادم الـ API.') },
    { type: 'order', q: t('Order a typical first session on a new cluster.', 'رتّب جلسة أولى نموذجية على عنقود جديد.'),
      items: ['oc login --server=https://api.example.com:6443', 'oc new-project shop-dev', 'oc new-app --image=quay.io/example/web:1.0', 'oc status'],
      why: t('Authenticate, create a project to work in, deploy something, then summarise the project.', 'صادق، ثم أنشئ مشروعًا للعمل فيه، ثم انشر شيئًا، ثم لخّص حالة المشروع.') },
    { type: 'bug', q: t('Which line is wrong if you want to see why the last container instance crashed?', 'أي سطر خاطئ إن أردت معرفة سبب انهيار آخر نسخة من الحاوية؟'),
      lines: ['oc get pods', 'oc describe pod web-7d9f8c-x2k4p', 'oc logs web-7d9f8c-x2k4p --follow-crashed', 'oc get events --sort-by=.lastTimestamp'], answer: 2,
      why: t('There is no --follow-crashed flag; use oc logs <pod> --previous.', 'لا يوجد خيار --follow-crashed، استخدم oc logs <pod> --previous.') },
    { type: 'tf', q: t('In the console, the Topology view shows workloads of the current project with their status and Route links.', 'في الواجهة، يعرض عرض Topology أحمال عمل المشروع الحالي مع حالتها وروابط Route.'), answer: true,
      why: t('Topology is the graph view of a project\'s workloads, builds and Routes.', 'Topology هو العرض المخطط لأحمال عمل المشروع وعمليات البناء والـ Routes.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Write "oc-cheatsheet.md" for your team in Karbala and prove each entry on a real cluster (Sandbox or OpenShift Local): log in with a token, create a project, run a test Deployment with oc create deployment, then capture output for get, describe, logs, rsh (run a command inside), debug and explain. Add a section that maps each oc command to its kubectl equivalent or says "oc only".',
      'اكتب ملف "oc-cheatsheet.md" لفريقك في كربلاء وأثبت كل بند على عنقود حقيقي (Sandbox أو OpenShift Local): سجّل الدخول برمز، وأنشئ مشروعًا، وشغّل Deployment تجريبيًا بـ oc create deployment، ثم التقط مخرجات get وdescribe وlogs وrsh (نفّذ أمرًا بالداخل) وdebug وexplain. أضف قسمًا يربط كل أمر oc بما يقابله في kubectl أو يكتب "oc فقط".'),
    checklist: t(['Login uses a token from "Copy login command", not a hard-coded password', 'oc new-project and oc projects output are shown', 'describe output highlights the Events section', 'oc rsh is used to run a command such as id or env inside the container', 'oc explain is shown for at least one OpenShift-only field (route.spec.tls)', 'The oc ↔ kubectl table marks login, new-app, rsh, expose and start-build correctly'],
      ['يستخدم تسجيل الدخول رمزًا من "Copy login command" لا كلمة مرور مكتوبة في الملف', 'تظهر مخرجات oc new-project وoc projects', 'تُبرز مخرجات describe قسم Events', 'يُستخدم oc rsh لتنفيذ أمر مثل id أو env داخل الحاوية', 'يُعرض oc explain لحقل خاص بـ OpenShift واحد على الأقل (route.spec.tls)', 'يصنّف جدول oc ↔ kubectl الأوامر login وnew-app وrsh وexpose وstart-build بشكل صحيح']),
    xp: 50,
  },
};

/* ============================== op3 ============================== */
const op3 = {
  id: 'op3', level: 'intermediate', icon: 'Package',
  title: t('Deploying Apps: new-app, S2I & Builds', 'نشر التطبيقات: new-app وS2I والبناء'),
  desc: t('oc new-app from an image or a Git repository, Source-to-Image builds and builder images, BuildConfig strategies and triggers, ImageStreams and tags, Deployments vs the deprecated DeploymentConfig, oc start-build and binary builds.',
    'الأمر oc new-app من صورة أو من مستودع Git، والبناء من المصدر Source-to-Image وصور البناء، واستراتيجيات BuildConfig ومحفّزاتها، وImageStreams ووسومها، وDeployment مقابل DeploymentConfig المهمل، وoc start-build والبناء الثنائي.'),
  lessons: [
    {
      id: 'op3-1', minutes: 8, title: t('oc new-app: from an image or from Git', 'oc new-app: من صورة أو من Git'),
      points: {
        en: [
          'oc new-app --image=quay.io/example/web:1.0 creates a Deployment, an ImageStream that tracks the image and a Service for the ports the image declares.',
          'oc new-app https://github.com/sclorg/nodejs-ex.git inspects the repository (package.json, pom.xml, requirements.txt, Dockerfile...) and picks a builder, then also creates a BuildConfig and starts the first build.',
          'The builder~source syntax chooses the builder explicitly: oc new-app nodejs:20-ubi9~https://github.com/sclorg/nodejs-ex.git --name=web.',
          'If the repo has a Dockerfile, new-app uses the Docker strategy; force a choice with --strategy=source or --strategy=docker.',
          'new-app labels everything with app=<name> so you can find or delete the whole set together (oc delete all -l app=web); it does not create a Route, you add one with oc expose.',
          'oc new-app --dry-run -o yaml prints the objects without creating them, a good way to turn a one-liner into reviewed YAML.',
        ],
        ar: [
          'ينشئ oc new-app --image=quay.io/example/web:1.0 كائن Deployment وImageStream يتتبع الصورة وService للمنافذ التي تعلنها الصورة.',
          'يفحص oc new-app https://github.com/sclorg/nodejs-ex.git المستودع (package.json وpom.xml وrequirements.txt وDockerfile...) ويختار صورة بناء، ثم ينشئ أيضًا BuildConfig ويبدأ أول عملية بناء.',
          'صيغة builder~source تحدد صورة البناء صراحة: oc new-app nodejs:20-ubi9~https://github.com/sclorg/nodejs-ex.git --name=web.',
          'إذا احتوى المستودع على Dockerfile يستخدم new-app استراتيجية Docker، ويمكنك فرض الاختيار بـ --strategy=source أو --strategy=docker.',
          'يضع new-app الوسم app=<name> على كل شيء لتجد المجموعة كاملة أو تحذفها معًا (oc delete all -l app=web)، ولا ينشئ Route بل تضيفه بـ oc expose.',
          'يطبع oc new-app --dry-run -o yaml الكائنات دون إنشائها، وهي طريقة جيدة لتحويل أمر من سطر واحد إلى YAML قابل للمراجعة.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# from an existing image
oc new-app --image=quay.io/example/web:1.0 --name=web

# from Git with an explicit builder image stream (namespace "openshift")
oc new-app nodejs:20-ubi9~https://github.com/sclorg/nodejs-ex.git --name=shop
oc logs -f buildconfig/shop        # watch the S2I build
oc get all -l app=shop
oc expose service/shop             # new-app never creates the Route` },
      sources: [OCP('building_applications', 'Creating applications using the CLI')],
    },
    {
      id: 'op3-2', minutes: 8, title: t('Source-to-Image (S2I) and builder images', 'البناء من المصدر S2I وصور البناء'),
      points: {
        en: [
          'S2I turns source code into a runnable image without a Dockerfile: a builder image (for example ubi9/nodejs-20 or ubi9/python-312) knows how to install dependencies and start the app for its language.',
          'A builder carries S2I scripts: assemble (copies the source in and builds it), run (starts the app) and optionally save-artifacts (reuses dependencies for incremental builds) and usage.',
          'The build runs in a build Pod that injects your source into the builder, runs assemble, and commits the result as a new image pushed to the internal registry.',
          'You can customise without forking the builder: add .s2i/bin/assemble or .s2i/bin/run to your repo, or set build-time variables in .s2i/environment.',
          'The builders shipped with the cluster live as ImageStreams in the openshift namespace; list them with oc get is -n openshift.',
          'S2I images run as a non-root user by design, so they fit OpenShift\'s default security constraints without changes.',
        ],
        ar: [
          'يحوّل S2I الشيفرة المصدرية إلى صورة قابلة للتشغيل دون Dockerfile: تعرف صورة البناء (مثل ubi9/nodejs-20 أو ubi9/python-312) كيف تثبّت الاعتماديات وتشغّل التطبيق بلغتها.',
          'تحمل صورة البناء سكربتات S2I: assemble (ينسخ المصدر ويبنيه) وrun (يشغّل التطبيق) واختياريًا save-artifacts (يعيد استخدام الاعتماديات للبناء التدريجي) وusage.',
          'يجري البناء داخل Pod بناء يحقن مصدرك في صورة البناء ويشغّل assemble ثم يحفظ النتيجة كصورة جديدة تُرفع إلى السجل الداخلي.',
          'يمكنك التخصيص دون نسخ صورة البناء: أضف .s2i/bin/assemble أو .s2i/bin/run إلى مستودعك، أو عرّف متغيرات وقت البناء في .s2i/environment.',
          'صور البناء المرفقة مع العنقود موجودة كـ ImageStreams في namespace المسمى openshift، واعرضها بـ oc get is -n openshift.',
          'تعمل صور S2I بمستخدم غير root بحكم تصميمها، لذا تتوافق مع قيود الأمان الافتراضية في OpenShift دون تعديل.',
        ],
      },
      example: t('A Mosul team keeps a .s2i/bin/assemble that calls the default script and then runs "npm run build" for their React front end, so every push produces a ready image.',
        'فريق في الموصل يحتفظ بملف .s2i/bin/assemble يستدعي السكربت الافتراضي ثم ينفّذ "npm run build" لواجهتهم المبنية بـ React، فينتج كل رفع صورة جاهزة.'),
      code: { lang: 'bash', src: String.raw`#!/bin/bash
# .s2i/bin/assemble  — extend the builder's default assemble
set -e
/usr/libexec/s2i/assemble      # default script of Red Hat builder images
npm run build

# list builder images available on the cluster
oc get is -n openshift | grep -E 'nodejs|python|java'` },
      sources: [{ label: 'GitHub — openshift/source-to-image', url: 'https://github.com/openshift/source-to-image' }, OCP('builds_using_buildconfig', 'Builds using BuildConfig')],
    },
    {
      id: 'op3-3', minutes: 9, title: t('BuildConfig, strategies and triggers', 'BuildConfig والاستراتيجيات والمحفّزات'),
      points: {
        en: [
          'A BuildConfig (build.openshift.io/v1) is the recipe: where the source comes from, which strategy to use and where to push the output; each run of it is a Build object (web-1, web-2...).',
          'Strategies: Source (S2I), Docker (builds a Dockerfile/Containerfile with Buildah inside the cluster) and Custom; the old JenkinsPipeline strategy is deprecated in favour of OpenShift Pipelines.',
          'output.to usually points at an ImageStreamTag such as web:latest, which pushes to the internal registry and updates the tag.',
          'Triggers start builds automatically: ConfigChange (when the BuildConfig is created), ImageChange (when the builder image updates, so security fixes rebuild your app) and webhooks from GitHub, GitLab, Bitbucket or a Generic endpoint.',
          'oc describe bc/web shows the webhook URLs; the secret in the URL comes from the referenced Secret, so keep it private.',
          'Inspect and manage builds with oc get builds, oc logs -f build/web-3 and oc cancel-build web-3.',
        ],
        ar: [
          'الـ BuildConfig (build.openshift.io/v1) هو الوصفة: مصدر الشيفرة والاستراتيجية المستخدمة ومكان رفع الناتج، وكل تشغيل له هو كائن Build (web-1 وweb-2...).',
          'الاستراتيجيات: Source (أي S2I) وDocker (يبني Dockerfile/Containerfile باستخدام Buildah داخل العنقود) وCustom، أما استراتيجية JenkinsPipeline القديمة فمهملة لصالح OpenShift Pipelines.',
          'يشير output.to عادةً إلى ImageStreamTag مثل web:latest، فيرفع الصورة إلى السجل الداخلي ويحدّث الوسم.',
          'تبدأ المحفّزات البناء تلقائيًا: ConfigChange (عند إنشاء الـ BuildConfig) وImageChange (عند تحديث صورة البناء، فتعيد إصلاحات الأمان بناء تطبيقك) وwebhooks من GitHub أو GitLab أو Bitbucket أو نقطة Generic.',
          'يعرض oc describe bc/web روابط الـ webhook، والسر في الرابط يأتي من الـ Secret المشار إليه، فأبقِه خاصًا.',
          'افحص عمليات البناء وأدرها بـ oc get builds وoc logs -f build/web-3 وoc cancel-build web-3.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: build.openshift.io/v1
kind: BuildConfig
metadata:
  name: web
spec:
  source:
    type: Git
    git:
      uri: https://github.com/sclorg/nodejs-ex.git
  strategy:
    type: Source
    sourceStrategy:
      from:
        kind: ImageStreamTag
        namespace: openshift
        name: nodejs:20-ubi9
  output:
    to:
      kind: ImageStreamTag
      name: web:latest
  triggers:
    - type: ConfigChange
    - type: ImageChange
      imageChange: {}
    - type: GitHub
      github:
        secretReference:
          name: web-github-webhook` },
      sources: [OCP('builds_using_buildconfig', 'Builds using BuildConfig')],
    },
    {
      id: 'op3-4', minutes: 8, title: t('ImageStreams and image tags', 'ImageStreams ووسوم الصور'),
      points: {
        en: [
          'An ImageStream (image.openshift.io/v1) is a named pointer to images: each tag (web:latest, web:prod) resolves to an exact image digest, whether the image lives in the internal registry or an external one like quay.io.',
          'Because the tag stores a digest, a Deployment pinned to web:prod does not change when someone pushes a new image upstream until the tag is updated, which makes promotions explicit.',
          'oc import-image web:1.4 --from=quay.io/example/web:1.4 --confirm imports metadata from an external registry; importPolicy.scheduled: true re-imports periodically to pick up new digests.',
          'oc tag web:latest web:prod points one tag at the image of another, the basis of promoting builds between stages and projects.',
          'Setting lookupPolicy.local: true lets plain Kubernetes resources in the same project use the short name web:prod as their image.',
          'Images pushed by builds are addressed inside the cluster as image-registry.openshift-image-registry.svc:5000/<project>/<stream>:<tag>.',
        ],
        ar: [
          'الـ ImageStream (image.openshift.io/v1) مؤشر مسمّى إلى الصور: كل وسم (web:latest وweb:prod) يشير إلى بصمة صورة (digest) محددة، سواء كانت الصورة في السجل الداخلي أو في سجل خارجي مثل quay.io.',
          'لأن الوسم يخزّن البصمة، فإن Deployment مرتبطًا بـ web:prod لا يتغير عندما يرفع أحدهم صورة جديدة في المصدر حتى يُحدَّث الوسم، مما يجعل الترقيات صريحة.',
          'يستورد oc import-image web:1.4 --from=quay.io/example/web:1.4 --confirm البيانات الوصفية من سجل خارجي، ويعيد importPolicy.scheduled: true الاستيراد دوريًا لالتقاط البصمات الجديدة.',
          'يجعل oc tag web:latest web:prod وسمًا يشير إلى صورة وسم آخر، وهو أساس ترقية عمليات البناء بين المراحل والمشاريع.',
          'ضبط lookupPolicy.local: true يتيح لموارد Kubernetes العادية في المشروع نفسه استخدام الاسم المختصر web:prod كصورة لها.',
          'الصور التي ترفعها عمليات البناء تُعنوَن داخل العنقود بالشكل image-registry.openshift-image-registry.svc:5000/<project>/<stream>:<tag>.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: image.openshift.io/v1
kind: ImageStream
metadata:
  name: web
spec:
  lookupPolicy:
    local: true
  tags:
    - name: upstream
      from:
        kind: DockerImage
        name: quay.io/example/web:1.4
      importPolicy:
        scheduled: true
      referencePolicy:
        type: Local` },
      sources: [OCP('images', 'Managing image streams')],
    },
    {
      id: 'op3-5', minutes: 7, title: t('Deployments vs deprecated DeploymentConfigs', 'Deployment مقابل DeploymentConfig المهمل'),
      points: {
        en: [
          'DeploymentConfig (apps.openshift.io/v1) was OpenShift\'s own rollout object; it is deprecated since OpenShift 4.14, still works, but gets no new features. Use the standard Kubernetes Deployment for new apps.',
          'oc new-app creates Deployments by default in OpenShift 4; old tutorials that show dc/ objects predate this change.',
          'The main DeploymentConfig feature people miss is image triggers; Deployments get the same behaviour from the image.openshift.io/triggers annotation, which rolls out whenever an ImageStreamTag changes.',
          'oc set triggers deployment/web --from-image=web:latest -c web writes that annotation for you.',
          'Other DeploymentConfig-only ideas map to Kubernetes features: lifecycle hooks → init containers or Jobs, custom deployer pods → rolling update or recreate strategies, automatic rollback → oc rollout undo plus health probes.',
        ],
        ar: [
          'كان DeploymentConfig (apps.openshift.io/v1) كائن النشر الخاص بـ OpenShift، وهو مهمل منذ OpenShift 4.14، ما زال يعمل لكنه لا يحصل على ميزات جديدة. استخدم Deployment القياسي من Kubernetes للتطبيقات الجديدة.',
          'ينشئ oc new-app كائنات Deployment افتراضيًا في OpenShift 4، والشروحات القديمة التي تعرض كائنات dc/ تسبق هذا التغيير.',
          'أهم ميزة يفتقدها الناس من DeploymentConfig هي محفّزات الصور، وتحصل Deployments على السلوك نفسه من التعليق التوضيحي image.openshift.io/triggers الذي ينشر نسخة جديدة كلما تغيّر ImageStreamTag.',
          'يكتب oc set triggers deployment/web --from-image=web:latest -c web هذا التعليق التوضيحي نيابة عنك.',
          'تقابل أفكار DeploymentConfig الأخرى ميزات في Kubernetes: lifecycle hooks ← حاويات init أو Jobs، وdeployer pods المخصصة ← استراتيجيات rolling update أو recreate، والتراجع التلقائي ← oc rollout undo مع probes للصحة.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
  annotations:
    image.openshift.io/triggers: '[{"from":{"kind":"ImageStreamTag","name":"web:latest"},"fieldPath":"spec.template.spec.containers[?(@.name==\"web\")].image"}]'
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: web:latest
          ports:
            - containerPort: 8080` },
      sources: [OCP('building_applications', 'Deployments and DeploymentConfig objects')],
    },
    {
      id: 'op3-6', minutes: 7, title: t('oc start-build and binary builds', 'oc start-build والبناء الثنائي'),
      points: {
        en: [
          'oc start-build web starts a new build from the BuildConfig\'s Git source; add --follow to stream the log and --wait to block until it finishes.',
          'A binary build skips Git: the BuildConfig has source type Binary and you upload content from your laptop or CI with --from-dir, --from-file or --from-archive.',
          'Create one with oc new-build --name=web --binary --strategy=docker (uses your Dockerfile) or oc new-build --name=api --binary --image-stream=java (S2I with a prebuilt JAR).',
          'Binary builds are handy when the artifact is produced elsewhere (a Maven build in CI) or when you test uncommitted local changes.',
          'They are not reproducible from Git alone, so treat them as a development shortcut; automate production builds from Git or with OpenShift Pipelines.',
        ],
        ar: [
          'يبدأ oc start-build web عملية بناء جديدة من مصدر Git المحدد في الـ BuildConfig، وأضف --follow لبث السجل و--wait للانتظار حتى ينتهي.',
          'البناء الثنائي يتخطى Git: نوع المصدر في الـ BuildConfig هو Binary وترفع المحتوى من حاسوبك أو من نظام CI بـ --from-dir أو --from-file أو --from-archive.',
          'أنشئه بـ oc new-build --name=web --binary --strategy=docker (يستخدم Dockerfile الخاص بك) أو oc new-build --name=api --binary --image-stream=java (أي S2I مع ملف JAR مبني مسبقًا).',
          'البناء الثنائي مفيد عندما يُنتَج الملف في مكان آخر (بناء Maven في CI) أو عند اختبار تغييرات محلية لم تُرفع بعد.',
          'لا يمكن إعادة إنتاجه من Git وحده، لذا اعتبره اختصارًا للتطوير، وأتمت بناء الإنتاج من Git أو باستخدام OpenShift Pipelines.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# Git-based build
oc start-build web --follow

# binary build from the current directory (Dockerfile strategy)
oc new-build --name=web-local --binary --strategy=docker
oc start-build web-local --from-dir=. --follow

# S2I binary build with a prebuilt JAR
oc start-build api --from-file=target/api.jar --follow` },
      sources: [OCP('builds_using_buildconfig', 'Starting a build')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which object does oc new-app NOT create?', 'أي كائن لا ينشئه oc new-app؟'),
      options: ['Deployment', 'Service', 'ImageStream', 'Route'], answer: 3,
      why: t('new-app creates the workload, image stream, service (and BuildConfig for Git); you add the Route with oc expose.', 'ينشئ new-app حِمل العمل والـ ImageStream والـ Service (والـ BuildConfig عند Git)، وتضيف الـ Route بـ oc expose.') },
    { type: 'tf', q: t('DeploymentConfig is deprecated, so new applications should use the Kubernetes Deployment.', 'DeploymentConfig مهمل، لذا يجب أن تستخدم التطبيقات الجديدة Deployment من Kubernetes.'), answer: true,
      why: t('DeploymentConfig has been deprecated since OpenShift 4.14.', 'DeploymentConfig مهمل منذ OpenShift 4.14.') },
    { type: 'mcq', q: t('Which S2I script starts the application in the final image?', 'أي سكربت من S2I يشغّل التطبيق في الصورة النهائية؟'),
      options: ['assemble', 'run', 'save-artifacts', 'usage'], answer: 1,
      why: t('assemble builds at build time; run is the container entry point at runtime.', 'يبني assemble وقت البناء، أما run فهو نقطة الدخول للحاوية وقت التشغيل.') },
    { type: 'fill', q: t('Use the Node.js builder image explicitly for a Git repo.', 'استخدم صورة بناء Node.js صراحة لمستودع Git.'),
      template: 'oc new-app nodejs:20-ubi9___https://github.com/sclorg/nodejs-ex.git', options: ['~', '@', ':', '|'], answer: 0,
      why: t('builder~source tells new-app which builder to use for that source.', 'الصيغة builder~source تخبر new-app بصورة البناء التي يستخدمها لذلك المصدر.') },
    { type: 'order', q: t('Order what happens during an S2I build.', 'رتّب ما يحدث أثناء بناء S2I.'),
      items: t(['The build Pod clones the source', 'The source is injected into the builder image', 'The assemble script runs', 'The image is pushed to the internal registry', 'The ImageStreamTag updates and the Deployment rolls out'],
        ['يستنسخ Pod البناء الشيفرة المصدرية', 'تُحقن الشيفرة في صورة البناء', 'يُنفَّذ سكربت assemble', 'تُرفع الصورة إلى السجل الداخلي', 'يتحدّث ImageStreamTag وينشر الـ Deployment نسخة جديدة']),
      why: t('Fetch, inject, assemble, push, then the image trigger rolls out the new image.', 'جلب ثم حقن ثم assemble ثم رفع، ثم ينشر محفّز الصورة النسخة الجديدة.') },
    { type: 'bug', q: t('Which line is wrong in this BuildConfig?', 'أي سطر خاطئ في هذا الـ BuildConfig؟'),
      lines: ['apiVersion: apps.openshift.io/v1', 'kind: BuildConfig', 'metadata:', '  name: web', 'spec:', '  strategy:', '    type: Source'], answer: 0,
      why: t('BuildConfig belongs to build.openshift.io/v1; apps.openshift.io is for DeploymentConfig.', 'ينتمي BuildConfig إلى build.openshift.io/v1، أما apps.openshift.io فهي لـ DeploymentConfig.') },
    { type: 'mcq', q: t('Which trigger rebuilds your app when Red Hat publishes a patched builder image?', 'أي محفّز يعيد بناء تطبيقك عندما تنشر Red Hat صورة بناء مُصلَحة؟'),
      options: ['ConfigChange', 'GitHub webhook', 'ImageChange', 'Generic webhook'], answer: 2,
      why: t('An ImageChange trigger fires when the builder ImageStreamTag points at a new image.', 'يُطلَق محفّز ImageChange عندما يشير ImageStreamTag الخاص بصورة البناء إلى صورة جديدة.') },
    { type: 'tf', q: t('A binary build needs the BuildConfig to point at a Git repository.', 'يحتاج البناء الثنائي إلى أن يشير الـ BuildConfig إلى مستودع Git.'), answer: false,
      why: t('Binary builds receive content uploaded with --from-dir, --from-file or --from-archive.', 'يستقبل البناء الثنائي محتوى يُرفع بـ --from-dir أو --from-file أو --from-archive.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Deploy "Samoon Bakery Orders", a small Node.js or Python web app, three ways in one project: (1) oc new-app from a public image, (2) an S2I build from your Git repo with a GitHub webhook, (3) a binary Docker build from your laptop. Then wire the S2I Deployment to its ImageStreamTag with oc set triggers, push a commit, and show the automatic rollout.',
      'انشر "Samoon Bakery Orders"، تطبيق ويب صغير بـ Node.js أو Python، بثلاث طرق في مشروع واحد: (1) oc new-app من صورة عامة، (2) بناء S2I من مستودع Git الخاص بك مع webhook من GitHub، (3) بناء Docker ثنائي من حاسوبك. ثم اربط Deployment الخاص بـ S2I بالـ ImageStreamTag بواسطة oc set triggers، وارفع commit، واعرض النشر التلقائي.'),
    checklist: t(['All three apps run and are labelled app=<name>', 'The BuildConfig YAML is committed and uses build.openshift.io/v1', 'The GitHub webhook secret lives in a Secret, not in the repo', 'oc get builds shows at least two builds for the S2I app', 'The Deployment has the image.openshift.io/triggers annotation', 'No DeploymentConfig objects exist in the project', 'A README compares S2I, Docker and binary builds in 3–4 lines each'],
      ['تعمل التطبيقات الثلاثة وتحمل الوسم app=<name>', 'ملف YAML الخاص بالـ BuildConfig مرفوع ويستخدم build.openshift.io/v1', 'سر الـ webhook من GitHub محفوظ في Secret لا في المستودع', 'يُظهر oc get builds عمليتي بناء على الأقل لتطبيق S2I', 'يحمل الـ Deployment التعليق التوضيحي image.openshift.io/triggers', 'لا توجد كائنات DeploymentConfig في المشروع', 'يقارن ملف README بين S2I وDocker والبناء الثنائي في 3–4 أسطر لكلٍّ منها']),
    xp: 50,
  },
};

/* ============================== op4 ============================== */
const op4 = {
  id: 'op4', level: 'intermediate', icon: 'Route',
  title: t('Routes & Networking', 'Routes والشبكات'),
  desc: t('Services recap, Routes vs Ingress and the HAProxy router, oc expose and route hostnames, TLS termination (edge, passthrough, re-encrypt), path-based and weighted routes, and network policies on OVN-Kubernetes.',
    'مراجعة الـ Services، وRoutes مقابل Ingress وموجّه HAProxy، والأمر oc expose وأسماء المضيفين، وإنهاء TLS (edge وpassthrough وre-encrypt)، والمسارات حسب المسار والأوزان، وسياسات الشبكة على OVN-Kubernetes.'),
  lessons: [
    {
      id: 'op4-1', minutes: 7, title: t('Services, Routes and the router', 'الـ Services والـ Routes والموجّه'),
      points: {
        en: [
          'Services work exactly as in Kubernetes: a ClusterIP and a DNS name (web.shop-dev.svc.cluster.local) that load-balance to Pods matching a selector.',
          'A Route (route.openshift.io/v1) is OpenShift\'s way to publish a Service outside the cluster under a hostname; it predates Kubernetes Ingress and inspired it.',
          'Routes are served by the default IngressController, an HAProxy-based router managed by the Ingress Operator; its Pods run in the openshift-ingress namespace and send traffic straight to Pod endpoints.',
          'A wildcard DNS record such as *.apps.cluster.example.com points at the router, so any new Route hostname under it works immediately without DNS changes.',
          'Kubernetes Ingress objects are also supported: OpenShift converts each Ingress into managed Routes, so portable manifests still work.',
          'Routes carry HTTP, HTTPS and TLS with SNI; other TCP or UDP protocols need a Service of type LoadBalancer or NodePort instead.',
        ],
        ar: [
          'تعمل الـ Services تمامًا كما في Kubernetes: عنوان ClusterIP واسم DNS (web.shop-dev.svc.cluster.local) يوزّعان الحمل على Pods المطابقة للمحدِّد (selector).',
          'الـ Route (route.openshift.io/v1) هو طريقة OpenShift لنشر Service خارج العنقود باسم مضيف، وهو أقدم من Ingress في Kubernetes وكان مصدر إلهام له.',
          'يخدم الـ Routes الـ IngressController الافتراضي، وهو موجّه مبني على HAProxy يديره Ingress Operator، وتعمل Pods الخاصة به في namespace المسمى openshift-ingress وترسل الحركة مباشرة إلى نقاط الـ Pods.',
          'سجل DNS شامل مثل *.apps.cluster.example.com يشير إلى الموجّه، لذا يعمل أي اسم مضيف جديد لـ Route تحته فورًا دون تعديل DNS.',
          'كائنات Ingress من Kubernetes مدعومة أيضًا: يحوّل OpenShift كل Ingress إلى Routes مُدارة، لذا تعمل الملفات القابلة للنقل.',
          'تنقل الـ Routes حركة HTTP وHTTPS وTLS مع SNI، أما بروتوكولات TCP أو UDP الأخرى فتحتاج Service من نوع LoadBalancer أو NodePort.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc get svc web
oc get pods -n openshift-ingress                  # router pods (cluster-admin)
oc get ingresscontroller default -n openshift-ingress-operator
oc get ingresses.config/cluster -o jsonpath='{.spec.domain}'   # apps.cluster.example.com` },
      sources: [OCP('networking', 'Configuring Routes'), K8S('concepts/services-networking/service/', 'Service')],
    },
    {
      id: 'op4-2', minutes: 7, title: t('oc expose and route hostnames', 'oc expose وأسماء مضيفي الـ Routes'),
      points: {
        en: [
          'oc expose service/web creates an unencrypted HTTP Route to the Service; oc get route web shows the host and the target port.',
          'With no host given, OpenShift generates <route-name>-<project>.<apps-domain>, for example web-shop-dev.apps.cluster.example.com.',
          'Use --hostname=shop.example.iq for a custom domain, then create a DNS CNAME from shop.example.iq to the router\'s wildcard name or load balancer.',
          'port.targetPort picks the Service port by name or number when the Service exposes several ports (for example 8080-tcp, the name oc new-app generates).',
          'Router behaviour is tuned with annotations, such as haproxy.router.openshift.io/timeout: 60s for slow uploads.',
          'Hostnames must be unique across the cluster; by default the oldest Route claiming a host wins and later claims are rejected.',
        ],
        ar: [
          'ينشئ oc expose service/web كائن Route بـ HTTP غير مشفّر إلى الـ Service، ويعرض oc get route web اسم المضيف والمنفذ الهدف.',
          'عند عدم تحديد مضيف يولّد OpenShift الاسم <route-name>-<project>.<apps-domain>، مثل web-shop-dev.apps.cluster.example.com.',
          'استخدم --hostname=shop.example.iq لنطاق مخصص، ثم أنشئ سجل CNAME في DNS من shop.example.iq إلى الاسم الشامل للموجّه أو موازن الحمل.',
          'يختار port.targetPort منفذ الـ Service بالاسم أو الرقم عندما تعرض الـ Service عدة منافذ (مثل 8080-tcp، وهو الاسم الذي يولّده oc new-app).',
          'يُضبط سلوك الموجّه بالتعليقات التوضيحية، مثل haproxy.router.openshift.io/timeout: 60s لعمليات الرفع البطيئة.',
          'يجب أن تكون أسماء المضيفين فريدة على مستوى العنقود، وافتراضيًا يفوز أقدم Route يطالب بالاسم وتُرفض المطالبات اللاحقة.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: route.openshift.io/v1
kind: Route
metadata:
  name: web
  annotations:
    haproxy.router.openshift.io/timeout: 60s
spec:
  host: shop.example.iq
  to:
    kind: Service
    name: web
    weight: 100
  port:
    targetPort: 8080-tcp` },
      sources: [OCP('networking', 'Route configuration')],
    },
    {
      id: 'op4-3', minutes: 9, title: t('TLS termination: edge, passthrough, re-encrypt', 'إنهاء TLS: edge وpassthrough وre-encrypt'),
      points: {
        en: [
          'Edge: the router decrypts HTTPS and sends plain HTTP to the Pod; if you give no certificate it serves the cluster\'s default wildcard certificate. This is the simplest secure option.',
          'Passthrough: the router does not decrypt; it forwards the encrypted stream by SNI and the Pod presents its own certificate. Path-based rules are impossible because the router cannot read the request.',
          'Re-encrypt: the router decrypts, then opens a new TLS connection to the Pod; it must trust the Pod\'s certificate through destinationCACertificate or the service CA.',
          'The service CA makes re-encrypt easy: annotate the Service with service.beta.openshift.io/serving-cert-secret-name=web-tls and OpenShift creates a signed certificate Secret for the Pod, which routers trust automatically.',
          'insecureEdgeTerminationPolicy decides what happens to plain HTTP on a TLS route: Redirect (recommended), Allow or None.',
          'Create TLS routes with oc create route edge|passthrough|reencrypt, optionally with --cert, --key and --ca-cert for your own certificate.',
        ],
        ar: [
          'Edge: يفك الموجّه تشفير HTTPS ويرسل HTTP عاديًا إلى الـ Pod، وإن لم تعطه شهادة يقدّم شهادة العنقود الشاملة الافتراضية. هذا أبسط خيار آمن.',
          'Passthrough: لا يفك الموجّه التشفير، بل يمرّر التدفق المشفّر حسب SNI ويقدّم الـ Pod شهادته الخاصة. القواعد حسب المسار مستحيلة لأن الموجّه لا يستطيع قراءة الطلب.',
          'Re-encrypt: يفك الموجّه التشفير ثم يفتح اتصال TLS جديدًا مع الـ Pod، ويجب أن يثق بشهادة الـ Pod عبر destinationCACertificate أو عبر service CA.',
          'تسهّل service CA وضع re-encrypt: أضف إلى الـ Service التعليق service.beta.openshift.io/serving-cert-secret-name=web-tls فينشئ OpenShift سرًا بشهادة موقّعة للـ Pod، ويثق بها الموجّه تلقائيًا.',
          'يحدد insecureEdgeTerminationPolicy مصير حركة HTTP العادية على Route مشفّر: Redirect (موصى به) أو Allow أو None.',
          'أنشئ Routes مشفّرة بـ oc create route edge|passthrough|reencrypt، مع --cert و--key و--ca-cert اختياريًا لشهادتك الخاصة.',
        ],
      },
      example: t('A Basra clinic portal uses edge for the public site, passthrough for a legacy app that must keep its own certificate, and re-encrypt for the patient API so traffic is encrypted all the way to the Pod.',
        'بوابة عيادة في البصرة تستخدم edge للموقع العام، وpassthrough لتطبيق قديم يجب أن يحتفظ بشهادته، وre-encrypt لواجهة المرضى البرمجية لتبقى الحركة مشفّرة حتى الـ Pod.'),
      code: { lang: 'yaml', src: String.raw`apiVersion: route.openshift.io/v1
kind: Route
metadata:
  name: web-secure
spec:
  host: shop.example.iq
  to:
    kind: Service
    name: web
  port:
    targetPort: 8080-tcp
  tls:
    termination: edge
    insecureEdgeTerminationPolicy: Redirect
---
# CLI equivalents
# oc create route edge web-secure --service=web --hostname=shop.example.iq
# oc create route passthrough legacy --service=legacy
# oc create route reencrypt api --service=api` },
      sources: [OCP('networking', 'Secured routes')],
    },
    {
      id: 'op4-4', minutes: 7, title: t('Path-based and weighted routes', 'الـ Routes حسب المسار وبالأوزان'),
      points: {
        en: [
          'Several Routes can share one host with different spec.path values: shop.example.iq/ goes to the front end and shop.example.iq/api to the API Service; the most specific path wins.',
          'Path-based routing works with HTTP, edge and re-encrypt routes, but not passthrough.',
          'A Route can split traffic between Services with weights: spec.to plus alternateBackends, up to several backends, for A/B tests and canary releases.',
          'oc set route-backends web web-v1=90 web-v2=10 sets the weights from the CLI; set a backend to 0 to drain it without deleting it.',
          'Blue-green deployments become a one-line switch: deploy green next to blue, test it on its own Route, then move the main Route\'s weight to 100 for green.',
        ],
        ar: [
          'يمكن لعدة Routes أن تتشارك اسم مضيف واحدًا بقيم spec.path مختلفة: يذهب shop.example.iq/ إلى الواجهة ويذهب shop.example.iq/api إلى Service الواجهة البرمجية، والمسار الأكثر تحديدًا يفوز.',
          'يعمل التوجيه حسب المسار مع Routes من نوع HTTP وedge وre-encrypt، لكن ليس مع passthrough.',
          'يمكن لـ Route تقسيم الحركة بين Services بالأوزان: spec.to مع alternateBackends، لعدة خلفيات، لاختبارات A/B وإطلاقات الكناري (canary).',
          'يضبط oc set route-backends web web-v1=90 web-v2=10 الأوزان من سطر الأوامر، واجعل وزن خلفية 0 لتفريغها دون حذفها.',
          'يصبح النشر الأزرق-الأخضر تبديلًا بسطر واحد: انشر الأخضر بجانب الأزرق، واختبره على Route خاص به، ثم انقل وزن الـ Route الرئيسي إلى 100 للأخضر.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: route.openshift.io/v1
kind: Route
metadata:
  name: api
spec:
  host: shop.example.iq
  path: /api
  to:
    kind: Service
    name: api-v1
    weight: 90
  alternateBackends:
    - kind: Service
      name: api-v2
      weight: 10
  tls:
    termination: edge` },
      sources: [OCP('networking', 'Route-based deployment strategies')],
    },
    {
      id: 'op4-5', minutes: 8, title: t('Network policies in OpenShift', 'سياسات الشبكة في OpenShift'),
      points: {
        en: [
          'OpenShift 4 uses OVN-Kubernetes as its default network plugin and enforces standard Kubernetes NetworkPolicy objects; the older OpenShift SDN plugin has been removed in recent releases.',
          'Without policies every Pod can reach every other Pod in the cluster; a common pattern is deny-by-default in each project plus explicit allows.',
          'If you deny all ingress, also allow traffic from the router, or your Routes stop working: select its namespace with the label policy-group.network.openshift.io/ingress: "".',
          'Allow the platform monitoring stack the same way with network.openshift.io/policy-group: monitoring so Prometheus can scrape your metrics.',
          'Admins can put these policies in the project request template so every new project starts isolated; EgressFirewall (k8s.ovn.org/v1) limits which external hosts a project may reach.',
        ],
        ar: [
          'يستخدم OpenShift 4 إضافة الشبكة OVN-Kubernetes افتراضيًا ويطبّق كائنات NetworkPolicy القياسية من Kubernetes، أما إضافة OpenShift SDN القديمة فقد أُزيلت في الإصدارات الحديثة.',
          'دون سياسات يستطيع كل Pod الوصول إلى كل Pod آخر في العنقود، والنمط الشائع هو المنع الافتراضي في كل مشروع مع سماحات صريحة.',
          'إذا منعت كل الحركة الواردة فاسمح أيضًا بالحركة من الموجّه وإلا ستتوقف الـ Routes عن العمل: حدّد الـ namespace الخاص به بالوسم policy-group.network.openshift.io/ingress: "".',
          'اسمح لمنظومة المراقبة في المنصة بالطريقة نفسها بالوسم network.openshift.io/policy-group: monitoring كي يستطيع Prometheus جمع مقاييسك.',
          'يستطيع المسؤولون وضع هذه السياسات في قالب طلب المشاريع لتبدأ كل المشاريع الجديدة معزولة، ويحدّ EgressFirewall (k8s.ovn.org/v1) من المضيفين الخارجيين الذين يمكن للمشروع الوصول إليهم.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: deny-by-default
spec:
  podSelector: {}
  policyTypes:
    - Ingress
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-same-namespace
spec:
  podSelector: {}
  ingress:
    - from:
        - podSelector: {}
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-from-openshift-ingress
spec:
  podSelector: {}
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              policy-group.network.openshift.io/ingress: ""` },
      sources: [OCP('networking', 'Network policy'), K8S('concepts/services-networking/network-policies/', 'Network Policies')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('With no host set, what hostname does a Route named web in project shop-dev get?', 'دون تحديد مضيف، ما اسم المضيف الذي يحصل عليه Route اسمه web في المشروع shop-dev؟'),
      options: ['web.shop-dev.svc.cluster.local', 'shop-dev.web.apps.<domain>', 'web-shop-dev.apps.<domain>', 'web.apps.<domain>/shop-dev'], answer: 2,
      why: t('Generated hosts follow <route>-<project>.<apps-domain>.', 'تتبع الأسماء المولَّدة الشكل <route>-<project>.<apps-domain>.') },
    { type: 'fill', q: t('Make the router forward encrypted traffic without decrypting it.', 'اجعل الموجّه يمرّر الحركة المشفّرة دون فك تشفيرها.'),
      template: 'tls:\n  termination: ___', options: ['passthrough', 'edge', 'reencrypt', 'Redirect'], answer: 0,
      why: t('Passthrough sends the TLS stream to the Pod untouched.', 'يرسل passthrough تدفق TLS إلى الـ Pod دون مساس.') },
    { type: 'tf', q: t('Path-based routing (spec.path) works with passthrough routes.', 'يعمل التوجيه حسب المسار (spec.path) مع Routes من نوع passthrough.'), answer: false,
      why: t('With passthrough the router cannot see the HTTP path because it never decrypts.', 'مع passthrough لا يرى الموجّه مسار HTTP لأنه لا يفك التشفير أبدًا.') },
    { type: 'mcq', q: t('Which insecureEdgeTerminationPolicy sends plain-HTTP visitors to HTTPS?', 'أي قيمة لـ insecureEdgeTerminationPolicy تحوّل زوار HTTP العادي إلى HTTPS؟'),
      options: ['Allow', 'Redirect', 'None', 'Passthrough'], answer: 1,
      why: t('Redirect answers HTTP with a redirect to the HTTPS URL.', 'يرد Redirect على HTTP بتحويل إلى رابط HTTPS.') },
    { type: 'mcq', q: t('After adding a deny-by-default ingress policy, the Route returns 503. What is missing?', 'بعد إضافة سياسة منع افتراضي للحركة الواردة، يُرجع الـ Route الخطأ 503. ما الناقص؟'),
      options: ['A Service of type LoadBalancer', 'A new TLS certificate', 'An EgressFirewall', 'A policy allowing traffic from the openshift-ingress namespace'], answer: 3,
      why: t('Router Pods live in openshift-ingress; allow them with the policy-group.network.openshift.io/ingress label selector.', 'تعيش Pods الموجّه في openshift-ingress، فاسمح لها بمحدِّد الوسم policy-group.network.openshift.io/ingress.') },
    { type: 'order', q: t('Order the path of an HTTPS request through an edge Route.', 'رتّب مسار طلب HTTPS عبر Route من نوع edge.'),
      items: t(['The browser resolves the host to the router via the *.apps wildcard DNS', 'The HAProxy router terminates TLS', 'The router forwards plain HTTP to a Pod endpoint of the Service', 'The Pod handles the request and responds'],
        ['يحلّ المتصفح اسم المضيف إلى الموجّه عبر DNS الشامل *.apps', 'ينهي موجّه HAProxy اتصال TLS', 'يمرّر الموجّه HTTP عاديًا إلى نقطة Pod تابعة للـ Service', 'يعالج الـ Pod الطلب ويرد']),
      why: t('DNS, then TLS ends at the router (edge), then plain HTTP to the endpoint.', 'DNS أولًا، ثم ينتهي TLS عند الموجّه (edge)، ثم HTTP عادي إلى النقطة.') },
    { type: 'bug', q: t('Which line makes this Route invalid?', 'أي سطر يجعل هذا الـ Route غير صالح؟'),
      lines: ['apiVersion: networking.k8s.io/v1', 'kind: Route', 'metadata:', '  name: web', 'spec:', '  to: {kind: Service, name: web}'], answer: 0,
      why: t('Route is in route.openshift.io/v1; networking.k8s.io/v1 holds Ingress and NetworkPolicy.', 'ينتمي Route إلى route.openshift.io/v1، أما networking.k8s.io/v1 ففيها Ingress وNetworkPolicy.') },
    { type: 'tf', q: t('A Kubernetes Ingress object works on OpenShift because the platform creates Routes for it.', 'يعمل كائن Ingress من Kubernetes على OpenShift لأن المنصة تنشئ له Routes.'), answer: true,
      why: t('The ingress-to-route controller turns each Ingress into managed Routes.', 'يحوّل متحكم ingress-to-route كل Ingress إلى Routes مُدارة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Publish "Dijlah Tours", a front end and an API in one project, under one hostname: / goes to the front end and /api to the API, both with edge TLS and HTTP → HTTPS redirect. Add a v2 API and send 20% of /api traffic to it with weights. Finally isolate the project with deny-by-default plus the policies needed for same-namespace traffic and the router, and prove the site still works.',
      'انشر "Dijlah Tours"، واجهة أمامية وواجهة برمجية في مشروع واحد، تحت اسم مضيف واحد: يذهب / إلى الواجهة الأمامية و/api إلى الواجهة البرمجية، كلاهما بـ TLS من نوع edge مع تحويل HTTP ← HTTPS. أضف نسخة v2 من الواجهة البرمجية ووجّه إليها 20% من حركة /api بالأوزان. أخيرًا اعزل المشروع بالمنع الافتراضي مع السياسات اللازمة لحركة الـ namespace نفسه والموجّه، وأثبت أن الموقع ما زال يعمل.'),
    checklist: t(['Both Routes share one host and differ only by spec.path', 'tls.termination is edge with insecureEdgeTerminationPolicy: Redirect', 'curl -I http://<host> returns a redirect to https', 'Weights are 80/20 and visible in oc get route api -o yaml', 'deny-by-default, allow-same-namespace and allow-from-openshift-ingress policies exist', 'All YAML uses route.openshift.io/v1 and networking.k8s.io/v1 correctly'],
      ['يتشارك الـ Routes اسم مضيف واحدًا ويختلفان في spec.path فقط', 'قيمة tls.termination هي edge مع insecureEdgeTerminationPolicy: Redirect', 'يُرجع curl -I http://<host> تحويلًا إلى https', 'الأوزان 80/20 وتظهر في oc get route api -o yaml', 'توجد سياسات deny-by-default وallow-same-namespace وallow-from-openshift-ingress', 'تستخدم كل ملفات YAML القيمتين route.openshift.io/v1 وnetworking.k8s.io/v1 بشكل صحيح']),
    xp: 50,
  },
};

/* ============================== op5 ============================== */
const op5 = {
  id: 'op5', level: 'advanced', icon: 'Database',
  title: t('Configuration & Storage', 'الإعدادات والتخزين'),
  desc: t('ConfigMaps and Secrets with oc create, oc set env and oc set volume, PersistentVolumeClaims and storage classes (and OpenShift Data Foundation), OpenShift Templates with oc process, Helm charts in the console, and resource quotas and limit ranges per project.',
    'الـ ConfigMaps والـ Secrets باستخدام oc create وoc set env وoc set volume، وPersistentVolumeClaims وفئات التخزين (وOpenShift Data Foundation)، وقوالب OpenShift مع oc process، ومخططات Helm في الواجهة، وحصص الموارد وحدودها لكل مشروع.'),
  lessons: [
    {
      id: 'op5-1', minutes: 8, title: t('ConfigMaps, Secrets and oc set env', 'الـ ConfigMaps والـ Secrets والأمر oc set env'),
      points: {
        en: [
          'ConfigMaps and Secrets are the same Kubernetes objects you already know; oc create configmap and oc create secret generic build them from literals, files or env files.',
          'oc set env deployment/web --from=configmap/web-config injects every key as an environment variable; --from=secret/db-creds does the same for a Secret.',
          'oc set env deployment/web LOG_LEVEL=debug sets one variable, LOG_LEVEL- removes it, and --list prints what the Pod template currently has.',
          'Any change made with oc set env edits the Pod template, so the Deployment rolls out new Pods automatically.',
          'Editing the ConfigMap itself does not restart Pods that read it as environment variables; run oc rollout restart deployment/web afterwards.',
          'Secrets are only base64-encoded, not encrypted, in YAML: never commit them to Git; use Sealed Secrets, External Secrets or a vault, and let admins enable etcd encryption.',
        ],
        ar: [
          'الـ ConfigMaps والـ Secrets هي كائنات Kubernetes نفسها التي تعرفها، ويبنيها oc create configmap وoc create secret generic من قيم مباشرة أو ملفات أو ملفات env.',
          'يحقن oc set env deployment/web --from=configmap/web-config كل مفتاح كمتغير بيئة، ويفعل --from=secret/db-creds الشيء نفسه مع Secret.',
          'يضبط oc set env deployment/web LOG_LEVEL=debug متغيرًا واحدًا، ويحذفه LOG_LEVEL-، ويطبع --list ما يحمله قالب الـ Pod حاليًا.',
          'أي تغيير بـ oc set env يعدّل قالب الـ Pod، لذا ينشر الـ Deployment نسخًا جديدة من الـ Pods تلقائيًا.',
          'تعديل الـ ConfigMap نفسه لا يعيد تشغيل الـ Pods التي تقرؤه كمتغيرات بيئة، فنفّذ oc rollout restart deployment/web بعد ذلك.',
          'الـ Secrets مرمّزة بـ base64 فقط وليست مشفّرة في YAML: لا ترفعها إلى Git أبدًا، واستخدم Sealed Secrets أو External Secrets أو خزنة أسرار، ودع المسؤولين يفعّلون تشفير etcd.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc create configmap web-config --from-literal=CITY=Baghdad --from-literal=CURRENCY=IQD
oc create secret generic db-creds --from-literal=DB_USER=shop --from-literal=DB_PASSWORD='change-me'

oc set env deployment/web --from=configmap/web-config
oc set env deployment/web --from=secret/db-creds
oc set env deployment/web LOG_LEVEL=debug
oc set env deployment/web --list

oc edit configmap web-config && oc rollout restart deployment/web` },
      sources: [OCP('nodes', 'Working with pods — ConfigMaps and Secrets'), K8S('concepts/configuration/secret/', 'Secrets')],
    },
    {
      id: 'op5-2', minutes: 7, title: t('Mounting config with oc set volume', 'تركيب الإعدادات بـ oc set volume'),
      points: {
        en: [
          'Files are often better than environment variables for config: oc set volume mounts a ConfigMap or Secret as a directory where each key becomes a file.',
          'oc set volume deployment/web --add --name=config --type=configmap --configmap-name=web-config --mount-path=/etc/web adds the volume and the mount in one command.',
          'Use --type=secret --secret-name=web-tls for certificates; mounted Secret files are kept in memory (tmpfs) on the node.',
          'Mounted ConfigMap files are refreshed by the kubelet after a short delay when the ConfigMap changes (unless mounted with subPath), so apps that re-read files can pick up changes without a restart.',
          'oc set volume deployment/web --list shows all volumes; --remove --name=config deletes one.',
        ],
        ar: [
          'الملفات غالبًا أفضل من متغيرات البيئة للإعدادات: يركّب oc set volume كائن ConfigMap أو Secret كمجلد يصبح فيه كل مفتاح ملفًا.',
          'يضيف oc set volume deployment/web --add --name=config --type=configmap --configmap-name=web-config --mount-path=/etc/web وحدة التخزين ونقطة التركيب بأمر واحد.',
          'استخدم --type=secret --secret-name=web-tls للشهادات، وتُحفظ ملفات الـ Secret المركّبة في الذاكرة (tmpfs) على العقدة.',
          'يحدّث الـ kubelet ملفات الـ ConfigMap المركّبة بعد تأخير قصير عند تغيّره (ما لم تُركَّب بـ subPath)، فالتطبيقات التي تعيد قراءة الملفات تلتقط التغيير دون إعادة تشغيل.',
          'يعرض oc set volume deployment/web --list كل وحدات التخزين، ويحذف --remove --name=config واحدة منها.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc set volume deployment/web --add --name=config \
  --type=configmap --configmap-name=web-config --mount-path=/etc/web

oc set volume deployment/web --add --name=tls \
  --type=secret --secret-name=web-tls --mount-path=/etc/tls

oc set volume deployment/web --list
oc rsh deployment/web ls /etc/web` },
      sources: [OCP('nodes', 'Working with volumes')],
    },
    {
      id: 'op5-3', minutes: 8, title: t('PersistentVolumeClaims, storage classes and ODF', 'PersistentVolumeClaims وفئات التخزين وODF'),
      points: {
        en: [
          'Persistent storage works through PVCs: you request a size and access mode, and the default StorageClass provisions a PersistentVolume dynamically (oc get storageclass shows which is default).',
          'Access modes: ReadWriteOnce (one node), ReadWriteOncePod (one Pod), ReadWriteMany (many nodes, needs file storage such as CephFS or NFS) and ReadOnlyMany.',
          'oc set volume deployment/db --add --type=pvc --claim-name=db-data --claim-size=5Gi --mount-path=/var/lib/pgsql/data creates the claim and mounts it in one step.',
          'A ReadWriteOnce volume plus a RollingUpdate Deployment can deadlock when the new Pod lands on another node; use the Recreate strategy or a StatefulSet for databases.',
          'OpenShift Data Foundation (ODF) is Red Hat\'s Ceph-based storage operator: it provides block (RWO), file (RWX) and S3-compatible object storage from the cluster\'s own disks or cloud volumes.',
        ],
        ar: [
          'يعمل التخزين الدائم عبر الـ PVCs: تطلب حجمًا ونمط وصول، فتجهّز فئة التخزين الافتراضية PersistentVolume ديناميكيًا (يُظهر oc get storageclass أيها الافتراضية).',
          'أنماط الوصول: ReadWriteOnce (عقدة واحدة) وReadWriteOncePod (Pod واحد) وReadWriteMany (عدة عُقد، ويحتاج تخزين ملفات مثل CephFS أو NFS) وReadOnlyMany.',
          'ينشئ oc set volume deployment/db --add --type=pvc --claim-name=db-data --claim-size=5Gi --mount-path=/var/lib/pgsql/data المطالبة ويركّبها بخطوة واحدة.',
          'وحدة ReadWriteOnce مع Deployment بنمط RollingUpdate قد تتعطل عندما يقع الـ Pod الجديد على عقدة أخرى، فاستخدم استراتيجية Recreate أو StatefulSet لقواعد البيانات.',
          'OpenShift Data Foundation (ODF) مشغّل التخزين من Red Hat المبني على Ceph: يوفر تخزين كتل (RWO) وملفات (RWX) وتخزين كائنات متوافقًا مع S3 من أقراص العنقود نفسه أو وحدات السحابة.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: uploads
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 5Gi
  # storageClassName: ocs-storagecluster-ceph-rbd   # an ODF block class; omit to use the default` },
      sources: [OCP('storage', 'Storage'), { label: 'Red Hat — OpenShift Data Foundation', url: 'https://www.redhat.com/en/technologies/cloud-computing/openshift-data-foundation' }],
    },
    {
      id: 'op5-4', minutes: 9, title: t('Templates with oc process, and Helm charts', 'القوالب مع oc process ومخططات Helm'),
      points: {
        en: [
          'An OpenShift Template (template.openshift.io/v1) is a list of objects with ${PARAM} placeholders and a parameters section with defaults, required flags and generated values.',
          'oc process -f web-template.yaml -p NAME=shop renders the objects; pipe the result to oc apply -f - to create them. oc process --parameters -f lists the parameters.',
          'Use ${{PARAM}} (double braces) for non-string values such as replicas: ${{REPLICAS}}; generate: expression with from: "[a-zA-Z0-9]{16}" creates random passwords.',
          'Templates stored in a project (or the shared openshift namespace) can be instantiated with oc new-app --template=<name> or from the console catalog.',
          'Helm charts are also first-class: the console lists charts from configured HelmChartRepository resources (including Red Hat\'s certified charts), and the helm CLI works with your oc login context.',
          'Rule of thumb: Templates for simple, OpenShift-only bundles; Helm or Kustomize when you need portability across clusters or GitOps.',
        ],
        ar: [
          'قالب OpenShift (template.openshift.io/v1) قائمة كائنات بعناصر نائبة ${PARAM} وقسم parameters بقيم افتراضية وحقول إلزامية وقيم مولَّدة.',
          'يعرض oc process -f web-template.yaml -p NAME=shop الكائنات بعد التعويض، ومرّر الناتج إلى oc apply -f - لإنشائها، ويسرد oc process --parameters -f المعاملات.',
          'استخدم ${{PARAM}} (قوسين مزدوجين) للقيم غير النصية مثل replicas: ${{REPLICAS}}، وينشئ generate: expression مع from: "[a-zA-Z0-9]{16}" كلمات مرور عشوائية.',
          'القوالب المحفوظة في مشروع (أو في namespace المشترك openshift) يمكن إنشاؤها بـ oc new-app --template=<name> أو من كتالوج الواجهة.',
          'مخططات Helm مدعومة كذلك: تسرد الواجهة المخططات من موارد HelmChartRepository المُعدّة (ومنها مخططات Red Hat المعتمدة)، وتعمل أداة helm مع سياق oc login الخاص بك.',
          'قاعدة عملية: القوالب للحزم البسيطة الخاصة بـ OpenShift، وHelm أو Kustomize عندما تحتاج قابلية النقل بين العناقيد أو GitOps.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: template.openshift.io/v1
kind: Template
metadata:
  name: web-template
parameters:
  - name: NAME
    required: true
  - name: REPLICAS
    value: "2"
  - name: DB_PASSWORD
    generate: expression
    from: "[a-zA-Z0-9]{16}"
objects:
  - apiVersion: v1
    kind: Secret
    metadata:
      name: ${'$'}{NAME}-db
    stringData:
      DB_PASSWORD: ${'$'}{DB_PASSWORD}
  - apiVersion: apps/v1
    kind: Deployment
    metadata:
      name: ${'$'}{NAME}
    spec:
      replicas: ${'$'}{{REPLICAS}}
      selector:
        matchLabels:
          app: ${'$'}{NAME}
      template:
        metadata:
          labels:
            app: ${'$'}{NAME}
        spec:
          containers:
            - name: web
              image: quay.io/example/web:1.0
              envFrom:
                - secretRef:
                    name: ${'$'}{NAME}-db
# oc process -f web-template.yaml -p NAME=shop | oc apply -f -` },
      sources: [OCP('openshift_images', 'Using templates'), { label: 'Helm Docs — Using Helm', url: 'https://helm.sh/docs/intro/using_helm/' }],
    },
    {
      id: 'op5-5', minutes: 8, title: t('Resource quotas and limit ranges per project', 'حصص الموارد وحدودها لكل مشروع'),
      points: {
        en: [
          'A ResourceQuota caps the total a project may use: requests.cpu, limits.memory, number of pods, PVCs, total storage, and object counts like count/routes.route.openshift.io.',
          'When a quota covers CPU or memory, every new Pod must declare requests and limits, otherwise it is rejected; a LimitRange solves this by injecting defaults.',
          'A LimitRange sets per-container defaults (default, defaultRequest) and bounds (min, max), and can also limit PVC sizes.',
          'oc describe quota and oc describe limits show usage against the limits, the first place to look when a Deployment stops creating Pods.',
          'ClusterResourceQuota (quota.openshift.io/v1) applies one quota across many projects, for example all projects requested by one user: oc create clusterquota for-alice --project-annotation-selector=openshift.io/requester=alice --hard=pods=10.',
          'Admins usually add a quota and limit range to the project request template so every self-service project gets them automatically, as the Developer Sandbox does.',
        ],
        ar: [
          'تحدّ ResourceQuota مما يستهلكه المشروع إجمالًا: requests.cpu وlimits.memory وعدد الـ pods والـ PVCs والتخزين الكلي وأعداد الكائنات مثل count/routes.route.openshift.io.',
          'عندما تغطي الحصة المعالج أو الذاكرة يجب أن يعلن كل Pod جديد requests وlimits وإلا يُرفض، وتحل LimitRange ذلك بحقن قيم افتراضية.',
          'تضبط LimitRange قيمًا افتراضية لكل حاوية (default وdefaultRequest) وحدودًا (min وmax)، ويمكنها أيضًا تحديد أحجام الـ PVC.',
          'يعرض oc describe quota وoc describe limits الاستهلاك مقابل الحدود، وهو أول مكان تنظر فيه عندما يتوقف Deployment عن إنشاء Pods.',
          'يطبّق ClusterResourceQuota (quota.openshift.io/v1) حصة واحدة على عدة مشاريع، مثل كل المشاريع التي طلبها مستخدم واحد: oc create clusterquota for-alice --project-annotation-selector=openshift.io/requester=alice --hard=pods=10.',
          'يضيف المسؤولون عادةً حصة وحدودًا إلى قالب طلب المشاريع لتحصل كل المشاريع الذاتية عليها تلقائيًا، كما يفعل Developer Sandbox.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: ResourceQuota
metadata:
  name: shop-quota
spec:
  hard:
    requests.cpu: "2"
    requests.memory: 4Gi
    limits.cpu: "4"
    limits.memory: 8Gi
    pods: "20"
    persistentvolumeclaims: "5"
    count/routes.route.openshift.io: "10"
---
apiVersion: v1
kind: LimitRange
metadata:
  name: shop-limits
spec:
  limits:
    - type: Container
      defaultRequest:
        cpu: 100m
        memory: 128Mi
      default:
        cpu: 500m
        memory: 512Mi
      max:
        cpu: "2"
        memory: 2Gi` },
      sources: [OCP('building_applications', 'Quotas'), K8S('concepts/policy/limit-range/', 'Limit Ranges')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which access mode lets Pods on many nodes write to the same volume?', 'أي نمط وصول يتيح لـ Pods على عدة عُقد الكتابة على وحدة التخزين نفسها؟'),
      options: ['ReadWriteOnce', 'ReadWriteOncePod', 'ReadWriteMany', 'ReadOnlyMany'], answer: 2,
      why: t('RWX needs shared file storage such as CephFS (ODF) or NFS.', 'يحتاج RWX تخزين ملفات مشتركًا مثل CephFS (ضمن ODF) أو NFS.') },
    { type: 'tf', q: t('Editing a ConfigMap automatically restarts Pods that read it through environment variables.', 'تعديل ConfigMap يعيد تلقائيًا تشغيل الـ Pods التي تقرؤه عبر متغيرات البيئة.'), answer: false,
      why: t('Env vars are read at container start; run oc rollout restart.', 'تُقرأ متغيرات البيئة عند بدء الحاوية، فنفّذ oc rollout restart.') },
    { type: 'fill', q: t('Inject every key of the ConfigMap as environment variables.', 'احقن كل مفاتيح الـ ConfigMap كمتغيرات بيئة.'),
      template: 'oc set env deployment/web --___=configmap/web-config', options: ['from', 'env', 'file', 'source'], answer: 0,
      why: t('--from=configmap/<name> (or secret/<name>) imports all keys.', 'يستورد --from=configmap/<name> (أو secret/<name>) كل المفاتيح.') },
    { type: 'mcq', q: t('In an OpenShift Template, how do you substitute a parameter as a number for replicas?', 'في قالب OpenShift، كيف تعوّض معاملًا كرقم في replicas؟'),
      options: ['replicas: ${{REPLICAS}}', 'replicas: "${REPLICAS}"', 'replicas: $(REPLICAS)', 'replicas: {{ .Values.replicas }}'], answer: 0,
      why: t('Double braces produce a non-string value; the last option is Helm syntax.', 'الأقواس المزدوجة تنتج قيمة غير نصية، والخيار الأخير صيغة Helm.') },
    { type: 'mcq', q: t('A project has a CPU quota and a Pod without resources is rejected. What fixes it for every future Pod?', 'لدى مشروع حصة للمعالج ورُفض Pod بلا موارد. ما الذي يصلح ذلك لكل Pod مستقبلي؟'),
      options: ['A bigger ResourceQuota', 'A ClusterResourceQuota', 'A NetworkPolicy', 'A LimitRange with default and defaultRequest'], answer: 3,
      why: t('A LimitRange injects default requests and limits into containers that do not set them.', 'تحقن LimitRange طلبات وحدودًا افتراضية في الحاويات التي لا تحددها.') },
    { type: 'order', q: t('Order the steps to deploy from an OpenShift Template file.', 'رتّب خطوات النشر من ملف قالب OpenShift.'),
      items: t(['Write the Template with parameters and objects', 'List its parameters with oc process --parameters -f web.yaml', 'Render it with oc process -f web.yaml -p NAME=shop', 'Pipe the output to oc apply -f -'],
        ['اكتب القالب مع parameters وobjects', 'اعرض معاملاته بـ oc process --parameters -f web.yaml', 'اعرضه بعد التعويض بـ oc process -f web.yaml -p NAME=shop', 'مرّر الناتج إلى oc apply -f -']),
      why: t('Author, inspect parameters, render, then apply.', 'اكتب، ثم افحص المعاملات، ثم اعرض بعد التعويض، ثم طبّق.') },
    { type: 'bug', q: t('Which line makes this PVC invalid?', 'أي سطر يجعل هذا الـ PVC غير صالح؟'),
      lines: ['apiVersion: v1', 'kind: PersistentVolumeClaim', 'metadata:', '  name: uploads', 'spec:', '  accessModes: [ReadWriteAll]', '  resources: {requests: {storage: 5Gi}}'], answer: 5,
      why: t('ReadWriteAll does not exist; use ReadWriteOnce, ReadWriteOncePod, ReadWriteMany or ReadOnlyMany.', 'لا يوجد ReadWriteAll، استخدم ReadWriteOnce أو ReadWriteOncePod أو ReadWriteMany أو ReadOnlyMany.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Package "Mutanabbi Books" (web app + PostgreSQL) as an OpenShift Template with parameters NAME, REPLICAS and a generated DB_PASSWORD. The app reads non-secret settings from a ConfigMap mounted at /etc/books and credentials from a Secret as env vars; PostgreSQL stores data on a 2Gi PVC with the Recreate strategy. Add a ResourceQuota and LimitRange to the project and show the usage.',
      'حزّم "Mutanabbi Books" (تطبيق ويب + PostgreSQL) كقالب OpenShift بالمعاملات NAME وREPLICAS وDB_PASSWORD مولَّد. يقرأ التطبيق الإعدادات غير السرية من ConfigMap مركّب على /etc/books وبيانات الدخول من Secret كمتغيرات بيئة، ويخزّن PostgreSQL بياناته على PVC بحجم 2Gi مع استراتيجية Recreate. أضف ResourceQuota وLimitRange إلى المشروع واعرض الاستهلاك.'),
    checklist: t(['oc process --parameters -f books.yaml lists NAME, REPLICAS and DB_PASSWORD', 'replicas uses ${{REPLICAS}} and the password uses generate: expression', 'The ConfigMap is mounted with a volume, the Secret is consumed with envFrom or oc set env', 'The database Deployment uses strategy Recreate with a ReadWriteOnce PVC', 'Deleting the database Pod keeps the data', 'oc describe quota shows usage below the hard limits', 'No real password is committed to Git'],
      ['يسرد oc process --parameters -f books.yaml المعاملات NAME وREPLICAS وDB_PASSWORD', 'يستخدم replicas الصيغة ${{REPLICAS}} وتستخدم كلمة المرور generate: expression', 'الـ ConfigMap مركّب كوحدة تخزين، والـ Secret مستخدم عبر envFrom أو oc set env', 'يستخدم Deployment قاعدة البيانات استراتيجية Recreate مع PVC بنمط ReadWriteOnce', 'حذف Pod قاعدة البيانات يُبقي البيانات', 'يُظهر oc describe quota استهلاكًا أقل من الحدود', 'لا تُرفع أي كلمة مرور حقيقية إلى Git']),
    xp: 50,
  },
};

/* ============================== op6 ============================== */
const op6 = {
  id: 'op6', level: 'advanced', icon: 'ShieldCheck',
  title: t('Security: Identity, RBAC & SCCs', 'الأمان: الهوية وRBAC وSCC'),
  desc: t('The OAuth server and identity providers, users and groups, RBAC with oc adm policy, Security Context Constraints and the restricted-v2 default, arbitrary UIDs and how to build images that run as non-root with group 0 permissions, service accounts, the internal image registry and pull secrets.',
    'خادم OAuth ومزوّدو الهوية، والمستخدمون والمجموعات، وRBAC باستخدام oc adm policy، وقيود سياق الأمان SCC والقيد الافتراضي restricted-v2، والمعرّفات العشوائية للمستخدمين وكيف تبني صورًا تعمل بغير root مع صلاحيات المجموعة 0، وحسابات الخدمة، وسجل الصور الداخلي وأسرار السحب.'),
  lessons: [
    {
      id: 'op6-1', minutes: 9, title: t('Authentication and identity providers', 'المصادقة ومزوّدو الهوية'),
      points: {
        en: [
          'OpenShift runs its own OAuth server: oc login and the console send you there, and it issues the sha256~ tokens that the API accepts.',
          'Identity providers are configured in the cluster-scoped OAuth resource named cluster (config.openshift.io/v1); supported types include HTPasswd, LDAP, Keystone, GitHub, GitLab, Google, OpenID Connect, Basic authentication and Request header.',
          'HTPasswd is the quickest for labs: create a file with htpasswd -c -B -b, store it as a Secret in the openshift-config namespace, then reference it from the OAuth resource.',
          'The authentication operator rolls out new oauth-openshift Pods in openshift-authentication after each change; wait for them before testing logins.',
          'A fresh install has a temporary kubeadmin user; once a real identity provider works and someone else has cluster-admin, remove it with oc delete secret kubeadmin -n kube-system.',
          'mappingMethod: claim (the default) maps each identity to a user of the same name and refuses a second provider claiming that name; other methods are lookup, add and generate.',
        ],
        ar: [
          'يشغّل OpenShift خادم OAuth خاصًا به: يرسلك إليه oc login والواجهة، ويصدر رموز sha256~ التي تقبلها الـ API.',
          'يُعدّ مزوّدو الهوية في مورد OAuth على مستوى العنقود المسمى cluster (config.openshift.io/v1)، والأنواع المدعومة تشمل HTPasswd وLDAP وKeystone وGitHub وGitLab وGoogle وOpenID Connect وBasic authentication وRequest header.',
          'HTPasswd هو الأسرع للمختبرات: أنشئ ملفًا بـ htpasswd -c -B -b، واحفظه كـ Secret في namespace المسمى openshift-config، ثم أشر إليه من مورد OAuth.',
          'ينشر مشغّل المصادقة Pods جديدة باسم oauth-openshift في openshift-authentication بعد كل تغيير، فانتظرها قبل اختبار تسجيل الدخول.',
          'التنصيب الجديد فيه مستخدم مؤقت kubeadmin، وبعد أن يعمل مزوّد هوية حقيقي ويحصل شخص آخر على cluster-admin احذفه بـ oc delete secret kubeadmin -n kube-system.',
          'القيمة mappingMethod: claim (الافتراضية) تربط كل هوية بمستخدم بالاسم نفسه وترفض مزوّدًا ثانيًا يطالب بالاسم ذاته، والطرق الأخرى هي lookup وadd وgenerate.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# htpasswd -c -B -b users.htpasswd alice 'Str0ng-Pass'
# oc create secret generic htpass-secret --from-file=htpasswd=users.htpasswd -n openshift-config
apiVersion: config.openshift.io/v1
kind: OAuth
metadata:
  name: cluster
spec:
  identityProviders:
    - name: local_users
      mappingMethod: claim
      type: HTPasswd
      htpasswd:
        fileData:
          name: htpass-secret` },
      sources: [OCP('authentication_and_authorization', 'Configuring identity providers')],
    },
    {
      id: 'op6-2', minutes: 8, title: t('Users, groups and RBAC with oc adm policy', 'المستخدمون والمجموعات وRBAC بـ oc adm policy'),
      points: {
        en: [
          'User and Identity objects (user.openshift.io/v1) are created on first login; Groups are created by admins or synced from LDAP with oc adm groups sync.',
          'Authorization is standard Kubernetes RBAC: Roles and ClusterRoles bound with RoleBindings; OpenShift ships ready-made cluster roles such as admin, edit, view, basic-user, self-provisioner and cluster-admin.',
          'oc adm policy add-role-to-user edit alice -n shop-dev creates the RoleBinding for you; add-role-to-group, remove-role-from-user and add-cluster-role-to-user follow the same pattern.',
          'Check access with oc auth can-i create routes -n shop-dev --as=sara, or ask the reverse question with oc adm policy who-can delete pods -n shop-prod.',
          'By default every authenticated user can create projects through the self-provisioner role; companies often remove it from the system:authenticated:oauth group and create projects centrally.',
        ],
        ar: [
          'تُنشأ كائنات User وIdentity (user.openshift.io/v1) عند أول تسجيل دخول، أما المجموعات (Groups) فينشئها المسؤولون أو تُزامَن من LDAP بـ oc adm groups sync.',
          'التفويض هو RBAC القياسي في Kubernetes: أدوار Roles وClusterRoles مربوطة بـ RoleBindings، ويأتي OpenShift بأدوار جاهزة على مستوى العنقود مثل admin وedit وview وbasic-user وself-provisioner وcluster-admin.',
          'ينشئ oc adm policy add-role-to-user edit alice -n shop-dev الـ RoleBinding نيابة عنك، وتتبع add-role-to-group وremove-role-from-user وadd-cluster-role-to-user النمط نفسه.',
          'تحقق من الصلاحية بـ oc auth can-i create routes -n shop-dev --as=sara، أو اسأل السؤال المعاكس بـ oc adm policy who-can delete pods -n shop-prod.',
          'افتراضيًا يستطيع كل مستخدم مصادَق إنشاء مشاريع عبر دور self-provisioner، وكثير من الشركات تزيله من مجموعة system:authenticated:oauth وتنشئ المشاريع مركزيًا.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc adm groups new shop-devs alice ali
oc adm policy add-role-to-group edit shop-devs -n shop-dev
oc adm policy add-role-to-user view sara -n shop-prod
oc adm policy add-cluster-role-to-user cluster-admin alice

oc auth can-i delete deployments -n shop-prod --as=sara   # no
oc adm policy who-can create routes -n shop-dev

# stop self-service project creation
oc adm policy remove-cluster-role-from-group self-provisioner system:authenticated:oauth` },
      sources: [OCP('authentication_and_authorization', 'Using RBAC to define and apply permissions')],
    },
    {
      id: 'op6-3', minutes: 9, title: t('Security Context Constraints and restricted-v2', 'قيود سياق الأمان SCC وrestricted-v2'),
      points: {
        en: [
          'Security Context Constraints (SCCs) are OpenShift\'s admission policy for Pods: they decide which user IDs, capabilities, volumes, host access and SELinux settings a Pod may use.',
          'Since OpenShift 4.11 the default for authenticated users is restricted-v2: run as a UID from the project\'s range, no privilege escalation, all capabilities dropped (NET_BIND_SERVICE may be added back) and the runtime/default seccomp profile.',
          'Other built-in SCCs include nonroot-v2 (any non-zero UID), anyuid (any UID including root), hostnetwork-v2 and privileged; grant them to a service account, never to the default one used by everything.',
          'oc adm policy add-scc-to-user anyuid -z legacy-sa grants an SCC by giving the service account the use permission on it; then run the workload with oc set serviceaccount deployment/legacy legacy-sa.',
          'The admitted SCC is recorded on each Pod in the openshift.io/scc annotation, the first thing to check when a Pod is rejected or behaves differently than on plain Kubernetes.',
          'OpenShift also labels namespaces for Kubernetes Pod Security Admission automatically, keeping both systems in agreement.',
        ],
        ar: [
          'قيود سياق الأمان (SCC) هي سياسة القبول في OpenShift للـ Pods: تقرر معرّفات المستخدمين والقدرات (capabilities) ووحدات التخزين والوصول إلى المضيف وإعدادات SELinux المسموحة للـ Pod.',
          'منذ OpenShift 4.11 الافتراضي للمستخدمين المصادَقين هو restricted-v2: التشغيل بمعرّف مستخدم من نطاق المشروع، ولا تصعيد صلاحيات، وإسقاط كل القدرات (يمكن إعادة NET_BIND_SERVICE)، وملف seccomp من نوع runtime/default.',
          'من الـ SCCs المدمجة الأخرى nonroot-v2 (أي معرّف غير صفري) وanyuid (أي معرّف بما فيه root) وhostnetwork-v2 وprivileged، وامنحها لحساب خدمة مخصص لا للحساب default الذي يستخدمه الجميع.',
          'يمنح oc adm policy add-scc-to-user anyuid -z legacy-sa قيدًا عبر إعطاء حساب الخدمة صلاحية use عليه، ثم شغّل حِمل العمل بـ oc set serviceaccount deployment/legacy legacy-sa.',
          'يُسجَّل الـ SCC الذي قُبل به كل Pod في التعليق التوضيحي openshift.io/scc، وهو أول ما تفحصه عندما يُرفض Pod أو يتصرف بشكل مختلف عن Kubernetes المجرّد.',
          'يضع OpenShift أيضًا وسوم Pod Security Admission الخاصة بـ Kubernetes على الـ namespaces تلقائيًا، ليبقى النظامان متوافقين.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc get scc                                   # restricted-v2, nonroot-v2, anyuid, privileged...
oc describe scc restricted-v2

oc get pod web-7d9f8c-x2k4p -o jsonpath='{.metadata.annotations.openshift\.io/scc}'
# restricted-v2

# a legacy image that truly needs a fixed UID
oc create serviceaccount legacy-sa
oc adm policy add-scc-to-user anyuid -z legacy-sa
oc set serviceaccount deployment/legacy legacy-sa` },
      sources: [OCP('authentication_and_authorization', 'Managing security context constraints')],
    },
    {
      id: 'op6-4', minutes: 8, title: t('Arbitrary UIDs: building images that run anywhere', 'المعرّفات العشوائية: بناء صور تعمل في أي مكان'),
      points: {
        en: [
          'Under restricted-v2 the container runs with a random high UID taken from the project annotation openshift.io/sa.scc.uid-range (for example 1000680000/10000), ignoring the USER in the image.',
          'That UID is always a member of the root group (GID 0), so the portable fix is to give group 0 the same permissions as the owner on every path the app writes: chgrp -R 0 /app && chmod -R g=u /app.',
          'Listen on a port above 1024 (8080 is the convention) because binding to 80 or 443 needs root or the NET_BIND_SERVICE capability.',
          'Do not depend on a named user in /etc/passwd; Red Hat UBI images and S2I builders already handle the arbitrary UID for you.',
          'Images like the official nginx or older database images that chown files at start-up or write to /var/run fail with "permission denied"; prefer UBI-based or "unprivileged" variants instead of granting anyuid.',
        ],
        ar: [
          'في ظل restricted-v2 تعمل الحاوية بمعرّف مستخدم عالٍ عشوائي مأخوذ من التعليق التوضيحي للمشروع openshift.io/sa.scc.uid-range (مثل 1000680000/10000) متجاهلة قيمة USER في الصورة.',
          'هذا المعرّف عضو دائمًا في مجموعة root (أي GID 0)، لذا الحل القابل للنقل هو منح المجموعة 0 صلاحيات المالك نفسها على كل مسار يكتب فيه التطبيق: chgrp -R 0 /app && chmod -R g=u /app.',
          'استمع على منفذ أعلى من 1024 (والعُرف 8080) لأن الربط على 80 أو 443 يحتاج root أو القدرة NET_BIND_SERVICE.',
          'لا تعتمد على مستخدم مسمّى في /etc/passwd، فصور Red Hat UBI وصور البناء S2I تتعامل مع المعرّف العشوائي نيابة عنك.',
          'الصور مثل nginx الرسمية أو صور قواعد البيانات القديمة التي تغيّر ملكية الملفات عند البدء أو تكتب في /var/run تفشل بخطأ "permission denied"، ففضّل النسخ المبنية على UBI أو النسخ "unprivileged" بدل منح anyuid.',
        ],
      },
      example: t('A Kirkuk team\'s Express API crashed with EACCES on /app/uploads; adding chgrp -R 0 and chmod -R g=u for that folder in the Containerfile fixed it without any SCC change.',
        'انهارت واجهة Express لفريق في كركوك بخطأ EACCES على /app/uploads، وإضافة chgrp -R 0 وchmod -R g=u لذلك المجلد في Containerfile أصلحت المشكلة دون أي تغيير في SCC.'),
      code: { lang: 'bash', src: String.raw`cat > Containerfile <<'EOF'
FROM registry.access.redhat.com/ubi9/nodejs-20
USER 0
COPY . /opt/app-root/src
RUN mkdir -p /opt/app-root/src/uploads && \
    chgrp -R 0 /opt/app-root/src && \
    chmod -R g=u /opt/app-root/src
USER 1001
EXPOSE 8080
CMD ["npm", "start"]
EOF

oc get project shop-dev -o jsonpath='{.metadata.annotations.openshift\.io/sa\.scc\.uid-range}'
oc rsh deployment/web id      # uid=1000680000 gid=0(root) ...` },
      sources: [OCP('images', 'Creating images — supporting arbitrary user IDs'), OCP('authentication_and_authorization', 'Managing security context constraints')],
    },
    {
      id: 'op6-5', minutes: 7, title: t('Service accounts', 'حسابات الخدمة'),
      points: {
        en: [
          'Every project gets service accounts automatically: default (used by Pods unless you choose another), builder (pushes build output to the registry) and, for DeploymentConfigs, deployer.',
          'Create a dedicated one per workload with oc create serviceaccount web-sa and attach it with oc set serviceaccount deployment/web web-sa.',
          'Grant it rights like a user, with -z for a service account in the current project: oc adm policy add-role-to-user view -z web-sa; across projects use system:serviceaccount:<project>:<name>.',
          'Pods receive short-lived, automatically rotated tokens through a projected volume; for an external CI system mint a token with oc create token ci-bot --duration=1h instead of storing a long-lived one.',
          'Least privilege: separate service accounts let you give only the CI bot edit rights, and only one legacy app a looser SCC.',
        ],
        ar: [
          'يحصل كل مشروع على حسابات خدمة تلقائيًا: default (تستخدمه الـ Pods ما لم تختر غيره) وbuilder (يرفع ناتج البناء إلى السجل) وdeployer لكائنات DeploymentConfig.',
          'أنشئ حسابًا مخصصًا لكل حِمل عمل بـ oc create serviceaccount web-sa واربطه بـ oc set serviceaccount deployment/web web-sa.',
          'امنحه صلاحيات كالمستخدم مع -z لحساب خدمة في المشروع الحالي: oc adm policy add-role-to-user view -z web-sa، وبين المشاريع استخدم system:serviceaccount:<project>:<name>.',
          'تتلقى الـ Pods رموزًا قصيرة العمر تُدوَّر تلقائيًا عبر وحدة تخزين مُسقطة (projected)، ولنظام CI خارجي أصدر رمزًا بـ oc create token ci-bot --duration=1h بدل تخزين رمز طويل العمر.',
          'أقل الصلاحيات: حسابات الخدمة المنفصلة تتيح لك منح صلاحية edit لروبوت CI وحده، وSCC أخف لتطبيق قديم واحد فقط.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc get serviceaccounts            # default, builder, ...
oc create serviceaccount ci-bot
oc adm policy add-role-to-user edit -z ci-bot -n shop-dev
oc create token ci-bot --duration=1h > /tmp/ci-token
oc set serviceaccount deployment/web web-sa` },
      sources: [OCP('authentication_and_authorization', 'Understanding and creating service accounts')],
    },
    {
      id: 'op6-6', minutes: 8, title: t('The internal registry and pull secrets', 'السجل الداخلي وأسرار السحب'),
      points: {
        en: [
          'The integrated image registry is run by the Image Registry Operator and reachable inside the cluster at image-registry.openshift-image-registry.svc:5000; builds push there and ImageStreams point there.',
          'Admins can expose it with a default route (defaultRoute: true on configs.imageregistry.operator.openshift.io/cluster) so you can podman login with your OpenShift token.',
          'Pulling across projects is controlled by RBAC: give the other project\'s service account the system:image-puller role in the source project.',
          'For private external registries create a docker-registry Secret and link it to the service account for pulls: oc secrets link default quay-pull --for=pull.',
          'The cluster-wide pull secret (pull-secret in openshift-config) holds Red Hat registry credentials; only admins edit it.',
        ],
        ar: [
          'يشغّل Image Registry Operator سجل الصور المدمج، ويمكن الوصول إليه داخل العنقود على image-registry.openshift-image-registry.svc:5000، وإليه ترفع عمليات البناء وإليه تشير الـ ImageStreams.',
          'يستطيع المسؤولون إتاحته بـ route افتراضي (defaultRoute: true في configs.imageregistry.operator.openshift.io/cluster) لتسجّل الدخول بـ podman login باستخدام رمز OpenShift الخاص بك.',
          'السحب بين المشاريع يتحكم به RBAC: امنح حساب الخدمة في المشروع الآخر دور system:image-puller في المشروع المصدر.',
          'للسجلات الخارجية الخاصة أنشئ Secret من نوع docker-registry واربطه بحساب الخدمة للسحب: oc secrets link default quay-pull --for=pull.',
          'سر السحب على مستوى العنقود (pull-secret في openshift-config) يحمل بيانات دخول سجلات Red Hat، ولا يعدّله إلا المسؤولون.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# pull from a private Quay repository
oc create secret docker-registry quay-pull \
  --docker-server=quay.io --docker-username=myrobot --docker-password="$QUAY_TOKEN"
oc secrets link default quay-pull --for=pull

# let shop-prod pull images built in shop-dev
oc policy add-role-to-user system:image-puller system:serviceaccount:shop-prod:default -n shop-dev

# push from your laptop through the exposed registry route
REG=$(oc get route default-route -n openshift-image-registry -o jsonpath='{.spec.host}')
podman login -u "$(oc whoami)" -p "$(oc whoami -t)" "$REG"` },
      sources: [OCP('registry', 'Registry'), OCP('images', 'Using image pull secrets')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which SCC do authenticated users get by default in current OpenShift 4 releases?', 'أي SCC يحصل عليه المستخدمون المصادَقون افتراضيًا في إصدارات OpenShift 4 الحالية؟'),
      options: ['anyuid', 'privileged', 'restricted-v2', 'nonroot'], answer: 2,
      why: t('restricted-v2 has been the default since 4.11.', 'أصبح restricted-v2 هو الافتراضي منذ 4.11.') },
    { type: 'tf', q: t('Under restricted-v2 a container runs with a UID from the project\'s range and is a member of group 0.', 'في ظل restricted-v2 تعمل الحاوية بمعرّف من نطاق المشروع وتكون عضوًا في المجموعة 0.'), answer: true,
      why: t('That is why files must be group-0 writable (chgrp -R 0, chmod -R g=u).', 'لهذا يجب أن تكون الملفات قابلة للكتابة من المجموعة 0 (chgrp -R 0 وchmod -R g=u).') },
    { type: 'fill', q: t('Grant the anyuid SCC to the service account legacy-sa in the current project.', 'امنح الـ SCC المسمى anyuid لحساب الخدمة legacy-sa في المشروع الحالي.'),
      template: 'oc adm policy ___ anyuid -z legacy-sa', options: ['add-scc-to-user', 'add-role-to-user', 'add-cluster-role-to-user', 'set-scc'], answer: 0,
      why: t('add-scc-to-user grants use of an SCC; -z selects a service account.', 'يمنح add-scc-to-user صلاحية استخدام SCC، ويحدد -z حساب خدمة.') },
    { type: 'mcq', q: t('Where are identity providers configured?', 'أين يُعدّ مزوّدو الهوية؟'),
      options: ['A ConfigMap in every project', 'The OAuth resource named cluster (config.openshift.io/v1)', 'The kubeadmin Secret', 'The IngressController'], answer: 1,
      why: t('spec.identityProviders of the cluster OAuth resource lists them; secrets go in openshift-config.', 'يسردها الحقل spec.identityProviders في مورد OAuth المسمى cluster، وأسرارها في openshift-config.') },
    { type: 'mcq', q: t('Which command answers "can sara delete deployments in shop-prod?"', 'أي أمر يجيب عن سؤال "هل تستطيع sara حذف deployments في shop-prod؟"'),
      options: ['oc whoami --as=sara', 'oc adm policy add-role-to-user view sara', 'oc get rolebindings sara', 'oc auth can-i delete deployments -n shop-prod --as=sara'], answer: 3,
      why: t('oc auth can-i with --as impersonates the user and checks RBAC.', 'ينتحل oc auth can-i مع --as هوية المستخدم ويتحقق من RBAC.') },
    { type: 'order', q: t('Order the steps to add HTPasswd users to a new cluster.', 'رتّب خطوات إضافة مستخدمي HTPasswd إلى عنقود جديد.'),
      items: t(['Create users.htpasswd with htpasswd -c -B -b', 'Store it as a Secret in openshift-config', 'Reference the Secret in the OAuth cluster resource', 'Wait for the oauth-openshift Pods to restart', 'Log in as the new user and grant cluster-admin to an admin user', 'Delete the kubeadmin Secret'],
        ['أنشئ users.htpasswd بـ htpasswd -c -B -b', 'احفظه كـ Secret في openshift-config', 'أشر إلى الـ Secret في مورد OAuth المسمى cluster', 'انتظر إعادة تشغيل Pods المسماة oauth-openshift', 'سجّل الدخول بالمستخدم الجديد وامنح cluster-admin لمستخدم مسؤول', 'احذف Secret المسمى kubeadmin']),
      why: t('Never remove kubeadmin before another cluster-admin can log in.', 'لا تحذف kubeadmin أبدًا قبل أن يستطيع مسؤول آخر بصلاحية cluster-admin تسجيل الدخول.') },
    { type: 'bug', q: t('This Containerfile works on Docker but the app gets "permission denied" writing /app/data on OpenShift. Which line is the problem?', 'ملف Containerfile هذا يعمل على Docker لكن التطبيق يحصل على "permission denied" عند الكتابة في /app/data على OpenShift. أي سطر هو المشكلة؟'),
      lines: ['FROM registry.access.redhat.com/ubi9/python-312', 'COPY . /app', 'RUN mkdir -p /app/data && chown -R 1001:1001 /app/data', 'USER 1001', 'CMD ["python", "/app/main.py"]'], answer: 2,
      why: t('OpenShift ignores UID 1001 and uses a random UID in group 0, so chown to 1001 does not help; use chgrp -R 0 /app/data && chmod -R g=u /app/data.', 'يتجاهل OpenShift المعرّف 1001 ويستخدم معرّفًا عشوائيًا في المجموعة 0، فلا يفيد chown إلى 1001، استخدم chgrp -R 0 /app/data && chmod -R g=u /app/data.') },
    { type: 'tf', q: t('To pull images from a private Quay repo you link a docker-registry Secret to the service account with --for=pull.', 'لسحب الصور من مستودع Quay خاص تربط Secret من نوع docker-registry بحساب الخدمة مع --for=pull.'), answer: true,
      why: t('oc secrets link <sa> <secret> --for=pull adds it to the service account\'s imagePullSecrets.', 'يضيف oc secrets link <sa> <secret> --for=pull السر إلى imagePullSecrets لحساب الخدمة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Secure "Rafidain Clinic" on OpenShift Local: add an HTPasswd provider with users doctor, nurse and auditor; create groups and give doctors edit, nurses view on one project and the auditor cluster-wide view. Rebuild the clinic API image so it runs under restricted-v2 with an arbitrary UID (no anyuid), run it with a dedicated service account, and pull it from a private registry with a linked pull secret.',
      'أمّن "Rafidain Clinic" على OpenShift Local: أضف مزوّد HTPasswd بالمستخدمين doctor وnurse وauditor، وأنشئ مجموعات وامنح الأطباء edit والممرضين view على مشروع واحد والمدقق view على مستوى العنقود. أعد بناء صورة واجهة العيادة البرمجية لتعمل في ظل restricted-v2 بمعرّف عشوائي (دون anyuid)، وشغّلها بحساب خدمة مخصص، واسحبها من سجل خاص بسر سحب مربوط.'),
    checklist: t(['The OAuth resource lists the HTPasswd provider and all three users can log in', 'Groups and RoleBindings were created with oc adm groups and oc adm policy', 'oc auth can-i proves nurse cannot delete pods and doctor can', 'The Pod annotation openshift.io/scc shows restricted-v2', 'The Containerfile uses chgrp -R 0 / chmod -R g=u and listens on 8080', 'The workload uses its own service account, not default', 'kubeadmin removal is documented as the final step, after a new cluster-admin works'],
      ['يسرد مورد OAuth مزوّد HTPasswd ويستطيع المستخدمون الثلاثة تسجيل الدخول', 'أُنشئت المجموعات والـ RoleBindings بـ oc adm groups وoc adm policy', 'يثبت oc auth can-i أن nurse لا تستطيع حذف pods وأن doctor يستطيع', 'يُظهر التعليق التوضيحي openshift.io/scc على الـ Pod القيمة restricted-v2', 'يستخدم Containerfile الأمرين chgrp -R 0 / chmod -R g=u ويستمع على 8080', 'يستخدم حِمل العمل حساب خدمة خاصًا به لا default', 'حذف kubeadmin موثّق كخطوة أخيرة بعد أن يعمل مسؤول cluster-admin جديد']),
    xp: 50,
  },
};

/* ============================== op7 ============================== */
const op7 = {
  id: 'op7', level: 'pro', icon: 'Workflow',
  title: t('CI/CD: Pipelines & GitOps', 'CI/CD: الـ Pipelines وGitOps'),
  desc: t('OpenShift Pipelines (Tekton): Tasks, Pipelines, PipelineRuns, workspaces and the tkn CLI, triggers and Pipelines as Code, OpenShift GitOps with Argo CD Applications, and promoting the same image between dev, stage and prod.',
    'OpenShift Pipelines (المبني على Tekton): المهام Tasks والـ Pipelines والـ PipelineRuns ومساحات العمل وأداة tkn، والمحفّزات وPipelines as Code، وOpenShift GitOps مع تطبيقات Argo CD، وترقية الصورة نفسها بين dev وstage وprod.'),
  lessons: [
    {
      id: 'op7-1', minutes: 8, title: t('OpenShift Pipelines: Tasks and steps', 'OpenShift Pipelines: المهام والخطوات'),
      points: {
        en: [
          'OpenShift Pipelines is Red Hat\'s supported Tekton, installed from OperatorHub; it adds the Pipelines pages in the console, the tkn CLI and a pipeline service account in each project.',
          'Tekton is Kubernetes-native CI: every pipeline object is a custom resource (tekton.dev/v1) and every Task runs as a Pod, so there is no central CI server to maintain.',
          'A Task is a list of steps; each step is a container image plus a script, and all steps of a Task run in order inside the same Pod, sharing its workspaces.',
          'params pass values in ($(params.name)), results pass small values out, and workspaces share files (the cloned source) between steps and tasks.',
          'The operator ships ready-made tasks such as git-clone, buildah, s2i-<language> and openshift-client in the openshift-pipelines namespace, referenced through the cluster resolver.',
        ],
        ar: [
          'OpenShift Pipelines هو نسخة Tekton المدعومة من Red Hat، ويُثبَّت من OperatorHub، ويضيف صفحات Pipelines في الواجهة وأداة tkn وحساب الخدمة pipeline في كل مشروع.',
          'Tekton نظام CI أصيل في Kubernetes: كل كائن في الـ pipeline مورد مخصص (tekton.dev/v1) وكل Task يعمل كـ Pod، فلا يوجد خادم CI مركزي تحتاج إلى صيانته.',
          'الـ Task قائمة خطوات (steps)، وكل خطوة صورة حاوية مع سكربت، وتعمل كل خطوات الـ Task بالترتيب داخل الـ Pod نفسه وتتشارك مساحات عمله.',
          'تمرّر params القيم إلى الداخل ($(params.name))، وتمرّر results قيمًا صغيرة إلى الخارج، وتشارك workspaces الملفات (الشيفرة المستنسخة) بين الخطوات والمهام.',
          'يأتي المشغّل بمهام جاهزة مثل git-clone وbuildah وs2i-<language> وopenshift-client في namespace المسمى openshift-pipelines، ويُشار إليها عبر cluster resolver.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: tekton.dev/v1
kind: Task
metadata:
  name: run-tests
spec:
  params:
    - name: NODE_ENV
      type: string
      default: test
  workspaces:
    - name: source
  steps:
    - name: npm-test
      image: registry.access.redhat.com/ubi9/nodejs-20
      workingDir: $(workspaces.source.path)
      env:
        - name: NODE_ENV
          value: $(params.NODE_ENV)
      script: |
        npm ci
        npm test` },
      sources: [TEKTON('concepts/', 'Concepts'), TEKTON('pipelines/tasks/', 'Tasks')],
    },
    {
      id: 'op7-2', minutes: 10, title: t('Pipelines and PipelineRuns', 'الـ Pipelines والـ PipelineRuns'),
      points: {
        en: [
          'A Pipeline orders Tasks into a graph: tasks run in parallel unless runAfter or a data dependency (a result or shared workspace) forces an order.',
          'A PipelineRun is one execution: it supplies params, binds workspaces to real storage (often a volumeClaimTemplate that creates a fresh PVC per run) and sets the service account through taskRunTemplate.',
          'PipelineRuns usually use metadata.generateName so every run gets a unique name; create them with oc create -f, because oc apply cannot handle generateName.',
          'tkn pipeline start build-and-deploy --showlog starts a run interactively; tkn pipelinerun logs -f --last follows the newest run, and tkn pipelinerun list shows history.',
          'A typical OpenShift pipeline: git-clone → run-tests → buildah (build and push to the internal registry) → openshift-client (oc rollout restart or update the GitOps repo).',
        ],
        ar: [
          'يرتّب الـ Pipeline المهام في مخطط: تعمل المهام بالتوازي ما لم يفرض runAfter أو اعتماد على بيانات (نتيجة أو مساحة عمل مشتركة) ترتيبًا.',
          'الـ PipelineRun تنفيذ واحد: يزوّد params ويربط workspaces بتخزين حقيقي (غالبًا volumeClaimTemplate ينشئ PVC جديدًا لكل تشغيل) ويضبط حساب الخدمة عبر taskRunTemplate.',
          'تستخدم الـ PipelineRuns عادةً metadata.generateName ليحصل كل تشغيل على اسم فريد، وأنشئها بـ oc create -f لأن oc apply لا يتعامل مع generateName.',
          'يبدأ tkn pipeline start build-and-deploy --showlog تشغيلًا تفاعليًا، ويتابع tkn pipelinerun logs -f --last أحدث تشغيل، ويعرض tkn pipelinerun list السجل.',
          'خط pipeline نموذجي في OpenShift: git-clone ← run-tests ← buildah (بناء ورفع إلى السجل الداخلي) ← openshift-client (oc rollout restart أو تحديث مستودع GitOps).',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: tekton.dev/v1
kind: Pipeline
metadata:
  name: build-and-deploy
spec:
  params:
    - name: git-url
      type: string
  workspaces:
    - name: source
  tasks:
    - name: fetch
      taskRef:
        resolver: cluster
        params:
          - name: kind
            value: task
          - name: name
            value: git-clone
          - name: namespace
            value: openshift-pipelines
      params:
        - name: URL
          value: $(params.git-url)
      workspaces:
        - name: output
          workspace: source
    - name: test
      runAfter: [fetch]
      taskRef:
        name: run-tests
      workspaces:
        - name: source
          workspace: source
    - name: build
      runAfter: [test]
      taskRef:
        resolver: cluster
        params:
          - name: kind
            value: task
          - name: name
            value: buildah
          - name: namespace
            value: openshift-pipelines
      params:
        - name: IMAGE
          value: image-registry.openshift-image-registry.svc:5000/$(context.pipelineRun.namespace)/shop:latest
      workspaces:
        - name: source
          workspace: source
---
apiVersion: tekton.dev/v1
kind: PipelineRun
metadata:
  generateName: build-and-deploy-
spec:
  pipelineRef:
    name: build-and-deploy
  params:
    - name: git-url
      value: https://github.com/example/shop.git
  taskRunTemplate:
    serviceAccountName: pipeline
  workspaces:
    - name: source
      volumeClaimTemplate:
        spec:
          accessModes: [ReadWriteOnce]
          resources:
            requests:
              storage: 1Gi` },
      sources: [TEKTON('pipelines/pipelines/', 'Pipelines'), TEKTON('pipelines/pipelineruns/', 'PipelineRuns')],
    },
    {
      id: 'op7-3', minutes: 8, title: t('Triggers and Pipelines as Code', 'المحفّزات وPipelines as Code'),
      points: {
        en: [
          'Tekton Triggers start runs from events: an EventListener receives the webhook, a TriggerBinding extracts fields from the payload ($(body.repository.clone_url)) and a TriggerTemplate creates the PipelineRun.',
          'The EventListener gets a Service named el-<name>; expose it with oc expose service/el-shop-listener and paste the Route URL as the webhook in GitHub or GitLab.',
          'Interceptors validate and filter events, for example the github interceptor checks the webhook secret and accepts only push events.',
          'Pipelines as Code is the simpler, Git-centric option in OpenShift Pipelines: the PipelineRun YAML lives in the repo under .tekton/, and annotations such as pipelinesascode.tekton.dev/on-event: "[push]" decide when it runs.',
          'With Pipelines as Code, results show up as checks on pull requests, and you can re-run with a /retest comment, without any EventListener to manage.',
        ],
        ar: [
          'تبدأ Tekton Triggers عمليات التشغيل من الأحداث: يستقبل EventListener الـ webhook، ويستخرج TriggerBinding حقولًا من الحمولة ($(body.repository.clone_url))، وينشئ TriggerTemplate الـ PipelineRun.',
          'يحصل الـ EventListener على Service باسم el-<name>، فأتِحه بـ oc expose service/el-shop-listener وألصق رابط الـ Route كـ webhook في GitHub أو GitLab.',
          'تتحقق المعترضات (interceptors) من الأحداث وتصفّيها، فمثلًا يتحقق معترض github من سر الـ webhook ويقبل أحداث push فقط.',
          'Pipelines as Code هو الخيار الأبسط والمتمحور حول Git في OpenShift Pipelines: يعيش ملف YAML الخاص بالـ PipelineRun في المستودع تحت .tekton/، وتقرر تعليقات توضيحية مثل pipelinesascode.tekton.dev/on-event: "[push]" متى يعمل.',
          'مع Pipelines as Code تظهر النتائج كفحوصات على طلبات الدمج، ويمكنك إعادة التشغيل بتعليق /retest، دون أي EventListener تديره.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: triggers.tekton.dev/v1beta1
kind: TriggerBinding
metadata:
  name: github-push
spec:
  params:
    - name: git-url
      value: $(body.repository.clone_url)
---
apiVersion: triggers.tekton.dev/v1beta1
kind: EventListener
metadata:
  name: shop-listener
spec:
  serviceAccountName: pipeline
  triggers:
    - name: on-push
      interceptors:
        - ref:
            name: github
          params:
            - name: secretRef
              value:
                secretName: github-webhook
                secretKey: secret
            - name: eventTypes
              value: ["push"]
      bindings:
        - ref: github-push
      template:
        ref: shop-build        # a TriggerTemplate that creates the PipelineRun` },
      sources: [TEKTON('triggers/', 'Triggers'), { label: 'Pipelines as Code', url: 'https://pipelinesascode.com/' }],
    },
    {
      id: 'op7-4', minutes: 9, title: t('OpenShift GitOps with Argo CD', 'OpenShift GitOps مع Argo CD'),
      points: {
        en: [
          'GitOps means Git is the source of truth for what runs in the cluster; a controller keeps comparing the cluster to Git and fixes the difference.',
          'OpenShift GitOps is Red Hat\'s supported Argo CD: the operator creates a default instance in the openshift-gitops namespace with a console link and OpenShift login.',
          'An Application (argoproj.io/v1alpha1) maps a Git repo path (plain YAML, Kustomize or Helm) to a destination cluster and namespace; ApplicationSets generate many Applications from one template.',
          'syncPolicy.automated syncs on every commit; prune: true deletes resources removed from Git and selfHeal: true reverts manual oc edit changes.',
          'The default instance can only manage namespaces it is allowed to: label them with argocd.argoproj.io/managed-by=openshift-gitops.',
          'Pipelines and GitOps split the work: Tekton builds and tests, then commits the new image tag to the config repo; Argo CD deploys it.',
        ],
        ar: [
          'GitOps يعني أن Git هو مصدر الحقيقة لما يعمل في العنقود، ويظل متحكم يقارن العنقود بـ Git ويصلح الفرق.',
          'OpenShift GitOps هو نسخة Argo CD المدعومة من Red Hat: ينشئ المشغّل نسخة افتراضية في namespace المسمى openshift-gitops مع رابط في الواجهة وتسجيل دخول عبر OpenShift.',
          'يربط الـ Application (argoproj.io/v1alpha1) مسارًا في مستودع Git (YAML عادي أو Kustomize أو Helm) بعنقود وnamespace هدف، وتولّد ApplicationSets تطبيقات كثيرة من قالب واحد.',
          'يزامن syncPolicy.automated مع كل commit، ويحذف prune: true الموارد التي أُزيلت من Git، ويعيد selfHeal: true التغييرات اليدوية بـ oc edit.',
          'النسخة الافتراضية لا تدير إلا الـ namespaces المسموح لها بها: ضع عليها الوسم argocd.argoproj.io/managed-by=openshift-gitops.',
          'تتقاسم Pipelines وGitOps العمل: يبني Tekton ويختبر ثم يرفع وسم الصورة الجديد إلى مستودع الإعدادات، ويتولى Argo CD النشر.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# oc label namespace shop-prod argocd.argoproj.io/managed-by=openshift-gitops
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: shop-prod
  namespace: openshift-gitops
spec:
  project: default
  source:
    repoURL: https://github.com/example/shop-config.git
    targetRevision: main
    path: overlays/prod
  destination:
    server: https://kubernetes.default.svc
    namespace: shop-prod
  syncPolicy:
    automated:
      prune: true
      selfHeal: true` },
      sources: [ARGO('', 'Overview'), ARGO('operator-manual/declarative-setup/', 'Declarative Setup')],
    },
    {
      id: 'op7-5', minutes: 8, title: t('Promoting images between environments', 'ترقية الصور بين البيئات'),
      points: {
        en: [
          'Build once, promote many: the image tested in dev must be the exact same digest that reaches stage and prod; rebuilding per environment breaks that guarantee.',
          'Inside one cluster, oc tag shop-dev/shop@sha256:<digest> shop-stage/shop:stage points the stage ImageStream at the tested image; the target project needs system:image-puller on the source.',
          'With GitOps, promotion is a pull request: change the image tag or digest in overlays/stage (for example with kustomize edit set image), review it, merge, and Argo CD syncs.',
          'Across clusters or registries, copy the image with skopeo copy (or a pipeline task) to the production registry, keeping the digest.',
          'Protect prod: only the pipeline service account can push prod tags, prod Applications sync from a protected branch, and approvals happen in Git.',
        ],
        ar: [
          'ابنِ مرة ورقِّ مرات: الصورة المختبرة في dev يجب أن تكون البصمة نفسها تمامًا التي تصل إلى stage وprod، وإعادة البناء لكل بيئة تكسر هذا الضمان.',
          'داخل عنقود واحد يجعل oc tag shop-dev/shop@sha256:<digest> shop-stage/shop:stage الـ ImageStream في stage يشير إلى الصورة المختبرة، ويحتاج المشروع الهدف إلى system:image-puller على المصدر.',
          'مع GitOps تكون الترقية طلب دمج: غيّر وسم الصورة أو بصمتها في overlays/stage (مثلًا بـ kustomize edit set image)، وراجعه وادمجه فيزامن Argo CD.',
          'بين العناقيد أو السجلات انسخ الصورة بـ skopeo copy (أو مهمة في الـ pipeline) إلى سجل الإنتاج مع الحفاظ على البصمة.',
          'احمِ الإنتاج: حساب خدمة الـ pipeline وحده يرفع وسوم prod، وتزامن تطبيقات prod من فرع محمي، والموافقات تتم في Git.',
        ],
      },
      example: t('An Iraqi e-wallet team promotes shop:1.4.2 from dev to stage by merging a one-line PR in the config repo; prod is promoted the same way after the QA sign-off comment.',
        'فريق محفظة إلكترونية عراقية يرقّي shop:1.4.2 من dev إلى stage بدمج طلب من سطر واحد في مستودع الإعدادات، ويُرقّى prod بالطريقة نفسها بعد تعليق موافقة فريق الجودة.'),
      code: { lang: 'bash', src: String.raw`# same cluster: promote the tested digest
DIGEST=$(oc get istag shop:latest -n shop-dev -o jsonpath='{.image.metadata.name}')
oc tag shop-dev/shop@$DIGEST shop-stage/shop:stage

# GitOps: promotion is a commit to the config repo
cd shop-config/overlays/stage
kustomize edit set image quay.io/example/shop:1.4.2
git commit -am "promote shop 1.4.2 to stage" && git push

# across registries, keep the digest
skopeo copy docker://quay.io/example/shop:1.4.2 docker://registry.prod.example.iq/shop:1.4.2` },
      sources: [OCP('images', 'Tagging images'), ARGO('user-guide/kustomize/', 'Kustomize')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which Tekton object is a single execution of a Pipeline?', 'أي كائن في Tekton هو تنفيذ واحد لـ Pipeline؟'),
      options: ['Task', 'PipelineRun', 'TriggerTemplate', 'Workspace'], answer: 1,
      why: t('A PipelineRun binds params and workspaces and runs the Pipeline once.', 'يربط الـ PipelineRun المعاملات ومساحات العمل ويشغّل الـ Pipeline مرة واحدة.') },
    { type: 'tf', q: t('All steps of one Tekton Task run as containers in the same Pod.', 'تعمل كل خطوات Task واحد في Tekton كحاويات داخل الـ Pod نفسه.'), answer: true,
      why: t('Steps run sequentially in one Pod and share its workspaces.', 'تعمل الخطوات بالتتابع في Pod واحد وتتشارك مساحات عمله.') },
    { type: 'fill', q: t('Complete the API version of a Tekton Pipeline.', 'أكمل نسخة الـ API لـ Pipeline في Tekton.'),
      template: 'apiVersion: ___\nkind: Pipeline', options: ['tekton.dev/v1', 'build.openshift.io/v1', 'argoproj.io/v1alpha1', 'pipelines.openshift.io/v1'], answer: 0,
      why: t('Tekton Pipelines, Tasks and their runs are in tekton.dev/v1.', 'الـ Pipelines والـ Tasks وعمليات تشغيلها في Tekton ضمن tekton.dev/v1.') },
    { type: 'mcq', q: t('Which Argo CD option reverts a manual oc edit on a synced resource?', 'أي خيار في Argo CD يعيد تعديلًا يدويًا بـ oc edit على مورد مُزامَن؟'),
      options: ['prune: true', 'CreateNamespace=true', 'targetRevision: HEAD', 'selfHeal: true'], answer: 3,
      why: t('selfHeal re-syncs when the live state drifts from Git; prune deletes removed resources.', 'يعيد selfHeal المزامنة عندما تنحرف الحالة الحية عن Git، ويحذف prune الموارد المُزالة.') },
    { type: 'mcq', q: t('What should move from dev to prod during a promotion?', 'ما الذي يجب أن ينتقل من dev إلى prod أثناء الترقية؟'),
      options: ['A fresh build of the same Git commit', 'The source code archive', 'The exact image digest that passed the tests', 'The dev ConfigMap'], answer: 2,
      why: t('Promoting the same digest guarantees that what you tested is what you run.', 'ترقية البصمة نفسها تضمن أن ما اختبرته هو ما تشغّله.') },
    { type: 'order', q: t('Order a Pipelines + GitOps delivery flow.', 'رتّب تدفق تسليم يجمع Pipelines وGitOps.'),
      items: t(['A developer pushes to the app repo', 'The webhook triggers a PipelineRun', 'The pipeline clones, tests and builds the image', 'The pipeline commits the new image tag to the config repo', 'Argo CD syncs the change to the cluster'],
        ['يرفع مطوّر تعديلًا إلى مستودع التطبيق', 'يحفّز الـ webhook تشغيل PipelineRun', 'يستنسخ الـ pipeline الشيفرة ويختبرها ويبني الصورة', 'يرفع الـ pipeline وسم الصورة الجديد إلى مستودع الإعدادات', 'يزامن Argo CD التغيير إلى العنقود']),
      why: t('CI produces the image and updates Git; CD (Argo CD) applies Git to the cluster.', 'ينتج CI الصورة ويحدّث Git، ويطبّق CD (أي Argo CD) محتوى Git على العنقود.') },
    { type: 'bug', q: t('Which command fails?', 'أي أمر يفشل؟'),
      lines: ['oc apply -f pipeline.yaml', 'oc apply -f pipelinerun.yaml   # metadata.generateName: build-and-deploy-', 'tkn pipelinerun logs -f --last'], answer: 1,
      why: t('apply cannot work with generateName; use oc create -f for PipelineRuns.', 'لا يعمل apply مع generateName، استخدم oc create -f للـ PipelineRuns.') },
    { type: 'tf', q: t('With Pipelines as Code, the PipelineRun definitions live in the application repository under .tekton/.', 'مع Pipelines as Code تعيش تعريفات الـ PipelineRun في مستودع التطبيق تحت .tekton/.'), answer: true,
      why: t('Annotations on those PipelineRuns choose the events and branches that run them.', 'تختار التعليقات التوضيحية على تلك الـ PipelineRuns الأحداث والفروع التي تشغّلها.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build the delivery system for "Tigris Delivery": a Tekton pipeline (git-clone → tests → buildah) triggered by GitHub pushes, plus OpenShift GitOps managing shop-dev, shop-stage and shop-prod from a Kustomize config repo. The pipeline updates the dev overlay automatically; stage and prod are promoted by pull requests that change only the image tag or digest.',
      'ابنِ منظومة التسليم لـ "Tigris Delivery": pipeline في Tekton (git-clone ← اختبارات ← buildah) يُحفَّز برفع التعديلات إلى GitHub، مع OpenShift GitOps يدير shop-dev وshop-stage وshop-prod من مستودع إعدادات بـ Kustomize. يحدّث الـ pipeline طبقة dev تلقائيًا، وتُرقّى stage وprod بطلبات دمج لا تغيّر إلا وسم الصورة أو بصمتها.'),
    checklist: t(['All Tekton YAML uses tekton.dev/v1 and cluster-resolver references to git-clone and buildah', 'A push to main starts a PipelineRun (EventListener or Pipelines as Code)', 'The webhook secret is validated by an interceptor or by Pipelines as Code', 'Three Argo CD Applications exist with automated sync, prune and selfHeal', 'Target namespaces carry argocd.argoproj.io/managed-by=openshift-gitops', 'The same image digest is shown running in dev, stage and prod', 'A README draws the flow from git push to prod'],
      ['يستخدم كل YAML الخاص بـ Tekton القيمة tekton.dev/v1 ومراجع cluster resolver إلى git-clone وbuildah', 'رفع تعديل إلى main يبدأ PipelineRun (عبر EventListener أو Pipelines as Code)', 'يُتحقق من سر الـ webhook بمعترض أو عبر Pipelines as Code', 'توجد ثلاثة تطبيقات Argo CD بمزامنة تلقائية مع prune وselfHeal', 'تحمل الـ namespaces الهدف الوسم argocd.argoproj.io/managed-by=openshift-gitops', 'تظهر بصمة الصورة نفسها تعمل في dev وstage وprod', 'يرسم ملف README التدفق من git push حتى prod']),
    xp: 50,
  },
};

/* ============================== op8 ============================== */
const op8 = {
  id: 'op8', level: 'pro', icon: 'Activity',
  title: t('Operators & Day-2 Operations', 'المشغّلات وعمليات ما بعد التنصيب'),
  desc: t('Operators and OLM, installing from OperatorHub, cluster operators, the cluster version and upgrades, built-in monitoring and user-workload monitoring, logging, scaling Pods and machines, troubleshooting, and the Red Hat EX280 and EX288 certifications. Ends with a full capstone deployment.',
    'المشغّلات وOLM، والتثبيت من OperatorHub، ومشغّلات العنقود، ونسخة العنقود والترقيات، والمراقبة المدمجة ومراقبة أحمال المستخدمين، والسجلات، وتوسيع الـ Pods والأجهزة، واستكشاف الأعطال، وشهادتا Red Hat EX280 وEX288. وتنتهي بمشروع نشر ختامي كامل.'),
  lessons: [
    {
      id: 'op8-1', minutes: 9, title: t('Operators, OLM and OperatorHub', 'المشغّلات وOLM وOperatorHub'),
      points: {
        en: [
          'Operator Lifecycle Manager (OLM) installs and upgrades add-on operators; OperatorHub in the console is the catalog view on top of it.',
          'Catalogs are CatalogSources in openshift-marketplace: redhat-operators, certified-operators, community-operators and redhat-marketplace; oc get packagemanifests lists what they offer.',
          'A Subscription (operators.coreos.com/v1alpha1) says "install package X from catalog Y on channel Z"; OLM resolves it into an InstallPlan and a ClusterServiceVersion (CSV), the installed version of the operator.',
          'An OperatorGroup defines which namespaces an operator watches; cluster-wide operators go in openshift-operators, which already has a global OperatorGroup.',
          'installPlanApproval: Manual makes every upgrade wait for an admin to approve the InstallPlan, which production teams often prefer.',
          'Red Hat is introducing a newer OLM v1 API (ClusterExtension) in recent releases; the Subscription-based flow above is still what most clusters and exams use.',
        ],
        ar: [
          'يثبّت Operator Lifecycle Manager (OLM) المشغّلات الإضافية ويرقّيها، وOperatorHub في الواجهة هو عرض الكتالوج فوقه.',
          'الكتالوجات كائنات CatalogSource في openshift-marketplace: redhat-operators وcertified-operators وcommunity-operators وredhat-marketplace، ويسرد oc get packagemanifests ما تقدّمه.',
          'يقول الـ Subscription (operators.coreos.com/v1alpha1): "ثبّت الحزمة X من الكتالوج Y على القناة Z"، ويحوّله OLM إلى InstallPlan وClusterServiceVersion (CSV)، وهي النسخة المثبّتة من المشغّل.',
          'يحدد الـ OperatorGroup الـ namespaces التي يراقبها المشغّل، والمشغّلات على مستوى العنقود توضع في openshift-operators التي تملك OperatorGroup عامًا جاهزًا.',
          'تجعل installPlanApproval: Manual كل ترقية تنتظر موافقة المسؤول على الـ InstallPlan، وهو ما تفضله فرق الإنتاج غالبًا.',
          'تقدّم Red Hat واجهة أحدث OLM v1 (ClusterExtension) في الإصدارات الأخيرة، لكن التدفق المبني على Subscription أعلاه هو ما تستخدمه معظم العناقيد والامتحانات حتى الآن.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# oc get packagemanifests -n openshift-marketplace | grep pipelines
# oc describe packagemanifest openshift-pipelines-operator-rh -n openshift-marketplace   # channels
apiVersion: operators.coreos.com/v1alpha1
kind: Subscription
metadata:
  name: openshift-pipelines-operator-rh
  namespace: openshift-operators
spec:
  channel: latest
  name: openshift-pipelines-operator-rh
  source: redhat-operators
  sourceNamespace: openshift-marketplace
  installPlanApproval: Manual
# oc get installplan -n openshift-operators
# oc patch installplan <name> -n openshift-operators --type merge -p '{"spec":{"approved":true}}'
# oc get csv -n openshift-operators` },
      sources: [OCP('operators', 'Operators — administrator tasks')],
    },
    {
      id: 'op8-2', minutes: 9, title: t('Cluster operators, cluster version and upgrades', 'مشغّلات العنقود ونسخة العنقود والترقيات'),
      points: {
        en: [
          'oc get clusterversion shows the current version and update progress; oc get co shows every cluster operator, and none should be Degraded before you upgrade.',
          'Update channels control which versions are offered: candidate, fast, stable and, for even-numbered minors, eus; the update graph from Red Hat lists only tested paths.',
          'oc adm upgrade shows the channel and available updates; oc adm upgrade channel stable-4.17 switches channel, and oc adm upgrade --to-latest=true (or --to=<version>) starts the update.',
          'The CVO updates the control plane operators first, then the Machine Config Operator drains and reboots nodes pool by pool; PodDisruptionBudgets and multiple replicas keep apps up.',
          'Minor versions are normally upgraded one at a time (4.16 → 4.17 → 4.18); read the release notes for removed APIs, which may need an admin acknowledgement before the update continues.',
          'On ROSA, ARO and OpenShift Dedicated, upgrades are scheduled through the provider\'s tools, but the same channels and update graph apply.',
        ],
        ar: [
          'يعرض oc get clusterversion النسخة الحالية وتقدّم التحديث، ويعرض oc get co كل مشغّلات العنقود، ويجب ألا يكون أيٌّ منها Degraded قبل الترقية.',
          'تتحكم قنوات التحديث بالنسخ المعروضة: candidate وfast وstable، وللإصدارات الفرعية الزوجية eus، ويسرد مخطط التحديث من Red Hat المسارات المختبرة فقط.',
          'يعرض oc adm upgrade القناة والتحديثات المتاحة، ويبدّل oc adm upgrade channel stable-4.17 القناة، ويبدأ oc adm upgrade --to-latest=true (أو --to=<version>) التحديث.',
          'يحدّث CVO مشغّلات مستوى التحكم أولًا، ثم يفرّغ Machine Config Operator العُقد ويعيد إقلاعها مجموعةً بعد مجموعة، وتُبقي PodDisruptionBudgets والنسخ المتعددة التطبيقات عاملة.',
          'تُرقّى الإصدارات الفرعية عادةً واحدًا تلو الآخر (4.16 ← 4.17 ← 4.18)، فاقرأ ملاحظات الإصدار بحثًا عن واجهات API مُزالة قد تحتاج إقرارًا من المسؤول قبل متابعة التحديث.',
          'على ROSA وARO وOpenShift Dedicated تُجدول الترقيات عبر أدوات المزوّد، لكن القنوات ومخطط التحديث نفسها تنطبق.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc get clusterversion
oc get co | grep -v 'True.*False.*False'   # anything unhealthy?
oc adm upgrade                         # channel + available updates
oc adm upgrade channel stable-4.17
oc adm upgrade --to-latest=true
watch oc get co
oc get mcp                             # worker/master pools updating nodes` },
      sources: [OCP('updating_clusters', 'Updating clusters')],
    },
    {
      id: 'op8-3', minutes: 9, title: t('Monitoring and user-workload monitoring', 'المراقبة ومراقبة أحمال المستخدمين'),
      points: {
        en: [
          'Every cluster ships a monitoring stack in openshift-monitoring: Prometheus, Alertmanager, Thanos Querier, node-exporter and kube-state-metrics, with dashboards and alerts in the console under Observe.',
          'To monitor your own apps, an admin enables user-workload monitoring by setting enableUserWorkload: true in the cluster-monitoring-config ConfigMap; a second Prometheus then runs in openshift-user-workload-monitoring.',
          'You then describe what to scrape with a ServiceMonitor or PodMonitor (monitoring.coreos.com/v1) in your project, pointing at a named Service port that serves /metrics.',
          'PrometheusRule objects add alerting rules for your app; alerts are routed by the platform Alertmanager to email, Slack or PagerDuty receivers.',
          'Developers need the monitoring-edit role (or monitoring-rules-edit for rules only) in their project to create these objects; Observe > Metrics runs PromQL for your namespace.',
        ],
        ar: [
          'يأتي كل عنقود بمنظومة مراقبة في openshift-monitoring: Prometheus وAlertmanager وThanos Querier وnode-exporter وkube-state-metrics، مع لوحات وتنبيهات في الواجهة تحت Observe.',
          'لمراقبة تطبيقاتك يفعّل المسؤول مراقبة أحمال المستخدمين بضبط enableUserWorkload: true في الـ ConfigMap المسمى cluster-monitoring-config، فتعمل نسخة Prometheus ثانية في openshift-user-workload-monitoring.',
          'ثم تصف ما يُجمع بكائن ServiceMonitor أو PodMonitor (monitoring.coreos.com/v1) في مشروعك، يشير إلى منفذ Service مسمّى يقدّم /metrics.',
          'تضيف كائنات PrometheusRule قواعد تنبيه لتطبيقك، ويوجّه Alertmanager الخاص بالمنصة التنبيهات إلى مستقبلين مثل البريد أو Slack أو PagerDuty.',
          'يحتاج المطوّرون إلى دور monitoring-edit (أو monitoring-rules-edit للقواعد فقط) في مشروعهم لإنشاء هذه الكائنات، وتشغّل صفحة Observe > Metrics استعلامات PromQL على الـ namespace الخاص بك.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: ConfigMap
metadata:
  name: cluster-monitoring-config
  namespace: openshift-monitoring
data:
  config.yaml: |
    enableUserWorkload: true
---
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: shop
  namespace: shop-prod
spec:
  selector:
    matchLabels:
      app: shop
  endpoints:
    - port: web
      path: /metrics
      interval: 30s
---
apiVersion: monitoring.coreos.com/v1
kind: PrometheusRule
metadata:
  name: shop-alerts
  namespace: shop-prod
spec:
  groups:
    - name: shop
      rules:
        - alert: ShopHighErrorRate
          expr: sum(rate(http_requests_total{namespace="shop-prod",code=~"5.."}[5m])) > 1
          for: 10m
          labels:
            severity: warning
          annotations:
            summary: Shop is returning many 5xx responses` },
      sources: [OCP('monitoring', 'Monitoring')],
    },
    {
      id: 'op8-4', minutes: 7, title: t('Logging', 'السجلات (Logging)'),
      points: {
        en: [
          'Out of the box, oc logs only reads what the current containers wrote on their node; when a Pod is deleted or rescheduled its logs are gone.',
          'Central logging is an add-on: the Red Hat OpenShift Logging operator runs a Vector collector on every node and a ClusterLogForwarder decides where logs go.',
          'The usual in-cluster store is LokiStack from the Loki Operator, backed by object storage (for example ODF or S3); the older Elasticsearch/Kibana stack is deprecated.',
          'Logs are grouped into application, infrastructure and audit; you can forward each type to Loki, a SIEM, Splunk, Kafka or syslog, often with different retention.',
          'Admins can read node-level logs without any add-on: oc adm node-logs <node> -u kubelet for a systemd unit, or --role=master --path=... for API audit logs.',
        ],
        ar: [
          'دون إضافات لا يقرأ oc logs إلا ما كتبته الحاويات الحالية على عقدتها، وعندما يُحذف Pod أو يُعاد جدولته تضيع سجلاته.',
          'السجلات المركزية إضافة: يشغّل مشغّل Red Hat OpenShift Logging مجمّع Vector على كل عقدة، ويقرر ClusterLogForwarder وجهة السجلات.',
          'المخزن المعتاد داخل العنقود هو LokiStack من Loki Operator مدعومًا بتخزين كائنات (مثل ODF أو S3)، أما منظومة Elasticsearch/Kibana القديمة فمهملة.',
          'تُقسم السجلات إلى application وinfrastructure وaudit، ويمكنك توجيه كل نوع إلى Loki أو نظام SIEM أو Splunk أو Kafka أو syslog، غالبًا بمدد احتفاظ مختلفة.',
          'يستطيع المسؤولون قراءة سجلات العُقد دون أي إضافة: oc adm node-logs <node> -u kubelet لوحدة systemd، أو --role=master --path=... لسجلات تدقيق الـ API.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc logs deployment/shop --since=1h          # only while the Pods exist
oc adm node-logs worker-0 -u kubelet         # systemd unit on a node
oc adm node-logs --role=master --path=openshift-apiserver/   # list API audit log files
oc get pods -n openshift-logging             # collector Pods once Logging is installed` },
      sources: [{ label: 'Grafana Loki documentation', url: 'https://grafana.com/docs/loki/latest/' }, OCP('nodes', 'Viewing node logs')],
    },
    {
      id: 'op8-5', minutes: 8, title: t('Scaling Pods and machines', 'توسيع الـ Pods والأجهزة'),
      points: {
        en: [
          'oc scale deployment/web --replicas=4 scales by hand; oc autoscale deployment/web --min=2 --max=10 --cpu-percent=70 creates a HorizontalPodAutoscaler.',
          'The HPA computes utilisation against the container\'s CPU or memory requests, so Pods without requests cannot be autoscaled on those metrics.',
          'For event-driven scaling (queue length, Kafka lag, HTTP rate) OpenShift offers the Custom Metrics Autoscaler operator, based on KEDA; the Vertical Pod Autoscaler operator tunes requests.',
          'Nodes scale through the Machine API: each MachineSet manages a group of identical machines, and oc scale machineset <name> --replicas=4 -n openshift-machine-api adds or removes workers.',
          'A ClusterAutoscaler plus MachineAutoscalers add machines automatically when Pods stay Pending for lack of capacity and remove idle ones later.',
        ],
        ar: [
          'يوسّع oc scale deployment/web --replicas=4 يدويًا، وينشئ oc autoscale deployment/web --min=2 --max=10 --cpu-percent=70 كائن HorizontalPodAutoscaler.',
          'يحسب الـ HPA نسبة الاستخدام مقارنة بطلبات المعالج أو الذاكرة في الحاوية، لذا لا يمكن التوسيع التلقائي للـ Pods التي لا تحدد طلبات على هذه المقاييس.',
          'للتوسيع المدفوع بالأحداث (طول الطابور، تأخر Kafka، معدل HTTP) يقدّم OpenShift مشغّل Custom Metrics Autoscaler المبني على KEDA، ويضبط مشغّل Vertical Pod Autoscaler الطلبات.',
          'تتوسع العُقد عبر Machine API: يدير كل MachineSet مجموعة أجهزة متماثلة، ويضيف oc scale machineset <name> --replicas=4 -n openshift-machine-api عُقدًا عاملة أو يزيلها.',
          'يضيف ClusterAutoscaler مع MachineAutoscalers أجهزة تلقائيًا عندما تبقى Pods في حالة Pending لنقص السعة، ويزيل الأجهزة الخاملة لاحقًا.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc set resources deployment/web --requests=cpu=200m,memory=256Mi --limits=cpu=1,memory=512Mi
oc autoscale deployment/web --min=2 --max=10 --cpu-percent=70
oc get hpa web -w

# admins: add worker capacity
oc get machinesets -n openshift-machine-api
oc scale machineset shop-worker-a --replicas=4 -n openshift-machine-api` },
      sources: [OCP('nodes', 'Automatically scaling pods with the horizontal pod autoscaler'), OCP('machine_management', 'Applying autoscaling to a cluster')],
    },
    {
      id: 'op8-6', minutes: 9, title: t('Troubleshooting and Red Hat certifications', 'استكشاف الأعطال وشهادات Red Hat'),
      points: {
        en: [
          'Work from the outside in: oc get co (is the platform healthy?), oc get events --sort-by=.lastTimestamp, oc describe on the failing object, then oc logs and oc debug.',
          'Common OpenShift-specific causes: CrashLoopBackOff with "permission denied" (arbitrary UID), "Application is not available" from the router (no ready endpoints, wrong targetPort or a NetworkPolicy), Pending Pods (quota, missing requests or an unbound PVC) and ImagePullBackOff (missing pull secret or image-puller role).',
          'oc adm top pods and oc adm top nodes show live CPU and memory; oc adm inspect ns/shop-prod and oc adm must-gather collect everything support needs into a local directory.',
          'EX280 (Red Hat Certified OpenShift Administrator) and EX288 (Red Hat Certified OpenShift Application Developer) are hands-on exams on a live cluster; EX280 focuses on identity, RBAC, SCCs, networking, quotas and operators, EX288 on builds, deployments, templates/Helm and app troubleshooting.',
          'Exam objectives and the OpenShift version they target change over time, so check the current objectives on redhat.com before you study; the matching courses are DO180 and DO280 for admins and DO288 for developers.',
        ],
        ar: [
          'اعمل من الخارج إلى الداخل: oc get co (هل المنصة سليمة؟)، ثم oc get events --sort-by=.lastTimestamp، ثم oc describe على الكائن الفاشل، ثم oc logs وoc debug.',
          'أسباب شائعة خاصة بـ OpenShift: CrashLoopBackOff مع "permission denied" (المعرّف العشوائي)، ورسالة "Application is not available" من الموجّه (لا نقاط جاهزة أو targetPort خاطئ أو NetworkPolicy)، وPods في حالة Pending (الحصة أو غياب الطلبات أو PVC غير مربوط)، وImagePullBackOff (سر سحب ناقص أو دور image-puller غائب).',
          'يعرض oc adm top pods وoc adm top nodes استهلاك المعالج والذاكرة لحظيًا، ويجمع oc adm inspect ns/shop-prod وoc adm must-gather كل ما يحتاجه الدعم في مجلد محلي.',
          'EX280 (Red Hat Certified OpenShift Administrator) وEX288 (Red Hat Certified OpenShift Application Developer) امتحانان عمليان على عنقود حقيقي، يركّز EX280 على الهوية وRBAC وSCC والشبكات والحصص والمشغّلات، ويركّز EX288 على البناء والنشر والقوالب/Helm واستكشاف أعطال التطبيقات.',
          'أهداف الامتحانات ونسخة OpenShift التي تستهدفها تتغير مع الوقت، لذا راجع الأهداف الحالية على redhat.com قبل الدراسة، والدورات المقابلة هي DO180 وDO280 للمسؤولين وDO288 للمطوّرين.',
        ],
      },
      code: { lang: 'bash', src: String.raw`oc get co
oc get events -n shop-prod --sort-by=.lastTimestamp | tail
oc describe pod shop-6c7d9-abcde
oc get endpoints shop -n shop-prod        # empty? the Route will return 503
oc adm top pods -n shop-prod
oc adm inspect ns/shop-prod --dest-dir=./inspect-shop
oc adm must-gather                         # full cluster diagnostics for support` },
      sources: [{ label: 'Red Hat — EX280 OpenShift Administrator exam', url: 'https://www.redhat.com/en/services/training/ex280-red-hat-certified-openshift-administrator-exam' }, { label: 'Red Hat — EX288 OpenShift Application Developer exam', url: 'https://www.redhat.com/en/services/training/ex288-red-hat-certified-openshift-application-developer-exam' }],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which OLM object says "install this operator package from this catalog on this channel"?', 'أي كائن في OLM يقول "ثبّت حزمة المشغّل هذه من هذا الكتالوج على هذه القناة"؟'),
      options: ['ClusterServiceVersion', 'OperatorGroup', 'Subscription', 'CatalogSource'], answer: 2,
      why: t('A Subscription names the package, channel and source; OLM turns it into an InstallPlan and CSV.', 'يسمّي الـ Subscription الحزمة والقناة والمصدر، ويحوّله OLM إلى InstallPlan وCSV.') },
    { type: 'tf', q: t('You can normally jump from 4.14 straight to 4.18 in a single cluster update.', 'يمكنك عادةً القفز من 4.14 إلى 4.18 مباشرة في تحديث واحد للعنقود.'), answer: false,
      why: t('Minor versions are updated one at a time along the update graph (EUS paths are a special case).', 'تُحدَّث الإصدارات الفرعية واحدًا تلو الآخر وفق مخطط التحديث (ومسارات EUS حالة خاصة).') },
    { type: 'fill', q: t('Collect full cluster diagnostic data for a Red Hat support case.', 'اجمع بيانات تشخيص كاملة للعنقود لحالة دعم لدى Red Hat.'),
      template: 'oc adm ___', options: ['must-gather', 'top nodes', 'upgrade', 'policy'], answer: 0,
      why: t('must-gather runs collector images and saves the data locally.', 'يشغّل must-gather صور تجميع ويحفظ البيانات محليًا.') },
    { type: 'mcq', q: t('oc autoscale created an HPA, but it shows <unknown> for CPU. What is the most likely cause?', 'أنشأ oc autoscale كائن HPA لكنه يعرض <unknown> للمعالج. ما السبب الأرجح؟'),
      options: ['The Pods have no CPU requests', 'The Route has no TLS', 'The project has no NetworkPolicy', 'The image is not in an ImageStream'], answer: 0,
      why: t('Utilisation is a percentage of requests; without requests the HPA cannot compute it.', 'نسبة الاستخدام نسبة مئوية من الطلبات، ودون طلبات لا يستطيع الـ HPA حسابها.') },
    { type: 'mcq', q: t('Which certification targets OpenShift application developers?', 'أي شهادة تستهدف مطوّري التطبيقات على OpenShift؟'),
      options: ['EX200', 'EX280', 'EX294', 'EX288'], answer: 3,
      why: t('EX288 is the Application Developer exam; EX280 is the Administrator exam.', 'EX288 امتحان مطوّر التطبيقات، وEX280 امتحان المسؤول.') },
    { type: 'order', q: t('Order a safe cluster upgrade.', 'رتّب ترقية آمنة للعنقود.'),
      items: t(['Confirm no cluster operator is Degraded', 'Choose the update channel with oc adm upgrade channel', 'Start the update with oc adm upgrade --to-latest=true', 'Watch the control plane operators update', 'Watch the MachineConfigPools roll the nodes'],
        ['تأكد من أن لا مشغّل عنقود في حالة Degraded', 'اختر قناة التحديث بـ oc adm upgrade channel', 'ابدأ التحديث بـ oc adm upgrade --to-latest=true', 'راقب تحديث مشغّلات مستوى التحكم', 'راقب الـ MachineConfigPools وهي تحدّث العُقد']),
      why: t('Health first, then channel, start, control plane, and finally the nodes.', 'السلامة أولًا، ثم القناة، ثم البدء، ثم مستوى التحكم، وأخيرًا العُقد.') },
    { type: 'bug', q: t('Which line makes this Subscription fail to resolve?', 'أي سطر يجعل هذا الـ Subscription يفشل في الحل؟'),
      lines: ['apiVersion: operators.coreos.com/v1alpha1', 'kind: Subscription', 'metadata: {name: openshift-gitops-operator, namespace: openshift-operators}', 'spec:', '  channel: latest', '  name: openshift-gitops-operator', '  source: redhat-operators', '  sourceNamespace: openshift-operators'], answer: 7,
      why: t('The redhat-operators CatalogSource lives in openshift-marketplace.', 'الـ CatalogSource المسمى redhat-operators موجود في openshift-marketplace.') },
    { type: 'tf', q: t('User-workload monitoring lets you scrape your own app with a ServiceMonitor after an admin sets enableUserWorkload: true.', 'تتيح مراقبة أحمال المستخدمين جمع مقاييس تطبيقك بـ ServiceMonitor بعد أن يضبط المسؤول enableUserWorkload: true.'), answer: true,
      why: t('The setting lives in cluster-monitoring-config in openshift-monitoring.', 'يوجد هذا الإعداد في cluster-monitoring-config ضمن openshift-monitoring.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: deploy "Baghdad Bazaar", a full web shop (front end, API and PostgreSQL), on Developer Sandbox or OpenShift Local using everything in this track. The API is built from Git with S2I into an ImageStream, exposed by an edge TLS Route with HTTP→HTTPS redirect, configured by a ConfigMap and a Secret, and stores product images on a PVC. A Tekton pipeline tests and builds on every push, and OpenShift GitOps deploys dev and prod from a Kustomize config repo with promotion by pull request. Add an HPA, a ServiceMonitor with one alert (where user-workload monitoring is available), network policies and a short runbook.',
      'المشروع الختامي: انشر "Baghdad Bazaar"، متجرًا إلكترونيًا كاملًا (واجهة أمامية وواجهة برمجية وPostgreSQL)، على Developer Sandbox أو OpenShift Local مستخدمًا كل ما في هذا المسار. تُبنى الواجهة البرمجية من Git بـ S2I إلى ImageStream، وتُتاح عبر Route بـ TLS من نوع edge مع تحويل HTTP←HTTPS، وتُعدّ بـ ConfigMap وSecret، وتخزّن صور المنتجات على PVC. يختبر pipeline في Tekton ويبني مع كل رفع، وينشر OpenShift GitOps بيئتَي dev وprod من مستودع إعدادات بـ Kustomize مع الترقية عبر طلبات الدمج. أضف HPA وServiceMonitor مع تنبيه واحد (حيث تتوفر مراقبة أحمال المستخدمين) وسياسات شبكة ودليل تشغيل قصيرًا.'),
    checklist: t(['A BuildConfig (build.openshift.io/v1) with S2I builds the API and the Deployment uses an image trigger, no DeploymentConfig', 'The Route is edge TLS with insecureEdgeTerminationPolicy: Redirect and works over HTTPS', 'Settings come from a ConfigMap, credentials from a Secret, and no secret is committed to Git', 'PostgreSQL and uploads use PVCs and survive Pod deletion', 'A Tekton pipeline (tekton.dev/v1) runs tests and buildah on push', 'Argo CD Applications sync dev and prod; prod is promoted by a PR that changes only the image tag or digest', 'All Pods run under restricted-v2, with HPA, network policies and a runbook covering 503, CrashLoopBackOff and Pending'],
      ['يبني BuildConfig (build.openshift.io/v1) بـ S2I الواجهة البرمجية ويستخدم الـ Deployment محفّز صورة دون DeploymentConfig', 'الـ Route بـ TLS من نوع edge مع insecureEdgeTerminationPolicy: Redirect ويعمل عبر HTTPS', 'الإعدادات من ConfigMap وبيانات الدخول من Secret ولا يُرفع أي سر إلى Git', 'تستخدم PostgreSQL والملفات المرفوعة PVCs وتبقى بعد حذف الـ Pod', 'يشغّل pipeline في Tekton (tekton.dev/v1) الاختبارات وbuildah عند الرفع', 'تزامن تطبيقات Argo CD بيئتَي dev وprod، ويُرقّى prod بطلب دمج لا يغيّر إلا وسم الصورة أو بصمتها', 'تعمل كل الـ Pods في ظل restricted-v2 مع HPA وسياسات شبكة ودليل تشغيل يغطي 503 وCrashLoopBackOff وPending']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS5[u.id] || [] });

export const OPENSHIFT = {
  id: 'openshift',
  title: t('OpenShift', 'OpenShift'),
  subtitle: t('From Kubernetes to Red Hat OpenShift: builds, Routes, security, pipelines, GitOps and day-2 operations', 'من Kubernetes إلى Red Hat OpenShift: البناء والـ Routes والأمان والـ Pipelines وGitOps وعمليات ما بعد التنصيب'),
  levels: LEVELS,
  units: [op1, op2, op3, op4, op5, op6, op7, op8].map(withVideos),
};

export default OPENSHIFT;
