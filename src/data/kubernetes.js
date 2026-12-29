// SkillForge — Kubernetes learning path (beginner → pro)
// Modern Kubernetes (1.3x, late 2026): architecture, workloads, networking (Services, Ingress, Gateway API), configuration,
// storage, scaling & scheduling, Helm/Kustomize/GitOps with Argo CD, security and day-2 operations.
// One example app across all units: "darb" — an Iraqi intercity bus-booking API (darb-api) backed by PostgreSQL.
import { VIDEOS5 } from './videos5.js';

const t = (en, ar) => ({ en, ar });
const K8S = (path, label) => ({ label: `Kubernetes Docs — ${label}`, url: `https://kubernetes.io/docs/${path}` });
const HELM = (path, label) => ({ label: `Helm Docs — ${label}`, url: `https://helm.sh/docs/${path}` });
const ARGO = (path, label) => ({ label: `Argo CD Docs — ${label}`, url: `https://argo-cd.readthedocs.io/en/stable/${path}` });
const GWAPI = (path, label) => ({ label: `Gateway API — ${label}`, url: `https://gateway-api.sigs.k8s.io/${path}` });
const PROM = (path, label) => ({ label: `Prometheus Docs — ${label}`, url: `https://prometheus.io/docs/${path}` });
const LF = (path, label) => ({ label: `Linux Foundation Training — ${label}`, url: `https://training.linuxfoundation.org/certification/${path}` });

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== ku1 ============================== */
const ku1 = {
  id: 'ku1', level: 'beginner', icon: 'Network',
  title: t('Why Kubernetes & Architecture', 'لماذا Kubernetes وبنيته'),
  desc: t('The problems container orchestration solves, declarative desired state and reconciliation, the control plane and node components, kubectl and kubeconfig contexts, local clusters with kind/minikube/k3d and managed EKS/GKE/AKS.',
    'المشكلات التي يحلّها تنسيق الحاويات، والحالة المرغوبة التصريحية وحلقة المطابقة، ومكوّنات طبقة التحكم والعُقد، وkubectl وسياقات kubeconfig، والعناقيد المحلية عبر kind/minikube/k3d والخدمات المُدارة EKS/GKE/AKS.'),
  lessons: [
    {
      id: 'ku1-1', minutes: 7, title: t('The problems Kubernetes solves', 'المشكلات التي يحلّها Kubernetes'),
      points: {
        en: [
          'Docker runs containers on one machine; in production you need many machines, and someone must decide where each container runs, restart it when it crashes and move it when a server dies. That job is called container orchestration.',
          'Kubernetes (K8s) is an open-source orchestrator, originally from Google and now a CNCF project. It groups machines into a cluster and treats them as one pool of CPU and memory.',
          'It gives you self-healing (failed containers are restarted or replaced), horizontal scaling, rolling updates and rollbacks, service discovery and load balancing, and config/secret management out of the box.',
          'Kubernetes is not a PaaS and does not build your code: you still build an OCI image (with Docker, Buildah, etc.) and push it to a registry; Kubernetes pulls and runs it.',
          'It shines when you have several services, need zero-downtime deploys and must survive node failures. For one small app on one VPS, plain Docker Compose may be simpler — choosing K8s has an operational cost.',
        ],
        ar: [
          'يشغّل Docker الحاويات على جهاز واحد، أما في بيئة الإنتاج فتحتاج إلى أجهزة كثيرة، ولا بد من جهة تقرر أين تعمل كل حاوية وتعيد تشغيلها عند تعطلها وتنقلها إذا سقط الخادم. هذه المهمة تُسمّى تنسيق الحاويات (container orchestration).',
          'Kubernetes (ويُختصر K8s) منسِّق مفتوح المصدر، نشأ في Google وأصبح الآن مشروعًا تابعًا لـ CNCF. يجمع الأجهزة في عنقود (cluster) ويتعامل معها كمخزون واحد من المعالج والذاكرة.',
          'يوفّر مباشرةً الإصلاح الذاتي (إعادة تشغيل الحاويات المتعطلة أو استبدالها)، والتوسع الأفقي، والتحديثات التدريجية والتراجع عنها، واكتشاف الخدمات وموازنة الحمل، وإدارة الإعدادات والأسرار.',
          'Kubernetes ليس منصة PaaS ولا يبني شيفرتك: ما زلت تبني صورة OCI (بـ Docker أو Buildah وغيرهما) وترفعها إلى سجل صور (registry)، ثم يسحبها Kubernetes ويشغّلها.',
          'يتألق عندما تملك عدة خدمات وتحتاج نشرًا بلا توقف وتريد النجاة من تعطل العُقد. أما لتطبيق صغير واحد على خادم VPS واحد فقد يكون Docker Compose أبسط، فلاختيار K8s كلفة تشغيلية.',
        ],
      },
      example: t('The darb bus-booking API gets a traffic spike every Thursday evening before weekend trips from Baghdad to Basra and Erbil. With Kubernetes the API scales from 2 to 8 copies automatically, and if one server fails the copies on it are recreated elsewhere.',
        'تتعرض واجهة darb لحجز الباصات لذروة طلبات كل مساء خميس قبل رحلات نهاية الأسبوع من بغداد إلى البصرة وأربيل. مع Kubernetes تتوسع الواجهة تلقائيًا من نسختين إلى 8 نسخ، وإذا تعطل خادم أُعيد إنشاء النسخ التي كانت عليه في مكان آخر.'),
      sources: [K8S('concepts/overview/', 'Overview')],
    },
    {
      id: 'ku1-2', minutes: 7, title: t('Desired state and reconciliation', 'الحالة المرغوبة وحلقة المطابقة'),
      points: {
        en: [
          'Kubernetes is declarative: you describe the desired state ("3 replicas of darb-api:1.4.0") in a YAML manifest, not the steps to get there.',
          'Every object has a spec (what you want) and a status (what currently exists). Controllers watch objects and act to move status toward spec.',
          'This watch → compare → act loop is called reconciliation, and it never stops: if someone deletes a pod by hand, the controller simply creates a new one to restore 3 replicas.',
          'kubectl apply -f file.yaml sends your desired state to the API server; running it again with the same file changes nothing, which makes manifests safe to re-apply and easy to keep in Git.',
          'Imperative commands (kubectl run, kubectl scale) are fine for learning and emergencies, but declarative YAML in version control is the production habit and the foundation of GitOps later in this track.',
        ],
        ar: [
          'Kubernetes تصريحي (declarative): تصف الحالة المرغوبة ("3 نسخ من darb-api:1.4.0") في ملف YAML، لا الخطوات اللازمة للوصول إليها.',
          'لكل كائن حقل spec (ما تريده) وحقل status (ما هو موجود فعلًا)، وتراقب المتحكمات (controllers) الكائنات وتعمل على تقريب status من spec.',
          'تُسمّى حلقة "راقب ← قارن ← نفّذ" هذه بالمطابقة (reconciliation) وهي لا تتوقف أبدًا: إذا حذف أحدهم pod يدويًا ينشئ المتحكم واحدًا جديدًا ليعيد العدد إلى 3.',
          'يرسل الأمر kubectl apply -f file.yaml حالتك المرغوبة إلى خادم الـ API، وتشغيله ثانيةً بالملف نفسه لا يغيّر شيئًا، ما يجعل إعادة تطبيق الملفات آمنة وحفظها في Git سهلًا.',
          'الأوامر الأمرية (imperative) مثل kubectl run وkubectl scale مناسبة للتعلم والطوارئ، لكن ملفات YAML التصريحية تحت إدارة الإصدارات هي عادة الإنتاج وأساس GitOps لاحقًا في هذا المسار.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# desired state: always keep 3 copies of the darb API running
apiVersion: apps/v1
kind: Deployment
metadata:
  name: darb-api
spec:
  replicas: 3                 # spec = what you want
  selector:
    matchLabels:
      app: darb-api
  template:
    metadata:
      labels:
        app: darb-api
    spec:
      containers:
        - name: api
          image: registry.example.com/darb/api:1.4.0
# kubectl apply -f darb-api.yaml   -> status.readyReplicas becomes 3` },
      sources: [K8S('concepts/architecture/controller/', 'Controllers'), K8S('concepts/overview/working-with-objects/', 'Objects In Kubernetes')],
    },
    {
      id: 'ku1-3', minutes: 8, title: t('Control plane and node components', 'مكوّنات طبقة التحكم والعُقد'),
      points: {
        en: [
          'kube-apiserver is the front door: every client (kubectl, controllers, kubelets) talks to the cluster only through its REST API, which authenticates, authorizes and validates each request.',
          'etcd is a consistent, highly available key-value store that holds all cluster state. Only the API server talks to it directly, and backing up etcd means backing up the cluster.',
          'kube-scheduler picks a node for each new pod based on resource requests, affinity rules, taints and other constraints; kube-controller-manager runs the built-in controllers (Deployment, ReplicaSet, Node, Job and more).',
          'On every worker node, the kubelet receives pod specs from the API server and makes sure their containers are running and healthy, reporting status back.',
          'kube-proxy programs Service routing rules on each node (iptables, IPVS or nftables), and the container runtime (containerd or CRI-O) actually pulls images and runs containers through the CRI. dockershim was removed in v1.24, yet images built with Docker still run fine.',
        ],
        ar: [
          'kube-apiserver هو الباب الأمامي: كل عميل (kubectl والمتحكمات والـ kubelet) يتواصل مع العنقود عبر واجهته REST فقط، وهو يتحقق من هوية كل طلب وصلاحياته وصحته.',
          'etcd مخزن مفاتيح وقيم متّسق وعالي التوافر يحفظ حالة العنقود كاملة، ولا يتصل به مباشرة إلا خادم الـ API، ونسخ etcd احتياطيًا يعني نسخ العنقود احتياطيًا.',
          'يختار kube-scheduler عقدة لكل pod جديد بناءً على طلبات الموارد وقواعد الألفة (affinity) والـ taints وقيود أخرى، ويشغّل kube-controller-manager المتحكمات المدمجة (Deployment وReplicaSet وNode وJob وغيرها).',
          'على كل عقدة عاملة يستلم الـ kubelet مواصفات الـ pods من خادم الـ API ويتأكد من أن حاوياتها تعمل بصحة جيدة، ثم يبلّغ عن حالتها.',
          'يبرمج kube-proxy قواعد توجيه الـ Services على كل عقدة (عبر iptables أو IPVS أو nftables)، وبيئة تشغيل الحاويات (containerd أو CRI-O) هي التي تسحب الصور وتشغّل الحاويات عبر واجهة CRI. أُزيل dockershim في الإصدار v1.24، ومع ذلك تعمل الصور المبنية بـ Docker بلا مشكلة.',
        ],
      },
      example: t('When you apply the darb-api Deployment: the API server stores it in etcd, the Deployment controller creates a ReplicaSet, the ReplicaSet controller creates 3 pods, the scheduler assigns each pod to a node, and each node\'s kubelet asks containerd to start the container.',
        'عند تطبيق Deployment الخاص بـ darb-api: يخزّنه خادم الـ API في etcd، وينشئ متحكم الـ Deployment كائن ReplicaSet، وينشئ متحكم الـ ReplicaSet ثلاثة pods، ويُسند المجدول كل pod إلى عقدة، ثم يطلب kubelet كل عقدة من containerd تشغيل الحاوية.'),
      code: { lang: 'bash', src: String.raw`kubectl get nodes -o wide                 # nodes, roles, runtime version
kubectl get pods -n kube-system           # control-plane pods on kind/kubeadm clusters
kubectl cluster-info                      # API server and CoreDNS addresses
kubectl api-resources | head              # every kind the API server knows` },
      sources: [K8S('concepts/overview/components/', 'Kubernetes Components'), K8S('concepts/architecture/nodes/', 'Nodes')],
    },
    {
      id: 'ku1-4', minutes: 7, title: t('kubectl and kubeconfig contexts', 'kubectl وسياقات kubeconfig'),
      points: {
        en: [
          'kubectl is the official CLI; its grammar is kubectl <verb> <kind> [name] [flags], e.g. kubectl get pods, kubectl describe deployment darb-api, kubectl delete pod api-xyz.',
          'kubectl reads connection details from a kubeconfig file (default ~/.kube/config, or the KUBECONFIG variable). It has three lists: clusters (API URL + CA), users (credentials) and contexts (cluster + user + default namespace).',
          'kubectl config get-contexts lists contexts, kubectl config use-context kind-darb switches the active one, and kubectl config set-context --current --namespace=darb changes your default namespace.',
          'Always check the current context before destructive commands (kubectl config current-context); many outages start with "I thought I was on staging".',
          'Useful flags: -n <namespace>, -A (all namespaces), -o wide / -o yaml / -o jsonpath, -l app=darb-api (label selector), --dry-run=client -o yaml to generate YAML, and kubectl explain deployment.spec to read field docs offline.',
        ],
        ar: [
          'kubectl هي أداة سطر الأوامر الرسمية، وقاعدتها kubectl <verb> <kind> [name] [flags]، مثل kubectl get pods وkubectl describe deployment darb-api وkubectl delete pod api-xyz.',
          'تقرأ kubectl تفاصيل الاتصال من ملف kubeconfig (افتراضيًا ~/.kube/config أو من المتغير KUBECONFIG)، وفيه ثلاث قوائم: clusters (عنوان الـ API وشهادة CA) وusers (بيانات الاعتماد) وcontexts (عنقود + مستخدم + namespace افتراضي).',
          'يعرض kubectl config get-contexts السياقات، ويبدّل kubectl config use-context kind-darb السياق النشط، ويغيّر kubectl config set-context --current --namespace=darb الـ namespace الافتراضي لك.',
          'تحقق دائمًا من السياق الحالي قبل الأوامر الخطرة (kubectl config current-context)؛ فكثير من الأعطال يبدأ بعبارة "ظننت أنني على بيئة staging".',
          'خيارات مفيدة: -n <namespace> و-A (كل الـ namespaces) و-o wide / -o yaml / -o jsonpath و-l app=darb-api (محدِّد تسميات) و--dry-run=client -o yaml لتوليد YAML، وkubectl explain deployment.spec لقراءة توثيق الحقول دون إنترنت.',
        ],
      },
      code: { lang: 'bash', src: String.raw`kubectl config get-contexts
kubectl config use-context kind-darb
kubectl config set-context --current --namespace=darb
kubectl config current-context            # always check before deleting things!

# generate YAML instead of typing it from scratch
kubectl create deployment darb-api --image=registry.example.com/darb/api:1.4.0 \
  --replicas=2 --dry-run=client -o yaml > darb-api.yaml
kubectl explain deployment.spec.strategy` },
      sources: [K8S('concepts/configuration/organize-cluster-access-kubeconfig/', 'Organizing Cluster Access Using kubeconfig Files'), K8S('reference/kubectl/quick-reference/', 'kubectl Quick Reference')],
    },
    {
      id: 'ku1-5', minutes: 8, title: t('Local clusters and managed Kubernetes', 'العناقيد المحلية وKubernetes المُدار'),
      points: {
        en: [
          'kind (Kubernetes IN Docker) runs each node as a Docker container. It is fast, disposable and used by the Kubernetes project itself for testing: kind create cluster --name darb creates a context called kind-darb.',
          'minikube runs a single- or multi-node cluster in a VM or container and ships handy addons (minikube addons enable ingress / metrics-server, minikube dashboard).',
          'k3d runs k3s, a lightweight certified Kubernetes distribution from Rancher, inside Docker; it starts in seconds and includes Traefik as an ingress controller by default.',
          'In production most teams use managed Kubernetes: Amazon EKS, Google GKE or Azure AKS. The provider runs and upgrades the control plane; you manage node pools, workloads and costs.',
          'Your manifests are portable: the same Deployment YAML runs on kind on your laptop and on GKE. Differences appear at the edges — load balancers, storage classes and IAM integration are provider-specific.',
        ],
        ar: [
          'تشغّل kind (أي Kubernetes IN Docker) كل عقدة كحاوية Docker، وهي سريعة وقابلة للرمي ويستخدمها مشروع Kubernetes نفسه في الاختبار: الأمر kind create cluster --name darb ينشئ سياقًا اسمه kind-darb.',
          'تشغّل minikube عنقودًا بعقدة واحدة أو عدة عقد داخل آلة افتراضية أو حاوية، وتأتي بإضافات عملية (minikube addons enable ingress / metrics-server، وminikube dashboard).',
          'تشغّل k3d توزيعة k3s (توزيعة Kubernetes خفيفة ومعتمدة من Rancher) داخل Docker، فتبدأ خلال ثوانٍ وتتضمن Traefik كمتحكم ingress افتراضيًا.',
          'في الإنتاج تستخدم معظم الفرق Kubernetes مُدارًا: Amazon EKS أو Google GKE أو Azure AKS؛ يشغّل المزوّد طبقة التحكم ويحدّثها، وتدير أنت مجموعات العُقد (node pools) والأحمال والتكاليف.',
          'ملفاتك قابلة للنقل: ملف Deployment نفسه يعمل على kind في حاسوبك وعلى GKE. تظهر الفروق في الأطراف فقط: موازنات الحمل وفئات التخزين (storage classes) وتكامل IAM تختلف بين المزوّدين.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# kind-darb.yaml — one control-plane + two workers
# kind create cluster --name darb --config kind-darb.yaml
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
  - role: control-plane
    extraPortMappings:        # lets an ingress controller receive localhost:80
      - containerPort: 80
        hostPort: 80
  - role: worker
  - role: worker` },
      sources: [{ label: 'kind — Quick Start', url: 'https://kind.sigs.k8s.io/docs/user/quick-start/' }, K8S('tasks/tools/', 'Install Tools')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which component stores all cluster state?', 'أي مكوّن يخزّن حالة العنقود كاملة؟'),
      options: ['kube-scheduler', 'kubelet', 'etcd', 'kube-proxy'], answer: 2,
      why: t('etcd is the consistent key-value store behind the API server.', 'etcd هو مخزن المفاتيح والقيم المتّسق الذي يقف خلف خادم الـ API.') },
    { type: 'tf', q: t('Because dockershim was removed, images built with Docker can no longer run on Kubernetes.', 'بسبب إزالة dockershim لم تعد الصور المبنية بـ Docker قادرة على العمل في Kubernetes.'), answer: false,
      why: t('Docker builds standard OCI images; containerd and CRI-O run them normally. Only Docker Engine as the node runtime was dropped.', 'يبني Docker صور OCI قياسية يشغّلها containerd وCRI-O بشكل طبيعي؛ ما أُلغي فقط هو استخدام Docker Engine كبيئة تشغيل للعقدة.') },
    { type: 'mcq', q: t('Which component decides which node a new pod runs on?', 'أي مكوّن يقرر على أي عقدة يعمل الـ pod الجديد؟'),
      options: ['kube-scheduler', 'kube-apiserver', 'kubelet', 'containerd'], answer: 0,
      why: t('The scheduler assigns pods to nodes; the kubelet on that node then runs them.', 'يُسند المجدول الـ pods إلى العُقد، ثم يشغّلها الـ kubelet على تلك العقدة.') },
    { type: 'fill', q: t('Switch kubectl to the kind cluster named darb.', 'بدّل kubectl إلى عنقود kind المسمّى darb.'),
      template: 'kubectl config ___ kind-darb',
      options: ['use-context', 'set-cluster', 'switch', 'get-contexts'], answer: 0,
      why: t('kubectl config use-context <name> changes the active context.', 'يغيّر kubectl config use-context <name> السياق النشط.') },
    { type: 'order', q: t('Order what happens after kubectl apply of a new Deployment.', 'رتّب ما يحدث بعد kubectl apply لـ Deployment جديد.'),
      items: t(['The API server validates it and stores it in etcd', 'The Deployment controller creates a ReplicaSet', 'The ReplicaSet controller creates pods', 'The scheduler assigns each pod to a node', 'The kubelet starts the containers via the runtime'],
        ['يتحقق خادم الـ API منه ويخزّنه في etcd', 'ينشئ متحكم الـ Deployment كائن ReplicaSet', 'ينشئ متحكم الـ ReplicaSet الـ pods', 'يُسند المجدول كل pod إلى عقدة', 'يشغّل الـ kubelet الحاويات عبر بيئة التشغيل']),
      why: t('Each step is a controller reacting to the object created by the previous step.', 'كل خطوة هي متحكم يستجيب للكائن الذي أنشأته الخطوة السابقة.') },
    { type: 'bug', q: t('This kind config fails to load. Which line is wrong?', 'ملف إعداد kind هذا يفشل في التحميل. أي سطر خاطئ؟'),
      lines: ['kind: Cluster', 'apiVersion: apps/v1', 'nodes:', '  - role: control-plane', '  - role: worker'], answer: 1,
      why: t('A kind cluster config uses apiVersion: kind.x-k8s.io/v1alpha4; apps/v1 is for Deployments.', 'يستخدم ملف إعداد kind القيمة apiVersion: kind.x-k8s.io/v1alpha4، أما apps/v1 فهي للـ Deployments.') },
    { type: 'mcq', q: t('In a managed service like GKE or EKS, what does the provider operate for you?', 'في خدمة مُدارة مثل GKE أو EKS، ماذا يشغّل لك المزوّد؟'),
      options: t(['Your container images', 'The control plane (API server, etcd, scheduler)', 'Your application YAML', 'Nothing; it only sells VMs'],
        ['صور حاوياتك', 'طبقة التحكم (خادم الـ API وetcd والمجدول)', 'ملفات YAML الخاصة بتطبيقك', 'لا شيء؛ هو يبيع آلات افتراضية فقط']), answer: 1,
      why: t('Managed Kubernetes runs and upgrades the control plane; workloads remain yours.', 'يشغّل Kubernetes المُدار طبقة التحكم ويحدّثها، وتبقى الأحمال مسؤوليتك.') },
    { type: 'tf', q: t('If you manually delete one pod of a 3-replica Deployment, Kubernetes creates a replacement.', 'إذا حذفت يدويًا pod واحدًا من Deployment بثلاث نسخ، ينشئ Kubernetes بديلًا عنه.'), answer: true,
      why: t('Reconciliation restores the desired replica count.', 'حلقة المطابقة تعيد عدد النسخ المرغوب.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Create a local 3-node kind cluster called "darb" (1 control plane + 2 workers) from a config file. Then explore it: list nodes, find every control-plane component pod in kube-system, set "darb" as your default namespace, and write NOTES.md explaining in your own words what each component you found does.',
      'أنشئ عنقود kind محليًا من 3 عُقد باسم "darb" (طبقة تحكم واحدة + عاملان) من ملف إعداد، ثم استكشفه: اعرض العُقد، وجد كل pod لمكوّنات طبقة التحكم في kube-system، واجعل "darb" الـ namespace الافتراضي لك، واكتب ملف NOTES.md يشرح بكلماتك دور كل مكوّن وجدته.'),
    checklist: t(['kind-darb.yaml uses apiVersion kind.x-k8s.io/v1alpha4 and defines 3 nodes', 'kubectl get nodes shows 3 Ready nodes', 'kube-apiserver, etcd, kube-scheduler and kube-controller-manager pods are identified', 'kubectl config current-context prints kind-darb', 'The default namespace is set to darb with set-context --current', 'NOTES.md explains reconciliation with your own example'],
      ['يستخدم kind-darb.yaml القيمة apiVersion kind.x-k8s.io/v1alpha4 ويعرّف 3 عُقد', 'يُظهر kubectl get nodes ثلاث عُقد بحالة Ready', 'تم التعرّف على pods كل من kube-apiserver وetcd وkube-scheduler وkube-controller-manager', 'يطبع kubectl config current-context القيمة kind-darb', 'ضُبط الـ namespace الافتراضي على darb عبر set-context --current', 'يشرح NOTES.md حلقة المطابقة بمثال من عندك']),
    xp: 50,
  },
};

/* ============================== ku2 ============================== */
const ku2 = {
  id: 'ku2', level: 'beginner', icon: 'Boxes',
  title: t('Pods & Deployments', 'الـ Pods والـ Deployments'),
  desc: t('Pod manifests (apiVersion, kind, metadata, spec), multi-container and init containers, labels and selectors, ReplicaSets and Deployments, everyday kubectl commands, rolling updates and rollbacks.',
    'ملفات الـ Pod (apiVersion وkind وmetadata وspec)، والحاويات المتعددة وحاويات التهيئة، والتسميات والمحدِّدات، والـ ReplicaSets والـ Deployments، وأوامر kubectl اليومية، والتحديثات التدريجية والتراجع.'),
  lessons: [
    {
      id: 'ku2-1', minutes: 8, title: t('Anatomy of a Pod manifest', 'تشريح ملف Pod'),
      points: {
        en: [
          'A Pod is the smallest deployable unit: one or more containers that share a network namespace (one IP, talk via localhost) and can share volumes. Pods are ephemeral — they are replaced, not repaired.',
          'Every manifest has four top-level fields: apiVersion (API group/version, v1 for Pod), kind (the object type), metadata (name, namespace, labels, annotations) and spec (the desired state).',
          'In spec.containers each container needs a name and an image; common extras are ports (containerPort is documentation, not a firewall), env, resources and probes.',
          'Pin image tags (darb/api:1.4.0) instead of :latest so every node runs the same code and rollbacks are meaningful; imagePullPolicy defaults to Always only for :latest or no tag.',
          'You rarely create bare Pods in production: if a node dies, a bare Pod is gone forever. Higher-level controllers (Deployment, StatefulSet, Job) create and replace Pods for you.',
        ],
        ar: [
          'الـ Pod هو أصغر وحدة قابلة للنشر: حاوية أو أكثر تتشارك فضاء الشبكة (عنوان IP واحد وتتواصل عبر localhost) ويمكنها مشاركة المجلدات (volumes). الـ Pods مؤقتة: تُستبدل ولا تُصلَح.',
          'لكل ملف أربعة حقول عليا: apiVersion (مجموعة الـ API وإصدارها، وهي v1 للـ Pod) وkind (نوع الكائن) وmetadata (الاسم والـ namespace والتسميات والتعليقات التوضيحية annotations) وspec (الحالة المرغوبة).',
          'داخل spec.containers تحتاج كل حاوية إلى name وimage، ومن الإضافات الشائعة ports (وcontainerPort للتوثيق لا جدار حماية) وenv وresources والمجسّات (probes).',
          'ثبّت وسم الصورة (darb/api:1.4.0) بدل :latest كي تشغّل كل العُقد الشيفرة نفسها ويكون التراجع ذا معنى، والقيمة الافتراضية لـ imagePullPolicy هي Always فقط مع :latest أو بلا وسم.',
          'نادرًا ما تنشئ Pods مجرّدة في الإنتاج: إذا ماتت العقدة يختفي الـ Pod المجرّد إلى الأبد. المتحكمات الأعلى مستوى (Deployment وStatefulSet وJob) هي التي تنشئ الـ Pods وتستبدلها نيابةً عنك.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Pod
metadata:
  name: darb-api-debug
  namespace: darb
  labels:
    app: darb-api
    tier: backend
spec:
  containers:
    - name: api
      image: registry.example.com/darb/api:1.4.0
      ports:
        - containerPort: 8080
      env:
        - name: APP_CITY
          value: "Baghdad"` },
      sources: [K8S('concepts/workloads/pods/', 'Pods')],
    },
    {
      id: 'ku2-2', minutes: 8, title: t('Multi-container pods and init containers', 'الـ Pods متعددة الحاويات وحاويات التهيئة'),
      points: {
        en: [
          'Put several containers in one Pod only when they must live and scale together, e.g. the app plus a log shipper or proxy (the sidecar pattern). Otherwise use separate Deployments.',
          'Containers in a Pod share the network (localhost) and can share an emptyDir volume, which is how a sidecar reads the files the main app writes.',
          'initContainers run one after another, each to completion, before the app containers start; use them for one-time setup such as waiting for PostgreSQL or running a migration check.',
          'If an init container fails, the kubelet retries it (according to restartPolicy) and the Pod stays in Init status, so a stuck Init:0/1 usually means a dependency is unreachable.',
          'Native sidecars are declared as initContainers with restartPolicy: Always: they start before the app and keep running alongside it (stable since Kubernetes v1.33).',
        ],
        ar: [
          'ضع عدة حاويات في Pod واحد فقط عندما يجب أن تعيش وتتوسع معًا، مثل التطبيق مع ناقل سجلات أو وكيل (نمط sidecar)، وإلا فاستخدم Deployments منفصلة.',
          'تتشارك الحاويات في الـ Pod الشبكة (localhost) ويمكنها مشاركة مجلد emptyDir، وهكذا يقرأ الـ sidecar الملفات التي يكتبها التطبيق الرئيسي.',
          'تعمل حاويات initContainers واحدة تلو الأخرى وكل منها حتى الاكتمال قبل بدء حاويات التطبيق، فاستخدمها للتهيئة لمرة واحدة مثل انتظار PostgreSQL أو التحقق من الترحيلات (migrations).',
          'إذا فشلت حاوية تهيئة يعيد الـ kubelet محاولتها (حسب restartPolicy) ويبقى الـ Pod بحالة Init، لذا فإن التعليق عند Init:0/1 يعني غالبًا أن أحد الاعتماديات غير قابل للوصول.',
          'تُعرَّف الـ sidecars الأصلية كحاويات initContainers مع restartPolicy: Always، فتبدأ قبل التطبيق وتستمر بالعمل بجانبه (مستقرة منذ Kubernetes v1.33).',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Pod
metadata:
  name: darb-api
  labels:
    app: darb-api
spec:
  initContainers:
    - name: wait-for-db           # runs to completion first
      image: postgres:17
      command: ["sh", "-c", "until pg_isready -h darb-db -p 5432; do sleep 2; done"]
  containers:
    - name: api
      image: registry.example.com/darb/api:1.4.0
      volumeMounts:
        - name: logs
          mountPath: /var/log/darb
    - name: log-shipper           # sidecar reading the same volume
      image: busybox:1.36
      command: ["sh", "-c", "tail -F /logs/app.log"]
      volumeMounts:
        - name: logs
          mountPath: /logs
  volumes:
    - name: logs
      emptyDir: {}` },
      sources: [K8S('concepts/workloads/pods/init-containers/', 'Init Containers'), K8S('concepts/workloads/pods/sidecar-containers/', 'Sidecar Containers')],
    },
    {
      id: 'ku2-3', minutes: 7, title: t('Labels, selectors and ReplicaSets', 'التسميات والمحدِّدات والـ ReplicaSets'),
      points: {
        en: [
          'Labels are key/value pairs in metadata.labels (app: darb-api, tier: backend, env: prod). They carry no meaning for Kubernetes until something selects them.',
          'Selectors are queries over labels: equality (app=darb-api), set-based (env in (prod,staging)) and existence. kubectl get pods -l app=darb-api,tier=backend uses them on the command line.',
          'Services, ReplicaSets, Deployments, NetworkPolicies and PodDisruptionBudgets all find their pods through selectors, so consistent labels are the glue of a cluster.',
          'A ReplicaSet keeps N pods matching its selector alive, creating pods from its template when there are too few and deleting extras when there are too many.',
          'You almost never create ReplicaSets directly: a Deployment manages ReplicaSets for you (one per version), which is what makes rolling updates and rollbacks possible.',
        ],
        ar: [
          'التسميات (labels) أزواج مفتاح/قيمة في metadata.labels (مثل app: darb-api وtier: backend وenv: prod)، ولا تحمل أي معنى لـ Kubernetes حتى يختارها شيء ما.',
          'المحدِّدات (selectors) استعلامات على التسميات: مساواة (app=darb-api) وقائمة (env in (prod,staging)) ووجود المفتاح، ويستخدمها الأمر kubectl get pods -l app=darb-api,tier=backend في سطر الأوامر.',
          'تجد الـ Services والـ ReplicaSets والـ Deployments والـ NetworkPolicies والـ PodDisruptionBudgets كلها الـ pods الخاصة بها عبر المحدِّدات، لذا فالتسميات المتّسقة هي الغراء الذي يربط العنقود.',
          'يحافظ الـ ReplicaSet على N من الـ pods المطابقة لمحدِّده، فينشئ pods من قالبه (template) إذا نقص العدد ويحذف الزائد إذا زاد.',
          'لا تنشئ ReplicaSets مباشرة تقريبًا أبدًا: الـ Deployment يديرها نيابةً عنك (واحد لكل إصدار)، وهذا ما يجعل التحديثات التدريجية والتراجع ممكنين.',
        ],
      },
      code: { lang: 'bash', src: String.raw`kubectl get pods --show-labels
kubectl get pods -l app=darb-api,tier=backend
kubectl get pods -l 'env in (prod,staging)'
kubectl label pod darb-api-debug env=staging      # add a label
kubectl label pod darb-api-debug env-              # remove it
kubectl get replicasets -l app=darb-api            # one RS per Deployment revision` },
      sources: [K8S('concepts/overview/working-with-objects/labels/', 'Labels and Selectors'), K8S('concepts/workloads/controllers/replicaset/', 'ReplicaSet')],
    },
    {
      id: 'ku2-4', minutes: 9, title: t('Deployments and everyday kubectl', 'الـ Deployments وأوامر kubectl اليومية'),
      points: {
        en: [
          'A Deployment (apiVersion apps/v1) declares replicas, a selector and a pod template; spec.selector.matchLabels must match spec.template.metadata.labels or the API server rejects it.',
          'kubectl apply -f deploy.yaml creates or updates it; kubectl get deploy,rs,pods shows the chain Deployment → ReplicaSet → Pods with names like darb-api-7d9c5b-x2kqp.',
          'kubectl describe pod <name> shows the spec, conditions and the Events at the bottom — the first place to look when something is wrong.',
          'kubectl logs <pod> [-c container] [-f] [--previous] reads container stdout/stderr; --previous shows the logs of the last crashed instance.',
          'kubectl exec -it <pod> -- sh opens a shell inside a container for quick checks; kubectl scale deployment darb-api --replicas=5 changes replicas imperatively (update the YAML too, or the next apply reverts it).',
        ],
        ar: [
          'يصرّح الـ Deployment (بقيمة apiVersion apps/v1) بعدد النسخ والمحدِّد وقالب الـ pod، ويجب أن يطابق spec.selector.matchLabels قيمة spec.template.metadata.labels وإلا رفضه خادم الـ API.',
          'ينشئه kubectl apply -f deploy.yaml أو يحدّثه، ويُظهر kubectl get deploy,rs,pods السلسلة Deployment ← ReplicaSet ← Pods بأسماء مثل darb-api-7d9c5b-x2kqp.',
          'يعرض kubectl describe pod <name> المواصفات والحالات (conditions) والأحداث (Events) في الأسفل، وهو أول مكان تنظر فيه عند حدوث مشكلة.',
          'يقرأ kubectl logs <pod> [-c container] [-f] [--previous] مخرجات الحاوية stdout/stderr، والخيار --previous يعرض سجلات آخر نسخة تعطلت.',
          'يفتح kubectl exec -it <pod> -- sh صدفة داخل الحاوية لفحوصات سريعة، ويغيّر kubectl scale deployment darb-api --replicas=5 عدد النسخ أمريًا (حدّث ملف YAML أيضًا وإلا أعاده أمر apply التالي).',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: apps/v1
kind: Deployment
metadata:
  name: darb-api
  namespace: darb
  labels:
    app: darb-api
spec:
  replicas: 3
  revisionHistoryLimit: 5
  selector:
    matchLabels:
      app: darb-api            # must match the template labels below
  template:
    metadata:
      labels:
        app: darb-api
        tier: backend
    spec:
      containers:
        - name: api
          image: registry.example.com/darb/api:1.4.0
          ports:
            - containerPort: 8080` },
      sources: [K8S('concepts/workloads/controllers/deployment/', 'Deployments'), K8S('reference/kubectl/', 'Command line tool (kubectl)')],
    },
    {
      id: 'ku2-5', minutes: 8, title: t('Rolling updates and rollbacks', 'التحديثات التدريجية والتراجع'),
      points: {
        en: [
          'Changing anything in the pod template (usually the image tag) creates a new ReplicaSet; the default RollingUpdate strategy scales the new one up while scaling the old one down.',
          'maxSurge (extra pods allowed above replicas) and maxUnavailable (pods allowed to be missing) both default to 25%; maxUnavailable: 0 with maxSurge: 1 gives the safest zero-downtime rollout.',
          'The Recreate strategy kills all old pods before starting new ones — downtime, but needed when two versions must never run at the same time.',
          'kubectl rollout status deployment/darb-api waits until the rollout finishes; kubectl rollout history lists revisions (kept up to revisionHistoryLimit, default 10).',
          'kubectl rollout undo deployment/darb-api returns to the previous revision (or --to-revision=N); kubectl rollout pause/resume lets you batch several changes into one rollout.',
          'Readiness probes (next units) make rollouts safe: new pods receive traffic only when ready, and a rollout that never becomes ready stalls instead of replacing healthy pods.',
        ],
        ar: [
          'تغيير أي شيء في قالب الـ pod (عادةً وسم الصورة) ينشئ ReplicaSet جديدًا، واستراتيجية RollingUpdate الافتراضية تزيد الجديد تدريجيًا وتقلّص القديم في الوقت نفسه.',
          'القيمة الافتراضية لكل من maxSurge (عدد الـ pods الإضافية المسموح بها فوق العدد المطلوب) وmaxUnavailable (عدد الـ pods المسموح بغيابها) هي 25%، والجمع بين maxUnavailable: 0 وmaxSurge: 1 يعطي أكثر نشر آمن بلا توقف.',
          'تُنهي استراتيجية Recreate كل الـ pods القديمة قبل تشغيل الجديدة، وفيها توقف للخدمة لكنها ضرورية حين لا يجوز أن يعمل إصداران في الوقت نفسه.',
          'ينتظر kubectl rollout status deployment/darb-api حتى ينتهي النشر، ويعرض kubectl rollout history المراجعات (يُحتفظ بها حتى revisionHistoryLimit وقيمته الافتراضية 10).',
          'يعيد kubectl rollout undo deployment/darb-api المراجعة السابقة (أو --to-revision=N)، ويتيح kubectl rollout pause/resume جمع عدة تغييرات في نشر واحد.',
          'مجسّات الجاهزية (readiness probes، في الوحدات القادمة) تجعل النشر آمنًا: لا تستقبل الـ pods الجديدة الطلبات إلا عند جاهزيتها، والنشر الذي لا يصبح جاهزًا يتوقف بدل أن يستبدل الـ pods السليمة.',
        ],
      },
      example: t('darb 1.5.0 has a bug in seat pricing. The team runs kubectl rollout undo deployment/darb-api -n darb, and within a minute every pod is back on 1.4.0 while they fix the code.',
        'في الإصدار 1.5.0 من darb خطأ في تسعير المقاعد، فينفّذ الفريق kubectl rollout undo deployment/darb-api -n darb، وخلال دقيقة تعود كل الـ pods إلى 1.4.0 ريثما يصلحون الشيفرة.'),
      code: { lang: 'bash', src: String.raw`# safest zero-downtime settings (in the Deployment spec):
#   strategy: { type: RollingUpdate, rollingUpdate: { maxSurge: 1, maxUnavailable: 0 } }
kubectl set image deployment/darb-api api=registry.example.com/darb/api:1.5.0 -n darb
kubectl annotate deployment/darb-api kubernetes.io/change-cause="seat pricing v1.5.0" -n darb
kubectl rollout status deployment/darb-api -n darb
kubectl rollout history deployment/darb-api -n darb
kubectl rollout undo deployment/darb-api -n darb               # back to previous
kubectl rollout undo deployment/darb-api --to-revision=2 -n darb` },
      sources: [K8S('concepts/workloads/controllers/deployment/', 'Deployments'), K8S('tutorials/kubernetes-basics/update/update-intro/', 'Performing a Rolling Update')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which apiVersion is correct for a Deployment?', 'ما قيمة apiVersion الصحيحة للـ Deployment؟'),
      options: ['v1', 'extensions/v1beta1', 'batch/v1', 'apps/v1'], answer: 3,
      why: t('Deployments, ReplicaSets, StatefulSets and DaemonSets live in apps/v1.', 'تقع الـ Deployments والـ ReplicaSets والـ StatefulSets والـ DaemonSets في apps/v1.') },
    { type: 'tf', q: t('Containers in the same Pod can reach each other on localhost.', 'يمكن للحاويات في الـ Pod نفسه الوصول إلى بعضها عبر localhost.'), answer: true,
      why: t('They share one network namespace and IP address.', 'إنها تتشارك فضاء شبكة واحدًا وعنوان IP واحدًا.') },
    { type: 'fill', q: t('Show the logs of the container instance that crashed before the current one.', 'اعرض سجلات نسخة الحاوية التي تعطلت قبل النسخة الحالية.'),
      template: 'kubectl logs darb-api-7d9c5b-x2kqp ___',
      options: ['--previous', '--follow', '--all', '--since'], answer: 0,
      why: t('--previous (-p) prints logs from the last terminated container instance.', 'يطبع الخيار --previous (-p) سجلات آخر نسخة منتهية من الحاوية.') },
    { type: 'bug', q: t('The selector is correct, but the API server rejects this Deployment. Which line is wrong?', 'المحدِّد صحيح، لكن خادم الـ API يرفض هذا الـ Deployment. أي سطر خاطئ؟'),
      lines: ['spec:', '  selector:', '    matchLabels:', '      app: darb-api', '  template:', '    metadata:', '      labels:', '        app: darb-web'], answer: 7,
      why: t('The template labels must match the selector; app: darb-web does not match app: darb-api.', 'يجب أن تطابق تسميات القالب المحدِّد، والقيمة app: darb-web لا تطابق app: darb-api.') },
    { type: 'order', q: t('Order the steps to ship darb 1.5.0 and recover if it fails.', 'رتّب خطوات نشر darb 1.5.0 والتعافي إن فشل.'),
      items: t(['Push image darb/api:1.5.0 to the registry', 'kubectl set image deployment/darb-api api=…:1.5.0', 'kubectl rollout status deployment/darb-api', 'Notice errors and run kubectl rollout undo', 'Confirm with kubectl rollout history'],
        ['ارفع الصورة darb/api:1.5.0 إلى سجل الصور', 'نفّذ kubectl set image deployment/darb-api api=…:1.5.0', 'نفّذ kubectl rollout status deployment/darb-api', 'لاحظ الأخطاء ونفّذ kubectl rollout undo', 'تأكد بالأمر kubectl rollout history']),
      why: t('The image must exist before the Deployment references it; watch the rollout, roll back, then verify.', 'يجب أن توجد الصورة قبل أن يشير إليها الـ Deployment، ثم راقب النشر وتراجع ثم تحقّق.') },
    { type: 'mcq', q: t('What are the default maxSurge and maxUnavailable for a RollingUpdate?', 'ما القيم الافتراضية لـ maxSurge وmaxUnavailable في RollingUpdate؟'),
      options: ['0 and 1', '25% and 25%', '1 and 0', '50% and 0'], answer: 1,
      why: t('Both default to 25% of the desired replicas.', 'القيمة الافتراضية لكليهما 25% من عدد النسخ المرغوب.') },
    { type: 'mcq', q: t('When do init containers run?', 'متى تعمل حاويات التهيئة (init containers)؟'),
      options: t(['In parallel with the app containers', 'After the app containers exit', 'Sequentially, each to completion, before app containers start', 'Only when the Pod is deleted'],
        ['بالتوازي مع حاويات التطبيق', 'بعد خروج حاويات التطبيق', 'بالتتابع، كل منها حتى الاكتمال، قبل بدء حاويات التطبيق', 'فقط عند حذف الـ Pod']), answer: 2,
      why: t('Init containers run one by one and must succeed before the main containers start.', 'تعمل حاويات التهيئة واحدة تلو الأخرى ويجب أن تنجح قبل بدء الحاويات الرئيسية.') },
    { type: 'tf', q: t('A bare Pod is recreated on another node if its node fails.', 'يُعاد إنشاء الـ Pod المجرّد على عقدة أخرى إذا تعطلت عقدته.'), answer: false,
      why: t('Nothing owns a bare Pod; use a Deployment so a controller replaces it.', 'لا يملك أي متحكم الـ Pod المجرّد، فاستخدم Deployment كي يستبدله متحكم.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('In namespace darb, write darb-api.yaml: a Deployment with 3 replicas of an image you control (or nginx:1.27 as a stand-in), labels app/tier, an init container that waits 5 seconds, and a RollingUpdate strategy with maxSurge 1 / maxUnavailable 0. Roll out a new tag, record a change-cause, then roll back and capture the commands and output.',
      'في الـ namespace المسمّى darb اكتب darb-api.yaml: ‏Deployment بثلاث نسخ من صورة تملكها (أو nginx:1.27 بديلًا)، مع التسميتين app وtier، وحاوية تهيئة تنتظر 5 ثوانٍ، واستراتيجية RollingUpdate بقيمتي maxSurge 1 وmaxUnavailable 0. انشر وسمًا جديدًا وسجّل change-cause، ثم تراجع ووثّق الأوامر والمخرجات.'),
    checklist: t(['apiVersion apps/v1 and selector.matchLabels equal the template labels', 'Images use pinned tags, never :latest', 'kubectl get deploy,rs,pods shows the expected chain', 'Rollout uses maxSurge 1 and maxUnavailable 0', 'kubectl rollout history shows at least 2 revisions with change-cause', 'kubectl rollout undo returns to the first image and is verified'],
      ['قيمة apiVersion هي apps/v1 والمحدِّد selector.matchLabels يساوي تسميات القالب', 'تستخدم الصور وسومًا مثبّتة وليس :latest أبدًا', 'يُظهر kubectl get deploy,rs,pods السلسلة المتوقعة', 'يستخدم النشر maxSurge 1 وmaxUnavailable 0', 'يُظهر kubectl rollout history مراجعتين على الأقل مع change-cause', 'يعيد kubectl rollout undo الصورة الأولى مع التحقق من ذلك']),
    xp: 50,
  },
};

/* ============================== ku3 ============================== */
const ku3 = {
  id: 'ku3', level: 'intermediate', icon: 'Waypoints',
  title: t('Services & Networking', 'الـ Services والشبكات'),
  desc: t('Why Services exist, ClusterIP/NodePort/LoadBalancer/ExternalName, selectors and EndpointSlices, cluster DNS, port-forward, Ingress with ingress controllers, and Gateway API basics.',
    'لماذا وُجدت الـ Services، وأنواع ClusterIP/NodePort/LoadBalancer/ExternalName، والمحدِّدات والـ EndpointSlices، ونظام DNS للعنقود، وport-forward، والـ Ingress مع متحكماته، وأساسيات Gateway API.'),
  lessons: [
    {
      id: 'ku3-1', minutes: 8, title: t('Why Services and the four types', 'لماذا الـ Services وأنواعها الأربعة'),
      points: {
        en: [
          'Every pod gets its own IP, but pods come and go during rollouts and rescheduling, so their IPs change. A Service gives a stable virtual IP and DNS name in front of a changing set of pods.',
          'ClusterIP (the default) is reachable only inside the cluster — right for internal APIs and databases such as darb-db.',
          'NodePort opens the same port (30000–32767 by default) on every node and forwards it to the Service; useful for labs and bare metal, rarely exposed directly to users.',
          'LoadBalancer asks the cloud provider (or MetalLB/cloud-provider-kind locally) for an external load balancer that forwards to the Service; one LB per Service can get expensive.',
          'ExternalName maps a Service name to an external DNS name (CNAME) with no proxying — e.g. darb-payments pointing to a payment gateway host outside the cluster.',
        ],
        ar: [
          'يحصل كل pod على عنوان IP خاص به، لكن الـ pods تظهر وتختفي أثناء النشر وإعادة الجدولة فتتغير عناوينها. يوفّر الـ Service عنوان IP افتراضيًا ثابتًا واسم DNS أمام مجموعة متغيرة من الـ pods.',
          'النوع ClusterIP (الافتراضي) لا يمكن الوصول إليه إلا من داخل العنقود، وهو المناسب للواجهات الداخلية وقواعد البيانات مثل darb-db.',
          'يفتح النوع NodePort المنفذ نفسه (افتراضيًا من 30000 إلى 32767) على كل عقدة ويحوّله إلى الـ Service، وهو مفيد للمختبرات والخوادم المادية ونادرًا ما يُعرض للمستخدمين مباشرة.',
          'يطلب النوع LoadBalancer من مزوّد السحابة (أو من MetalLB/cloud-provider-kind محليًا) موازن حمل خارجيًا يحوّل إلى الـ Service، وموازن لكل Service قد يصبح مكلفًا.',
          'يربط النوع ExternalName اسم Service باسم DNS خارجي (CNAME) دون أي توكيل، مثل darb-payments الذي يشير إلى مضيف بوابة دفع خارج العنقود.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Service
metadata:
  name: darb-api
  namespace: darb
spec:
  type: ClusterIP            # default; NodePort / LoadBalancer / ExternalName
  selector:
    app: darb-api            # pods with this label receive traffic
  ports:
    - name: http
      port: 80               # the Service port clients use
      targetPort: 8080       # the containerPort inside the pods
---
apiVersion: v1
kind: Service
metadata:
  name: darb-payments
  namespace: darb
spec:
  type: ExternalName
  externalName: pay.example.iq` },
      sources: [K8S('concepts/services-networking/service/', 'Service')],
    },
    {
      id: 'ku3-2', minutes: 7, title: t('Selectors, EndpointSlices and kube-proxy', 'المحدِّدات والـ EndpointSlices وkube-proxy'),
      points: {
        en: [
          'A Service\'s spec.selector is matched against pod labels; the EndpointSlice controller keeps a list of the matching, ready pod IPs and ports for that Service.',
          'EndpointSlices (discovery.k8s.io/v1) replace the older Endpoints object and scale to thousands of pods by splitting endpoints into slices; kubectl get endpointslices -l kubernetes.io/service-name=darb-api shows them.',
          'kube-proxy on each node watches Services and EndpointSlices and programs rules so traffic to the ClusterIP is load-balanced across the backend pods.',
          'A Service with no endpoints is the classic "connection refused" mystery: usually the selector has a typo, the labels changed, or the pods are not Ready.',
          'port is what clients call, targetPort is the container port (number or named port) and nodePort is the node-level port for NodePort/LoadBalancer types.',
        ],
        ar: [
          'يُطابَق spec.selector في الـ Service مع تسميات الـ pods، ويحتفظ متحكم الـ EndpointSlice بقائمة عناوين IP والمنافذ للـ pods المطابقة والجاهزة لذلك الـ Service.',
          'تحل الـ EndpointSlices (ضمن discovery.k8s.io/v1) محل كائن Endpoints الأقدم، وتتسع لآلاف الـ pods بتقسيم نقاط النهاية إلى شرائح، ويعرضها kubectl get endpointslices -l kubernetes.io/service-name=darb-api.',
          'يراقب kube-proxy على كل عقدة الـ Services والـ EndpointSlices ويبرمج القواعد كي تتوزع الطلبات المرسلة إلى الـ ClusterIP على الـ pods الخلفية.',
          'الـ Service الذي لا يملك نقاط نهاية هو لغز "connection refused" الشهير: غالبًا يكون في المحدِّد خطأ إملائي، أو تغيرت التسميات، أو أن الـ pods ليست Ready.',
          'الحقل port هو ما يستدعيه العملاء، وtargetPort هو منفذ الحاوية (رقم أو منفذ مسمّى)، وnodePort هو المنفذ على مستوى العقدة لنوعي NodePort وLoadBalancer.',
        ],
      },
      code: { lang: 'bash', src: String.raw`kubectl get svc darb-api -n darb
kubectl get endpointslices -n darb -l kubernetes.io/service-name=darb-api
kubectl describe svc darb-api -n darb      # check "Endpoints:" is not empty
# compare the Service selector with real pod labels
kubectl get svc darb-api -n darb -o jsonpath='{.spec.selector}'
kubectl get pods -n darb --show-labels` },
      sources: [K8S('concepts/services-networking/endpoint-slices/', 'EndpointSlices'), K8S('reference/networking/virtual-ips/', 'Virtual IPs and Service Proxies')],
    },
    {
      id: 'ku3-3', minutes: 7, title: t('Cluster DNS and port-forward', 'DNS العنقود وport-forward'),
      points: {
        en: [
          'CoreDNS gives every Service a name of the form <service>.<namespace>.svc.cluster.local, e.g. darb-db.darb.svc.cluster.local.',
          'Pods in the same namespace can use just the short name (darb-db); from another namespace use darb-db.darb. The search domains in each pod\'s /etc/resolv.conf make this work.',
          'So the API\'s DATABASE_URL can be postgresql://darb@darb-db:5432/darb and it keeps working when the database pod is rescheduled.',
          'kubectl port-forward svc/darb-api 8080:80 -n darb tunnels a local port to a Service or pod through the API server — perfect for testing without exposing anything publicly.',
          'To debug DNS from inside the cluster, start a throwaway pod: kubectl run tmp --rm -it --image=busybox:1.36 --restart=Never -- nslookup darb-db.darb.',
        ],
        ar: [
          'يعطي CoreDNS كل Service اسمًا بالشكل <service>.<namespace>.svc.cluster.local، مثل darb-db.darb.svc.cluster.local.',
          'يمكن للـ pods في الـ namespace نفسه استخدام الاسم القصير فقط (darb-db)، ومن namespace آخر استخدم darb-db.darb، وتجعل نطاقات البحث في ملف /etc/resolv.conf لكل pod ذلك ممكنًا.',
          'لذا يمكن أن تكون قيمة DATABASE_URL للواجهة postgresql://darb@darb-db:5432/darb وتبقى صالحة عند إعادة جدولة pod قاعدة البيانات.',
          'ينشئ kubectl port-forward svc/darb-api 8080:80 -n darb نفقًا من منفذ محلي إلى Service أو pod عبر خادم الـ API، وهو مثالي للاختبار دون كشف أي شيء للعامة.',
          'لتشخيص الـ DNS من داخل العنقود شغّل pod مؤقتًا: kubectl run tmp --rm -it --image=busybox:1.36 --restart=Never -- nslookup darb-db.darb.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# local tunnel to the API Service, then test it
kubectl port-forward svc/darb-api 8080:80 -n darb
curl http://localhost:8080/healthz

# DNS check from a temporary pod
kubectl run tmp --rm -it --image=busybox:1.36 --restart=Never -n darb -- \
  nslookup darb-db.darb.svc.cluster.local` },
      sources: [K8S('concepts/services-networking/dns-pod-service/', 'DNS for Services and Pods'), K8S('tasks/access-application-cluster/port-forward-access-application-cluster/', 'Use Port Forwarding to Access Applications in a Cluster')],
    },
    {
      id: 'ku3-4', minutes: 8, title: t('Ingress and ingress controllers', 'الـ Ingress ومتحكماته'),
      points: {
        en: [
          'An Ingress (networking.k8s.io/v1) describes HTTP(S) routing: hostnames and paths mapped to Services, plus TLS certificates from Secrets — one entry point for many Services.',
          'An Ingress object does nothing by itself: you must install an ingress controller (Traefik, HAProxy, Contour, a cloud provider\'s controller, etc.) and reference it with spec.ingressClassName.',
          'pathType is required: Prefix matches path segments (/api matches /api/trips), Exact matches only the exact path, ImplementationSpecific leaves it to the controller.',
          'Features beyond host/path (rewrites, rate limits, auth) are added with controller-specific annotations, which makes Ingress YAML hard to move between controllers.',
          'The Ingress API is stable but frozen — new features go into Gateway API. The Kubernetes project also announced the retirement of the community ingress-nginx controller, so new clusters should prefer Gateway API or another actively maintained controller.',
        ],
        ar: [
          'يصف الـ Ingress (ضمن networking.k8s.io/v1) توجيه HTTP(S): أسماء مضيفين ومسارات مرتبطة بـ Services، بالإضافة إلى شهادات TLS من الـ Secrets، أي نقطة دخول واحدة لخدمات كثيرة.',
          'كائن الـ Ingress لا يفعل شيئًا وحده: يجب تثبيت متحكم ingress (مثل Traefik أو HAProxy أو Contour أو متحكم مزوّد سحابي) والإشارة إليه عبر spec.ingressClassName.',
          'الحقل pathType إلزامي: Prefix يطابق مقاطع المسار (/api تطابق /api/trips)، وExact يطابق المسار بدقة فقط، وImplementationSpecific يترك القرار للمتحكم.',
          'تُضاف الميزات التي تتجاوز المضيف والمسار (إعادة الكتابة وحدود المعدل والمصادقة) بتعليقات annotations خاصة بكل متحكم، ما يجعل نقل ملفات Ingress بين المتحكمات صعبًا.',
          'واجهة Ingress مستقرة لكنها مجمّدة، والميزات الجديدة تذهب إلى Gateway API. كما أعلن مشروع Kubernetes إيقاف متحكم ingress-nginx المجتمعي، لذا يُفضَّل في العناقيد الجديدة استخدام Gateway API أو متحكم آخر يُصان بنشاط.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: darb
  namespace: darb
spec:
  ingressClassName: traefik          # must match an installed controller
  tls:
    - hosts: ["darb.example.iq"]
      secretName: darb-tls
  rules:
    - host: darb.example.iq
      http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: darb-api
                port:
                  number: 80
          - path: /
            pathType: Prefix
            backend:
              service:
                name: darb-web
                port:
                  number: 80` },
      sources: [K8S('concepts/services-networking/ingress/', 'Ingress'), K8S('concepts/services-networking/ingress-controllers/', 'Ingress Controllers')],
    },
    {
      id: 'ku3-5', minutes: 8, title: t('Gateway API basics', 'أساسيات Gateway API'),
      points: {
        en: [
          'Gateway API (gateway.networking.k8s.io) is the official successor to Ingress. Its core resources are GA (v1) and it is installed as CRDs plus a conformant implementation such as Envoy Gateway, Istio, Cilium, Contour, Traefik or a cloud gateway.',
          'It splits responsibilities by role: the infrastructure provider defines a GatewayClass, the cluster operator creates a Gateway (listeners, ports, TLS), and app teams attach HTTPRoutes to it.',
          'An HTTPRoute uses parentRefs to attach to a Gateway and rules with matches (path, headers, method) and backendRefs (Service name + port, with optional weight).',
          'Weights on backendRefs give canary releases without annotations, e.g. 90% to darb-api and 10% to darb-api-canary; filters handle redirects, header changes and URL rewrites portably.',
          'Besides HTTPRoute there are GRPCRoute and, in the experimental channel, TCPRoute/TLSRoute/UDPRoute, so one model covers far more than Ingress ever did.',
        ],
        ar: [
          'Gateway API (ضمن gateway.networking.k8s.io) هي الخلَف الرسمي للـ Ingress، وموارده الأساسية بلغت الإصدار المستقر GA (v1)، وتُثبَّت على شكل CRDs مع تطبيق متوافق مثل Envoy Gateway أو Istio أو Cilium أو Contour أو Traefik أو بوابة سحابية.',
          'يقسّم المسؤوليات حسب الأدوار: مزوّد البنية التحتية يعرّف GatewayClass، ومشغّل العنقود ينشئ Gateway (المستمعات listeners والمنافذ وTLS)، وفرق التطبيقات تربط به HTTPRoutes.',
          'يستخدم الـ HTTPRoute الحقل parentRefs للارتباط بـ Gateway، وقواعد rules فيها matches (المسار والترويسات والطريقة) وbackendRefs (اسم Service ومنفذه مع وزن اختياري).',
          'الأوزان في backendRefs تتيح الإصدارات التجريبية (canary) دون annotations، مثل 90% إلى darb-api و10% إلى darb-api-canary، وتعالج المرشحات (filters) إعادة التوجيه وتعديل الترويسات وإعادة كتابة العناوين بطريقة قابلة للنقل.',
          'إلى جانب HTTPRoute يوجد GRPCRoute، وفي القناة التجريبية TCPRoute وTLSRoute وUDPRoute، فيغطي نموذج واحد أكثر بكثير مما غطّاه الـ Ingress.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata:
  name: darb-gw
  namespace: darb
spec:
  gatewayClassName: eg               # e.g. Envoy Gateway's class
  listeners:
    - name: http
      protocol: HTTP
      port: 80
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata:
  name: darb-api
  namespace: darb
spec:
  parentRefs:
    - name: darb-gw
  hostnames: ["darb.example.iq"]
  rules:
    - matches:
        - path:
            type: PathPrefix
            value: /api
      backendRefs:
        - name: darb-api
          port: 80
          weight: 90
        - name: darb-api-canary
          port: 80
          weight: 10` },
      sources: [GWAPI('', 'Introduction'), K8S('concepts/services-networking/gateway/', 'Gateway API')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What is the full DNS name of Service darb-db in namespace darb?', 'ما اسم DNS الكامل للـ Service المسمّى darb-db في الـ namespace المسمّى darb؟'),
      options: ['darb.darb-db.cluster.local', 'darb-db.svc.darb.local', 'darb-db.darb.svc.cluster.local', 'svc.darb-db.darb.cluster'], answer: 2,
      why: t('The pattern is <service>.<namespace>.svc.cluster.local.', 'الصيغة هي <service>.<namespace>.svc.cluster.local.') },
    { type: 'tf', q: t('Creating an Ingress object is enough to route traffic, even with no ingress controller installed.', 'إنشاء كائن Ingress يكفي لتوجيه الطلبات حتى دون تثبيت متحكم ingress.'), answer: false,
      why: t('An ingress controller must watch Ingress objects and implement them.', 'يجب وجود متحكم ingress يراقب كائنات الـ Ingress وينفّذها.') },
    { type: 'mcq', q: t('Which Service type is reachable only from inside the cluster?', 'أي نوع Service لا يمكن الوصول إليه إلا من داخل العنقود؟'),
      options: ['ClusterIP', 'NodePort', 'LoadBalancer', 'ExternalName'], answer: 0,
      why: t('ClusterIP is the default internal-only type.', 'ClusterIP هو النوع الافتراضي الداخلي فقط.') },
    { type: 'fill', q: t('Forward local port 8080 to port 80 of the darb-api Service.', 'حوّل المنفذ المحلي 8080 إلى المنفذ 80 للـ Service المسمّى darb-api.'),
      template: 'kubectl ___ svc/darb-api 8080:80 -n darb',
      options: ['port-forward', 'expose', 'proxy', 'tunnel'], answer: 0,
      why: t('kubectl port-forward tunnels a local port to a pod or Service.', 'ينشئ kubectl port-forward نفقًا من منفذ محلي إلى pod أو Service.') },
    { type: 'bug', q: t('The Service has no endpoints although darb-api pods are Running and Ready. Which line is the cause?', 'لا يملك الـ Service نقاط نهاية رغم أن pods الـ darb-api بحالة Running وReady. أي سطر هو السبب؟'),
      lines: ['kind: Service', 'metadata:', '  name: darb-api', 'spec:', '  selector:', '    app: darb_api', '  ports:', '    - port: 80', '      targetPort: 8080'], answer: 5,
      why: t('The selector says darb_api (underscore) while pods are labelled darb-api, so nothing matches.', 'يقول المحدِّد darb_api (بشرطة سفلية) بينما تسمية الـ pods هي darb-api، فلا يتطابق شيء.') },
    { type: 'order', q: t('Order the Gateway API resources from infrastructure provider to app team.', 'رتّب موارد Gateway API من مزوّد البنية التحتية إلى فريق التطبيق.'),
      items: ['GatewayClass', 'Gateway', 'HTTPRoute', 'Service (backendRef)'],
      why: t('The provider defines the class, the operator creates a Gateway, the app team attaches routes that point to Services.', 'يعرّف المزوّد الفئة، وينشئ المشغّل الـ Gateway، ويربط فريق التطبيق مسارات تشير إلى الـ Services.') },
    { type: 'mcq', q: t('In an HTTPRoute, how do you send 10% of traffic to a canary Service?', 'في HTTPRoute، كيف ترسل 10% من الطلبات إلى Service تجريبي (canary)؟'),
      options: t(['A controller-specific annotation', 'weight on two backendRefs', 'Two separate Gateways', 'replicas: 10%'],
        ['تعليق annotation خاص بالمتحكم', 'الحقل weight على اثنين من backendRefs', 'بوابتان Gateway منفصلتان', 'replicas: 10%']), answer: 1,
      why: t('backendRefs support weights natively, e.g. 90 and 10.', 'تدعم backendRefs الأوزان أصلًا، مثل 90 و10.') },
    { type: 'tf', q: t('In an Ingress path rule, pathType is a required field.', 'في قاعدة مسار ضمن الـ Ingress يُعدّ الحقل pathType إلزاميًا.'), answer: true,
      why: t('networking.k8s.io/v1 requires Prefix, Exact or ImplementationSpecific.', 'يتطلب networking.k8s.io/v1 إحدى القيم Prefix أو Exact أو ImplementationSpecific.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Expose darb inside and outside your kind cluster: a ClusterIP Service for darb-api, a ClusterIP Service for a placeholder darb-db, an ExternalName Service for the payment gateway, and external access through either an Ingress (with an installed controller) or a Gateway + HTTPRoute that sends /api to darb-api. Prove DNS and routing work.',
      'اكشف darb داخل عنقود kind وخارجه: ‏Service من نوع ClusterIP للواجهة darb-api، وService من نوع ClusterIP لقاعدة بيانات مؤقتة darb-db، وService من نوع ExternalName لبوابة الدفع، ووصولًا خارجيًا عبر Ingress (مع متحكم مثبّت) أو Gateway مع HTTPRoute يوجّه /api إلى darb-api. أثبت أن DNS والتوجيه يعملان.'),
    checklist: t(['Service selectors match pod labels and EndpointSlices list the pod IPs', 'port and targetPort are set correctly (80 → 8080)', 'nslookup darb-db.darb works from a busybox pod', 'kubectl port-forward reaches /healthz locally', 'Ingress has ingressClassName and pathType, or the HTTPRoute has parentRefs and backendRefs', 'curl to the external host returns the API response'],
      ['تطابق محدِّدات الـ Services تسميات الـ pods وتعرض الـ EndpointSlices عناوين الـ pods', 'ضُبط port وtargetPort بشكل صحيح (80 ← 8080)', 'يعمل nslookup darb-db.darb من pod يعمل بصورة busybox', 'يصل kubectl port-forward إلى /healthz محليًا', 'يحتوي الـ Ingress على ingressClassName وpathType، أو يحتوي الـ HTTPRoute على parentRefs وbackendRefs', 'يُرجع curl إلى المضيف الخارجي استجابة الواجهة']),
    xp: 50,
  },
};

/* ============================== ku4 ============================== */
const ku4 = {
  id: 'ku4', level: 'intermediate', icon: 'Settings2',
  title: t('Configuration & Health', 'الإعدادات والسلامة'),
  desc: t('ConfigMaps as environment variables and files, Secrets and why base64 is not encryption, env/envFrom, liveness/readiness/startup probes, resource requests and limits, QoS classes and OOMKilled.',
    'الـ ConfigMaps كمتغيرات بيئة وملفات، والـ Secrets ولماذا لا يُعدّ base64 تشفيرًا، وenv/envFrom، ومجسّات liveness/readiness/startup، وطلبات الموارد وحدودها، وفئات QoS وحالة OOMKilled.'),
  lessons: [
    {
      id: 'ku4-1', minutes: 8, title: t('ConfigMaps: env vars and files', 'الـ ConfigMaps: متغيرات بيئة وملفات'),
      points: {
        en: [
          'A ConfigMap stores non-secret configuration as key/value pairs so the same image can run in dev, staging and prod with different settings (the twelve-factor "config in the environment" idea).',
          'Create one from YAML, or with kubectl create configmap darb-config --from-literal=APP_CITY=Baghdad --from-file=app.yaml.',
          'Consume it as environment variables (env.valueFrom.configMapKeyRef for one key, envFrom.configMapRef for all keys) or as files by mounting it as a volume — each key becomes a file.',
          'Environment variables are read only when the container starts, so changing the ConfigMap needs a restart (kubectl rollout restart deployment/darb-api); mounted files are refreshed by the kubelet after a short delay (except subPath mounts).',
          'A ConfigMap is limited to 1 MiB and is namespaced; set immutable: true for configs that never change to protect against accidents and reduce API server load.',
        ],
        ar: [
          'يخزّن الـ ConfigMap الإعدادات غير السرية كأزواج مفتاح/قيمة، كي تعمل الصورة نفسها في بيئات dev وstaging وprod بإعدادات مختلفة (فكرة "الإعدادات في البيئة" من منهجية twelve-factor).',
          'أنشئه من ملف YAML أو بالأمر kubectl create configmap darb-config --from-literal=APP_CITY=Baghdad --from-file=app.yaml.',
          'استهلكه كمتغيرات بيئة (env.valueFrom.configMapKeyRef لمفتاح واحد وenvFrom.configMapRef لكل المفاتيح) أو كملفات بتركيبه كمجلد volume، فيصبح كل مفتاح ملفًا.',
          'تُقرأ متغيرات البيئة فقط عند بدء الحاوية، لذا يتطلب تغيير الـ ConfigMap إعادة تشغيل (kubectl rollout restart deployment/darb-api)، أما الملفات المركّبة فيحدّثها الـ kubelet بعد تأخير قصير (باستثناء التركيب بـ subPath).',
          'حجم الـ ConfigMap محدود بـ 1 MiB وهو مرتبط بـ namespace، واضبط immutable: true للإعدادات التي لا تتغير أبدًا لتحمي من الأخطاء وتقلل الحمل على خادم الـ API.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: ConfigMap
metadata:
  name: darb-config
  namespace: darb
data:
  APP_CITY: "Baghdad"
  BOOKING_WINDOW_DAYS: "14"
  routes.yaml: |
    - from: Baghdad
      to: Basra
    - from: Baghdad
      to: Erbil
---
apiVersion: v1
kind: Pod
metadata:
  name: darb-config-demo
  namespace: darb
spec:
  containers:
    - name: api
      image: registry.example.com/darb/api:1.4.0
      envFrom:
        - configMapRef:
            name: darb-config          # every key becomes an env var
      volumeMounts:
        - name: config
          mountPath: /etc/darb         # files: /etc/darb/routes.yaml ...
  volumes:
    - name: config
      configMap:
        name: darb-config` },
      sources: [K8S('concepts/configuration/configmap/', 'ConfigMaps'), K8S('tasks/configure-pod-container/configure-pod-configmap/', 'Configure a Pod to Use a ConfigMap')],
    },
    {
      id: 'ku4-2', minutes: 8, title: t('Secrets: base64 is not encryption', 'الـ Secrets: الترميز base64 ليس تشفيرًا'),
      points: {
        en: [
          'A Secret holds sensitive data (DB passwords, API keys, TLS certs). Values under data are base64-encoded; stringData lets you write plain text and the API server encodes it for you.',
          'base64 is an encoding, not encryption: anyone who can read the Secret (kubectl get secret -o yaml) can decode it in one command. Protect Secrets with RBAC and keep them out of Git.',
          'By default Secrets are stored unencrypted in etcd. Cluster admins should enable encryption at rest (an EncryptionConfiguration on the API server, ideally with a KMS provider); managed clouds offer this as an option.',
          'Consume Secrets like ConfigMaps — secretKeyRef, envFrom.secretRef, or a volume (files are kept in memory on the node, never written to disk). Common types: Opaque, kubernetes.io/tls, kubernetes.io/dockerconfigjson.',
          'For GitOps, store only encrypted or external references: Sealed Secrets, SOPS, or the External Secrets Operator pulling from Vault or a cloud secret manager.',
        ],
        ar: [
          'يحفظ الـ Secret البيانات الحساسة (كلمات مرور قواعد البيانات ومفاتيح الـ API وشهادات TLS). القيم تحت data مرمّزة بـ base64، والحقل stringData يتيح كتابة نص عادي ويرمّزه خادم الـ API عنك.',
          'الترميز base64 ليس تشفيرًا: كل من يستطيع قراءة الـ Secret (kubectl get secret -o yaml) يفك ترميزه بأمر واحد، فاحمِ الـ Secrets بصلاحيات RBAC وأبقِها خارج Git.',
          'تُخزَّن الـ Secrets افتراضيًا دون تشفير في etcd، وعلى مسؤولي العنقود تفعيل التشفير أثناء التخزين (encryption at rest) عبر EncryptionConfiguration على خادم الـ API ويُفضَّل مع مزوّد KMS، وتقدّمه السحابات المُدارة كخيار.',
          'استهلك الـ Secrets مثل الـ ConfigMaps: عبر secretKeyRef أو envFrom.secretRef أو كمجلد volume (تبقى الملفات في الذاكرة على العقدة ولا تُكتب على القرص). الأنواع الشائعة: Opaque وkubernetes.io/tls وkubernetes.io/dockerconfigjson.',
          'في GitOps خزّن فقط قيمًا مشفّرة أو مراجع خارجية: Sealed Secrets أو SOPS أو External Secrets Operator الذي يجلبها من Vault أو من مدير أسرار سحابي.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Secret
metadata:
  name: darb-db
  namespace: darb
type: Opaque
stringData:                     # plain text in, stored base64-encoded
  POSTGRES_USER: darb
  POSTGRES_PASSWORD: change-me-in-real-life
---
# in the darb-api container spec:
apiVersion: v1
kind: Pod
metadata:
  name: darb-secret-demo
  namespace: darb
spec:
  containers:
    - name: api
      image: registry.example.com/darb/api:1.4.0
      env:
        - name: DB_PASSWORD
          valueFrom:
            secretKeyRef:
              name: darb-db
              key: POSTGRES_PASSWORD
# decoding proves base64 is not encryption:
# kubectl get secret darb-db -n darb -o jsonpath='{.data.POSTGRES_PASSWORD}' | base64 -d` },
      sources: [K8S('concepts/configuration/secret/', 'Secrets'), K8S('tasks/administer-cluster/encrypt-data/', 'Encrypting Confidential Data at Rest')],
    },
    {
      id: 'ku4-3', minutes: 9, title: t('Liveness, readiness and startup probes', 'مجسّات liveness وreadiness وstartup'),
      points: {
        en: [
          'A readiness probe answers "can this pod take traffic now?". While it fails, the pod is removed from Service endpoints but not restarted — ideal while warming caches or when the database is briefly unreachable.',
          'A liveness probe answers "is this process stuck?". When it fails failureThreshold times in a row, the kubelet kills and restarts the container.',
          'A startup probe protects slow-starting apps: liveness and readiness checks are disabled until it succeeds, so a 60-second boot is not mistaken for a hang.',
          'Probe handlers are httpGet (2xx–3xx is success), tcpSocket, exec (exit code 0) and grpc; tune initialDelaySeconds, periodSeconds, timeoutSeconds and failureThreshold.',
          'Keep liveness checks cheap and local — never make liveness depend on the database, or one DB hiccup restarts every API pod at once. Put dependency checks in readiness instead.',
        ],
        ar: [
          'يجيب مجس الجاهزية (readiness) عن سؤال "هل يستطيع هذا الـ pod استقبال الطلبات الآن؟"، وطالما يفشل يُزال الـ pod من نقاط نهاية الـ Service دون إعادة تشغيله، وهو مثالي أثناء تحميل الذاكرة المؤقتة أو عند تعذّر الوصول إلى قاعدة البيانات لحظيًا.',
          'يجيب مجس الحيوية (liveness) عن سؤال "هل هذه العملية عالقة؟"، وعندما يفشل عدد failureThreshold من المرات المتتالية يقتل الـ kubelet الحاوية ويعيد تشغيلها.',
          'يحمي مجس البدء (startup) التطبيقات بطيئة الإقلاع: تُعطَّل فحوصات liveness وreadiness حتى ينجح، فلا يُفسَّر إقلاع مدته 60 ثانية على أنه تعليق.',
          'أنواع معالجات المجسّات هي httpGet (النجاح عند 2xx–3xx) وtcpSocket وexec (رمز الخروج 0) وgrpc، واضبط initialDelaySeconds وperiodSeconds وtimeoutSeconds وfailureThreshold.',
          'اجعل فحوصات liveness رخيصة ومحلية، ولا تجعلها تعتمد على قاعدة البيانات أبدًا وإلا أعاد خلل واحد في القاعدة تشغيل كل pods الواجهة دفعة واحدة؛ ضع فحوصات الاعتماديات في readiness بدلًا من ذلك.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Pod
metadata:
  name: darb-probes-demo
  namespace: darb
spec:
  containers:
    - name: api
      image: registry.example.com/darb/api:1.4.0
      ports:
        - name: http
          containerPort: 8080
      startupProbe:              # up to 30 x 2s = 60s to boot
        httpGet:
          path: /healthz
          port: http
        periodSeconds: 2
        failureThreshold: 30
      readinessProbe:            # checks the DB too -> only removes from endpoints
        httpGet:
          path: /ready
          port: http
        periodSeconds: 5
      livenessProbe:             # cheap, local check -> restarts if stuck
        httpGet:
          path: /healthz
          port: http
        periodSeconds: 10
        failureThreshold: 3` },
      sources: [K8S('tasks/configure-pod-container/configure-liveness-readiness-startup-probes/', 'Configure Liveness, Readiness and Startup Probes'), K8S('concepts/workloads/pods/probes/', 'Liveness, Readiness, and Startup Probes')],
    },
    {
      id: 'ku4-4', minutes: 9, title: t('Requests, limits, QoS and OOMKilled', 'الطلبات والحدود وفئات QoS وحالة OOMKilled'),
      points: {
        en: [
          'requests are what the scheduler reserves for a container (a pod only lands on a node with enough unreserved CPU and memory); limits are the maximum the container may use at runtime.',
          'CPU is compressible: a container above its CPU limit is throttled, not killed. Memory is not: exceeding the memory limit makes the kernel kill the process, shown as OOMKilled (exit code 137).',
          'Units: CPU in cores or millicores (250m = a quarter core), memory in bytes with binary suffixes (256Mi, 1Gi). Note that 1G and 1Gi are different.',
          'QoS classes are derived automatically: Guaranteed (every container has CPU and memory requests equal to limits), Burstable (at least one request or limit set) and BestEffort (none at all).',
          'Under node memory pressure the kubelet evicts BestEffort pods first, then Burstable pods using more than their requests; Guaranteed pods are the last to go. Always set requests — HPA also needs them.',
        ],
        ar: [
          'الطلبات (requests) هي ما يحجزه المجدول للحاوية (لا يُوضع الـ pod إلا على عقدة فيها ما يكفي من المعالج والذاكرة غير المحجوزين)، والحدود (limits) هي الحد الأقصى الذي يمكن للحاوية استخدامه أثناء التشغيل.',
          'المعالج قابل للضغط: الحاوية التي تتجاوز حد المعالج تُبطَّأ (throttled) ولا تُقتل، أما الذاكرة فلا: تجاوز حد الذاكرة يجعل النواة تقتل العملية وتظهر الحالة OOMKilled (رمز الخروج 137).',
          'الوحدات: المعالج بالأنوية أو بأجزاء الألف من النواة millicores (‏250m تعني ربع نواة)، والذاكرة بالبايت مع لواحق ثنائية (256Mi و1Gi)، ولاحظ أن 1G و1Gi قيمتان مختلفتان.',
          'تُشتق فئات QoS تلقائيًا: Guaranteed (لكل حاوية طلبات معالج وذاكرة تساوي حدودها)، وBurstable (ضُبط طلب أو حد واحد على الأقل)، وBestEffort (لا شيء إطلاقًا).',
          'عند ضغط الذاكرة على العقدة يطرد الـ kubelet أولًا pods الفئة BestEffort، ثم pods الفئة Burstable التي تستهلك أكثر من طلباتها، وتكون pods الفئة Guaranteed آخر من يُطرد. اضبط الطلبات دائمًا، فالـ HPA يحتاجها أيضًا.',
        ],
      },
      example: t('darb-api kept restarting every evening. kubectl describe pod showed "Last State: Terminated, Reason: OOMKilled, Exit Code: 137" — the seat-map cache grew past the 256Mi limit. Raising the limit to 512Mi and capping the cache fixed it.',
        'كانت darb-api تُعاد تشغيلها كل مساء، فأظهر kubectl describe pod العبارة "Last State: Terminated, Reason: OOMKilled, Exit Code: 137"، إذ تجاوزت ذاكرة خريطة المقاعد المؤقتة حد 256Mi. رفع الحد إلى 512Mi مع تحديد حجم الذاكرة المؤقتة أصلح المشكلة.'),
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Pod
metadata:
  name: darb-resources-demo
  namespace: darb
spec:
  containers:
    - name: api
      image: registry.example.com/darb/api:1.4.0
      resources:
        requests:          # reserved by the scheduler
          cpu: 250m
          memory: 256Mi
        limits:            # CPU above -> throttled; memory above -> OOMKilled
          cpu: "1"
          memory: 512Mi
# QoS here = Burstable (requests != limits)
# kubectl get pod darb-resources-demo -n darb -o jsonpath='{.status.qosClass}'` },
      sources: [K8S('concepts/configuration/manage-resources-containers/', 'Resource Management for Pods and Containers'), K8S('concepts/workloads/pods/pod-qos/', 'Pod Quality of Service Classes')],
    },
  ],
  quiz: [
    { type: 'tf', q: t('Values in a Secret\'s data field are encrypted with base64.', 'القيم في الحقل data للـ Secret مشفّرة بـ base64.'), answer: false,
      why: t('base64 is a reversible encoding, not encryption; enable encryption at rest and restrict access with RBAC.', 'الترميز base64 قابل للعكس وليس تشفيرًا، ففعّل التشفير أثناء التخزين وقيّد الوصول بـ RBAC.') },
    { type: 'mcq', q: t('A readiness probe fails. What happens?', 'فشل مجس الجاهزية (readiness). ماذا يحدث؟'),
      options: t(['The container is restarted', 'The pod is removed from Service endpoints until it passes', 'The node is drained', 'The Deployment is rolled back'],
        ['تُعاد تشغيل الحاوية', 'يُزال الـ pod من نقاط نهاية الـ Service حتى ينجح', 'تُفرَّغ العقدة', 'يُتراجع عن الـ Deployment']), answer: 1,
      why: t('Readiness controls traffic; liveness controls restarts.', 'الجاهزية تتحكم بالطلبات، والحيوية تتحكم بإعادة التشغيل.') },
    { type: 'mcq', q: t('A container exceeds its memory limit. What do you see?', 'تجاوزت حاوية حد الذاكرة الخاص بها. ماذا ترى؟'),
      options: ['CPU throttling', 'Evicted (DiskPressure)', 'ImagePullBackOff', 'OOMKilled, exit code 137'], answer: 3,
      why: t('Memory is not compressible, so the kernel kills the process.', 'الذاكرة غير قابلة للضغط، لذا تقتل النواة العملية.') },
    { type: 'fill', q: t('Load every key of ConfigMap darb-config as environment variables.', 'حمّل كل مفاتيح الـ ConfigMap المسمّى darb-config كمتغيرات بيئة.'),
      template: '___:\n  - configMapRef:\n      name: darb-config',
      options: ['envFrom', 'env', 'volumes', 'valueFrom'], answer: 0,
      why: t('envFrom with configMapRef imports all keys; env + valueFrom imports one key.', 'يستورد envFrom مع configMapRef كل المفاتيح، أما env مع valueFrom فيستورد مفتاحًا واحدًا.') },
    { type: 'bug', q: t('The requests are right, but the pod is Burstable instead of Guaranteed. Which line is wrong?', 'الطلبات صحيحة، لكن الـ pod في فئة Burstable بدل Guaranteed. أي سطر خاطئ؟'),
      lines: ['resources:', '  requests:', '    cpu: 500m', '    memory: 256Mi', '  limits:', '    cpu: 500m', '    memory: 512Mi'], answer: 6,
      why: t('Guaranteed needs requests equal to limits for both CPU and memory; memory limit 512Mi differs from the 256Mi request.', 'تتطلب Guaranteed تساوي الطلبات والحدود للمعالج والذاكرة معًا، وحد الذاكرة 512Mi يختلف عن الطلب 256Mi.') },
    { type: 'order', q: t('Order the checks for a slow-booting app from first to run to last.', 'رتّب فحوصات تطبيق بطيء الإقلاع من أول ما يعمل إلى آخره.'),
      items: t(['Init containers complete', 'The app container starts and the startup probe succeeds', 'The readiness probe passes', 'The pod is added to the Service endpoints and receives traffic'],
        ['تكتمل حاويات التهيئة', 'تبدأ حاوية التطبيق وينجح مجس البدء (startup)', 'ينجح مجس الجاهزية (readiness)', 'يُضاف الـ pod إلى نقاط نهاية الـ Service ويستقبل الطلبات']),
      why: t('Init containers run before app containers, the startup probe gates the other probes, and only Ready pods join endpoints.', 'تعمل حاويات التهيئة قبل حاويات التطبيق، ومجس البدء يسبق المجسّات الأخرى، ولا تنضم إلى نقاط النهاية إلا الـ pods الجاهزة.') },
    { type: 'tf', q: t('Changing a ConfigMap automatically updates environment variables in running containers.', 'تغيير الـ ConfigMap يحدّث متغيرات البيئة في الحاويات العاملة تلقائيًا.'), answer: false,
      why: t('Env vars are read at start; restart the pods (kubectl rollout restart). Mounted files do update.', 'تُقرأ متغيرات البيئة عند البدء، فأعد تشغيل الـ pods (kubectl rollout restart)، أما الملفات المركّبة فتتحدث.') },
    { type: 'mcq', q: t('Why should a liveness probe not check the database?', 'لماذا يجب ألا يفحص مجس الحيوية قاعدة البيانات؟'),
      options: t(['Probes cannot open TCP connections', 'A DB outage would restart every API pod at once', 'It makes the image larger', 'Liveness only supports exec'],
        ['لا تستطيع المجسّات فتح اتصالات TCP', 'تعطل القاعدة سيعيد تشغيل كل pods الواجهة دفعة واحدة', 'يجعل الصورة أكبر حجمًا', 'مجس الحيوية يدعم exec فقط']), answer: 1,
      why: t('Restarts do not fix the DB; use readiness for dependency checks.', 'إعادة التشغيل لا تصلح القاعدة، فاستخدم الجاهزية لفحص الاعتماديات.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Make darb-api configurable and self-healing: move APP_CITY and BOOKING_WINDOW_DAYS into a ConfigMap, the DB credentials into a Secret (created from stringData, not committed in plain text), add startup/readiness/liveness probes, and set requests and limits. Then trigger an OOMKill on purpose with a tiny memory limit and document what kubectl describe shows.',
      'اجعل darb-api قابلة للإعداد وذاتية الإصلاح: انقل APP_CITY وBOOKING_WINDOW_DAYS إلى ConfigMap، وبيانات اعتماد القاعدة إلى Secret (يُنشأ من stringData ولا يُرفع نصًا صريحًا)، وأضف مجسّات startup/readiness/liveness، واضبط الطلبات والحدود. ثم سبّب OOMKill عمدًا بحد ذاكرة صغير جدًا ووثّق ما يُظهره kubectl describe.'),
    checklist: t(['ConfigMap consumed with envFrom and one key mounted as a file', 'Secret consumed with secretKeyRef and not stored in plain text in Git', 'Liveness checks only the process; readiness checks dependencies', 'Startup probe allows enough time to boot', 'requests and limits set; QoS class verified with jsonpath', 'OOMKilled reason and exit code 137 captured from kubectl describe'],
      ['استُهلك الـ ConfigMap عبر envFrom ورُكّب مفتاح واحد كملف', 'استُهلك الـ Secret عبر secretKeyRef ولم يُخزَّن نصًا صريحًا في Git', 'يفحص مجس الحيوية العملية فقط، ويفحص مجس الجاهزية الاعتماديات', 'يمنح مجس البدء وقتًا كافيًا للإقلاع', 'ضُبطت الطلبات والحدود وتُحقق من فئة QoS عبر jsonpath', 'وُثّق سبب OOMKilled ورمز الخروج 137 من kubectl describe']),
    xp: 50,
  },
};

/* ============================== ku5 ============================== */
const ku5 = {
  id: 'ku5', level: 'advanced', icon: 'Database',
  title: t('Storage & Workloads', 'التخزين وأنواع الأحمال'),
  desc: t('Volumes, PersistentVolumes and PersistentVolumeClaims, StorageClasses and dynamic provisioning, access modes, StatefulSets with stable identity and headless Services, DaemonSets, Jobs and CronJobs.',
    'المجلدات (Volumes)، والـ PersistentVolumes والـ PersistentVolumeClaims، وفئات التخزين StorageClasses والتزويد الديناميكي، وأنماط الوصول، والـ StatefulSets بهوية ثابتة مع الـ headless Services، والـ DaemonSets، والـ Jobs والـ CronJobs.'),
  lessons: [
    {
      id: 'ku5-1', minutes: 7, title: t('Volumes: emptyDir, configMap and friends', 'المجلدات: emptyDir وconfigMap وغيرها'),
      points: {
        en: [
          'A container\'s filesystem is thrown away when the container restarts. Volumes are declared in spec.volumes and mounted into containers with volumeMounts.',
          'emptyDir is scratch space that lives as long as the Pod (survives container restarts, deleted with the Pod); medium: Memory makes it a tmpfs.',
          'configMap, secret, downwardAPI and projected volumes inject configuration and metadata as files; they are read-only views, not storage.',
          'hostPath mounts a directory from the node; it ties the pod to one node and is a security risk, so keep it for system agents (log collectors) only.',
          'For data that must outlive pods — like the darb PostgreSQL database — use a persistentVolumeClaim volume, which is the topic of the next lesson.',
        ],
        ar: [
          'يُرمى نظام ملفات الحاوية عند إعادة تشغيلها، والمجلدات (volumes) تُعرَّف في spec.volumes وتُركَّب داخل الحاويات عبر volumeMounts.',
          'المجلد emptyDir مساحة مؤقتة تعيش ما دام الـ Pod موجودًا (تنجو من إعادة تشغيل الحاوية وتُحذف مع الـ Pod)، والخيار medium: Memory يجعلها tmpfs في الذاكرة.',
          'تحقن مجلدات configMap وsecret وdownwardAPI وprojected الإعدادات والبيانات الوصفية كملفات، وهي واجهات للقراءة فقط وليست تخزينًا.',
          'يركّب hostPath مجلدًا من العقدة، فيربط الـ pod بعقدة واحدة ويشكّل خطرًا أمنيًا، لذا احصره في وكلاء النظام (مثل جامعي السجلات).',
          'للبيانات التي يجب أن تعيش أطول من الـ pods، مثل قاعدة PostgreSQL الخاصة بـ darb، استخدم مجلدًا من نوع persistentVolumeClaim، وهو موضوع الدرس التالي.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Pod
metadata:
  name: darb-report
  namespace: darb
spec:
  containers:
    - name: report
      image: registry.example.com/darb/report:1.0.0
      volumeMounts:
        - name: scratch
          mountPath: /tmp/work
        - name: pod-info
          mountPath: /etc/podinfo
  volumes:
    - name: scratch
      emptyDir:
        sizeLimit: 500Mi
    - name: pod-info
      downwardAPI:
        items:
          - path: labels
            fieldRef:
              fieldPath: metadata.labels` },
      sources: [K8S('concepts/storage/volumes/', 'Volumes'), K8S('concepts/storage/ephemeral-volumes/', 'Ephemeral Volumes')],
    },
    {
      id: 'ku5-2', minutes: 9, title: t('PersistentVolumes, claims and StorageClasses', 'الـ PersistentVolumes والمطالبات وفئات التخزين'),
      points: {
        en: [
          'A PersistentVolume (PV) is a piece of storage in the cluster (a cloud disk, NFS share, local SSD); a PersistentVolumeClaim (PVC) is a namespaced request for storage of a given size and access mode.',
          'Kubernetes binds each PVC to a matching PV; pods reference the PVC, never the PV, so apps stay independent of the storage backend.',
          'With dynamic provisioning, a StorageClass names a CSI provisioner (e.g. ebs.csi.aws.com, pd.csi.storage.gke.io, or rancher.io/local-path on kind) and creates PVs on demand when a PVC appears.',
          'Access modes: ReadWriteOnce (mounted read-write by one node), ReadOnlyMany, ReadWriteMany (needs a shared filesystem like NFS or CephFS) and ReadWriteOncePod (exactly one pod).',
          'reclaimPolicy decides what happens after the PVC is deleted: Delete (default for dynamic volumes — the disk is destroyed) or Retain (kept for manual recovery). Use Retain for anything you cannot afford to lose.',
          'volumeBindingMode: WaitForFirstConsumer delays provisioning until a pod is scheduled, so the disk is created in the same zone as the pod.',
        ],
        ar: [
          'الـ PersistentVolume (PV) قطعة تخزين في العنقود (قرص سحابي أو مشاركة NFS أو قرص SSD محلي)، والـ PersistentVolumeClaim (PVC) طلب تخزين مرتبط بـ namespace بحجم ونمط وصول محددين.',
          'يربط Kubernetes كل PVC بـ PV مطابق، وتشير الـ pods إلى الـ PVC لا إلى الـ PV أبدًا، فتبقى التطبيقات مستقلة عن نظام التخزين الخلفي.',
          'مع التزويد الديناميكي تسمّي الـ StorageClass مزوّد CSI (مثل ebs.csi.aws.com أو pd.csi.storage.gke.io أو rancher.io/local-path على kind) وتنشئ الـ PVs عند الطلب فور ظهور PVC.',
          'أنماط الوصول: ReadWriteOnce (تركيب للقراءة والكتابة من عقدة واحدة) وReadOnlyMany وReadWriteMany (يحتاج نظام ملفات مشتركًا مثل NFS أو CephFS) وReadWriteOncePod (pod واحد بالضبط).',
          'تحدد reclaimPolicy ما يحدث بعد حذف الـ PVC: ‏Delete (الافتراضي للمجلدات الديناميكية، فيُتلف القرص) أو Retain (يُحتفظ به للاسترداد اليدوي)، فاستخدم Retain لكل ما لا تتحمل خسارته.',
          'يؤخر الخيار volumeBindingMode: WaitForFirstConsumer التزويد حتى يُجدوَل pod، فيُنشأ القرص في المنطقة (zone) نفسها التي فيها الـ pod.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: darb-ssd
provisioner: ebs.csi.aws.com          # on kind: rancher.io/local-path
reclaimPolicy: Retain
volumeBindingMode: WaitForFirstConsumer
allowVolumeExpansion: true
parameters:
  type: gp3
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: darb-uploads
  namespace: darb
spec:
  accessModes: ["ReadWriteOnce"]
  storageClassName: darb-ssd
  resources:
    requests:
      storage: 10Gi` },
      sources: [K8S('concepts/storage/persistent-volumes/', 'Persistent Volumes'), K8S('concepts/storage/storage-classes/', 'Storage Classes')],
    },
    {
      id: 'ku5-3', minutes: 9, title: t('StatefulSets and headless Services', 'الـ StatefulSets والـ headless Services'),
      points: {
        en: [
          'A StatefulSet runs pods with a stable identity: ordinal names (darb-db-0, darb-db-1), stable DNS names, and their own PVC each that follows the pod when it is rescheduled.',
          'volumeClaimTemplates create one PVC per replica (data-darb-db-0, data-darb-db-1); deleting or scaling down the StatefulSet does not delete these PVCs by default, protecting your data.',
          'A headless Service (clusterIP: None) gives each pod a DNS record: darb-db-0.darb-db.darb.svc.cluster.local. spec.serviceName must name it.',
          'Pods are created in order (0, then 1…) and terminated in reverse by default (podManagementPolicy: OrderedReady), which databases with primary/replica roles rely on.',
          'A StatefulSet does not make PostgreSQL highly available by itself — replication, failover and backups are still your job. Many teams use an operator (e.g. CloudNativePG) or a managed database instead.',
        ],
        ar: [
          'يشغّل الـ StatefulSet الـ pods بهوية ثابتة: أسماء مرقّمة (darb-db-0 وdarb-db-1)، وأسماء DNS ثابتة، ولكل pod مطالبة PVC خاصة به تتبعه عند إعادة جدولته.',
          'تنشئ volumeClaimTemplates مطالبة PVC لكل نسخة (data-darb-db-0 وdata-darb-db-1)، وحذف الـ StatefulSet أو تقليصه لا يحذف هذه المطالبات افتراضيًا، حمايةً لبياناتك.',
          'يعطي الـ headless Service (‏clusterIP: None) كل pod سجل DNS خاصًا به: darb-db-0.darb-db.darb.svc.cluster.local، ويجب أن يسمّيه الحقل spec.serviceName.',
          'تُنشأ الـ pods بالترتيب (0 ثم 1…) وتُنهى بالترتيب العكسي افتراضيًا (podManagementPolicy: OrderedReady)، وهو ما تعتمد عليه قواعد البيانات ذات أدوار primary/replica.',
          'الـ StatefulSet وحده لا يجعل PostgreSQL عالي التوافر، فالنسخ المتماثل والتحويل عند الفشل والنسخ الاحتياطي تبقى مسؤوليتك، وتستخدم فرق كثيرة مشغّلًا (operator) مثل CloudNativePG أو قاعدة بيانات مُدارة بدلًا من ذلك.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Service
metadata:
  name: darb-db
  namespace: darb
spec:
  clusterIP: None                 # headless: one DNS record per pod
  selector:
    app: darb-db
  ports:
    - port: 5432
---
apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: darb-db
  namespace: darb
spec:
  serviceName: darb-db
  replicas: 1
  selector:
    matchLabels:
      app: darb-db
  template:
    metadata:
      labels:
        app: darb-db
    spec:
      containers:
        - name: postgres
          image: postgres:17
          ports:
            - containerPort: 5432
          envFrom:
            - secretRef:
                name: darb-db
          env:
            - name: PGDATA
              value: /var/lib/postgresql/data/pgdata
          volumeMounts:
            - name: data
              mountPath: /var/lib/postgresql/data
  volumeClaimTemplates:
    - metadata:
        name: data
      spec:
        accessModes: ["ReadWriteOnce"]
        resources:
          requests:
            storage: 20Gi` },
      sources: [K8S('concepts/workloads/controllers/statefulset/', 'StatefulSets'), K8S('tutorials/stateful-application/basic-stateful-set/', 'StatefulSet Basics')],
    },
    {
      id: 'ku5-4', minutes: 6, title: t('DaemonSets: one pod per node', 'الـ DaemonSets: ‏pod واحد لكل عقدة'),
      points: {
        en: [
          'A DaemonSet runs one copy of a pod on every node (or every node matching a nodeSelector); when a node joins, it gets the pod automatically, and when it leaves the pod is garbage-collected.',
          'Typical uses are node-level agents: log collectors (Fluent Bit), metrics exporters (Prometheus node-exporter), CNI plugins and storage drivers.',
          'DaemonSets often need tolerations to also run on control-plane or tainted nodes, and they frequently mount hostPath to read node logs.',
          'They support RollingUpdate (default, with maxUnavailable) and OnDelete update strategies; there is no replicas field because the node count decides it.',
        ],
        ar: [
          'يشغّل الـ DaemonSet نسخة واحدة من الـ pod على كل عقدة (أو كل عقدة تطابق nodeSelector)، فعندما تنضم عقدة تحصل على الـ pod تلقائيًا، وعندما تغادر يُحذف الـ pod.',
          'استخداماته المعتادة وكلاء على مستوى العقدة: جامعو السجلات (Fluent Bit)، ومصدّرو المقاييس (Prometheus node-exporter)، وإضافات CNI، ومشغّلات التخزين.',
          'تحتاج الـ DaemonSets غالبًا إلى tolerations لتعمل أيضًا على عُقد طبقة التحكم أو العُقد الموسومة بـ taints، وكثيرًا ما تركّب hostPath لقراءة سجلات العقدة.',
          'تدعم استراتيجيتي التحديث RollingUpdate (الافتراضية مع maxUnavailable) وOnDelete، ولا يوجد فيها حقل replicas لأن عدد العُقد هو الذي يحدده.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: darb-log-agent
  namespace: darb
spec:
  selector:
    matchLabels:
      app: darb-log-agent
  template:
    metadata:
      labels:
        app: darb-log-agent
    spec:
      tolerations:
        - key: node-role.kubernetes.io/control-plane
          operator: Exists
          effect: NoSchedule
      containers:
        - name: fluent-bit
          image: fluent/fluent-bit:3.2
          volumeMounts:
            - name: varlog
              mountPath: /var/log
              readOnly: true
      volumes:
        - name: varlog
          hostPath:
            path: /var/log` },
      sources: [K8S('concepts/workloads/controllers/daemonset/', 'DaemonSet')],
    },
    {
      id: 'ku5-5', minutes: 8, title: t('Jobs and CronJobs', 'الـ Jobs والـ CronJobs'),
      points: {
        en: [
          'A Job (batch/v1) runs pods until a number of them complete successfully — for migrations, imports and reports. Its pod template needs restartPolicy: Never or OnFailure.',
          'backoffLimit (default 6) caps retries, activeDeadlineSeconds caps total runtime, completions and parallelism run work in parallel, and ttlSecondsAfterFinished cleans finished Jobs up automatically.',
          'A CronJob creates Jobs on a cron schedule ("0 2 * * *" = every day at 02:00); set spec.timeZone (e.g. Asia/Baghdad) or the schedule is interpreted in the controller\'s time zone, usually UTC.',
          'concurrencyPolicy controls overlaps: Allow (default), Forbid (skip if the previous run is still going) or Replace; successfulJobsHistoryLimit and failedJobsHistoryLimit keep history short.',
          'Make job code idempotent: a pod can be retried or, rarely, run twice, so a nightly "expire unpaid bookings" task must be safe to repeat.',
        ],
        ar: [
          'يشغّل الـ Job (ضمن batch/v1) الـ pods حتى يكتمل عدد منها بنجاح، وذلك للترحيلات والاستيراد والتقارير، ويحتاج قالب الـ pod فيه إلى restartPolicy: Never أو OnFailure.',
          'يحدّ backoffLimit (الافتراضي 6) عدد المحاولات، ويحدّ activeDeadlineSeconds مدة التشغيل الكلية، ويشغّل completions وparallelism العمل بالتوازي، وينظّف ttlSecondsAfterFinished الـ Jobs المنتهية تلقائيًا.',
          'ينشئ الـ CronJob مهام Jobs وفق جدول cron (‏"0 2 * * *" تعني كل يوم الساعة 02:00)، فاضبط spec.timeZone (مثل Asia/Baghdad) وإلا فُسِّر الجدول بالمنطقة الزمنية للمتحكم، وهي UTC عادةً.',
          'يتحكم concurrencyPolicy بالتداخل: Allow (الافتراضي) أو Forbid (تخطٍّ إن كان التشغيل السابق مستمرًا) أو Replace، ويُبقي successfulJobsHistoryLimit وfailedJobsHistoryLimit السجل قصيرًا.',
          'اجعل شيفرة المهام متساوية الأثر (idempotent): قد يُعاد تشغيل الـ pod أو، نادرًا، يعمل مرتين، لذا يجب أن تكون مهمة "إلغاء الحجوزات غير المدفوعة" الليلية آمنة للتكرار.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: batch/v1
kind: CronJob
metadata:
  name: expire-unpaid-bookings
  namespace: darb
spec:
  schedule: "0 2 * * *"            # every night at 02:00
  timeZone: "Asia/Baghdad"
  concurrencyPolicy: Forbid
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 3
  jobTemplate:
    spec:
      backoffLimit: 2
      ttlSecondsAfterFinished: 86400
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: expire
              image: registry.example.com/darb/api:1.4.0
              command: ["python", "-m", "darb.jobs.expire_unpaid"]
# run it now for testing:
# kubectl create job expire-test --from=cronjob/expire-unpaid-bookings -n darb` },
      sources: [K8S('concepts/workloads/controllers/job/', 'Jobs'), K8S('concepts/workloads/controllers/cron-jobs/', 'CronJob')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which access mode lets only one node mount the volume read-write?', 'أي نمط وصول يسمح لعقدة واحدة فقط بتركيب المجلد للقراءة والكتابة؟'),
      options: ['ReadWriteMany', 'ReadOnlyMany', 'ReadWriteOnce', 'ReadWriteAll'], answer: 2,
      why: t('ReadWriteOnce is per node; ReadWriteOncePod restricts it further to a single pod.', 'النمط ReadWriteOnce لكل عقدة، وReadWriteOncePod يقيّده أكثر بـ pod واحد.') },
    { type: 'tf', q: t('Scaling a StatefulSet down from 3 to 1 deletes the PVCs of pods 1 and 2 by default.', 'تقليص StatefulSet من 3 إلى 1 يحذف افتراضيًا مطالبات PVC الخاصة بالـ pods رقم 1 و2.'), answer: false,
      why: t('PVCs from volumeClaimTemplates are kept by default to protect data.', 'تُحفظ مطالبات PVC الناتجة عن volumeClaimTemplates افتراضيًا حمايةً للبيانات.') },
    { type: 'fill', q: t('Make the Service headless so each StatefulSet pod gets its own DNS record.', 'اجعل الـ Service من نوع headless كي يحصل كل pod في الـ StatefulSet على سجل DNS خاص به.'),
      template: 'spec:\n  clusterIP: ___',
      options: ['None', 'Headless', '0.0.0.0', 'false'], answer: 0,
      why: t('clusterIP: None creates a headless Service.', 'الإعداد clusterIP: None ينشئ Service من نوع headless.') },
    { type: 'mcq', q: t('Which workload runs exactly one pod on every node?', 'أي نوع أحمال يشغّل pod واحدًا بالضبط على كل عقدة؟'),
      options: ['DaemonSet', 'StatefulSet', 'ReplicaSet', 'CronJob'], answer: 0,
      why: t('DaemonSets are for node-level agents like log collectors.', 'الـ DaemonSets مخصصة لوكلاء مستوى العقدة مثل جامعي السجلات.') },
    { type: 'bug', q: t('This Job is rejected by the API server. Which line is wrong?', 'يرفض خادم الـ API هذا الـ Job. أي سطر خاطئ؟'),
      lines: ['apiVersion: batch/v1', 'kind: Job', 'spec:', '  template:', '    spec:', '      restartPolicy: Always', '      containers:', '        - name: migrate', '          image: darb/api:1.4.0'], answer: 5,
      why: t('Job pods must use restartPolicy Never or OnFailure.', 'يجب أن تستخدم pods الـ Job القيمة Never أو OnFailure للحقل restartPolicy.') },
    { type: 'order', q: t('Order dynamic provisioning from claim to running pod.', 'رتّب خطوات التزويد الديناميكي من المطالبة إلى الـ pod العامل.'),
      items: t(['Create a PVC that names a StorageClass', 'A pod using the PVC is scheduled (WaitForFirstConsumer)', 'The CSI provisioner creates a disk and a PV', 'The PV is bound to the PVC', 'The kubelet mounts the volume and the container starts'],
        ['أنشئ PVC يسمّي StorageClass', 'يُجدوَل pod يستخدم الـ PVC (‏WaitForFirstConsumer)', 'ينشئ مزوّد CSI قرصًا وPV', 'يُربط الـ PV بالـ PVC', 'يركّب الـ kubelet المجلد وتبدأ الحاوية']),
      why: t('With WaitForFirstConsumer, provisioning waits for scheduling so the disk lands in the pod\'s zone.', 'مع WaitForFirstConsumer ينتظر التزويد الجدولة كي يُنشأ القرص في منطقة الـ pod.') },
    { type: 'mcq', q: t('A CronJob with concurrencyPolicy: Forbid is due while the previous run is still active. What happens?', 'حان موعد CronJob بإعداد concurrencyPolicy: Forbid والتشغيل السابق ما زال نشطًا. ماذا يحدث؟'),
      options: t(['Both run in parallel', 'The old Job is killed and replaced', 'The new run is skipped', 'The CronJob is deleted'],
        ['يعملان بالتوازي', 'يُقتل الـ Job القديم ويُستبدل', 'يُتخطّى التشغيل الجديد', 'يُحذف الـ CronJob']), answer: 2,
      why: t('Forbid skips the new run; Replace would kill the old one.', 'يتخطى Forbid التشغيل الجديد، أما Replace فيقتل القديم.') },
    { type: 'tf', q: t('With reclaimPolicy Delete, deleting the PVC also destroys the underlying disk.', 'مع reclaimPolicy بقيمة Delete يؤدي حذف الـ PVC إلى إتلاف القرص الأساسي أيضًا.'), answer: true,
      why: t('Use Retain when you need the data to survive PVC deletion.', 'استخدم Retain عندما تحتاج أن تنجو البيانات من حذف الـ PVC.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Give darb real state: run PostgreSQL 17 as a StatefulSet with a headless Service and a 5Gi volumeClaimTemplate (credentials from the Secret of ku4), point darb-api at darb-db, add a CronJob that expires unpaid bookings nightly in Asia/Baghdad time, and a one-off Job that seeds the routes table. Prove data survives deleting the database pod.',
      'امنح darb حالة حقيقية: شغّل PostgreSQL 17 كـ StatefulSet مع headless Service وvolumeClaimTemplate بحجم 5Gi (بيانات الاعتماد من Secret الوحدة ku4)، ووجّه darb-api إلى darb-db، وأضف CronJob يلغي الحجوزات غير المدفوعة كل ليلة بتوقيت Asia/Baghdad، وJob لمرة واحدة يملأ جدول الخطوط. أثبت أن البيانات تنجو من حذف pod قاعدة البيانات.'),
    checklist: t(['StatefulSet serviceName matches a headless Service (clusterIP: None)', 'volumeClaimTemplates create data-darb-db-0 and it is Bound', 'darb-api connects using the darb-db DNS name, not a pod IP', 'CronJob sets timeZone, concurrencyPolicy: Forbid and history limits', 'The seed Job uses restartPolicy OnFailure/Never and a backoffLimit', 'After kubectl delete pod darb-db-0 the data is still there'],
      ['يطابق serviceName في الـ StatefulSet اسم headless Service (‏clusterIP: None)', 'تنشئ volumeClaimTemplates المطالبة data-darb-db-0 وحالتها Bound', 'تتصل darb-api باسم DNS ‏darb-db لا بعنوان IP للـ pod', 'يضبط الـ CronJob الحقول timeZone وconcurrencyPolicy: Forbid وحدود السجل', 'يستخدم Job التعبئة restartPolicy بقيمة OnFailure/Never مع backoffLimit', 'بعد kubectl delete pod darb-db-0 تبقى البيانات موجودة']),
    xp: 50,
  },
};

/* ============================== ku6 ============================== */
const ku6 = {
  id: 'ku6', level: 'advanced', icon: 'Gauge',
  title: t('Scaling & Scheduling', 'التوسع والجدولة'),
  desc: t('Namespaces, ResourceQuota and LimitRange, the HorizontalPodAutoscaler with metrics-server, nodeSelector, node and pod affinity/anti-affinity, taints and tolerations, PodDisruptionBudgets and cluster autoscaling.',
    'الـ Namespaces، والـ ResourceQuota والـ LimitRange، والـ HorizontalPodAutoscaler مع metrics-server، وnodeSelector، والألفة ونفور الألفة للعُقد والـ pods، والـ taints والـ tolerations، والـ PodDisruptionBudgets، والتوسع التلقائي للعنقود.'),
  lessons: [
    {
      id: 'ku6-1', minutes: 8, title: t('Namespaces, ResourceQuota and LimitRange', 'الـ Namespaces والـ ResourceQuota والـ LimitRange'),
      points: {
        en: [
          'Namespaces partition one cluster into virtual areas (darb-dev, darb-prod, monitoring). Names must be unique per namespace; RBAC, quotas and NetworkPolicies are usually applied per namespace.',
          'Some objects are cluster-scoped and live outside namespaces: Nodes, PersistentVolumes, StorageClasses, ClusterRoles and Namespaces themselves (kubectl api-resources --namespaced=false lists them).',
          'A ResourceQuota caps the total a namespace may consume: requests.cpu, limits.memory, number of pods, PVCs, Services of type LoadBalancer and more. Once a compute quota exists, every new pod must declare those requests/limits.',
          'A LimitRange sets per-container defaults (default, defaultRequest) and min/max bounds, so pods that forget resources still get sensible values and nobody requests 64 cores by mistake.',
          'Namespaces are not a hard security boundary by themselves: combine them with RBAC, NetworkPolicies and Pod Security Admission labels for real multi-team isolation.',
        ],
        ar: [
          'تقسّم الـ Namespaces العنقود الواحد إلى مناطق افتراضية (darb-dev وdarb-prod وmonitoring)، ويجب أن تكون الأسماء فريدة داخل كل namespace، وتُطبَّق عادةً صلاحيات RBAC والحصص والـ NetworkPolicies لكل namespace.',
          'بعض الكائنات على مستوى العنقود وتعيش خارج الـ namespaces: العُقد والـ PersistentVolumes والـ StorageClasses والـ ClusterRoles والـ Namespaces نفسها (يعرضها kubectl api-resources --namespaced=false).',
          'تحدّ الـ ResourceQuota إجمالي ما يمكن لـ namespace استهلاكه: requests.cpu وlimits.memory وعدد الـ pods والـ PVCs والـ Services من نوع LoadBalancer وغيرها، وبمجرد وجود حصة حوسبة يجب على كل pod جديد التصريح بتلك الطلبات والحدود.',
          'تضبط الـ LimitRange قيمًا افتراضية لكل حاوية (default وdefaultRequest) وحدودًا دنيا وعليا min/max، فتحصل الـ pods التي نسيت الموارد على قيم معقولة ولا يطلب أحد 64 نواة عن طريق الخطأ.',
          'الـ Namespaces وحدها ليست حدًا أمنيًا صارمًا، فادمجها مع RBAC والـ NetworkPolicies وتسميات Pod Security Admission لعزل حقيقي بين الفرق.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: ResourceQuota
metadata:
  name: darb-quota
  namespace: darb
spec:
  hard:
    requests.cpu: "4"
    requests.memory: 8Gi
    limits.cpu: "8"
    limits.memory: 16Gi
    pods: "40"
    persistentvolumeclaims: "10"
    services.loadbalancers: "1"
---
apiVersion: v1
kind: LimitRange
metadata:
  name: darb-defaults
  namespace: darb
spec:
  limits:
    - type: Container
      defaultRequest:
        cpu: 100m
        memory: 128Mi
      default:
        cpu: 500m
        memory: 256Mi
      max:
        cpu: "2"
        memory: 2Gi` },
      sources: [K8S('concepts/policy/resource-quotas/', 'Resource Quotas'), K8S('concepts/policy/limit-range/', 'Limit Ranges')],
    },
    {
      id: 'ku6-2', minutes: 9, title: t('HorizontalPodAutoscaler and metrics-server', 'الـ HorizontalPodAutoscaler وmetrics-server'),
      points: {
        en: [
          'The HorizontalPodAutoscaler (autoscaling/v2) changes a Deployment\'s or StatefulSet\'s replicas between minReplicas and maxReplicas to keep a metric near its target.',
          'Resource metrics (CPU, memory) come from metrics-server, which is not installed on every cluster (kind needs it added). kubectl top pods works only once it is running.',
          'Utilization targets are percentages of the pod\'s requests, so averageUtilization: 70 means "70% of requested CPU". Without requests the HPA cannot compute utilization.',
          'The basic formula is desiredReplicas = ceil(currentReplicas × currentValue / targetValue); spec.behavior adds stabilization windows and rate limits so the app does not flap up and down.',
          'Custom and external metrics (requests per second, queue length) need an adapter such as prometheus-adapter or KEDA. Do not manage replicas in the Deployment YAML and the HPA at the same time — let the HPA own them.',
        ],
        ar: [
          'يغيّر الـ HorizontalPodAutoscaler (ضمن autoscaling/v2) عدد نسخ Deployment أو StatefulSet بين minReplicas وmaxReplicas ليبقي مقياسًا قريبًا من هدفه.',
          'تأتي مقاييس الموارد (المعالج والذاكرة) من metrics-server، وهو غير مثبّت في كل العناقيد (يجب إضافته في kind)، ولا يعمل kubectl top pods إلا بعد تشغيله.',
          'أهداف الاستخدام نسب مئوية من طلبات الـ pod، فالقيمة averageUtilization: 70 تعني "70% من المعالج المطلوب"، ودون طلبات لا يستطيع الـ HPA حساب الاستخدام.',
          'المعادلة الأساسية هي desiredReplicas = ceil(currentReplicas × currentValue / targetValue)، ويضيف spec.behavior نوافذ تثبيت وحدودًا لمعدل التغيير كي لا يتذبذب التطبيق صعودًا وهبوطًا.',
          'تحتاج المقاييس المخصصة والخارجية (الطلبات في الثانية وطول الطابور) إلى محوّل مثل prometheus-adapter أو KEDA، ولا تُدِر عدد النسخ في ملف الـ Deployment والـ HPA في الوقت نفسه، بل اترك الـ HPA يملكه.',
        ],
      },
      example: t('darb-api runs 3 pods at 140% of requested CPU during the Thursday rush with a 70% target: ceil(3 × 140 / 70) = 6, so the HPA scales to 6 pods (within maxReplicas 10).',
        'تعمل darb-api بثلاثة pods عند 140% من المعالج المطلوب في ذروة يوم الخميس والهدف 70%: ‏ceil(3 × 140 / 70) = 6، فيوسّع الـ HPA العدد إلى 6 pods (ضمن maxReplicas 10).'),
      code: { lang: 'yaml', src: String.raw`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: darb-api
  namespace: darb
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: darb-api
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300   # wait 5 min before shrinking` },
      sources: [K8S('tasks/run-application/horizontal-pod-autoscale/', 'Horizontal Pod Autoscaling'), K8S('tasks/run-application/horizontal-pod-autoscale-walkthrough/', 'HorizontalPodAutoscaler Walkthrough')],
    },
    {
      id: 'ku6-3', minutes: 9, title: t('nodeSelector, affinity and anti-affinity', 'nodeSelector والألفة ونفور الألفة'),
      points: {
        en: [
          'nodeSelector is the simplest constraint: the pod only runs on nodes that have all the listed labels, e.g. disktype: ssd or the well-known topology.kubernetes.io/zone.',
          'Node affinity is a richer version with operators (In, NotIn, Exists, Gt, Lt) and two strengths: requiredDuringSchedulingIgnoredDuringExecution (hard rule) and preferredDuringSchedulingIgnoredDuringExecution (weighted preference).',
          '"IgnoredDuringExecution" means the rule is checked only at scheduling time: if a node\'s labels change later, running pods are not evicted.',
          'Pod affinity places pods near other pods (same node or zone, chosen by topologyKey); pod anti-affinity keeps them apart, e.g. never two darb-api replicas on the same node (topologyKey: kubernetes.io/hostname).',
          'topologySpreadConstraints are often simpler for even spreading across zones or nodes (maxSkew: 1). Hard rules can leave pods Pending, so prefer "preferred" unless you truly need "required".',
        ],
        ar: [
          'الحقل nodeSelector أبسط قيد: لا يعمل الـ pod إلا على العُقد التي تحمل كل التسميات المذكورة، مثل disktype: ssd أو التسمية المعروفة topology.kubernetes.io/zone.',
          'ألفة العُقد (node affinity) نسخة أغنى فيها معاملات (In وNotIn وExists وGt وLt) ودرجتان: requiredDuringSchedulingIgnoredDuringExecution (قاعدة إلزامية) وpreferredDuringSchedulingIgnoredDuringExecution (تفضيل بأوزان).',
          'عبارة "IgnoredDuringExecution" تعني أن القاعدة تُفحص عند الجدولة فقط: إذا تغيرت تسميات العقدة لاحقًا لا تُطرد الـ pods العاملة.',
          'تضع ألفة الـ pods (pod affinity) الـ pods قرب pods أخرى (على العقدة أو المنطقة نفسها بحسب topologyKey)، ويبعدها نفور الألفة (anti-affinity)، مثل منع وجود نسختين من darb-api على العقدة نفسها (‏topologyKey: kubernetes.io/hostname).',
          'غالبًا ما تكون topologySpreadConstraints أبسط لتوزيع متساوٍ عبر المناطق أو العُقد (‏maxSkew: 1)، والقواعد الإلزامية قد تترك الـ pods بحالة Pending، فاستخدم "preferred" ما لم تكن بحاجة فعلية إلى "required".',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: apps/v1
kind: Deployment
metadata:
  name: darb-api
  namespace: darb
spec:
  replicas: 3
  selector:
    matchLabels:
      app: darb-api
  template:
    metadata:
      labels:
        app: darb-api
    spec:
      affinity:
        nodeAffinity:
          requiredDuringSchedulingIgnoredDuringExecution:
            nodeSelectorTerms:
              - matchExpressions:
                  - key: kubernetes.io/os
                    operator: In
                    values: ["linux"]
        podAntiAffinity:
          preferredDuringSchedulingIgnoredDuringExecution:
            - weight: 100
              podAffinityTerm:
                topologyKey: kubernetes.io/hostname
                labelSelector:
                  matchLabels:
                    app: darb-api
      containers:
        - name: api
          image: registry.example.com/darb/api:1.4.0` },
      sources: [K8S('concepts/scheduling-eviction/assign-pod-node/', 'Assigning Pods to Nodes'), K8S('concepts/scheduling-eviction/topology-spread-constraints/', 'Pod Topology Spread Constraints')],
    },
    {
      id: 'ku6-4', minutes: 7, title: t('Taints and tolerations', 'الـ Taints والـ Tolerations'),
      points: {
        en: [
          'Affinity attracts pods to nodes; taints do the opposite — a tainted node repels every pod that does not tolerate the taint.',
          'A taint is key=value:effect. NoSchedule blocks new pods, PreferNoSchedule tries to avoid the node, and NoExecute also evicts running pods that do not tolerate it (optionally after tolerationSeconds).',
          'Add one with kubectl taint nodes gpu-1 gpu=true:NoSchedule and remove it with the same command plus a trailing minus: kubectl taint nodes gpu-1 gpu=true:NoSchedule-.',
          'A toleration only allows a pod onto a tainted node; it does not force it there. To dedicate nodes to a workload, combine a taint (keep others out) with node affinity (pull this workload in).',
          'Kubernetes itself taints nodes: control-plane nodes carry node-role.kubernetes.io/control-plane:NoSchedule, and unhealthy nodes get node.kubernetes.io/not-ready or unreachable with NoExecute.',
        ],
        ar: [
          'الألفة تجذب الـ pods إلى العُقد، أما الـ taints فتفعل العكس: العقدة الموسومة بـ taint تطرد كل pod لا يتحمّله (لا يملك toleration مناسبًا).',
          'صيغة الـ taint هي key=value:effect، فالتأثير NoSchedule يمنع الـ pods الجديدة، وPreferNoSchedule يحاول تجنب العقدة، وNoExecute يطرد أيضًا الـ pods العاملة التي لا تتحمله (اختياريًا بعد tolerationSeconds).',
          'أضفه بالأمر kubectl taint nodes gpu-1 gpu=true:NoSchedule، وأزله بالأمر نفسه مع إشارة ناقص في آخره: kubectl taint nodes gpu-1 gpu=true:NoSchedule-.',
          'الـ toleration يسمح فقط للـ pod بالعمل على عقدة موسومة ولا يجبره عليها، ولتخصيص عُقد لحمل معيّن اجمع بين taint (لإبعاد الآخرين) وألفة العقدة (لجذب هذا الحمل).',
          'يضع Kubernetes نفسه taints على العُقد: عُقد طبقة التحكم تحمل node-role.kubernetes.io/control-plane:NoSchedule، والعُقد غير السليمة تحصل على node.kubernetes.io/not-ready أو unreachable بتأثير NoExecute.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# dedicate node "reports-1" to heavy report jobs
kubectl taint nodes reports-1 workload=reports:NoSchedule
kubectl label nodes reports-1 workload=reports

# in the report Job's pod spec:
#   tolerations:
#     - key: workload
#       operator: Equal
#       value: reports
#       effect: NoSchedule
#   nodeSelector:
#     workload: reports

kubectl describe node reports-1 | grep -i taints
kubectl taint nodes reports-1 workload=reports:NoSchedule-   # remove` },
      sources: [K8S('concepts/scheduling-eviction/taint-and-toleration/', 'Taints and Tolerations')],
    },
    {
      id: 'ku6-5', minutes: 8, title: t('PodDisruptionBudgets and cluster autoscaling', 'الـ PodDisruptionBudgets والتوسع التلقائي للعنقود'),
      points: {
        en: [
          'Voluntary disruptions are planned actions — kubectl drain for node upgrades, cluster autoscaler scale-down. Involuntary ones are hardware failures and kernel panics.',
          'A PodDisruptionBudget (policy/v1) limits voluntary disruptions with minAvailable or maxUnavailable for pods matching a selector; kubectl drain waits instead of evicting below the budget.',
          'A PDB cannot prevent involuntary failures; for those you need several replicas spread across nodes or zones. A PDB with maxUnavailable: 0 on a single replica blocks node drains forever — avoid it.',
          'The HPA adds pods, but if nodes are full they stay Pending. A node autoscaler (Cluster Autoscaler or Karpenter) notices unschedulable pods and adds nodes, and removes under-used nodes later.',
          'Autoscalers decide using requests, not real usage, so accurate requests matter for both cost and reliability. Vertical Pod Autoscaler can recommend better requests from observed usage.',
        ],
        ar: [
          'الاضطرابات الطوعية إجراءات مخططة، مثل kubectl drain لترقية العُقد وتقليص العنقود بالموسِّع التلقائي، أما غير الطوعية فهي أعطال العتاد وانهيارات النواة.',
          'يحدّ الـ PodDisruptionBudget (ضمن policy/v1) الاضطرابات الطوعية عبر minAvailable أو maxUnavailable للـ pods المطابقة لمحدِّد، فينتظر kubectl drain بدل الإخلاء تحت الحد المسموح.',
          'لا يمنع الـ PDB الأعطال غير الطوعية، ولها تحتاج إلى عدة نسخ موزعة على العُقد أو المناطق. وPDB بقيمة maxUnavailable: 0 على نسخة واحدة يمنع تفريغ العقدة إلى الأبد، فتجنّبه.',
          'يضيف الـ HPA الـ pods، لكن إذا امتلأت العُقد تبقى بحالة Pending، وعندها يلاحظ موسِّع العُقد (Cluster Autoscaler أو Karpenter) الـ pods غير القابلة للجدولة فيضيف عُقدًا، ثم يزيل العُقد قليلة الاستخدام لاحقًا.',
          'تتخذ الموسِّعات قراراتها بناءً على الطلبات لا الاستخدام الفعلي، لذا فدقة الطلبات مهمة للكلفة والموثوقية معًا، ويمكن لـ Vertical Pod Autoscaler اقتراح طلبات أفضل من الاستخدام المرصود.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: darb-api
  namespace: darb
spec:
  minAvailable: 2          # never drain below 2 ready API pods
  selector:
    matchLabels:
      app: darb-api
# kubectl drain worker-2 --ignore-daemonsets --delete-emptydir-data
#   -> evicts pods one by one, respecting the PDB` },
      sources: [K8S('concepts/workloads/pods/disruptions/', 'Disruptions'), K8S('tasks/run-application/configure-pdb/', 'Specifying a Disruption Budget for your Application')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('The HPA targets averageUtilization: 70 for CPU. 70% of what?', 'يستهدف الـ HPA القيمة averageUtilization: 70 للمعالج. 70% من ماذا؟'),
      options: t(['The node\'s total CPU', 'The container\'s CPU limit', 'The pod\'s CPU requests', 'One full core'],
        ['إجمالي معالج العقدة', 'حد المعالج للحاوية', 'طلبات المعالج للـ pod', 'نواة كاملة واحدة']), answer: 2,
      why: t('Utilization is measured relative to requests, which is why requests are mandatory for HPA.', 'يُقاس الاستخدام نسبةً إلى الطلبات، ولهذا فالطلبات إلزامية للـ HPA.') },
    { type: 'tf', q: t('A toleration forces a pod to be scheduled on the tainted node.', 'الـ toleration يجبر الـ pod على الجدولة في العقدة الموسومة بالـ taint.'), answer: false,
      why: t('It only permits it; add node affinity or nodeSelector to attract the pod.', 'إنه يسمح فقط، فأضف ألفة عقدة أو nodeSelector لجذب الـ pod.') },
    { type: 'fill', q: t('Remove the taint from node gpu-1.', 'أزل الـ taint عن العقدة gpu-1.'),
      template: 'kubectl taint nodes gpu-1 gpu=true:NoSchedule___',
      options: ['-', '--remove', '!', '=false'], answer: 0,
      why: t('A trailing minus removes a taint (or a label).', 'إشارة الناقص في النهاية تزيل الـ taint (أو التسمية).') },
    { type: 'mcq', q: t('Which object stops kubectl drain from evicting too many darb-api pods at once?', 'أي كائن يمنع kubectl drain من إخلاء عدد كبير من pods الـ darb-api دفعة واحدة؟'),
      options: ['ResourceQuota', 'PodDisruptionBudget', 'LimitRange', 'NetworkPolicy'], answer: 1,
      why: t('PDBs limit voluntary disruptions such as drains.', 'تحدّ الـ PDBs الاضطرابات الطوعية مثل التفريغ.') },
    { type: 'bug', q: t('This HPA never scales. Which line is wrong?', 'هذا الـ HPA لا يتوسع أبدًا. أي سطر خاطئ؟'),
      lines: ['apiVersion: autoscaling/v2', 'kind: HorizontalPodAutoscaler', 'spec:', '  scaleTargetRef:', '    apiVersion: apps/v1', '    kind: Deployment', '    name: darb-ap', '  minReplicas: 2', '  maxReplicas: 10'], answer: 6,
      why: t('The target name has a typo (darb-ap), so the HPA cannot find the Deployment darb-api.', 'في اسم الهدف خطأ إملائي (darb-ap)، فلا يجد الـ HPA الـ Deployment المسمّى darb-api.') },
    { type: 'order', q: t('Order the chain of events during a traffic spike on a full cluster.', 'رتّب سلسلة الأحداث أثناء ذروة طلبات على عنقود ممتلئ.'),
      items: t(['CPU utilization rises above the HPA target', 'The HPA increases the Deployment\'s replicas', 'New pods stay Pending: no node has free requests', 'The cluster autoscaler adds a node', 'The scheduler places the pending pods on the new node'],
        ['يرتفع استخدام المعالج فوق هدف الـ HPA', 'يزيد الـ HPA عدد نسخ الـ Deployment', 'تبقى الـ pods الجديدة Pending: لا عقدة فيها طلبات متاحة', 'يضيف موسِّع العنقود التلقائي عقدة', 'يضع المجدول الـ pods المعلّقة على العقدة الجديدة']),
      why: t('Pod autoscaling comes first; node autoscaling reacts to unschedulable pods.', 'يأتي توسع الـ pods أولًا، ويستجيب توسع العُقد للـ pods غير القابلة للجدولة.') },
    { type: 'mcq', q: t('Which topologyKey spreads replicas so no two share a node?', 'أي topologyKey يوزّع النسخ بحيث لا تتشارك نسختان عقدة واحدة؟'),
      options: ['kubernetes.io/hostname', 'topology.kubernetes.io/region', 'app', 'node-role.kubernetes.io/worker'], answer: 0,
      why: t('Every node has a unique kubernetes.io/hostname label.', 'لكل عقدة تسمية kubernetes.io/hostname فريدة.') },
    { type: 'tf', q: t('Once a ResourceQuota on requests.cpu exists in a namespace, pods without CPU requests are rejected unless a LimitRange supplies defaults.', 'بمجرد وجود ResourceQuota على requests.cpu في namespace تُرفض الـ pods التي لا تملك طلبات معالج ما لم تزوّدها LimitRange بقيم افتراضية.'), answer: true,
      why: t('Quotas need every pod to declare the tracked resources; LimitRange defaults fill them in.', 'تحتاج الحصص أن يصرّح كل pod بالموارد المتتبَّعة، وتملؤها القيم الافتراضية في LimitRange.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Make darb elastic and polite on a 3-node kind cluster: install metrics-server, add a ResourceQuota and LimitRange to the darb namespace, an HPA (2–10 replicas, 70% CPU) with a 5-minute scale-down window, preferred pod anti-affinity across nodes, and a PDB with minAvailable 2. Load-test with a busybox loop, then drain a worker and record how the HPA and PDB behave.',
      'اجعل darb مرنًا ومهذبًا على عنقود kind من 3 عُقد: ثبّت metrics-server، وأضف ResourceQuota وLimitRange إلى الـ namespace ‏darb، وHPA (من 2 إلى 10 نسخ عند 70% معالج) مع نافذة تقليص 5 دقائق، ونفور ألفة مفضّل بين العُقد، وPDB بقيمة minAvailable 2. اختبر الحمل بحلقة busybox، ثم فرّغ عقدة عاملة ووثّق سلوك الـ HPA والـ PDB.'),
    checklist: t(['kubectl top pods works (metrics-server running)', 'ResourceQuota and LimitRange applied; a pod without resources gets defaults', 'HPA uses autoscaling/v2 and the Deployment has CPU requests', 'Replicas spread across different nodes (preferred anti-affinity)', 'PDB minAvailable 2 is respected during kubectl drain', 'Notes show replica counts before, during and after the load test'],
      ['يعمل kubectl top pods (‏metrics-server يعمل)', 'طُبّقت ResourceQuota وLimitRange، ويحصل pod بلا موارد على القيم الافتراضية', 'يستخدم الـ HPA الإصدار autoscaling/v2 وللـ Deployment طلبات معالج', 'تتوزع النسخ على عُقد مختلفة (نفور ألفة مفضّل)', 'يُحترم الـ PDB بقيمة minAvailable 2 أثناء kubectl drain', 'تُظهر الملاحظات عدد النسخ قبل اختبار الحمل وأثناءه وبعده']),
    xp: 50,
  },
};

/* ============================== ku7 ============================== */
const ku7 = {
  id: 'ku7', level: 'pro', icon: 'Package',
  title: t('Packaging & GitOps', 'التحزيم وGitOps'),
  desc: t('Helm charts, values and templates, install/upgrade/rollback, Kustomize bases and overlays, GitOps principles, and Argo CD Applications with automated sync, pruning and self-heal.',
    'مخططات Helm والقيم والقوالب، والتثبيت والترقية والتراجع، وقواعد Kustomize وطبقاته (overlays)، ومبادئ GitOps، وتطبيقات Argo CD مع المزامنة التلقائية والتقليم والإصلاح الذاتي.'),
  lessons: [
    {
      id: 'ku7-1', minutes: 9, title: t('Helm charts, values and templates', 'مخططات Helm والقيم والقوالب'),
      points: {
        en: [
          'Helm is the package manager for Kubernetes. A chart is a folder with Chart.yaml (name, version, appVersion; apiVersion: v2), values.yaml (defaults) and templates/ (manifests with Go template placeholders).',
          'Templates read values with {{ .Values.image.tag }}, release info with {{ .Release.Name }} and chart info with {{ .Chart.Name }}; helpers live in templates/_helpers.tpl.',
          'Each environment overrides defaults with its own file (-f values-prod.yaml) or --set key=value; later sources win over earlier ones.',
          'helm template renders the YAML locally without touching the cluster, and helm lint catches structural mistakes — run both in CI before anything reaches a cluster.',
          'Charts are shared through repositories or OCI registries (helm pull oci://…); popular ones like bitnami/postgresql or prometheus-community/kube-prometheus-stack save weeks of YAML.',
        ],
        ar: [
          'Helm هو مدير الحزم لـ Kubernetes، والمخطط (chart) مجلد فيه Chart.yaml (الاسم والإصدار وappVersion، مع apiVersion: v2) وvalues.yaml (القيم الافتراضية) والمجلد templates/ (ملفات فيها عناصر نائبة بقوالب Go).',
          'تقرأ القوالب القيم عبر {{ .Values.image.tag }}، ومعلومات الإصدار عبر {{ .Release.Name }}، ومعلومات المخطط عبر {{ .Chart.Name }}، والدوال المساعدة توضع في templates/_helpers.tpl.',
          'تتجاوز كل بيئة القيم الافتراضية بملفها الخاص (-f values-prod.yaml) أو عبر --set key=value، والمصادر اللاحقة تتغلب على السابقة.',
          'يولّد helm template ملفات YAML محليًا دون لمس العنقود، ويلتقط helm lint الأخطاء البنيوية، فشغّلهما في CI قبل أن يصل أي شيء إلى العنقود.',
          'تُشارك المخططات عبر مستودعات أو سجلات OCI (‏helm pull oci://…)، والمخططات الشهيرة مثل bitnami/postgresql وprometheus-community/kube-prometheus-stack توفّر أسابيع من كتابة YAML.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# darb-chart/Chart.yaml
apiVersion: v2
name: darb
version: 0.3.0            # chart version
appVersion: "1.4.0"       # app version shown by helm list
---
# darb-chart/values.yaml
replicaCount: 2
image:
  repository: registry.example.com/darb/api
  tag: "1.4.0"
---
# darb-chart/templates/deployment.yaml (excerpt)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ .Release.Name }}-api
spec:
  replicas: {{ .Values.replicaCount }}
  template:
    spec:
      containers:
        - name: api
          image: "{{ .Values.image.repository }}:{{ .Values.image.tag }}"` },
      sources: [HELM('topics/charts/', 'Charts'), HELM('chart_template_guide/values_files/', 'Values Files')],
    },
    {
      id: 'ku7-2', minutes: 8, title: t('Install, upgrade and rollback with Helm', 'التثبيت والترقية والتراجع باستخدام Helm'),
      points: {
        en: [
          'A release is one installed instance of a chart: helm install darb ./darb-chart -n darb --create-namespace -f values-prod.yaml.',
          'helm upgrade darb ./darb-chart -f values-prod.yaml applies changes and creates a new revision; helm upgrade --install is idempotent and ideal for CI pipelines.',
          'helm history darb lists revisions and helm rollback darb 3 returns to revision 3; --rollback-on-failure (called --atomic in Helm 3) rolls back automatically if the upgrade does not become healthy.',
          'helm list -A shows releases, helm get values darb shows the values actually used, and helm uninstall darb removes the release\'s resources (PVCs created by StatefulSets usually stay).',
          'Since Helm 3 there is no server-side Tiller: release state is stored as Secrets in the release namespace, so normal Kubernetes RBAC controls who can deploy. Helm 4 (the current major version) keeps this model and still installs apiVersion v2 charts.',
        ],
        ar: [
          'الإصدار (release) نسخة واحدة مثبّتة من مخطط: helm install darb ./darb-chart -n darb --create-namespace -f values-prod.yaml.',
          'يطبّق helm upgrade darb ./darb-chart -f values-prod.yaml التغييرات وينشئ مراجعة جديدة، والأمر helm upgrade --install متساوي الأثر ومثالي لخطوط CI.',
          'يعرض helm history darb المراجعات، ويعيد helm rollback darb 3 المراجعة رقم 3، والخيار --rollback-on-failure (واسمه --atomic في Helm 3) يتراجع تلقائيًا إذا لم تصبح الترقية سليمة.',
          'يعرض helm list -A الإصدارات، ويُظهر helm get values darb القيم المستخدمة فعليًا، ويزيل helm uninstall darb موارد الإصدار (مع بقاء الـ PVCs التي أنشأتها الـ StatefulSets عادةً).',
          'منذ Helm 3 لم يعد هناك مكوّن Tiller على الخادم: تُخزَّن حالة الإصدار كـ Secrets في namespace الإصدار، فتتحكم صلاحيات RBAC العادية في Kubernetes بمن يحق له النشر، ويحافظ Helm 4 (الإصدار الرئيسي الحالي) على هذا النموذج ويثبّت مخططات apiVersion v2.',
        ],
      },
      code: { lang: 'bash', src: String.raw`helm lint ./darb-chart
helm template darb ./darb-chart -f values-prod.yaml | less     # render locally

helm upgrade --install darb ./darb-chart \
  -n darb --create-namespace \
  -f values-prod.yaml --set image.tag=1.5.0 \
  --rollback-on-failure --wait --timeout 5m     # Helm 3: --atomic

helm list -n darb
helm history darb -n darb
helm rollback darb 3 -n darb
helm get values darb -n darb` },
      sources: [HELM('intro/using_helm/', 'Using Helm'), HELM('helm/helm_rollback/', 'helm rollback')],
    },
    {
      id: 'ku7-3', minutes: 8, title: t('Kustomize bases and overlays', 'قواعد Kustomize وطبقاته'),
      points: {
        en: [
          'Kustomize customizes plain YAML without templates. It is built into kubectl: kubectl apply -k overlays/prod, and kubectl kustomize overlays/prod prints the result.',
          'A base holds the shared manifests plus a kustomization.yaml listing them under resources; overlays (dev, staging, prod) reference the base and change only what differs.',
          'Overlays can set namespace, namePrefix, commonLabels/labels, override images (images: newTag), change replicas and apply patches (strategic merge or JSON 6902).',
          'configMapGenerator and secretGenerator create ConfigMaps with a content hash in the name, so changing a value automatically triggers a rolling update of the pods that use it.',
          'Helm vs Kustomize: Helm is better for distributing reusable, parameterized packages; Kustomize is great for your own app\'s environments. Argo CD supports both, and they can even be combined.',
        ],
        ar: [
          'يخصّص Kustomize ملفات YAML العادية دون قوالب، وهو مدمج في kubectl: الأمر kubectl apply -k overlays/prod، والأمر kubectl kustomize overlays/prod يطبع النتيجة.',
          'تحوي القاعدة (base) الملفات المشتركة مع kustomization.yaml يسردها تحت resources، وتشير الطبقات (overlays) مثل dev وstaging وprod إلى القاعدة وتغيّر فقط ما يختلف.',
          'يمكن للطبقات ضبط namespace وnamePrefix والتسميات commonLabels/labels، وتجاوز الصور (images: newTag)، وتغيير عدد النسخ، وتطبيق الرقع patches (دمج استراتيجي أو JSON 6902).',
          'ينشئ configMapGenerator وsecretGenerator كائنات ConfigMap باسم يتضمن بصمة المحتوى (hash)، فيؤدي تغيير أي قيمة تلقائيًا إلى تحديث تدريجي للـ pods التي تستخدمها.',
          'المقارنة بين Helm وKustomize: ‏Helm أفضل لتوزيع حزم قابلة لإعادة الاستخدام ومزوّدة بمعاملات، وKustomize ممتاز لبيئات تطبيقك أنت، ويدعم Argo CD كليهما ويمكن حتى الجمع بينهما.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# overlays/prod/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
namespace: darb-prod
resources:
  - ../../base                  # base/ has deployment.yaml, service.yaml
images:
  - name: registry.example.com/darb/api
    newTag: "1.5.0"
replicas:
  - name: darb-api
    count: 4
configMapGenerator:
  - name: darb-config
    literals:
      - APP_CITY=Baghdad
      - BOOKING_WINDOW_DAYS=30
patches:
  - path: resources-patch.yaml
    target:
      kind: Deployment
      name: darb-api
# kubectl kustomize overlays/prod   |   kubectl apply -k overlays/prod` },
      sources: [K8S('tasks/manage-kubernetes-objects/kustomization/', 'Declarative Management of Kubernetes Objects Using Kustomize')],
    },
    {
      id: 'ku7-4', minutes: 7, title: t('GitOps principles', 'مبادئ GitOps'),
      points: {
        en: [
          'GitOps (as defined by the OpenGitOps project) has four principles: the system is declarative, its desired state is versioned and immutable (in Git), changes are pulled automatically by agents, and agents continuously reconcile actual state to desired state.',
          'Instead of CI running kubectl apply with cluster credentials (push), an in-cluster agent such as Argo CD or Flux pulls from Git (pull). The cluster credentials never leave the cluster.',
          'Every change is a commit or pull request: you get review, history and audit for free, and rolling back is a git revert.',
          'Drift detection: if someone edits the cluster by hand (kubectl edit), the agent shows the app as OutOfSync and can revert it automatically.',
          'A common layout uses two repositories: the app repo (code + Dockerfile, CI builds and pushes images) and a config repo (manifests/charts); CI updates the image tag in the config repo and GitOps deploys it.',
        ],
        ar: [
          'لـ GitOps (كما يعرّفه مشروع OpenGitOps) أربعة مبادئ: النظام تصريحي، وحالته المرغوبة مُدارة الإصدارات وغير قابلة للتغيير (في Git)، والتغييرات تُسحب تلقائيًا بواسطة وكلاء، والوكلاء يطابقون الحالة الفعلية مع المرغوبة باستمرار.',
          'بدل أن يشغّل الـ CI الأمر kubectl apply ببيانات اعتماد العنقود (أسلوب الدفع push)، يسحب وكيل داخل العنقود مثل Argo CD أو Flux من Git (أسلوب السحب pull)، فلا تغادر بيانات اعتماد العنقود العنقودَ أبدًا.',
          'كل تغيير هو commit أو pull request، فتحصل مجانًا على المراجعة والسجل والتدقيق، والتراجع يصبح مجرد git revert.',
          'كشف الانحراف (drift): إذا عدّل أحدهم العنقود يدويًا (kubectl edit) يُظهر الوكيل التطبيق بحالة OutOfSync ويمكنه إعادته تلقائيًا.',
          'من التنظيمات الشائعة استخدام مستودعين: مستودع التطبيق (الشيفرة وDockerfile، ويبني الـ CI الصور ويرفعها) ومستودع الإعدادات (الملفات والمخططات)، فيحدّث الـ CI وسم الصورة في مستودع الإعدادات وينشره GitOps.',
        ],
      },
      example: t('A darb developer opens a pull request that bumps the image tag to 1.5.0 in darb-config/overlays/prod. After review and merge, Argo CD syncs it within minutes; nobody on the team needs production kubectl access.',
        'يفتح مطوّر في darb طلب سحب يرفع وسم الصورة إلى 1.5.0 في darb-config/overlays/prod، وبعد المراجعة والدمج يزامنه Argo CD خلال دقائق، ولا يحتاج أي فرد في الفريق صلاحية kubectl على الإنتاج.'),
      code: { lang: 'bash', src: String.raw`# config repo layout (pull-based GitOps)
# darb-config/
#   base/                deployment.yaml service.yaml kustomization.yaml
#   overlays/staging/    kustomization.yaml
#   overlays/prod/       kustomization.yaml
#   argocd/              darb-staging.yaml darb-prod.yaml  (Applications)

# CI in the app repo, after pushing image 1.5.0:
cd darb-config/overlays/prod
kustomize edit set image registry.example.com/darb/api:1.5.0
git commit -am "darb-api 1.5.0 to prod" && git push   # Argo CD does the rest` },
      sources: [{ label: 'OpenGitOps — Principles', url: 'https://opengitops.dev/' }],
    },
    {
      id: 'ku7-5', minutes: 9, title: t('Argo CD Applications and sync', 'تطبيقات Argo CD والمزامنة'),
      points: {
        en: [
          'Argo CD is a CNCF-graduated GitOps controller with a web UI and CLI. Install it in its own namespace (kubectl create namespace argocd, then apply the official install manifest) and get the first admin password with argocd admin initial-password -n argocd.',
          'An Application (argoproj.io/v1alpha1) connects a source (repoURL, targetRevision, path — plain YAML, Kustomize or a Helm chart) to a destination (cluster server + namespace).',
          'Sync status says whether live state matches Git (Synced / OutOfSync); health status says whether resources work (Healthy, Progressing, Degraded).',
          'syncPolicy.automated syncs on every Git change; prune: true deletes resources removed from Git, and selfHeal: true reverts manual changes in the cluster. syncOptions such as CreateNamespace=true help bootstrap.',
          'Projects (AppProject) restrict which repos, clusters and namespaces a team may use; the "app of apps" pattern or ApplicationSets manage many Applications (e.g. one per environment) declaratively.',
        ],
        ar: [
          'Argo CD متحكم GitOps متخرّج من CNCF وله واجهة ويب وأداة سطر أوامر. ثبّته في namespace خاص به (kubectl create namespace argocd ثم طبّق ملف التثبيت الرسمي)، واحصل على كلمة مرور المسؤول الأولى بالأمر argocd admin initial-password -n argocd.',
          'يربط الـ Application (ضمن argoproj.io/v1alpha1) مصدرًا (repoURL وtargetRevision وpath، سواء كان YAML عاديًا أو Kustomize أو مخطط Helm) بوجهة (خادم العنقود + namespace).',
          'تقول حالة المزامنة إن كانت الحالة الحية تطابق Git (‏Synced / OutOfSync)، وتقول حالة السلامة إن كانت الموارد تعمل (Healthy وProgressing وDegraded).',
          'يزامن syncPolicy.automated عند كل تغيير في Git، وprune: true يحذف الموارد التي أُزيلت من Git، وselfHeal: true يعيد التعديلات اليدوية في العنقود، وتساعد خيارات syncOptions مثل CreateNamespace=true في التهيئة الأولى.',
          'تقيّد المشاريع (AppProject) المستودعات والعناقيد والـ namespaces التي يحق لفريق استخدامها، ويدير نمط "app of apps" أو الـ ApplicationSets تطبيقات كثيرة (مثل تطبيق لكل بيئة) بشكل تصريحي.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# install Argo CD first:
#   kubectl create namespace argocd
#   kubectl apply -n argocd --server-side --force-conflicts \
#     -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: darb-prod
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/example/darb-config.git
    targetRevision: main
    path: overlays/prod
  destination:
    server: https://kubernetes.default.svc     # the cluster Argo CD runs in
    namespace: darb-prod
  syncPolicy:
    automated:
      prune: true        # delete what was removed from Git
      selfHeal: true     # undo manual kubectl edits
    syncOptions:
      - CreateNamespace=true` },
      sources: [ARGO('getting_started/', 'Getting Started'), ARGO('user-guide/auto_sync/', 'Automated Sync Policy')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which command renders a Helm chart to YAML locally without installing it?', 'أي أمر يولّد مخطط Helm إلى YAML محليًا دون تثبيته؟'),
      options: ['helm install --local', 'helm template', 'helm get manifest', 'helm package'], answer: 1,
      why: t('helm template renders manifests client-side; helm get manifest reads an already installed release.', 'يولّد helm template الملفات على جهازك، أما helm get manifest فيقرأ إصدارًا مثبّتًا مسبقًا.') },
    { type: 'tf', q: t('With Argo CD selfHeal enabled, a manual kubectl edit of a synced Deployment is reverted to the Git state.', 'مع تفعيل selfHeal في Argo CD، يُعاد تعديل يدوي بـ kubectl edit على Deployment متزامن إلى حالة Git.'), answer: true,
      why: t('selfHeal makes Argo CD re-sync when live state drifts from Git.', 'يجعل selfHeal أداة Argo CD تعيد المزامنة عندما تنحرف الحالة الحية عن Git.') },
    { type: 'fill', q: t('Apply the prod overlay with kubectl\'s built-in Kustomize.', 'طبّق طبقة prod باستخدام Kustomize المدمج في kubectl.'),
      template: 'kubectl apply ___ overlays/prod',
      options: ['-k', '-f', '-o', '--helm'], answer: 0,
      why: t('-k (--kustomize) builds a kustomization directory and applies it.', 'يبني الخيار -k (أي --kustomize) مجلد kustomization ثم يطبّقه.') },
    { type: 'mcq', q: t('In GitOps, what is the source of truth for the desired state?', 'في GitOps، ما مصدر الحقيقة للحالة المرغوبة؟'),
      options: t(['The live cluster', 'The CI server', 'An engineer\'s laptop', 'A Git repository'],
        ['العنقود الحي', 'خادم الـ CI', 'حاسوب أحد المهندسين', 'مستودع Git']), answer: 3,
      why: t('Desired state is declared and versioned in Git; agents reconcile the cluster to it.', 'تُصرَّح الحالة المرغوبة وتُدار إصداراتها في Git، ويطابق الوكلاء العنقود معها.') },
    { type: 'bug', q: t('helm lint rejects this Chart.yaml. Which line is wrong?', 'يرفض helm lint ملف Chart.yaml هذا. أي سطر خاطئ؟'),
      lines: ['apiVersion: apps/v1', 'name: darb', 'version: 0.3.0', 'appVersion: "1.4.0"'], answer: 0,
      why: t('Current charts use apiVersion: v2 in Chart.yaml; apps/v1 is a Kubernetes API group.', 'تستخدم المخططات الحالية القيمة apiVersion: v2 في Chart.yaml، أما apps/v1 فهي مجموعة API في Kubernetes.') },
    { type: 'order', q: t('Order a pull-based GitOps release of darb-api 1.5.0.', 'رتّب إصدار darb-api 1.5.0 بأسلوب GitOps القائم على السحب.'),
      items: t(['CI builds and pushes image darb/api:1.5.0', 'CI opens a PR that bumps the tag in the config repo', 'A reviewer merges the PR', 'Argo CD detects the app is OutOfSync', 'Argo CD syncs and the rollout reaches Healthy'],
        ['يبني الـ CI الصورة darb/api:1.5.0 ويرفعها', 'يفتح الـ CI طلب سحب يرفع الوسم في مستودع الإعدادات', 'يدمج المراجع طلب السحب', 'يكتشف Argo CD أن التطبيق بحالة OutOfSync', 'يزامن Argo CD ويصل النشر إلى حالة Healthy']),
      why: t('Image first, then Git change, review, detection and reconciliation.', 'الصورة أولًا، ثم تغيير Git والمراجعة والاكتشاف والمطابقة.') },
    { type: 'mcq', q: t('What does helm upgrade --rollback-on-failure (Helm 3: --atomic) do if the new release never becomes ready?', 'ماذا يفعل helm upgrade --rollback-on-failure (وفي Helm 3: --atomic) إذا لم يصبح الإصدار الجديد جاهزًا أبدًا؟'),
      options: t(['Rolls back to the previous release automatically', 'Deletes the namespace', 'Retries forever', 'Marks it deployed anyway'],
        ['يتراجع تلقائيًا إلى الإصدار السابق', 'يحذف الـ namespace', 'يعيد المحاولة إلى الأبد', 'يعلّمه منشورًا على أي حال']), answer: 0,
      why: t('It waits for the release to become ready and rolls back to the last successful revision on failure.', 'ينتظر جاهزية الإصدار ويتراجع إلى آخر مراجعة ناجحة عند الفشل.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Package darb two ways and deploy it with GitOps: (1) a Helm chart with values for image, replicas and resources, plus values-staging.yaml and values-prod.yaml; (2) a Kustomize base with staging and prod overlays. Install Argo CD on kind, create an Application for prod with automated sync, prune and selfHeal, then prove that a Git commit deploys and a manual kubectl edit is reverted.',
      'حزّم darb بطريقتين وانشره بـ GitOps: (1) مخطط Helm بقيم للصورة وعدد النسخ والموارد مع values-staging.yaml وvalues-prod.yaml، و(2) قاعدة Kustomize مع طبقتي staging وprod. ثبّت Argo CD على kind، وأنشئ Application لبيئة prod مع مزامنة تلقائية وprune وselfHeal، ثم أثبت أن commit في Git ينشر التطبيق وأن تعديلًا يدويًا بـ kubectl edit يُعاد.'),
    checklist: t(['helm lint passes and helm template renders valid YAML', 'helm upgrade --install --rollback-on-failure works, and helm rollback is demonstrated', 'kubectl kustomize overlays/prod shows the prod tag, replicas and namespace', 'Argo CD Application uses automated sync with prune and selfHeal', 'A Git commit changes the running image without any kubectl apply', 'A manual kubectl edit is reverted by Argo CD (screenshot or events)'],
      ['ينجح helm lint ويولّد helm template ملفات YAML صالحة', 'يعمل helm upgrade --install --rollback-on-failure مع عرض عملي لـ helm rollback', 'يُظهر kubectl kustomize overlays/prod وسم prod وعدد النسخ والـ namespace', 'يستخدم الـ Application في Argo CD مزامنة تلقائية مع prune وselfHeal', 'يغيّر commit في Git الصورة العاملة دون أي kubectl apply', 'يعيد Argo CD تعديلًا يدويًا بـ kubectl edit (لقطة شاشة أو أحداث)']),
    xp: 50,
  },
};

/* ============================== ku8 ============================== */
const ku8 = {
  id: 'ku8', level: 'pro', icon: 'ShieldCheck',
  title: t('Security & Operations', 'الأمان والتشغيل'),
  desc: t('RBAC Roles, ClusterRoles and bindings, ServiceAccounts, NetworkPolicies, Pod Security Standards and securityContext, image security, monitoring with Prometheus and Grafana, logging, troubleshooting broken pods with events and kubectl debug, and the CKA/CKAD/CKS certifications.',
    'صلاحيات RBAC من Roles وClusterRoles والربط بينها، وحسابات الخدمة ServiceAccounts، والـ NetworkPolicies، ومعايير أمان الـ Pod وsecurityContext، وأمان الصور، والمراقبة بـ Prometheus وGrafana، والسجلات، وتشخيص الـ pods المعطلة بالأحداث وkubectl debug، وشهادات CKA/CKAD/CKS.'),
  lessons: [
    {
      id: 'ku8-1', minutes: 9, title: t('RBAC and ServiceAccounts', 'صلاحيات RBAC وحسابات الخدمة'),
      points: {
        en: [
          'RBAC (rbac.authorization.k8s.io/v1) is allow-only: a Role lists rules (apiGroups, resources, verbs) inside one namespace; a ClusterRole does the same cluster-wide or for cluster-scoped resources like nodes.',
          'A RoleBinding grants a Role (or a ClusterRole, limited to its namespace) to subjects — users, groups or ServiceAccounts; a ClusterRoleBinding grants a ClusterRole across the whole cluster.',
          'Pods authenticate to the API server as a ServiceAccount. Each namespace has a default one; create a dedicated ServiceAccount per app and grant only what it needs (least privilege).',
          'Tokens are short-lived and projected into pods automatically; set automountServiceAccountToken: false for apps that never call the Kubernetes API, and use kubectl create token for temporary tokens.',
          'Check permissions with kubectl auth can-i, e.g. kubectl auth can-i list secrets --as=system:serviceaccount:darb:darb-api -n darb. Avoid granting cluster-admin, wildcards (*) and secrets access unless truly required.',
        ],
        ar: [
          'صلاحيات RBAC (ضمن rbac.authorization.k8s.io/v1) تسمح فقط ولا تمنع: الـ Role يسرد قواعد (apiGroups وresources وverbs) داخل namespace واحد، والـ ClusterRole يفعل الشيء نفسه على مستوى العنقود أو للموارد العامة مثل العُقد.',
          'يمنح الـ RoleBinding دورًا Role (أو ClusterRole محصورًا في الـ namespace الخاص به) لجهات (subjects) هي مستخدمون أو مجموعات أو ServiceAccounts، ويمنح الـ ClusterRoleBinding دور ClusterRole على العنقود كاملًا.',
          'تتحقق الـ pods من هويتها أمام خادم الـ API بصفتها ServiceAccount، ولكل namespace حساب افتراضي default؛ أنشئ ServiceAccount مخصصًا لكل تطبيق وامنحه ما يحتاجه فقط (مبدأ أقل الصلاحيات).',
          'الرموز (tokens) قصيرة العمر وتُسقَط في الـ pods تلقائيًا، فاضبط automountServiceAccountToken: false للتطبيقات التي لا تستدعي Kubernetes API أبدًا، واستخدم kubectl create token للرموز المؤقتة.',
          'افحص الصلاحيات بـ kubectl auth can-i، مثل kubectl auth can-i list secrets --as=system:serviceaccount:darb:darb-api -n darb، وتجنّب منح cluster-admin والمحارف الشاملة (*) والوصول إلى الأسرار إلا عند الضرورة الفعلية.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: ServiceAccount
metadata:
  name: darb-reports
  namespace: darb
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: read-config
  namespace: darb
rules:
  - apiGroups: [""]                 # "" = core API group
    resources: ["configmaps", "pods"]
    verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: darb-reports-read-config
  namespace: darb
subjects:
  - kind: ServiceAccount
    name: darb-reports
    namespace: darb
roleRef:
  kind: Role
  name: read-config
  apiGroup: rbac.authorization.k8s.io
# kubectl auth can-i list pods --as=system:serviceaccount:darb:darb-reports -n darb   -> yes
# kubectl auth can-i get secrets --as=system:serviceaccount:darb:darb-reports -n darb -> no` },
      sources: [K8S('reference/access-authn-authz/rbac/', 'Using RBAC Authorization'), K8S('concepts/security/service-accounts/', 'Service Accounts')],
    },
    {
      id: 'ku8-2', minutes: 8, title: t('NetworkPolicies', 'سياسات الشبكة NetworkPolicies'),
      points: {
        en: [
          'By default every pod can talk to every other pod in the cluster. NetworkPolicies (networking.k8s.io/v1) restrict ingress and/or egress traffic for the pods they select.',
          'They are enforced by the CNI plugin, not by Kubernetes itself: use a CNI that supports them (Calico, Cilium and others); with a CNI that ignores them, the YAML is accepted but nothing is blocked.',
          'Policies are additive allow-lists: once any policy selects a pod for a direction (Ingress or Egress), only traffic explicitly allowed by some policy is permitted in that direction.',
          'Start with a default deny for the namespace (podSelector: {} with policyTypes: [Ingress]), then allow specific flows: ingress controller → darb-api on 8080, darb-api → darb-db on 5432.',
          'If you restrict egress, remember to allow DNS (UDP and TCP port 53 to kube-system/CoreDNS) or name lookups fail. Selectors can combine podSelector and namespaceSelector (using the kubernetes.io/metadata.name label).',
        ],
        ar: [
          'افتراضيًا يستطيع كل pod التواصل مع كل pod آخر في العنقود، وتقيّد الـ NetworkPolicies (ضمن networking.k8s.io/v1) حركة الدخول و/أو الخروج للـ pods التي تختارها.',
          'تُطبَّق هذه السياسات بواسطة إضافة الشبكة CNI لا بواسطة Kubernetes نفسه، فاستخدم CNI يدعمها (مثل Calico وCilium وغيرهما)؛ ومع CNI يتجاهلها يُقبَل ملف YAML لكن لا يُحجب شيء.',
          'السياسات قوائم سماح تراكمية: بمجرد أن تختار أي سياسة pod لاتجاه ما (Ingress أو Egress) لا يُسمح في ذلك الاتجاه إلا بالحركة التي تسمح بها سياسة ما صراحةً.',
          'ابدأ بمنع افتراضي للـ namespace (‏podSelector: {} مع policyTypes: [Ingress])، ثم اسمح بتدفقات محددة: من متحكم الـ ingress إلى darb-api على 8080، ومن darb-api إلى darb-db على 5432.',
          'إذا قيّدت الخروج فتذكّر السماح بـ DNS (المنفذ 53 بروتوكولي UDP وTCP نحو CoreDNS في kube-system) وإلا فشل تحليل الأسماء. ويمكن الجمع بين podSelector وnamespaceSelector (باستخدام التسمية kubernetes.io/metadata.name).',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-ingress
  namespace: darb
spec:
  podSelector: {}               # every pod in the namespace
  policyTypes: ["Ingress"]
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: db-from-api-only
  namespace: darb
spec:
  podSelector:
    matchLabels:
      app: darb-db
  policyTypes: ["Ingress"]
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: darb-api
      ports:
        - protocol: TCP
          port: 5432` },
      sources: [K8S('concepts/services-networking/network-policies/', 'Network Policies')],
    },
    {
      id: 'ku8-3', minutes: 9, title: t('Pod Security Standards, securityContext and images', 'معايير أمان الـ Pod وsecurityContext والصور'),
      points: {
        en: [
          'PodSecurityPolicy was removed in v1.25. Its replacement is Pod Security Admission, which enforces the Pod Security Standards: privileged (unrestricted), baseline (blocks known escalations) and restricted (hardened best practice).',
          'Enable it per namespace with labels: pod-security.kubernetes.io/enforce: restricted, plus audit and warn modes to preview violations before enforcing.',
          'The restricted profile requires a securityContext with runAsNonRoot: true, allowPrivilegeEscalation: false, capabilities.drop: ["ALL"] and seccompProfile.type: RuntimeDefault; readOnlyRootFilesystem: true is a strongly recommended extra.',
          'Image security: use small base images, pin versions or digests (image@sha256:…), scan images in CI (e.g. Trivy or Grype), pull from trusted registries with imagePullSecrets, and consider signing with Sigstore cosign.',
          'For rules beyond the built-in profiles (allowed registries, required labels), use a policy engine such as Kyverno, OPA Gatekeeper or the built-in ValidatingAdmissionPolicy.',
        ],
        ar: [
          'أُزيلت PodSecurityPolicy في الإصدار v1.25 وحلّت محلها Pod Security Admission التي تفرض معايير أمان الـ Pod: ‏privileged (بلا قيود) وbaseline (تمنع طرق التصعيد المعروفة) وrestricted (أفضل الممارسات المشدّدة).',
          'فعّلها لكل namespace بالتسميات: pod-security.kubernetes.io/enforce: restricted، مع وضعي audit وwarn لمعاينة المخالفات قبل الفرض.',
          'يتطلب ملف restricted وجود securityContext فيه runAsNonRoot: true وallowPrivilegeEscalation: false وcapabilities.drop: ["ALL"] وseccompProfile.type: RuntimeDefault، والإعداد readOnlyRootFilesystem: true إضافة موصى بها بشدة.',
          'أمان الصور: استخدم صورًا أساسية صغيرة، وثبّت الإصدارات أو البصمات (image@sha256:…)، وافحص الصور في CI (مثل Trivy أو Grype)، واسحب من سجلات موثوقة باستخدام imagePullSecrets، وفكّر في التوقيع بـ Sigstore cosign.',
          'للقواعد التي تتجاوز الملفات المدمجة (السجلات المسموح بها والتسميات المطلوبة) استخدم محرك سياسات مثل Kyverno أو OPA Gatekeeper أو ValidatingAdmissionPolicy المدمجة.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`apiVersion: v1
kind: Namespace
metadata:
  name: darb
  labels:
    pod-security.kubernetes.io/enforce: restricted
    pod-security.kubernetes.io/warn: restricted
---
apiVersion: v1
kind: Pod
metadata:
  name: darb-api-secure
  namespace: darb
spec:
  automountServiceAccountToken: false
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: api
      image: registry.example.com/darb/api:1.4.0
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]` },
      sources: [K8S('concepts/security/pod-security-standards/', 'Pod Security Standards'), K8S('tasks/configure-pod-container/security-context/', 'Configure a Security Context for a Pod or Container')],
    },
    {
      id: 'ku8-4', minutes: 8, title: t('Monitoring and logging', 'المراقبة والسجلات'),
      points: {
        en: [
          'Prometheus scrapes metrics over HTTP (usually /metrics) at intervals and stores them as time series; PromQL queries them, e.g. rate(http_requests_total{app="darb-api"}[5m]).',
          'The kube-prometheus-stack Helm chart installs the Prometheus Operator, Prometheus, Alertmanager, Grafana, node-exporter and kube-state-metrics with ready-made dashboards; ServiceMonitor objects tell it which Services to scrape.',
          'Alertmanager routes alerts (to email, Slack, Telegram…) — alert on symptoms users feel such as error rate and latency, not on every CPU spike. Grafana visualizes metrics and logs in dashboards.',
          'Containers should log to stdout/stderr; the kubelet keeps those logs on the node and kubectl logs reads them. They are lost when the pod is deleted, so production clusters ship them with an agent (Fluent Bit, Vector, Grafana Alloy) to Loki, Elasticsearch/OpenSearch or a cloud service.',
          'Structured JSON logs with fields like trip_id and booking_id make searching easy; metrics-server only feeds kubectl top and autoscaling — it is not a monitoring system.',
        ],
        ar: [
          'يجمع Prometheus المقاييس عبر HTTP (عادةً من /metrics) على فترات ويخزّنها كسلاسل زمنية، ويُستعلَم عنها بلغة PromQL، مثل rate(http_requests_total{app="darb-api"}[5m]).',
          'يثبّت مخطط Helm المسمّى kube-prometheus-stack كلًا من Prometheus Operator وPrometheus وAlertmanager وGrafana وnode-exporter وkube-state-metrics مع لوحات جاهزة، وتخبره كائنات ServiceMonitor بالـ Services التي يجب جمع مقاييسها.',
          'يوجّه Alertmanager التنبيهات (إلى البريد وSlack وTelegram…)، فنبّه على الأعراض التي يشعر بها المستخدم مثل معدل الأخطاء وزمن الاستجابة، لا على كل ارتفاع في المعالج. ويعرض Grafana المقاييس والسجلات في لوحات.',
          'يجب أن تكتب الحاويات سجلاتها إلى stdout/stderr، فيحتفظ الـ kubelet بها على العقدة ويقرأها kubectl logs، لكنها تضيع عند حذف الـ pod، لذا تنقلها عناقيد الإنتاج بوكيل (Fluent Bit أو Vector أو Grafana Alloy) إلى Loki أو Elasticsearch/OpenSearch أو خدمة سحابية.',
          'سجلات JSON المنظمة بحقول مثل trip_id وbooking_id تسهّل البحث، أما metrics-server فيغذي kubectl top والتوسع التلقائي فقط وليس نظام مراقبة.',
        ],
      },
      code: { lang: 'yaml', src: String.raw`# helm install monitoring prometheus-community/kube-prometheus-stack -n monitoring --create-namespace
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: darb-api
  namespace: darb
  labels:
    release: monitoring          # must match the stack's serviceMonitorSelector
spec:
  selector:
    matchLabels:
      app: darb-api              # the darb-api Service's labels
  endpoints:
    - port: http                 # named port on the Service
      path: /metrics
      interval: 30s` },
      sources: [PROM('introduction/overview/', 'Overview'), K8S('concepts/cluster-administration/logging/', 'Logging Architecture')],
    },
    {
      id: 'ku8-5', minutes: 10, title: t('Troubleshooting: CrashLoopBackOff, ImagePullBackOff, Pending', 'التشخيص: CrashLoopBackOff وImagePullBackOff وPending'),
      points: {
        en: [
          'Start wide, then narrow: kubectl get pods -o wide → kubectl describe pod (Events at the bottom) → kubectl logs (--previous) → kubectl get events --sort-by=.metadata.creationTimestamp.',
          'CrashLoopBackOff: the container starts and exits repeatedly, with growing back-off delays. Read kubectl logs --previous; typical causes are a missing env var or Secret, a wrong command, a failing liveness probe or OOMKilled.',
          'ImagePullBackOff / ErrImagePull: the node cannot pull the image — a typo in the name or tag, a private registry without imagePullSecrets, or no network access to the registry. describe shows the exact pull error.',
          'Pending: the pod is not scheduled. Look for FailedScheduling in events — insufficient CPU/memory requests, unmatched nodeSelector/affinity, untolerated taints, or an unbound PVC.',
          'kubectl debug adds an ephemeral container to a running pod (kubectl debug -it pod/darb-api-x --image=busybox:1.36 --target=api), which is ideal for distroless images without a shell; kubectl debug node/<name> -it --image=busybox:1.36 opens a shell on a node.',
          'For Services, check endpoints first; for DNS, nslookup from a debug pod; for permissions, kubectl auth can-i; and for nodes, kubectl describe node (conditions like MemoryPressure and DiskPressure).',
        ],
        ar: [
          'ابدأ بنظرة واسعة ثم ضيّق: kubectl get pods -o wide ← kubectl describe pod (الأحداث في الأسفل) ← kubectl logs (مع --previous) ← kubectl get events --sort-by=.metadata.creationTimestamp.',
          'الحالة CrashLoopBackOff: تبدأ الحاوية ثم تخرج مرارًا مع فترات انتظار متزايدة، فاقرأ kubectl logs --previous، ومن أسبابها المعتادة متغير بيئة أو Secret مفقود، أو أمر تشغيل خاطئ، أو فشل مجس الحيوية، أو OOMKilled.',
          'الحالة ImagePullBackOff / ErrImagePull: لا تستطيع العقدة سحب الصورة بسبب خطأ في الاسم أو الوسم، أو سجل خاص دون imagePullSecrets، أو عدم وجود اتصال شبكي بالسجل، ويُظهر describe خطأ السحب بدقة.',
          'الحالة Pending: لم يُجدوَل الـ pod، فابحث عن FailedScheduling في الأحداث: طلبات معالج/ذاكرة غير كافية، أو nodeSelector/affinity غير مطابق، أو taints غير متحمَّلة، أو PVC غير مربوط.',
          'يضيف kubectl debug حاوية مؤقتة (ephemeral) إلى pod عامل (kubectl debug -it pod/darb-api-x --image=busybox:1.36 --target=api)، وهو مثالي للصور من نوع distroless التي لا صدفة فيها، ويفتح kubectl debug node/<name> -it --image=busybox:1.36 صدفة على العقدة.',
          'بالنسبة للـ Services افحص نقاط النهاية أولًا، وللـ DNS استخدم nslookup من pod تشخيص، وللصلاحيات kubectl auth can-i، وللعُقد kubectl describe node (حالات مثل MemoryPressure وDiskPressure).',
        ],
      },
      example: t('After a release, darb-api shows CrashLoopBackOff. kubectl logs --previous prints "KeyError: DATABASE_URL": the new Deployment referenced Secret key DATABASE_URL, but the Secret only had DB_URL. Fixing the key name ended the loop.',
        'بعد أحد الإصدارات ظهرت darb-api بحالة CrashLoopBackOff، وطبع kubectl logs --previous العبارة "KeyError: DATABASE_URL": كان الـ Deployment الجديد يشير إلى المفتاح DATABASE_URL في الـ Secret بينما يحتوي الـ Secret على DB_URL فقط، فأنهى تصحيح اسم المفتاح الحلقة.'),
      code: { lang: 'bash', src: String.raw`kubectl get pods -n darb -o wide
kubectl describe pod darb-api-7d9c5b-x2kqp -n darb        # read Events!
kubectl logs darb-api-7d9c5b-x2kqp -n darb --previous     # CrashLoopBackOff
kubectl get events -n darb --sort-by=.metadata.creationTimestamp | tail -20

# shell-less (distroless) image? attach an ephemeral debug container
kubectl debug -it pod/darb-api-7d9c5b-x2kqp -n darb --image=busybox:1.36 --target=api

# Pending? check scheduling messages and node capacity
kubectl describe pod darb-api-7d9c5b-x2kqp -n darb | grep -A5 Events
kubectl describe node worker-1 | grep -A8 "Allocated resources"` },
      sources: [K8S('tasks/debug/debug-application/debug-pods/', 'Debug Pods'), K8S('tasks/debug/debug-application/debug-running-pod/', 'Debug Running Pods')],
    },
    {
      id: 'ku8-6', minutes: 6, title: t('CKA, CKAD and CKS certifications', 'شهادات CKA وCKAD وCKS'),
      points: {
        en: [
          'The CNCF and Linux Foundation offer three hands-on Kubernetes exams. They are performance-based: you solve real tasks on live clusters in a terminal, not multiple-choice questions.',
          'CKAD (Certified Kubernetes Application Developer) focuses on designing, deploying and troubleshooting applications — Pods, Deployments, probes, ConfigMaps/Secrets, Services, Ingress, Jobs and Helm basics.',
          'CKA (Certified Kubernetes Administrator) covers cluster installation and upgrades with kubeadm, etcd backup and restore, networking, storage, RBAC and troubleshooting clusters and nodes.',
          'CKS (Certified Kubernetes Security Specialist) covers cluster hardening, supply-chain security, runtime security, NetworkPolicies and Pod Security, and requires an active CKA first.',
          'Exams are online and proctored, and the official Kubernetes documentation is allowed during the exam, so practise finding pages quickly, use kubectl --dry-run=client -o yaml and kubectl explain, and train on timed labs.',
        ],
        ar: [
          'تقدّم CNCF ومؤسسة Linux ثلاثة اختبارات عملية في Kubernetes، وهي قائمة على الأداء: تحل مهام حقيقية على عناقيد حية في الطرفية، لا أسئلة اختيار من متعدد.',
          'تركّز شهادة CKAD (مطوّر تطبيقات Kubernetes معتمد) على تصميم التطبيقات ونشرها وتشخيصها: الـ Pods والـ Deployments والمجسّات والـ ConfigMaps/Secrets والـ Services والـ Ingress والـ Jobs وأساسيات Helm.',
          'تغطي شهادة CKA (مسؤول Kubernetes معتمد) تثبيت العناقيد وترقيتها بـ kubeadm، والنسخ الاحتياطي لـ etcd واستعادته، والشبكات والتخزين وRBAC وتشخيص العناقيد والعُقد.',
          'تغطي شهادة CKS (أخصائي أمن Kubernetes معتمد) تقوية العنقود وأمان سلسلة التوريد وأمان وقت التشغيل والـ NetworkPolicies وأمان الـ Pod، وتتطلب الحصول أولًا على شهادة CKA سارية.',
          'الاختبارات عبر الإنترنت مع مراقبة، ويُسمح باستخدام توثيق Kubernetes الرسمي أثناء الاختبار، فتدرّب على إيجاد الصفحات بسرعة واستخدم kubectl --dry-run=client -o yaml وkubectl explain وتمرّن على مختبرات محددة بوقت.',
        ],
      },
      code: { lang: 'bash', src: String.raw`# exam-speed habits
alias k=kubectl
export do="--dry-run=client -o yaml"
k create deployment darb-api --image=registry.example.com/darb/api:1.4.0 $do > d.yaml
k expose deployment darb-api --port=80 --target-port=8080 $do > s.yaml
k explain pod.spec.containers.livenessProbe
k config set-context --current --namespace=darb` },
      sources: [LF('certified-kubernetes-administrator-cka/', 'CKA'), LF('certified-kubernetes-application-developer-ckad/', 'CKAD')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which object grants a Role to a ServiceAccount inside one namespace?', 'أي كائن يمنح Role لحساب ServiceAccount داخل namespace واحد؟'),
      options: ['ClusterRole', 'RoleBinding', 'NetworkPolicy', 'ServiceAccount'], answer: 1,
      why: t('A RoleBinding links subjects to a Role (or ClusterRole) within its namespace.', 'يربط الـ RoleBinding الجهات بـ Role (أو ClusterRole) داخل الـ namespace الخاص به.') },
    { type: 'tf', q: t('A NetworkPolicy blocks traffic even if the cluster\'s CNI plugin does not support NetworkPolicies.', 'تحجب الـ NetworkPolicy الحركة حتى إن لم تكن إضافة CNI في العنقود تدعم الـ NetworkPolicies.'), answer: false,
      why: t('The CNI enforces policies; without support the object is accepted but has no effect.', 'إضافة CNI هي التي تفرض السياسات، ودون دعمها يُقبل الكائن لكن بلا أثر.') },
    { type: 'mcq', q: t('A pod shows ImagePullBackOff. What is the most likely cause?', 'يظهر pod بحالة ImagePullBackOff. ما السبب الأرجح؟'),
      options: t(['The liveness probe fails', 'The node is out of memory', 'The PVC is not bound', 'A wrong image tag or missing imagePullSecrets'],
        ['فشل مجس الحيوية', 'نفدت ذاكرة العقدة', 'الـ PVC غير مربوط', 'وسم صورة خاطئ أو imagePullSecrets مفقود']), answer: 3,
      why: t('The kubelet cannot pull the image: typo, private registry credentials or network.', 'لا يستطيع الـ kubelet سحب الصورة بسبب خطأ إملائي أو بيانات اعتماد سجل خاص أو الشبكة.') },
    { type: 'fill', q: t('Enforce the restricted Pod Security Standard on namespace darb.', 'افرض معيار أمان الـ Pod من نوع restricted على الـ namespace ‏darb.'),
      template: 'kubectl label namespace darb pod-security.kubernetes.io/___=restricted',
      options: ['enforce', 'policy', 'level', 'mode'], answer: 0,
      why: t('Pod Security Admission reads the enforce, audit and warn labels.', 'تقرأ Pod Security Admission التسميات enforce وaudit وwarn.') },
    { type: 'bug', q: t('This RoleBinding fails validation. Which line is wrong?', 'يفشل هذا الـ RoleBinding في التحقق. أي سطر خاطئ؟'),
      lines: ['kind: RoleBinding', 'subjects:', '  - kind: ServiceAccount', '    name: darb-api', '    namespace: darb', 'roleRef:', '  kind: Role', '  name: read-config', '  apiGroup: apps/v1'], answer: 8,
      why: t('roleRef.apiGroup must be rbac.authorization.k8s.io.', 'يجب أن تكون قيمة roleRef.apiGroup هي rbac.authorization.k8s.io.') },
    { type: 'order', q: t('Order the steps to troubleshoot a pod in CrashLoopBackOff.', 'رتّب خطوات تشخيص pod بحالة CrashLoopBackOff.'),
      items: t(['kubectl get pods to spot the status and restart count', 'kubectl describe pod to read the last state and events', 'kubectl logs --previous to read the crash output', 'Fix the cause (env, Secret key, command, memory limit)', 'Apply the fix and watch kubectl rollout status'],
        ['kubectl get pods لملاحظة الحالة وعدد مرات إعادة التشغيل', 'kubectl describe pod لقراءة الحالة الأخيرة والأحداث', 'kubectl logs --previous لقراءة مخرجات التعطل', 'أصلح السبب (متغير بيئة أو مفتاح Secret أو أمر أو حد ذاكرة)', 'طبّق الإصلاح وراقب kubectl rollout status']),
      why: t('Observe, inspect events, read the crash logs, fix, then verify.', 'لاحظ ثم افحص الأحداث ثم اقرأ سجلات التعطل ثم أصلح ثم تحقّق.') },
    { type: 'mcq', q: t('What replaced PodSecurityPolicy (removed in v1.25)?', 'ما الذي حلّ محل PodSecurityPolicy (المُزالة في v1.25)؟'),
      options: t(['Pod Security Admission with the Pod Security Standards', 'NetworkPolicy', 'RBAC ClusterRoles', 'ResourceQuota'],
        ['Pod Security Admission مع معايير أمان الـ Pod', 'NetworkPolicy', 'أدوار ClusterRoles في RBAC', 'ResourceQuota']), answer: 0,
      why: t('Pod Security Admission enforces privileged, baseline and restricted profiles per namespace.', 'تفرض Pod Security Admission ملفات privileged وbaseline وrestricted لكل namespace.') },
    { type: 'tf', q: t('kubectl debug can attach an ephemeral container to a running pod whose image has no shell.', 'يستطيع kubectl debug إضافة حاوية مؤقتة إلى pod عامل لا تحتوي صورته على صدفة.'), answer: true,
      why: t('Ephemeral containers bring their own tools, and --target shares the process namespace of the app container.', 'تجلب الحاويات المؤقتة أدواتها الخاصة، والخيار --target يشارك فضاء العمليات مع حاوية التطبيق.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone: deploy the full darb platform on a kind cluster, managed by GitOps. Package it as a Helm chart (darb-api Deployment, darb-db StatefulSet with a PVC, Services, Ingress or Gateway + HTTPRoute, ConfigMap and Secret, HPA, PDB), secure it (dedicated ServiceAccount with a least-privilege Role, default-deny NetworkPolicy plus allow rules, restricted Pod Security on the namespace) and let Argo CD sync it from Git. Add Prometheus monitoring and write a runbook for the three classic pod failures.',
      'المشروع الختامي: انشر منصة darb كاملة على عنقود kind تُدار بـ GitOps. حزّمها كمخطط Helm (‏Deployment للواجهة darb-api، وStatefulSet لقاعدة darb-db مع PVC، والـ Services، وIngress أو Gateway مع HTTPRoute، وConfigMap وSecret، وHPA، وPDB)، وأمّنها (ServiceAccount مخصص مع Role بأقل الصلاحيات، وNetworkPolicy بمنع افتراضي مع قواعد سماح، ومعيار restricted لأمان الـ Pod على الـ namespace)، ودع Argo CD يزامنها من Git. أضف مراقبة Prometheus واكتب دليل تشغيل (runbook) لأعطال الـ pods الثلاثة الكلاسيكية.'),
    checklist: t(['helm lint passes; the chart renders Deployment, StatefulSet+PVC, Services, Ingress/Gateway, ConfigMap, Secret, HPA and PDB', 'An Argo CD Application with automated sync, prune and selfHeal deploys the chart from Git', 'darb-api runs as a dedicated ServiceAccount; kubectl auth can-i proves it cannot read Secrets cluster-wide', 'Namespace enforces restricted Pod Security and all pods pass (non-root, no privilege escalation, drop ALL)', 'NetworkPolicies allow only ingress → api and api → db (verified with a test pod, using a CNI that enforces them)', 'Prometheus scrapes darb-api via a ServiceMonitor and a Grafana dashboard shows request rate', 'RUNBOOK.md covers CrashLoopBackOff, ImagePullBackOff and Pending with the exact commands'],
      ['ينجح helm lint ويولّد المخطط Deployment وStatefulSet+PVC والـ Services وIngress/Gateway وConfigMap وSecret وHPA وPDB', 'ينشر Application في Argo CD مع مزامنة تلقائية وprune وselfHeal المخططَ من Git', 'تعمل darb-api بحساب ServiceAccount مخصص، ويُثبت kubectl auth can-i أنها لا تستطيع قراءة الـ Secrets على مستوى العنقود', 'يفرض الـ namespace معيار restricted وتجتازه كل الـ pods (بلا root وبلا تصعيد صلاحيات ومع drop ALL)', 'تسمح الـ NetworkPolicies فقط بمسار ingress ← api ومسار api ← db (مع التحقق بـ pod اختبار وCNI يفرضها)', 'يجمع Prometheus مقاييس darb-api عبر ServiceMonitor وتُظهر لوحة Grafana معدل الطلبات', 'يغطي RUNBOOK.md حالات CrashLoopBackOff وImagePullBackOff وPending بالأوامر الدقيقة']),
    xp: 100,
  },
};

const withVideos = (u) => ({ ...u, videos: VIDEOS5[u.id] || [] });

export const KUBERNETES = {
  id: 'kubernetes',
  title: t('Kubernetes', 'Kubernetes'),
  subtitle: t('From your first pod to secure, GitOps-managed production clusters', 'من أول pod إلى عناقيد إنتاج آمنة تُدار بأسلوب GitOps'),
  levels: LEVELS,
  units: [ku1, ku2, ku3, ku4, ku5, ku6, ku7, ku8].map(withVideos),
};

export default KUBERNETES;
