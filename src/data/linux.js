// SkillForge — Linux & RHCSA learning path (beginner → pro)
// Target: Red Hat Enterprise Linux 9/10 system administration at RHCSA (EX200) level.
// Rocky Linux and AlmaLinux are free RHEL-compatible rebuilds you can practise on.
// Commands, paths and flags stay in English in both languages.
import { VIDEOS5 } from './videos5.js';

const t = (en, ar) => ({ en, ar });
const RH = (slug, label) => ({ label: `Red Hat Docs (RHEL 9) — ${label}`, url: `https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/${slug}/index` });
const MAN = (sec, name) => ({ label: `man7.org — ${name}(${sec})`, url: `https://man7.org/linux/man-pages/man${sec}/${name}.${sec}.html` });
const BASH = { label: 'GNU Bash Reference Manual', url: 'https://www.gnu.org/software/bash/manual/bash.html' };
const EX200 = { label: 'Red Hat — EX200 RHCSA exam', url: 'https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam' };

const LEVELS = [
  { id: 'beginner', title: t('Beginner', 'مبتدئ') },
  { id: 'intermediate', title: t('Intermediate', 'متوسط') },
  { id: 'advanced', title: t('Advanced', 'متقدم') },
  { id: 'pro', title: t('Pro', 'محترف') },
];

/* ============================== lx1 ============================== */
const lx1 = {
  id: 'lx1', level: 'beginner', icon: 'Terminal',
  title: t('Linux Basics & the Shell', 'أساسيات لينكس والصدفة (Shell)'),
  desc: t('Kernel vs distribution, the Red Hat family (Fedora, CentOS Stream, RHEL, Rocky, AlmaLinux), the terminal and bash prompt, the filesystem hierarchy, paths and navigation, getting help, and working fast with Tab completion and history.',
    'الفرق بين النواة والتوزيعة، وعائلة Red Hat (Fedora و CentOS Stream و RHEL و Rocky و AlmaLinux)، والطرفية ومحث bash، وهيكل نظام الملفات، والمسارات والتنقل، والحصول على المساعدة، والعمل بسرعة بإكمال Tab والسجل (history).'),
  lessons: [
    {
      id: 'lx1-1', minutes: 6, title: t('Kernel, distributions and the Red Hat family', 'النواة والتوزيعات وعائلة Red Hat'),
      points: {
        en: [
          'Linux is strictly the kernel: the core program that manages the CPU, memory, devices and processes, and that every other program talks to through system calls.',
          'A distribution (distro) bundles the kernel with the GNU tools, a package manager, an installer, default configuration and support — e.g. RHEL, Fedora, Debian, Ubuntu.',
          'The Red Hat family flows like this: Fedora (fast-moving, newest features) → CentOS Stream (the development branch just ahead of the next RHEL minor release) → RHEL (stable, supported for about 10 years).',
          'Rocky Linux and AlmaLinux are free community rebuilds that aim to be compatible with RHEL; skills, commands and file paths you learn on them transfer to RHEL.',
          'Red Hat also offers a free no-cost RHEL subscription for individual developers, so you can practise on the real product.',
          'RHCSA (exam EX200) proves you can administer RHEL by hand: users, storage, services, networking, SELinux and containers — the exact path of this course.',
        ],
        ar: [
          'لينكس بالمعنى الدقيق هو النواة (kernel): البرنامج الأساسي الذي يدير المعالج والذاكرة والأجهزة والعمليات، وتتحدث معه كل البرامج الأخرى عبر استدعاءات النظام (system calls).',
          'التوزيعة (distro) تجمع النواة مع أدوات GNU ومدير حزم ومثبّت وإعدادات افتراضية ودعم فني — مثل RHEL و Fedora و Debian و Ubuntu.',
          'تتدفق عائلة Red Hat هكذا: Fedora (سريعة التطور وفيها أحدث الميزات) ← CentOS Stream (فرع التطوير الذي يسبق إصدار RHEL الفرعي التالي) ← RHEL (مستقرة ومدعومة نحو 10 سنوات).',
          'Rocky Linux و AlmaLinux إعادة بناء مجتمعية مجانية تهدف إلى التوافق مع RHEL؛ فالمهارات والأوامر ومسارات الملفات التي تتعلمها عليهما تنتقل إلى RHEL.',
          'تقدّم Red Hat أيضًا اشتراك RHEL مجانيًا للمطورين الأفراد، فتستطيع التدرّب على المنتج الحقيقي.',
          'شهادة RHCSA (اختبار EX200) تثبت قدرتك على إدارة RHEL يدويًا: المستخدمون والتخزين والخدمات والشبكات و SELinux والحاويات — وهو بالضبط مسار هذه الدورة.',
        ],
      },
      example: t('A bank in Baghdad runs its payment servers on RHEL for long-term support, while its developers test new tools on Fedora laptops and practise for RHCSA on a Rocky Linux VM.',
        'يشغّل مصرف في بغداد خوادم الدفع على RHEL للدعم الطويل، بينما يجرّب مطوروه الأدوات الجديدة على حواسيب Fedora ويتدربون لـ RHCSA على جهاز افتراضي Rocky Linux.'),
      code: { lang: 'bash', src: `# Which distribution and kernel am I running?
cat /etc/os-release      # NAME, VERSION_ID, ID_LIKE ...
cat /etc/redhat-release  # e.g. "Red Hat Enterprise Linux release 9.x (Plow)"
uname -r                 # kernel release, e.g. 5.14.0-...el9.x86_64
hostnamectl              # hostname, OS, kernel and architecture in one view` },
      sources: [EX200, { label: 'Rocky Linux — Documentation', url: 'https://docs.rockylinux.org/' }],
    },
    {
      id: 'lx1-2', minutes: 6, title: t('The terminal, bash and the prompt', 'الطرفية و bash والمحث'),
      points: {
        en: [
          'The terminal is the window; the shell is the program inside it that reads your commands. RHEL\'s default login shell is bash (the Bourne-Again SHell).',
          'The default RHEL prompt [student@server1 ~]$ shows user, short hostname and current directory; it ends in $ for a normal user and # for root.',
          'A command line is: command, then options (short -l, combined -la, or long --all), then arguments such as file names: ls -l /etc.',
          'Linux is case-sensitive: ls, LS and Ls are different, and so are file.txt and File.txt.',
          'You reach a shell locally (a virtual console with Ctrl+Alt+F2…, or a terminal app) or remotely with ssh user@host — the normal way to manage servers.',
          'Separate commands on one line with ; (always run the next) or && (run the next only if the previous succeeded).',
        ],
        ar: [
          'الطرفية (terminal) هي النافذة، والصدفة (shell) هي البرنامج داخلها الذي يقرأ أوامرك. صدفة الدخول الافتراضية في RHEL هي bash.',
          'المحث الافتراضي في RHEL مثل [student@server1 ~]$ يعرض المستخدم واسم الجهاز المختصر والمجلد الحالي، وينتهي بـ $ للمستخدم العادي و # للمستخدم root.',
          'سطر الأمر يتكون من: الأمر، ثم الخيارات (قصيرة -l أو مجمّعة -la أو طويلة --all)، ثم الوسائط مثل أسماء الملفات: ls -l /etc.',
          'لينكس حساس لحالة الأحرف: ls و LS و Ls أوامر مختلفة، وكذلك file.txt و File.txt.',
          'تصل إلى الصدفة محليًا (طرفية افتراضية بـ Ctrl+Alt+F2… أو تطبيق طرفية) أو عن بُعد بـ ssh user@host — وهي الطريقة المعتادة لإدارة الخوادم.',
          'افصل الأوامر في سطر واحد بـ ; (نفّذ التالي دائمًا) أو && (نفّذ التالي فقط إن نجح السابق).',
        ],
      },
      code: { lang: 'bash', src: `[student@server1 ~]$ whoami
student
[student@server1 ~]$ ls -la /etc/hostname      # command  options  argument
-rw-r--r--. 1 root root 8 Jan 10 09:00 /etc/hostname
[student@server1 ~]$ date ; uptime             # run both
[student@server1 ~]$ mkdir demo && cd demo     # cd only if mkdir worked
[student@server1 demo]$ echo $SHELL
/bin/bash` },
      sources: [BASH, MAN(1, 'bash')],
    },
    {
      id: 'lx1-3', minutes: 7, title: t('The filesystem hierarchy', 'هيكل نظام الملفات'),
      points: {
        en: [
          'Everything hangs from one root directory /; extra disks are mounted into this tree (there are no drive letters like C:).',
          '/etc holds system configuration (text files such as /etc/ssh/sshd_config); /var holds variable data such as logs in /var/log, mail, caches and databases.',
          '/home/<user> holds users\' personal files; /root is the root user\'s home; /tmp is world-writable temporary space.',
          '/usr holds installed software: /usr/bin commands, /usr/sbin admin commands, /usr/lib libraries, /usr/share docs and data; on RHEL /bin and /sbin are symlinks into /usr.',
          '/boot holds the kernel and the GRUB2 boot loader files; /dev holds device files (e.g. /dev/sda, /dev/nvme0n1, /dev/vda); /proc and /sys are virtual views of the kernel.',
          '/run holds runtime data that is cleared at every boot; /opt is for third-party add-on software; /srv for data served by the system.',
        ],
        ar: [
          'كل شيء يتفرع من مجلد جذر واحد هو /؛ وتُركَّب الأقراص الإضافية داخل هذه الشجرة (لا توجد أحرف أقراص مثل C:).',
          'المجلد /etc يحوي إعدادات النظام (ملفات نصية مثل /etc/ssh/sshd_config)، والمجلد /var يحوي البيانات المتغيرة مثل السجلات في /var/log والبريد والذاكرة المؤقتة وقواعد البيانات.',
          'المجلد /home/<user> يحوي ملفات المستخدمين الشخصية، و /root هو مجلد المستخدم root، و /tmp مساحة مؤقتة يكتب فيها الجميع.',
          'المجلد /usr يحوي البرامج المثبّتة: /usr/bin للأوامر و /usr/sbin لأوامر الإدارة و /usr/lib للمكتبات و /usr/share للتوثيق والبيانات؛ وفي RHEL يكون /bin و /sbin روابط رمزية إلى /usr.',
          'المجلد /boot يحوي النواة وملفات محمّل الإقلاع GRUB2، و /dev يحوي ملفات الأجهزة (مثل /dev/sda و /dev/nvme0n1 و /dev/vda)، و /proc و /sys نوافذ افتراضية على النواة.',
          'المجلد /run يحوي بيانات التشغيل التي تُمسح عند كل إقلاع، و /opt للبرامج الإضافية من أطراف ثالثة، و /srv للبيانات التي يقدّمها النظام.',
        ],
      },
      example: t('A web server\'s config lives in /etc/httpd/, its logs in /var/log/httpd/, its program in /usr/sbin/httpd and its pages often in /var/www/html/.',
        'إعدادات خادم الويب في /etc/httpd/ وسجلاته في /var/log/httpd/ وبرنامجه في /usr/sbin/httpd وصفحاته غالبًا في /var/www/html/.'),
      code: { lang: 'bash', src: `ls /                 # bin boot dev etc home lib ... usr var
ls -ld /bin          # lrwxrwxrwx. ... /bin -> usr/bin
ls /var/log          # messages, secure, dnf.log ...
cat /proc/cpuinfo | head -5
man hier             # the official description of the layout` },
      sources: [MAN(7, 'hier'), MAN(7, 'file-hierarchy')],
    },
    {
      id: 'lx1-4', minutes: 7, title: t('Paths and navigation: pwd, cd, ls', 'المسارات والتنقل: pwd و cd و ls'),
      points: {
        en: [
          'pwd prints the current working directory; cd changes it; ls lists a directory\'s contents.',
          'An absolute path starts at / and works from anywhere: /var/log/messages. A relative path starts from where you are: if you are in /var, log/messages points to the same file.',
          'Special names: . is the current directory, .. the parent, ~ your home; cd with no argument goes home and cd - returns to the previous directory.',
          'Useful ls options: -l long format (permissions, owner, size, date), -a show hidden "dot" files, -h human sizes, -t sort by time, -R recursive, -d the directory itself.',
          'Files whose names start with a dot (.bashrc, .ssh) are hidden from plain ls; they are not secret, just not shown by default.',
          'Quote or escape names with spaces: cd "My Files" or cd My\\ Files — the shell otherwise splits them into two arguments.',
        ],
        ar: [
          'الأمر pwd يطبع مجلد العمل الحالي، و cd يغيّره، و ls يعرض محتويات مجلد.',
          'المسار المطلق يبدأ من / ويعمل من أي مكان: /var/log/messages. والمسار النسبي يبدأ من مكانك الحالي: إن كنت في /var فإن log/messages يشير إلى الملف نفسه.',
          'أسماء خاصة: . هو المجلد الحالي، و .. المجلد الأب، و ~ مجلدك الرئيسي؛ و cd بلا وسيط يعيدك إلى البيت، و cd - يعيدك إلى المجلد السابق.',
          'خيارات مفيدة للأمر ls: -l تنسيق طويل (الصلاحيات والمالك والحجم والتاريخ)، -a لإظهار الملفات المخفية التي تبدأ بنقطة، -h أحجام مقروءة، -t ترتيب حسب الوقت، -R تكراري، -d المجلد نفسه.',
          'الملفات التي تبدأ أسماؤها بنقطة (.bashrc و .ssh) مخفية عن ls العادي؛ وهي ليست سرية بل لا تُعرض افتراضيًا فقط.',
          'ضع الأسماء التي فيها مسافات بين علامتي تنصيص أو اهرب المسافة: cd "My Files" أو cd My\\ Files — وإلا فستقسمها الصدفة إلى وسيطين.',
        ],
      },
      code: { lang: 'bash', src: `[student@server1 ~]$ pwd
/home/student
[student@server1 ~]$ cd /var/log        # absolute
[student@server1 log]$ cd ../spool       # relative: now /var/spool
[student@server1 spool]$ cd -            # back to /var/log
/var/log
[student@server1 log]$ ls -lht | head -3 # newest files first, human sizes
[student@server1 log]$ cd                # home again
[student@server1 ~]$ ls -a               # . .. .bash_profile .bashrc ...` },
      sources: [MAN(1, 'ls'), MAN(1, 'pwd')],
    },
    {
      id: 'lx1-5', minutes: 6, title: t('Getting help: man, --help, info', 'الحصول على المساعدة: man و --help و info'),
      points: {
        en: [
          'man <command> opens the manual page; inside it use Space/b to page, /word to search, n for the next match and q to quit.',
          'Man pages are grouped into sections: 1 user commands, 5 file formats (man 5 passwd), 8 admin commands; use the number when a name exists in several sections.',
          'man -k keyword (same as apropos) searches page names and descriptions; if it finds nothing, the index may need rebuilding with sudo mandb.',
          'Most commands print a short summary with --help; info <command> opens longer GNU documentation; extra docs live in /usr/share/doc.',
          'The RHCSA exam has no internet access, so practise finding answers in man pages: the EXAMPLES section near the end is often the fastest route.',
        ],
        ar: [
          'الأمر man <command> يفتح صفحة الدليل؛ وداخلها استخدم Space/b للتنقل بين الصفحات، و /word للبحث، و n للنتيجة التالية، و q للخروج.',
          'صفحات الدليل مقسّمة إلى أقسام: 1 أوامر المستخدم، و 5 صيغ الملفات (man 5 passwd)، و 8 أوامر الإدارة؛ واذكر الرقم عندما يوجد الاسم في أكثر من قسم.',
          'الأمر man -k keyword (مثل apropos) يبحث في أسماء الصفحات وأوصافها؛ وإن لم يجد شيئًا فقد يحتاج الفهرس إلى إعادة بناء بـ sudo mandb.',
          'معظم الأوامر تطبع ملخصًا قصيرًا مع --help، و info <command> يفتح توثيق GNU الأطول، ويوجد توثيق إضافي في /usr/share/doc.',
          'لا يوجد إنترنت في اختبار RHCSA، فتدرّب على إيجاد الإجابات في صفحات الدليل: قسم EXAMPLES قرب النهاية غالبًا أسرع طريق.',
        ],
      },
      code: { lang: 'bash', src: `man ls                 # manual for ls
man 5 passwd           # the /etc/passwd FILE format, not the passwd command
man -k partition       # which tools deal with partitions?
apropos "logical volume"
useradd --help | less  # quick option summary
ls /usr/share/doc | head` },
      sources: [MAN(1, 'man'), MAN(7, 'man-pages')],
    },
    {
      id: 'lx1-6', minutes: 5, title: t('Tab completion, history and shortcuts', 'إكمال Tab والسجل والاختصارات'),
      points: {
        en: [
          'Press Tab to complete a command, path or (with bash-completion) even options and unit names; press Tab twice to list all possibilities.',
          'history lists earlier commands; !! repeats the last one (sudo !! reruns it as root), !42 runs number 42 and !sys runs the latest command starting with "sys".',
          'Ctrl+R searches history backwards as you type; press Ctrl+R again for older matches and Enter to run.',
          'Editing keys: Ctrl+A start of line, Ctrl+E end, Ctrl+U delete to start, Ctrl+W delete previous word, Ctrl+L clear screen, Ctrl+C cancel the running command.',
          'History is saved to ~/.bash_history when the shell exits; Esc then . (or Alt+.) inserts the last argument of the previous command.',
        ],
        ar: [
          'اضغط Tab لإكمال أمر أو مسار أو حتى الخيارات وأسماء الوحدات (مع bash-completion)، واضغط Tab مرتين لعرض كل الاحتمالات.',
          'الأمر history يعرض الأوامر السابقة؛ و !! يكرر آخر أمر (و sudo !! يعيده بصلاحيات root)، و !42 ينفّذ الأمر رقم 42، و !sys ينفّذ آخر أمر يبدأ بـ "sys".',
          'الاختصار Ctrl+R يبحث في السجل إلى الخلف أثناء الكتابة؛ اضغط Ctrl+R مجددًا لنتائج أقدم ثم Enter للتنفيذ.',
          'مفاتيح التحرير: Ctrl+A بداية السطر، و Ctrl+E نهايته، و Ctrl+U حذف حتى البداية، و Ctrl+W حذف الكلمة السابقة، و Ctrl+L مسح الشاشة، و Ctrl+C إلغاء الأمر الجاري.',
          'يُحفظ السجل في ~/.bash_history عند خروج الصدفة؛ و Esc ثم . (أو Alt+.) يُدرج آخر وسيط من الأمر السابق.',
        ],
      },
      code: { lang: 'bash', src: `systemctl sta<Tab><Tab>     # start  status  ...
ls /etc/sysco<Tab>           # -> /etc/sysconfig/
history | tail -5
  101  vim /etc/hosts
  102  systemctl restart sshd
!102                          # run line 102 again
dnf install httpd             # "Permission denied"? then:
sudo !!                       # sudo dnf install httpd` },
      sources: [{ label: 'GNU Bash Manual — Using History Interactively', url: 'https://www.gnu.org/software/bash/manual/html_node/Using-History-Interactively.html' }, BASH],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Where does Linux keep system-wide configuration files such as sshd_config?', 'أين يحفظ لينكس ملفات الإعداد العامة للنظام مثل sshd_config؟'),
      options: ['/var', '/usr/bin', '/etc', '/home'], answer: 2,
      why: t('/etc holds configuration; /var holds changing data like logs; /usr/bin holds programs.', 'المجلد /etc للإعدادات، و /var للبيانات المتغيرة مثل السجلات، و /usr/bin للبرامج.') },
    { type: 'tf', q: t('Strictly speaking, "Linux" is the kernel, and RHEL is a distribution built around it.', 'بالمعنى الدقيق، "لينكس" هو النواة، و RHEL توزيعة مبنية حولها.'), answer: true,
      why: t('A distribution adds tools, a package manager, installer and support to the Linux kernel.', 'تضيف التوزيعة الأدوات ومدير الحزم والمثبّت والدعم إلى نواة لينكس.') },
    { type: 'fill', q: t('You are in /var/log. Complete the command to move to /var.', 'أنت في /var/log. أكمل الأمر للانتقال إلى /var.'),
      template: 'cd ___', options: ['..', '.', '~', '/'], answer: 0,
      why: t('.. is the parent directory; . is the current one, ~ is home and / is the root.', 'الرمز .. هو المجلد الأب، و . المجلد الحالي، و ~ البيت، و / الجذر.') },
    { type: 'order', q: t('Order the Red Hat family from most upstream (newest features) to the stable enterprise release.', 'رتّب عائلة Red Hat من الأكثر تقدّمًا (أحدث الميزات) إلى الإصدار المؤسسي المستقر.'),
      items: ['Fedora', 'CentOS Stream', 'RHEL'],
      why: t('Fedora feeds CentOS Stream, which is the development branch of the next RHEL minor release.', 'تغذّي Fedora فرع CentOS Stream، وهو فرع التطوير لإصدار RHEL الفرعي التالي.') },
    { type: 'bug', q: t('You are in /home/student and want to list /var/log. Which line is wrong?', 'أنت في /home/student وتريد عرض محتويات /var/log. أي سطر خاطئ؟'),
      lines: ['pwd            # /home/student', 'cd var/log', 'ls -l', 'cd -'], answer: 1,
      why: t('var/log is relative, so it means /home/student/var/log. Use the absolute path cd /var/log.', 'المسار var/log نسبي فيعني /home/student/var/log. استخدم المسار المطلق cd /var/log.') },
    { type: 'mcq', q: t('You need the format of the /etc/passwd FILE, not the passwd command. What do you run?', 'تحتاج صيغة الملف /etc/passwd لا الأمر passwd. ماذا تنفّذ؟'),
      options: ['man passwd', 'man 5 passwd', 'passwd --help', 'info 8 passwd'], answer: 1,
      why: t('Section 5 holds file formats; plain man passwd opens section 1 (the command).', 'القسم 5 لصيغ الملفات، أما man passwd وحده فيفتح القسم 1 (الأمر).') },
    { type: 'mcq', q: t('Which prompt tells you that you are working as root?', 'أي محث يدل على أنك تعمل كمستخدم root؟'),
      options: ['[root@server1 ~]#', '[student@server1 ~]$', '[student@server1 /root]$', 'root>'], answer: 0,
      why: t('Bash shows # for root and $ for normal users; the directory shown does not decide it.', 'يعرض bash الرمز # للمستخدم root و $ للمستخدمين العاديين، والمجلد المعروض لا يحدد ذلك.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Install Rocky Linux or AlmaLinux (or a free RHEL developer subscription) in a VM. Write a one-page "map" of the machine: distro and kernel version, the purpose of 8 top-level directories with one real file from each, and a list of 10 commands you used with what they did. Find three answers using only man pages (no internet).',
      'ثبّت Rocky Linux أو AlmaLinux (أو اشتراك RHEL المجاني للمطورين) على جهاز افتراضي. اكتب "خريطة" للجهاز من صفحة واحدة: إصدار التوزيعة والنواة، ووظيفة 8 مجلدات رئيسية مع ملف حقيقي من كل منها، وقائمة بعشرة أوامر استخدمتها وما فعلته. أوجد ثلاث إجابات باستخدام صفحات الدليل فقط (دون إنترنت).'),
    checklist: t(['VM boots and you can log in on the console and over ssh', 'Distro version comes from /etc/os-release and kernel from uname -r', '8 directories explained, each with a real example file', 'You navigated with both absolute and relative paths', 'Three answers found with man, man -k or --help only', 'You used Tab completion, history and Ctrl+R'],
      ['الجهاز الافتراضي يُقلع وتستطيع الدخول من الطرفية وعبر ssh', 'إصدار التوزيعة من /etc/os-release والنواة من uname -r', 'شُرحت 8 مجلدات مع ملف مثال حقيقي لكل منها', 'تنقلت بمسارات مطلقة ونسبية', 'وُجدت ثلاث إجابات باستخدام man أو man -k أو --help فقط', 'استخدمت إكمال Tab والسجل و Ctrl+R']),
    xp: 50,
  },
};

/* ============================== lx2 ============================== */
const lx2 = {
  id: 'lx2', level: 'beginner', icon: 'FolderTree',
  title: t('Files & Text', 'الملفات والنصوص'),
  desc: t('Create, copy, move and delete files, globbing, hard vs symbolic links, redirection and pipes, text tools, find/locate and grep with regular expressions, editing in vim, and tar archives with gzip, bzip2 and xz.',
    'إنشاء الملفات ونسخها ونقلها وحذفها، وأنماط المطابقة (globbing)، والروابط الصلبة مقابل الرمزية، وإعادة التوجيه والأنابيب، وأدوات النصوص، و find/locate و grep مع التعابير النمطية، والتحرير في vim، وأرشيفات tar مع gzip و bzip2 و xz.'),
  lessons: [
    {
      id: 'lx2-1', minutes: 7, title: t('Managing files and globbing', 'إدارة الملفات وأنماط المطابقة'),
      points: {
        en: [
          'mkdir dir creates a directory; mkdir -p a/b/c creates missing parents too; touch file creates an empty file or updates its timestamp.',
          'cp src dst copies a file; cp -r copies a directory tree; cp -a also keeps permissions, owners and timestamps (use it for backups).',
          'mv renames or moves; rm deletes files, rm -r deletes directories recursively and rmdir removes only empty directories — there is no recycle bin, so add -i when unsure.',
          'Globbing is done by the shell before the command runs: * matches any characters, ? exactly one character, [0-9] or [abc] one character from a set.',
          'A pattern that matches nothing is passed literally, so ls *.bak may answer "No such file"; globs also skip hidden dot files unless the pattern starts with a dot.',
          'Brace expansion generates words even if no files exist: mkdir -p project/{src,docs,tests} and touch log{1..3}.txt.',
        ],
        ar: [
          'الأمر mkdir dir ينشئ مجلدًا، و mkdir -p a/b/c ينشئ المجلدات الأب الناقصة أيضًا، و touch file ينشئ ملفًا فارغًا أو يحدّث طابعه الزمني.',
          'الأمر cp src dst ينسخ ملفًا، و cp -r ينسخ شجرة مجلد، و cp -a يحافظ أيضًا على الصلاحيات والمالكين والأوقات (استخدمه للنسخ الاحتياطي).',
          'الأمر mv يعيد التسمية أو ينقل، و rm يحذف الملفات، و rm -r يحذف المجلدات تكراريًا، و rmdir يحذف المجلدات الفارغة فقط — لا توجد سلة محذوفات، فأضف -i عند الشك.',
          'المطابقة (globbing) تقوم بها الصدفة قبل تشغيل الأمر: * تطابق أي أحرف، و ? حرفًا واحدًا بالضبط، و [0-9] أو [abc] حرفًا واحدًا من مجموعة.',
          'النمط الذي لا يطابق شيئًا يُمرَّر حرفيًا، فقد يرد ls *.bak بـ "No such file"؛ ولا تطابق الأنماط الملفات المخفية إلا إذا بدأ النمط بنقطة.',
          'توسيع الأقواس {} يولّد كلمات حتى لو لم توجد ملفات: mkdir -p project/{src,docs,tests} و touch log{1..3}.txt.',
        ],
      },
      code: { lang: 'bash', src: `mkdir -p ~/project/{src,docs,tests}
touch ~/project/src/file{1..3}.txt file10.txt
ls ~/project/src/file?.txt        # file1 file2 file3 (not file10)
ls ~/project/src/file[0-9]*.txt   # also file10.txt
cp -a ~/project ~/project.bak     # copy with permissions & times
mv ~/project/docs ~/project/manual
rm -ri ~/project.bak              # ask before each delete` },
      sources: [MAN(7, 'glob'), MAN(1, 'cp')],
    },
    {
      id: 'lx2-2', minutes: 6, title: t('Hard links and symbolic links', 'الروابط الصلبة والروابط الرمزية'),
      points: {
        en: [
          'A file\'s data and metadata live in an inode; a file name is just a directory entry pointing to an inode (see the number with ls -i).',
          'A hard link (ln target linkname) is a second name for the same inode: the link count in ls -l goes up, and the data survives until the last name is removed.',
          'Hard links cannot point to directories and cannot cross file systems, because inode numbers are only unique inside one file system.',
          'A symbolic (soft) link (ln -s target linkname) is a small file that stores a path; it can point to directories and other file systems, and ls -l shows it as l ... name -> target.',
          'If the target of a symlink is deleted or moved, the link is "dangling" and fails with No such file or directory; a relative symlink target is resolved from the link\'s own directory.',
        ],
        ar: [
          'تعيش بيانات الملف وبياناته الوصفية في عقدة inode، واسم الملف مجرد مدخل في المجلد يشير إلى inode (اعرض الرقم بـ ls -i).',
          'الرابط الصلب (ln target linkname) اسم ثانٍ للعقدة نفسها: يزداد عدد الروابط في ls -l، وتبقى البيانات حتى يُحذف آخر اسم.',
          'لا يمكن أن يشير الرابط الصلب إلى مجلد ولا أن يعبر أنظمة الملفات، لأن أرقام inode فريدة داخل نظام ملفات واحد فقط.',
          'الرابط الرمزي (ln -s target linkname) ملف صغير يخزّن مسارًا؛ ويمكن أن يشير إلى مجلدات وأنظمة ملفات أخرى، ويعرضه ls -l هكذا: l ... name -> target.',
          'إن حُذف هدف الرابط الرمزي أو نُقل يصبح الرابط "معلّقًا" ويفشل بـ No such file or directory، والهدف النسبي يُحسب من مجلد الرابط نفسه.',
        ],
      },
      code: { lang: 'bash', src: `echo hi > notes.txt
ln notes.txt notes-hard        # hard link
ln -s notes.txt notes-soft     # symbolic link
ls -li notes*
# 1310727 -rw-r--r--. 2 student student 3 ... notes-hard
# 1310728 lrwxrwxrwx. 1 student student 9 ... notes-soft -> notes.txt
# 1310727 -rw-r--r--. 2 student student 3 ... notes.txt
rm notes.txt
cat notes-hard   # hi   (data still there)
cat notes-soft   # cat: notes-soft: No such file or directory` },
      sources: [MAN(1, 'ln'), MAN(7, 'inode')],
    },
    {
      id: 'lx2-3', minutes: 8, title: t('Redirection, pipes and text tools', 'إعادة التوجيه والأنابيب وأدوات النصوص'),
      points: {
        en: [
          'Every process has three streams: 0 stdin, 1 stdout, 2 stderr. > file redirects stdout (overwriting), >> appends, 2> redirects errors, &> or > file 2>&1 sends both.',
          'Order matters: cmd > out.txt 2>&1 sends both to the file, but cmd 2>&1 > out.txt still prints errors on the screen. 2>/dev/null throws errors away.',
          'A pipe | connects one command\'s stdout to the next command\'s stdin: ps aux | grep sshd. tee file both shows the output and saves it.',
          'View text with less (search with /, quit with q), head -n 5 and tail -n 5; tail -f follows a growing log live.',
          'wc -l counts lines; sort sorts (-n numeric, -r reverse, -u unique); uniq -c counts adjacent duplicates, so sort first; cut -d: -f1 extracts a field.',
        ],
        ar: [
          'لكل عملية ثلاثة مجاري: 0 للإدخال stdin و 1 للإخراج stdout و 2 للأخطاء stderr. و > file يوجّه الإخراج (مع الاستبدال)، و >> يُلحق، و 2> يوجّه الأخطاء، و &> أو > file 2>&1 يوجّه الاثنين.',
          'الترتيب مهم: cmd > out.txt 2>&1 يرسل الاثنين إلى الملف، أما cmd 2>&1 > out.txt فيُبقي الأخطاء على الشاشة. و 2>/dev/null يتخلص من الأخطاء.',
          'الأنبوب | يصل إخراج أمر بإدخال الأمر التالي: ps aux | grep sshd. والأمر tee file يعرض الإخراج ويحفظه معًا.',
          'اعرض النصوص بـ less (ابحث بـ / واخرج بـ q) و head -n 5 و tail -n 5؛ و tail -f يتابع سجلًا يكبر مباشرة.',
          'الأمر wc -l يعدّ الأسطر، و sort يرتّب (-n رقمي و -r عكسي و -u بلا تكرار)، و uniq -c يعدّ التكرارات المتجاورة لذا رتّب أولًا، و cut -d: -f1 يستخرج حقلًا.',
        ],
      },
      example: t('cut -d: -f7 /etc/passwd | sort | uniq -c shows how many accounts use each login shell.',
        'الأمر cut -d: -f7 /etc/passwd | sort | uniq -c يعرض عدد الحسابات التي تستخدم كل صدفة دخول.'),
      code: { lang: 'bash', src: `ls /etc /nonexist > out.txt 2> err.txt   # split output and errors
find / -name "*.repo" 2>/dev/null         # hide "Permission denied"
dnf list installed &> packages.txt        # both streams to one file
echo "line" >> notes.txt                  # append

cut -d: -f1 /etc/passwd | sort | head -5  # first 5 user names
cut -d: -f7 /etc/passwd | sort | uniq -c  # count login shells
tail -f /var/log/messages                 # Ctrl+C to stop
df -h | tee disk-report.txt` },
      sources: [{ label: 'GNU Bash Manual — Redirections', url: 'https://www.gnu.org/software/bash/manual/html_node/Redirections.html' }, MAN(1, 'sort')],
    },
    {
      id: 'lx2-4', minutes: 8, title: t('Searching: find, locate and grep', 'البحث: find و locate و grep'),
      points: {
        en: [
          'find PATH TESTS ACTION searches live: find /etc -name "*.conf", -iname ignores case, -type f/d, -user alice, -size +10M, -mmin -30, -perm -4000 (SUID files).',
          'find can act on matches: -exec cp {} /backup/ \\; runs once per file; quote patterns like "*.conf" so the shell does not expand them first.',
          'locate (package mlocate/plocate) searches a prebuilt database, so it is fast but may be stale; run sudo updatedb to refresh it.',
          'grep pattern file prints matching lines: -i ignore case, -v invert, -n line numbers, -c count, -r recursive, -l only file names, -E extended regex.',
          'Regex basics: ^ start of line, $ end, . any one character, * zero or more of the previous item, [abc] a set; with -E also +, ?, | and (…).',
          'grep -v \'^#\' file | grep -v \'^$\' shows a config file without comments and blank lines; grep -E \'^(root|student):\' /etc/passwd finds two users.',
        ],
        ar: [
          'الأمر find PATH TESTS ACTION يبحث مباشرة: find /etc -name "*.conf"، و -iname يتجاهل حالة الأحرف، و -type f/d، و -user alice، و -size +10M، و -mmin -30، و -perm -4000 (ملفات SUID).',
          'يستطيع find تنفيذ إجراء على النتائج: -exec cp {} /backup/ \\; ينفَّذ مرة لكل ملف؛ وضع الأنماط مثل "*.conf" بين علامتي تنصيص كي لا توسّعها الصدفة أولًا.',
          'الأمر locate (الحزمة mlocate/plocate) يبحث في قاعدة بيانات مبنية مسبقًا، فهو سريع لكن قد يكون قديمًا؛ نفّذ sudo updatedb لتحديثها.',
          'الأمر grep pattern file يطبع الأسطر المطابقة: -i تجاهل حالة الأحرف، و -v العكس، و -n أرقام الأسطر، و -c العدد، و -r تكراري، و -l أسماء الملفات فقط، و -E التعابير الموسّعة.',
          'أساسيات التعابير النمطية: ^ بداية السطر، و $ نهايته، و . أي حرف واحد، و * صفر أو أكثر من العنصر السابق، و [abc] مجموعة؛ ومع -E أيضًا + و ? و | و (…).',
          'الأمر grep -v \'^#\' file | grep -v \'^$\' يعرض ملف إعداد بلا تعليقات ولا أسطر فارغة، و grep -E \'^(root|student):\' /etc/passwd يجد مستخدمين اثنين.',
        ],
      },
      code: { lang: 'bash', src: `find /etc -name "*.repo" -type f
find /home -user alice -exec cp -a {} /root/alice-files/ \\;
find / -type f -size +100M 2>/dev/null
find /usr/bin -perm -4000            # SUID programs

sudo updatedb && locate sshd_config

grep -n PermitRootLogin /etc/ssh/sshd_config
grep -ri "error" /var/log/ 2>/dev/null | head
grep -v '^#' /etc/fstab | grep -v '^$'
grep -E '^(root|student):' /etc/passwd > /root/users.txt` },
      sources: [MAN(1, 'find'), MAN(1, 'grep')],
    },
    {
      id: 'lx2-5', minutes: 7, title: t('Editing files with vim', 'تحرير الملفات بـ vim'),
      points: {
        en: [
          'vim (or vi) is available on every RHEL server; learn it, because it is often the only editor on a minimal install and on the exam.',
          'vim is modal: it opens in Normal mode for commands; press i (insert before cursor), a (append) or o (new line below) to enter Insert mode, and Esc to return.',
          'Save and quit from Normal mode: :w write, :q quit, :wq or :x save and quit, :q! quit without saving.',
          'Fast edits in Normal mode: dd delete line, yy copy line, p paste, u undo, Ctrl+R redo, x delete character, gg top, G bottom, :set nu line numbers.',
          'Search with /word then n; replace in the whole file with :%s/old/new/g; run vimtutor for a 30-minute hands-on course.',
        ],
        ar: [
          'المحرر vim (أو vi) موجود على كل خادم RHEL؛ تعلّمه لأنه غالبًا المحرر الوحيد في التثبيت المصغّر وفي الاختبار.',
          'المحرر vim متعدد الأوضاع: يفتح في وضع Normal للأوامر، واضغط i (إدراج قبل المؤشر) أو a (إلحاق) أو o (سطر جديد تحته) للدخول إلى وضع Insert، و Esc للعودة.',
          'الحفظ والخروج من وضع Normal: :w للكتابة، و :q للخروج، و :wq أو :x للحفظ والخروج، و :q! للخروج دون حفظ.',
          'تعديلات سريعة في وضع Normal: dd حذف سطر، و yy نسخ سطر، و p لصق، و u تراجع، و Ctrl+R إعادة، و x حذف حرف، و gg الأعلى، و G الأسفل، و :set nu أرقام الأسطر.',
          'ابحث بـ /word ثم n، واستبدل في الملف كله بـ :%s/old/new/g، ونفّذ vimtutor لدورة عملية مدتها 30 دقيقة.',
        ],
      },
      code: { lang: 'text', src: `vim /etc/hosts        open the file (Normal mode)
o                     open a new line below, Insert mode
192.168.1.20 web1     type the text
Esc                   back to Normal mode
/web1                 search; n = next match
:%s/web1/web01/g      replace everywhere
:wq                   save and quit
:q!                   (or) quit and discard changes` },
      sources: [{ label: 'vimhelp.org — Vim help files', url: 'https://vimhelp.org/' }],
    },
    {
      id: 'lx2-6', minutes: 7, title: t('Archives and compression: tar, gzip, bzip2, xz', 'الأرشفة والضغط: tar و gzip و bzip2 و xz'),
      points: {
        en: [
          'tar bundles many files into one archive: -c create, -x extract, -t list, -f file name (put -f last, right before the archive name), -v verbose.',
          'Add a compressor: -z gzip (.tar.gz/.tgz, fast), -j bzip2 (.tar.bz2), -J xz (.tar.xz, smallest, slowest).',
          'Extract into another directory with -C: tar -xzf backup.tar.gz -C /restore; modern GNU tar also detects the compression automatically when extracting.',
          'tar removes the leading / from absolute paths and stores etc/... so extraction cannot overwrite system files by accident; run it as root to keep ownership.',
          'gzip file, bzip2 file and xz file compress a single file in place (file.gz …); gunzip, bunzip2 and unxz reverse it.',
        ],
        ar: [
          'يجمع tar ملفات كثيرة في أرشيف واحد: -c إنشاء، و -x استخراج، و -t عرض المحتوى، و -f اسم الملف (ضع -f أخيرًا قبل اسم الأرشيف مباشرة)، و -v تفصيلي.',
          'أضف ضاغطًا: -z لـ gzip (.tar.gz/.tgz وهو سريع)، و -j لـ bzip2 (.tar.bz2)، و -J لـ xz (.tar.xz وهو الأصغر والأبطأ).',
          'استخرج إلى مجلد آخر بـ -C: tar -xzf backup.tar.gz -C /restore؛ ويكتشف GNU tar الحديث نوع الضغط تلقائيًا عند الاستخراج.',
          'يحذف tar الشرطة / البادئة من المسارات المطلقة ويخزّن etc/... كي لا يكتب الاستخراج فوق ملفات النظام بالخطأ؛ ونفّذه كـ root للحفاظ على الملكية.',
          'الأوامر gzip file و bzip2 file و xz file تضغط ملفًا واحدًا في مكانه (file.gz …)، و gunzip و bunzip2 و unxz تعكس ذلك.',
        ],
      },
      code: { lang: 'bash', src: `tar -czvf /root/etc-backup.tar.gz /etc     # gzip
tar -cjf  /root/logs.tar.bz2 /var/log      # bzip2
tar -cJf  /root/home.tar.xz /home          # xz
tar -tzf  /root/etc-backup.tar.gz | head   # list: etc/ etc/hosts ...
mkdir -p /restore
tar -xzf  /root/etc-backup.tar.gz -C /restore
ls /restore/etc | head` },
      sources: [{ label: 'GNU tar manual', url: 'https://www.gnu.org/software/tar/manual/tar.html' }],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which command sends BOTH normal output and errors of cmd into log.txt?', 'أي أمر يرسل الإخراج العادي والأخطاء معًا من cmd إلى log.txt؟'),
      options: ['cmd 2>&1 > log.txt', 'cmd > log.txt 2>&1', 'cmd 2> log.txt', 'cmd | log.txt'], answer: 1,
      why: t('Redirections apply left to right: first stdout goes to the file, then stderr is pointed at stdout. The other order leaves stderr on the screen.', 'تُطبَّق إعادة التوجيه من اليسار إلى اليمين: يذهب stdout إلى الملف أولًا ثم يوجَّه stderr إلى stdout. والترتيب الآخر يترك الأخطاء على الشاشة.') },
    { type: 'tf', q: t('A hard link can point to a file on a different file system.', 'يمكن للرابط الصلب أن يشير إلى ملف في نظام ملفات آخر.'), answer: false,
      why: t('Hard links share an inode, and inode numbers are only unique inside one file system. Use ln -s across file systems.', 'الروابط الصلبة تتشارك عقدة inode، وأرقامها فريدة داخل نظام ملفات واحد فقط. استخدم ln -s عبر أنظمة الملفات.') },
    { type: 'fill', q: t('Create a symbolic link /root/hosts-link pointing to /etc/hosts.', 'أنشئ رابطًا رمزيًا /root/hosts-link يشير إلى /etc/hosts.'),
      template: 'ln ___ /etc/hosts /root/hosts-link', options: ['-s', '-h', '-f', '-l'], answer: 0,
      why: t('ln -s TARGET LINKNAME creates a symbolic link; without -s, ln creates a hard link.', 'الأمر ln -s TARGET LINKNAME ينشئ رابطًا رمزيًا، وبدون -s ينشئ رابطًا صلبًا.') },
    { type: 'order', q: t('Order the steps to change a word in /etc/motd with vim and save.', 'رتّب خطوات تغيير كلمة في /etc/motd باستخدام vim والحفظ.'),
      items: t(['vim /etc/motd', 'Press i to enter Insert mode', 'Edit the text', 'Press Esc to return to Normal mode', 'Type :wq and press Enter'],
        ['vim /etc/motd', 'اضغط i للدخول إلى وضع Insert', 'عدّل النص', 'اضغط Esc للعودة إلى وضع Normal', 'اكتب :wq واضغط Enter']),
      why: t('Ex commands like :wq only work from Normal mode, so you must leave Insert mode with Esc first.', 'أوامر مثل :wq تعمل من وضع Normal فقط، لذا يجب الخروج من وضع Insert بـ Esc أولًا.') },
    { type: 'bug', q: t('This should collect the lines containing "error" AND the lines containing "fail" (any case) from /var/log/messages into /root/errors.txt, then count them. Which line is wrong?', 'المطلوب جمع الأسطر التي فيها "error" والأسطر التي فيها "fail" (بأي حالة أحرف) من /var/log/messages في /root/errors.txt ثم عدّها. أي سطر خاطئ؟'),
      lines: ['grep -i error /var/log/messages > /root/errors.txt', 'grep -i fail /var/log/messages > /root/errors.txt', 'wc -l /root/errors.txt'], answer: 1,
      why: t('> overwrites the file, destroying the error lines. To add more lines use >> (append).', 'الرمز > يستبدل محتوى الملف فيمحو أسطر الأخطاء. لإضافة أسطر استخدم >> (الإلحاق).') },
    { type: 'mcq', q: t('Files file1.txt, file2.txt and file10.txt exist. What does ls file?.txt list?', 'توجد الملفات file1.txt و file2.txt و file10.txt. ماذا يعرض ls file?.txt؟'),
      options: ['All three files', 'Only file10.txt', 'Nothing — an error', 'file1.txt and file2.txt'], answer: 3,
      why: t('? matches exactly one character, so file10.txt (two characters) does not match.', 'الرمز ? يطابق حرفًا واحدًا بالضبط، لذا لا يطابق file10.txt (حرفان).') },
    { type: 'mcq', q: t('Which command creates an xz-compressed archive of /etc?', 'أي أمر ينشئ أرشيفًا مضغوطًا بـ xz للمجلد /etc؟'),
      options: ['tar -czf etc.tar.xz /etc', 'tar -xJf etc.tar.xz /etc', 'tar -cJf etc.tar.xz /etc', 'tar -cjf etc.tar.xz /etc'], answer: 2,
      why: t('-c creates, -J selects xz and -f names the file. -z is gzip, -j is bzip2 and -x extracts.', 'الخيار -c ينشئ، و -J يختار xz، و -f يحدد اسم الملف. أما -z فلـ gzip و -j لـ bzip2 و -x للاستخراج.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Build a "file toolkit" lab on your VM: create /root/lab with a nested tree using brace expansion; make a hard link and a symlink and prove the difference after deleting the original; find every file in /usr/share/doc bigger than 1 MB and copy them to /root/lab/big with find -exec; save all lines of /etc/passwd whose shell is /bin/bash into /root/lab/bash-users.txt; and archive /root/lab as tar.gz and tar.xz, then compare sizes and extract one into /tmp/restore.',
      'ابنِ مختبر "أدوات الملفات" على جهازك الافتراضي: أنشئ /root/lab بشجرة متداخلة باستخدام توسيع الأقواس؛ واصنع رابطًا صلبًا ورابطًا رمزيًا وأثبت الفرق بعد حذف الأصل؛ وابحث عن كل ملف في /usr/share/doc أكبر من 1 MB وانسخه إلى /root/lab/big بـ find -exec؛ واحفظ كل أسطر /etc/passwd التي صدفتها /bin/bash في /root/lab/bash-users.txt؛ ثم أرشف /root/lab بصيغتي tar.gz و tar.xz وقارن الحجمين واستخرج أحدهما في /tmp/restore.'),
    checklist: t(['Directory tree created in one mkdir -p command with braces', 'ls -li output shows the shared inode of the hard link', 'The symlink is shown dangling after the original is removed', 'find uses -size and -exec correctly, errors sent to /dev/null', 'bash-users.txt contains only /bin/bash users (checked with wc -l)', 'Both archives list correctly with tar -t and one restores with -C'],
      ['أُنشئت شجرة المجلدات بأمر mkdir -p واحد مع الأقواس', 'يُظهر ls -li العقدة المشتركة للرابط الصلب', 'يظهر الرابط الرمزي معلّقًا بعد حذف الأصل', 'يستخدم find الخيارين -size و -exec بشكل صحيح مع توجيه الأخطاء إلى /dev/null', 'يحوي bash-users.txt مستخدمي /bin/bash فقط (تحقق بـ wc -l)', 'يُعرض الأرشيفان بشكل صحيح بـ tar -t ويُستعاد أحدهما بـ -C']),
    xp: 50,
  },
};

/* ============================== lx3 ============================== */
const lx3 = {
  id: 'lx3', level: 'intermediate', icon: 'Users',
  title: t('Users, Groups & Permissions', 'المستخدمون والمجموعات والصلاحيات'),
  desc: t('The account files, creating and changing users and groups, password ageing, sudo and the wheel group, rwx and octal permissions, ownership, umask, SUID/SGID/sticky bits and ACLs with default ACLs.',
    'ملفات الحسابات، وإنشاء المستخدمين والمجموعات وتعديلهم، وتقادم كلمات المرور، و sudo ومجموعة wheel، والصلاحيات rwx والثمانية، والملكية، و umask، وبتات SUID/SGID/sticky، وقوائم ACL مع القوائم الافتراضية.'),
  lessons: [
    {
      id: 'lx3-1', minutes: 7, title: t('Users, groups and the account files', 'المستخدمون والمجموعات وملفات الحسابات'),
      points: {
        en: [
          'Every process runs as a user identified by a number (UID); root is UID 0 and can do anything. System/service accounts use low UIDs and normal users start at 1000 on RHEL.',
          '/etc/passwd has one line per user with 7 colon-separated fields: name:x:UID:GID:comment:home:shell; the x means the password hash is in /etc/shadow.',
          '/etc/shadow (readable only by root) stores the password hash and ageing data: last change, minimum and maximum days, warning, inactivity and expiry.',
          '/etc/group lists groups as name:x:GID:members. Each user has one primary group (the GID in passwd; RHEL creates a private group with the same name) plus optional supplementary groups.',
          'id alice shows UID, primary group and all groups; whoami shows the current user; getent passwd alice reads the account even if it comes from a directory service such as IdM/LDAP.',
        ],
        ar: [
          'تعمل كل عملية باسم مستخدم يُعرَّف برقم (UID)؛ و root هو UID 0 ويستطيع فعل أي شيء. تستخدم حسابات النظام والخدمات أرقامًا منخفضة ويبدأ المستخدمون العاديون من 1000 في RHEL.',
          'الملف /etc/passwd فيه سطر لكل مستخدم بسبعة حقول تفصلها النقطتان: name:x:UID:GID:comment:home:shell؛ و x تعني أن تجزئة كلمة المرور موجودة في /etc/shadow.',
          'الملف /etc/shadow (يقرؤه root فقط) يخزّن تجزئة كلمة المرور وبيانات التقادم: آخر تغيير، والحد الأدنى والأقصى للأيام، والتحذير، وعدم النشاط، وانتهاء الصلاحية.',
          'الملف /etc/group يسرد المجموعات بالشكل name:x:GID:members. لكل مستخدم مجموعة أساسية واحدة (الرقم GID في passwd؛ وينشئ RHEL مجموعة خاصة بالاسم نفسه) إضافة إلى مجموعات تكميلية اختيارية.',
          'الأمر id alice يعرض UID والمجموعة الأساسية وكل المجموعات، و whoami يعرض المستخدم الحالي، و getent passwd alice يقرأ الحساب حتى لو جاء من خدمة دليل مثل IdM/LDAP.',
        ],
      },
      code: { lang: 'bash', src: `grep student /etc/passwd
student:x:1000:1000:Student User:/home/student:/bin/bash
#  name  pw UID  GID  comment      home          shell

sudo grep student /etc/shadow    # student:$6$...:19800:0:99999:7:::
grep wheel /etc/group            # wheel:x:10:student
id student
uid=1000(student) gid=1000(student) groups=1000(student),10(wheel)` },
      sources: [MAN(5, 'passwd'), MAN(5, 'shadow')],
    },
    {
      id: 'lx3-2', minutes: 8, title: t('Managing accounts and password ageing', 'إدارة الحسابات وتقادم كلمات المرور'),
      points: {
        en: [
          'useradd alice creates a user with a home directory copied from /etc/skel; useful options: -u UID, -g primary group, -G supplementary groups, -s shell, -c comment.',
          'usermod changes an existing user: usermod -aG wheel alice ADDS a group (without -a, -G replaces all supplementary groups), -L/-U lock/unlock, -s /sbin/nologin blocks interactive login.',
          'userdel -r alice removes the user and the home directory and mail spool; groupadd -g 3000 devs, groupmod and groupdel manage groups.',
          'passwd alice sets a password interactively; echo \'Secret123\' | passwd --stdin alice is a non-interactive option available on RHEL.',
          'chage manages ageing: -M max days, -m min days, -W warning days, -E expiry date (YYYY-MM-DD), -d 0 forces a change at next login, -l lists the settings.',
          'Defaults for new accounts (UID ranges, PASS_MAX_DAYS …) live in /etc/login.defs; changes there affect only users created afterwards.',
        ],
        ar: [
          'الأمر useradd alice ينشئ مستخدمًا مع مجلد رئيسي منسوخ من /etc/skel؛ وخيارات مفيدة: -u للرقم UID، و -g للمجموعة الأساسية، و -G للمجموعات التكميلية، و -s للصدفة، و -c للتعليق.',
          'الأمر usermod يغيّر مستخدمًا موجودًا: usermod -aG wheel alice يُضيف مجموعة (وبدون -a يستبدل -G كل المجموعات التكميلية)، و -L/-U للقفل وفكه، و -s /sbin/nologin يمنع الدخول التفاعلي.',
          'الأمر userdel -r alice يحذف المستخدم مع مجلده الرئيسي وصندوق بريده، و groupadd -g 3000 devs و groupmod و groupdel لإدارة المجموعات.',
          'الأمر passwd alice يضبط كلمة المرور تفاعليًا، و echo \'Secret123\' | passwd --stdin alice خيار غير تفاعلي متاح في RHEL.',
          'الأمر chage يدير التقادم: -M أقصى عدد أيام، و -m أدنى عدد، و -W أيام التحذير، و -E تاريخ انتهاء الحساب (YYYY-MM-DD)، و -d 0 يفرض التغيير عند الدخول التالي، و -l يعرض الإعدادات.',
          'افتراضات الحسابات الجديدة (نطاقات UID و PASS_MAX_DAYS …) موجودة في /etc/login.defs، وتغييرها يؤثر فقط على المستخدمين الذين يُنشؤون بعد ذلك.',
        ],
      },
      example: t('Exam-style task: "Create user sara with UID 2001, member of group sysadmins, password redhat, who must change it at first login and whose password expires every 90 days."',
        'مهمة بأسلوب الاختبار: "أنشئ المستخدم sara برقم UID 2001 وعضوًا في المجموعة sysadmins وكلمة مرور redhat، ويجب أن يغيّرها عند أول دخول، وتنتهي كلمة مروره كل 90 يومًا."'),
      code: { lang: 'bash', src: `groupadd -g 3000 sysadmins
useradd -u 2001 -G sysadmins -c "Sara Ali" sara
echo 'redhat' | passwd --stdin sara
chage -d 0 -M 90 sara        # change at first login, max 90 days
chage -l sara
usermod -aG wheel sara       # ADD wheel, keep sysadmins
useradd -s /sbin/nologin backupsvc   # account that cannot log in
id sara` },
      sources: [MAN(8, 'useradd'), MAN(1, 'chage')],
    },
    {
      id: 'lx3-3', minutes: 6, title: t('Becoming root: su, sudo and wheel', 'الحصول على صلاحيات root: su و sudo و wheel'),
      points: {
        en: [
          'su - opens a full login shell as root (it asks for root\'s password); su - alice switches to alice. The dash loads the target user\'s environment.',
          'sudo cmd runs one command as root and asks for YOUR password; every use is logged (journalctl, /var/log/secure), which is why admins prefer it to sharing root\'s password.',
          'On RHEL, members of the wheel group may run any command via sudo, thanks to the line %wheel ALL=(ALL) ALL in /etc/sudoers.',
          'Always edit sudo rules with visudo (or visudo -f /etc/sudoers.d/name): it checks the syntax before saving, so a typo cannot lock everyone out.',
          'Drop-in files in /etc/sudoers.d/ keep custom rules separate, e.g. %devs ALL=(ALL) NOPASSWD: /usr/bin/systemctl restart httpd; sudo -l lists what you may run.',
        ],
        ar: [
          'الأمر su - يفتح صدفة دخول كاملة كـ root (ويطلب كلمة مرور root)، و su - alice يبدّل إلى alice. والشرطة تحمّل بيئة المستخدم الهدف.',
          'الأمر sudo cmd ينفّذ أمرًا واحدًا كـ root ويطلب كلمة مرورك أنت؛ ويُسجَّل كل استخدام (journalctl و /var/log/secure)، ولهذا يفضّله المسؤولون على مشاركة كلمة مرور root.',
          'في RHEL يستطيع أعضاء مجموعة wheel تنفيذ أي أمر عبر sudo بفضل السطر %wheel ALL=(ALL) ALL في /etc/sudoers.',
          'حرّر قواعد sudo دائمًا بـ visudo (أو visudo -f /etc/sudoers.d/name): فهو يفحص الصياغة قبل الحفظ، فلا يمكن لخطأ كتابي أن يقفل الجميع خارج النظام.',
          'الملفات الإضافية في /etc/sudoers.d/ تُبقي القواعد المخصصة منفصلة، مثل %devs ALL=(ALL) NOPASSWD: /usr/bin/systemctl restart httpd؛ و sudo -l يعرض ما يُسمح لك بتنفيذه.',
        ],
      },
      code: { lang: 'bash', src: `usermod -aG wheel alice            # alice may now use sudo
grep '^%wheel' /etc/sudoers
%wheel  ALL=(ALL)       ALL

visudo -f /etc/sudoers.d/devs      # safe edit, syntax-checked
%devs  ALL=(ALL)  NOPASSWD: /usr/bin/systemctl restart httpd

su - alice
sudo -l                            # what may alice run?
sudo dnf install -y vim-enhanced` },
      sources: [RH('configuring_basic_system_settings', 'Configuring basic system settings (sudo access)')],
    },
    {
      id: 'lx3-4', minutes: 8, title: t('Permissions, octal notation and ownership', 'الصلاحيات والترميز الثماني والملكية'),
      points: {
        en: [
          'ls -l shows the type and three permission triplets for user (owner), group and others, e.g. -rwxr-x--- means owner rwx, group r-x, others nothing.',
          'On files r = read, w = change content, x = run. On directories r = list names, w = create/delete/rename entries, x = enter (cd) and reach files inside.',
          'Octal: r=4, w=2, x=1 added per triplet: 755 = rwxr-xr-x, 644 = rw-r--r--, 750 = rwxr-x---, 600 = rw-------.',
          'chmod in symbolic form changes only what you name: chmod u+x,g-w,o= file; chmod -R applies recursively; chmod 640 file sets all bits at once.',
          'chown alice:devs file changes owner and group (chown -R for trees); chgrp devs file changes only the group. Only root may give a file to another user.',
          'Linux checks the first matching class only: if you are the owner, the owner triplet applies even when the group triplet would allow more.',
        ],
        ar: [
          'يعرض ls -l النوع وثلاث مجموعات صلاحيات للمالك (user) والمجموعة (group) والآخرين (others)، فمثلًا -rwxr-x--- تعني للمالك rwx وللمجموعة r-x ولا شيء للآخرين.',
          'على الملفات: r للقراءة، و w لتغيير المحتوى، و x للتشغيل. وعلى المجلدات: r لعرض الأسماء، و w لإنشاء المداخل وحذفها وإعادة تسميتها، و x للدخول (cd) والوصول إلى الملفات داخله.',
          'الترميز الثماني: r=4 و w=2 و x=1 تُجمع لكل مجموعة: 755 = rwxr-xr-x، و 644 = rw-r--r--، و 750 = rwxr-x---، و 600 = rw-------.',
          'الأمر chmod بالصيغة الرمزية يغيّر ما تذكره فقط: chmod u+x,g-w,o= file، و chmod -R يطبّق تكراريًا، و chmod 640 file يضبط كل البتات دفعة واحدة.',
          'الأمر chown alice:devs file يغيّر المالك والمجموعة (و chown -R للأشجار)، و chgrp devs file يغيّر المجموعة فقط. ولا يستطيع نقل ملكية ملف إلى مستخدم آخر إلا root.',
          'يفحص لينكس أول فئة مطابقة فقط: إن كنت المالك تُطبَّق صلاحيات المالك حتى لو كانت صلاحيات المجموعة تسمح بأكثر.',
        ],
      },
      code: { lang: 'bash', src: `ls -l report.txt
-rw-r-----. 1 alice devs 120 Jan 10 report.txt
#  u  g  o

chmod 640 report.txt        # rw- r-- ---
chmod u+x,g-r,o+r report.txt
stat -c %a report.txt       # 704
chown alice:devs /srv/project
chmod -R 770 /srv/project   # owner + group full, others none
chgrp devs notes.txt` },
      sources: [MAN(1, 'chmod'), MAN(1, 'chown')],
    },
    {
      id: 'lx3-5', minutes: 7, title: t('umask and special permissions', 'قيمة umask والصلاحيات الخاصة'),
      points: {
        en: [
          'New files start from 666 and new directories from 777; the umask removes bits: umask 022 gives 644 files and 755 directories, umask 002 gives 664 and 775, umask 077 gives 600 and 700.',
          'Show or set the umask with umask (e.g. umask 027); make it permanent per user in ~/.bashrc or for everyone in a file under /etc/profile.d/.',
          'SUID (4000, u+s) on a program runs it with the file owner\'s rights — /usr/bin/passwd uses it to update /etc/shadow; ls shows s in the owner x position.',
          'SGID (2000, g+s) on a directory makes new files inherit the directory\'s group — ideal for shared team folders; on a program it runs with the file\'s group.',
          'Sticky bit (1000, o+t) on a directory lets users delete only their own files, as on /tmp (drwxrwxrwt). A capital S or T means the bit is set but x is missing.',
        ],
        ar: [
          'تبدأ الملفات الجديدة من 666 والمجلدات من 777، وقيمة umask تزيل بتات: umask 022 تعطي ملفات 644 ومجلدات 755، و umask 002 تعطي 664 و 775، و umask 077 تعطي 600 و 700.',
          'اعرض umask أو اضبطها بالأمر umask (مثل umask 027)، واجعلها دائمة لمستخدم في ~/.bashrc أو للجميع في ملف داخل /etc/profile.d/.',
          'بت SUID (4000 أو u+s) على برنامج يشغّله بصلاحيات مالك الملف — ويستخدمه /usr/bin/passwd لتحديث /etc/shadow؛ ويعرض ls الحرف s مكان x للمالك.',
          'بت SGID (2000 أو g+s) على مجلد يجعل الملفات الجديدة ترث مجموعة المجلد — وهو مثالي لمجلدات الفرق المشتركة؛ وعلى برنامج يشغّله بمجموعة الملف.',
          'بت sticky (1000 أو o+t) على مجلد يسمح للمستخدمين بحذف ملفاتهم فقط، كما في /tmp (drwxrwxrwt). والحرف الكبير S أو T يعني أن البت مضبوط لكن x غير موجود.',
        ],
      },
      example: t('Shared folder for the finance team: owned by root:finance, mode 2770 — members can work together, new files belong to finance, and outsiders see nothing.',
        'مجلد مشترك لفريق المالية: ملكيته root:finance والوضع 2770 — يعمل الأعضاء معًا، والملفات الجديدة تتبع المجموعة finance، والغرباء لا يرون شيئًا.'),
      code: { lang: 'bash', src: `umask              # 0022
touch a; mkdir b; stat -c '%a %n' a b
644 a
755 b

mkdir /srv/finance
chown root:finance /srv/finance
chmod 2770 /srv/finance        # SGID + rwx for owner and group
ls -ld /srv/finance            # drwxrws---.
ls -ld /tmp                    # drwxrwxrwt.  sticky
ls -l /usr/bin/passwd          # -rwsr-xr-x.  SUID` },
      sources: [MAN(2, 'umask'), { label: 'Arch Wiki — File permissions and attributes', url: 'https://wiki.archlinux.org/title/File_permissions_and_attributes' }],
    },
    {
      id: 'lx3-6', minutes: 7, title: t('Access control lists (ACLs)', 'قوائم التحكم بالوصول (ACL)'),
      points: {
        en: [
          'ACLs give extra users or groups their own permissions on a file without changing its owner or group; XFS and ext4 on RHEL support them by default.',
          'setfacl -m u:alice:rw file adds a rule for alice; setfacl -m g:audit:r file for a group; setfacl -x u:alice file removes one rule and setfacl -b file removes all.',
          'getfacl file prints the ACL; ls -l shows a + after the permission string (-rw-rw----+) when a file has an ACL.',
          'The ACL mask limits what named users and groups can get; chmod on the group bits of a file with an ACL changes the mask, so check getfacl for #effective: entries.',
          'A default ACL on a directory (setfacl -m d:g:devs:rwx dir) is copied to new files and subdirectories created inside it; use -R to also fix existing content.',
        ],
        ar: [
          'تمنح قوائم ACL مستخدمين أو مجموعات إضافية صلاحياتهم الخاصة على ملف دون تغيير مالكه أو مجموعته، و XFS و ext4 في RHEL يدعمانها افتراضيًا.',
          'الأمر setfacl -m u:alice:rw file يضيف قاعدة لـ alice، و setfacl -m g:audit:r file لمجموعة، و setfacl -x u:alice file يحذف قاعدة واحدة، و setfacl -b file يحذف الكل.',
          'الأمر getfacl file يطبع القائمة، و ls -l يعرض الرمز + بعد سلسلة الصلاحيات (-rw-rw----+) عندما يملك الملف قائمة ACL.',
          'قناع ACL (mask) يحدّ مما يحصل عليه المستخدمون والمجموعات المسمّاة؛ و chmod على بتات المجموعة لملف له ACL يغيّر القناع، فراجع getfacl بحثًا عن مداخل #effective:.',
          'القائمة الافتراضية على مجلد (setfacl -m d:g:devs:rwx dir) تُنسخ إلى الملفات والمجلدات الفرعية الجديدة داخله، واستخدم -R لإصلاح المحتوى الموجود أيضًا.',
        ],
      },
      code: { lang: 'bash', src: `setfacl -m u:alice:rw /srv/report.txt
setfacl -m g:audit:r  /srv/report.txt
getfacl /srv/report.txt
# file: srv/report.txt
# owner: root
# group: finance
user::rw-
user:alice:rw-
group::r--
group:audit:r--
mask::rw-
other::---

setfacl -R -m g:devs:rwx /srv/app      # existing files
setfacl -m d:g:devs:rwx /srv/app       # future files (default ACL)
setfacl -x u:alice /srv/report.txt` },
      sources: [MAN(1, 'setfacl'), MAN(5, 'acl')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('What permissions does chmod 750 script.sh give?', 'ما الصلاحيات التي يعطيها chmod 750 script.sh؟'),
      options: ['rwxr-x---', 'rwxrwx---', 'rw-r-x---', 'rwxr--r--'], answer: 0,
      why: t('7 = 4+2+1 (rwx) for the owner, 5 = 4+1 (r-x) for the group, 0 = nothing for others.', '7 = 4+2+1 (rwx) للمالك، و 5 = 4+1 (r-x) للمجموعة، و 0 = لا شيء للآخرين.') },
    { type: 'tf', q: t('usermod -G wheel alice adds wheel and keeps alice\'s other supplementary groups.', 'الأمر usermod -G wheel alice يضيف wheel ويحتفظ بمجموعات alice التكميلية الأخرى.'), answer: false,
      why: t('Without -a, -G replaces the whole supplementary group list. Use usermod -aG wheel alice.', 'بدون -a يستبدل -G قائمة المجموعات التكميلية كلها. استخدم usermod -aG wheel alice.') },
    { type: 'fill', q: t('Force user sara to change her password at the next login.', 'أجبر المستخدمة sara على تغيير كلمة مرورها عند الدخول التالي.'),
      template: 'chage ___ sara', options: ['-d 0', '-M 0', '-E 0', '-W 0'], answer: 0,
      why: t('-d 0 sets the "last changed" date to the epoch, so the password counts as expired. -E sets the ACCOUNT expiry date.', 'الخيار -d 0 يجعل تاريخ آخر تغيير هو البداية فتُعدّ كلمة المرور منتهية. أما -E فيضبط تاريخ انتهاء الحساب نفسه.') },
    { type: 'order', q: t('Order the seven fields of a line in /etc/passwd.', 'رتّب الحقول السبعة لسطر في /etc/passwd.'),
      items: t(['User name', 'x (password placeholder)', 'UID', 'Primary GID', 'Comment (GECOS)', 'Home directory', 'Login shell'],
        ['اسم المستخدم', 'x (مكان كلمة المرور)', 'UID', 'رقم المجموعة الأساسية GID', 'التعليق (GECOS)', 'المجلد الرئيسي', 'صدفة الدخول']),
      why: t('name:x:UID:GID:comment:home:shell, e.g. student:x:1000:1000:Student User:/home/student:/bin/bash.', 'الترتيب name:x:UID:GID:comment:home:shell، مثل student:x:1000:1000:Student User:/home/student:/bin/bash.') },
    { type: 'bug', q: t('Goal: create user tom (UID 1500) with a password and add him to the wheel group. Which line is wrong?', 'الهدف: إنشاء المستخدم tom (UID 1500) بكلمة مرور وإضافته إلى مجموعة wheel. أي سطر خاطئ؟'),
      lines: ['useradd -u 1500 tom', 'echo \'redhat\' | passwd --stdin tom', 'usermod -L wheel tom', 'id tom'], answer: 2,
      why: t('-L locks the account. To add the group use usermod -aG wheel tom.', 'الخيار -L يقفل الحساب. لإضافة المجموعة استخدم usermod -aG wheel tom.') },
    { type: 'mcq', q: t('With umask 027, what mode does a newly created regular file get?', 'مع umask 027، ما وضع الملف العادي الجديد؟'),
      options: ['750', '751', '640', '644'], answer: 2,
      why: t('Files start from 666; removing 027 leaves 640 (rw-r-----). Directories would get 750.', 'تبدأ الملفات من 666، وإزالة 027 تترك 640 (rw-r-----). أما المجلدات فتحصل على 750.') },
    { type: 'mcq', q: t('New files created in /srv/app must automatically give group devs rwx. Which command does that?', 'يجب أن تمنح الملفات الجديدة في /srv/app المجموعة devs صلاحية rwx تلقائيًا. أي أمر يفعل ذلك؟'),
      options: ['setfacl -m g:devs:rwx /srv/app', 'chmod g+s /srv/app', 'setfacl -m d:g:devs:rwx /srv/app', 'chgrp -R devs /srv/app'], answer: 2,
      why: t('The d: prefix sets a default ACL that new files inherit. Without d: only the directory itself gets the rule.', 'البادئة d: تضبط قائمة ACL افتراضية ترثها الملفات الجديدة. وبدونها يحصل المجلد نفسه فقط على القاعدة.') },
    { type: 'tf', q: t('visudo checks the syntax of the sudoers file before saving it.', 'يفحص visudo صياغة ملف sudoers قبل حفظه.'), answer: true,
      why: t('That is why you should never edit /etc/sudoers directly with a plain editor.', 'ولهذا لا ينبغي أبدًا تحرير /etc/sudoers مباشرة بمحرر عادي.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Set up a small company on your VM: groups sysadmins (GID 3000) and finance; users natasha and harry in sysadmins, sarah in finance, and a service user backup with no interactive shell; all passwords "redhat" and must be changed at first login; sysadmins may run any command with sudo via a drop-in file; create /srv/finance owned by root:finance with SGID and no access for others; give harry read-only access to it with an ACL, and make every new file there readable by sysadmins with a default ACL.',
      'جهّز شركة صغيرة على جهازك الافتراضي: المجموعتان sysadmins (GID 3000) و finance؛ والمستخدمان natasha و harry في sysadmins، و sarah في finance، ومستخدم خدمة backup بلا صدفة تفاعلية؛ وكل كلمات المرور "redhat" ويجب تغييرها عند أول دخول؛ ويستطيع sysadmins تنفيذ أي أمر بـ sudo عبر ملف إضافي؛ وأنشئ /srv/finance بملكية root:finance مع SGID وبلا وصول للآخرين؛ وامنح harry قراءة فقط عليه عبر ACL، واجعل كل ملف جديد فيه مقروءًا للمجموعة sysadmins بقائمة ACL افتراضية.'),
    checklist: t(['id shows the right UID/GID and groups for every user', 'chage -l shows each password must be changed', 'backup has /sbin/nologin as its shell', 'sudo rule is in /etc/sudoers.d/ and was edited with visudo', 'ls -ld /srv/finance shows drwxrws---+', 'getfacl shows harry r-x and a default:group:sysadmins entry', 'You tested access by logging in as sarah, harry and natasha'],
      ['يعرض id أرقام UID/GID والمجموعات الصحيحة لكل مستخدم', 'يُظهر chage -l أن كل كلمة مرور يجب تغييرها', 'صدفة backup هي /sbin/nologin', 'قاعدة sudo في /etc/sudoers.d/ وحُرّرت بـ visudo', 'يعرض ls -ld /srv/finance القيمة drwxrws---+', 'يُظهر getfacl للمستخدم harry r-x ومدخل default:group:sysadmins', 'اختبرت الوصول بالدخول كـ sarah و harry و natasha']),
    xp: 50,
  },
};

/* ============================== lx4 ============================== */
const lx4 = {
  id: 'lx4', level: 'intermediate', icon: 'Activity',
  title: t('Processes, Services & Boot', 'العمليات والخدمات والإقلاع'),
  desc: t('Inspect and control processes, signals and job control, nice values, systemd units with systemctl, journalctl and a persistent journal, targets and the boot process, GRUB2, resetting a lost root password and tuned profiles.',
    'فحص العمليات والتحكم بها، والإشارات والتحكم بالمهام، وقيم nice، ووحدات systemd مع systemctl، و journalctl والسجل الدائم، والأهداف (targets) وعملية الإقلاع، و GRUB2، واستعادة كلمة مرور root المفقودة، وملفات tuned.'),
  lessons: [
    {
      id: 'lx4-1', minutes: 6, title: t('Inspecting processes: ps, top, pgrep', 'فحص العمليات: ps و top و pgrep'),
      points: {
        en: [
          'A process is a running program with a PID, an owner, a parent (PPID), a state (R running, S sleeping, D uninterruptible I/O, Z zombie, T stopped) and a nice value.',
          'PID 1 is systemd: it starts every service and adopts orphaned processes; pstree -p shows the parent/child tree.',
          'ps aux (BSD style) or ps -ef (UNIX style) lists all processes; ps -eo pid,user,%cpu,%mem,cmd --sort=-%cpu | head shows the top CPU users.',
          'top is live: P sorts by CPU, M by memory, k kills a PID, r renices, q quits; the header shows load average, tasks and memory.',
          'pgrep -l sshd finds PIDs by name; pgrep -u alice lists alice\'s processes; uptime and the load average show whether the CPUs are overloaded.',
        ],
        ar: [
          'العملية برنامج قيد التشغيل لها رقم PID ومالك وأب (PPID) وحالة (R تعمل، و S نائمة، و D انتظار إدخال/إخراج لا يُقاطع، و Z زومبي، و T متوقفة) وقيمة nice.',
          'العملية رقم 1 هي systemd: تبدأ كل الخدمات وتتبنى العمليات اليتيمة، و pstree -p يعرض شجرة الآباء والأبناء.',
          'الأمر ps aux (أسلوب BSD) أو ps -ef (أسلوب UNIX) يسرد كل العمليات، و ps -eo pid,user,%cpu,%mem,cmd --sort=-%cpu | head يعرض أكثرها استهلاكًا للمعالج.',
          'الأمر top مباشر: P يرتّب حسب المعالج، و M حسب الذاكرة، و k يقتل رقم PID، و r يغيّر nice، و q للخروج؛ ويعرض الرأس متوسط الحمل والمهام والذاكرة.',
          'الأمر pgrep -l sshd يجد أرقام PID بالاسم، و pgrep -u alice يسرد عمليات alice، ويُظهر uptime ومتوسط الحمل إن كانت المعالجات مثقلة.',
        ],
      },
      code: { lang: 'bash', src: `ps aux | head -3
USER   PID %CPU %MEM    VSZ   RSS TTY STAT START TIME COMMAND
root     1  0.0  0.4 172000 13000 ?   Ss   09:00 0:01 /usr/lib/systemd/systemd ...

ps -eo pid,user,%cpu,%mem,cmd --sort=-%cpu | head -5
pgrep -l sshd
pstree -p | head
uptime        # load average: 0.15, 0.10, 0.05  (1, 5, 15 min)
top           # P = CPU, M = memory, q = quit` },
      sources: [MAN(1, 'ps'), MAN(1, 'top')],
    },
    {
      id: 'lx4-2', minutes: 7, title: t('Signals, job control and priorities', 'الإشارات والتحكم بالمهام والأولويات'),
      points: {
        en: [
          'Signals tell a process what to do: 15 SIGTERM asks it to exit cleanly (the default of kill), 9 SIGKILL forces it and cannot be caught, 1 SIGHUP often means "reload config", 19 SIGSTOP pauses.',
          'kill PID sends SIGTERM; kill -9 PID only as a last resort; killall name and pkill pattern signal by name; pkill -u alice ends a user\'s processes. kill -l lists signals.',
          'Job control in one shell: cmd & runs in the background, Ctrl+Z suspends the foreground job, jobs lists jobs, bg %1 resumes job 1 in the background and fg %1 brings it back.',
          'Nice values run from -20 (highest priority) to 19 (lowest), default 0: nice -n 10 cmd starts a command nicer; renice -n 5 -p PID changes a running one.',
          'Only root may lower a nice value (raise priority); a normal user can only make their own processes nicer.',
        ],
        ar: [
          'الإشارات تخبر العملية بما تفعله: 15 SIGTERM تطلب منها الخروج بسلام (افتراضي kill)، و 9 SIGKILL تفرض الإنهاء ولا يمكن التقاطها، و 1 SIGHUP تعني غالبًا "أعد تحميل الإعدادات"، و 19 SIGSTOP توقف مؤقتًا.',
          'الأمر kill PID يرسل SIGTERM، و kill -9 PID كحل أخير فقط، و killall name و pkill pattern يرسلان بالاسم، و pkill -u alice ينهي عمليات مستخدم. و kill -l يسرد الإشارات.',
          'التحكم بالمهام في صدفة واحدة: cmd & يعمل في الخلفية، و Ctrl+Z يعلّق المهمة الأمامية، و jobs يسرد المهام، و bg %1 يستأنف المهمة 1 في الخلفية، و fg %1 يعيدها إلى الواجهة.',
          'قيم nice من -20 (أعلى أولوية) إلى 19 (أدنى)، والافتراضي 0: nice -n 10 cmd يبدأ أمرًا بأولوية أقل، و renice -n 5 -p PID يغيّر عملية جارية.',
          'لا يستطيع إلا root خفض قيمة nice (رفع الأولوية)؛ أما المستخدم العادي فيستطيع فقط جعل عملياته أقل أولوية.',
        ],
      },
      code: { lang: 'bash', src: `sleep 600 &           # [1] 4321
jobs                  # [1]+  Running   sleep 600 &
fg %1                 # bring to foreground, then Ctrl+Z
bg %1                 # continue in background
kill %1               # SIGTERM to job 1

nice -n 10 tar -czf /root/big.tgz /usr/share &
renice -n 15 -p $(pgrep -f "tar -czf")
pkill -u alice        # end all of alice's processes
kill -9 4321          # last resort` },
      sources: [MAN(7, 'signal'), MAN(1, 'nice')],
    },
    {
      id: 'lx4-3', minutes: 8, title: t('systemd services with systemctl', 'خدمات systemd مع systemctl'),
      points: {
        en: [
          'systemd manages units: .service (daemons), .socket, .timer, .mount, .target (groups of units) and more; systemctl list-units --type=service shows the loaded ones.',
          'start/stop/restart change the service NOW; enable/disable decide whether it starts at BOOT. systemctl enable --now httpd does both — the exam checks state after reboot.',
          'systemctl status sshd shows loaded/enabled state, active state, main PID and the latest log lines; is-active and is-enabled give one-word answers for scripts.',
          'reload re-reads configuration without dropping connections (if the service supports it); mask links a unit to /dev/null so nothing can start it until unmask.',
          'Vendor unit files live in /usr/lib/systemd/system/; your overrides go in /etc/systemd/system/ (systemctl edit name creates a drop-in). After editing files run systemctl daemon-reload.',
        ],
        ar: [
          'يدير systemd الوحدات (units): .service (الخدمات) و .socket و .timer و .mount و .target (مجموعات وحدات) وغيرها؛ و systemctl list-units --type=service يعرض المحمّل منها.',
          'الأوامر start/stop/restart تغيّر حالة الخدمة الآن، أما enable/disable فتحدد إن كانت تبدأ عند الإقلاع. و systemctl enable --now httpd يفعل الأمرين — والاختبار يفحص الحالة بعد إعادة التشغيل.',
          'الأمر systemctl status sshd يعرض حالة التحميل والتمكين والنشاط ورقم PID الرئيسي وآخر أسطر السجل، و is-active و is-enabled يعطيان إجابة بكلمة واحدة للسكربتات.',
          'الأمر reload يعيد قراءة الإعدادات دون قطع الاتصالات (إن دعمته الخدمة)، و mask يربط الوحدة بـ /dev/null فلا يستطيع شيء تشغيلها حتى unmask.',
          'ملفات الوحدات من المورّد في /usr/lib/systemd/system/، وتعديلاتك في /etc/systemd/system/ (و systemctl edit name ينشئ ملفًا إضافيًا drop-in). وبعد تعديل الملفات نفّذ systemctl daemon-reload.',
        ],
      },
      code: { lang: 'bash', src: `dnf install -y httpd
systemctl enable --now httpd       # start now + at boot
systemctl status httpd
systemctl is-enabled httpd         # enabled
systemctl restart sshd
systemctl reload httpd
systemctl mask --now cups          # cannot be started at all
systemctl list-units --type=service --state=failed
systemctl cat sshd                 # show the unit file
systemctl edit httpd               # drop-in override, then:
systemctl daemon-reload` },
      sources: [MAN(1, 'systemctl'), MAN(5, 'systemd.unit')],
    },
    {
      id: 'lx4-4', minutes: 7, title: t('Logs: journalctl, rsyslog and a persistent journal', 'السجلات: journalctl و rsyslog والسجل الدائم'),
      points: {
        en: [
          'systemd-journald collects logs from the kernel, services and syslog; journalctl reads them: -u sshd one unit, -p err priority and worse, -b this boot, -f follow, --since "1 hour ago".',
          'On a default RHEL 9 install the journal is kept in /run/log/journal, which is lost at reboot; to keep it, create /var/log/journal or set Storage=persistent in /etc/systemd/journald.conf and restart systemd-journald.',
          'With a persistent journal, journalctl --list-boots and journalctl -b -1 show the previous boot — essential when a server crashed.',
          'rsyslog still writes classic text logs: /var/log/messages (general), /var/log/secure (authentication, sudo), /var/log/cron, /var/log/maillog; logger "text" writes a test entry.',
          'Priorities from most to least severe: emerg, alert, crit, err, warning, notice, info, debug.',
        ],
        ar: [
          'تجمع خدمة systemd-journald السجلات من النواة والخدمات و syslog، ويقرؤها journalctl: -u sshd لوحدة واحدة، و -p err لهذه الأولوية وما هو أسوأ، و -b لهذا الإقلاع، و -f للمتابعة، و --since "1 hour ago".',
          'في تثبيت RHEL 9 الافتراضي يُحفظ السجل في /run/log/journal الذي يضيع عند إعادة التشغيل؛ وللحفاظ عليه أنشئ /var/log/journal أو اضبط Storage=persistent في /etc/systemd/journald.conf وأعد تشغيل systemd-journald.',
          'مع السجل الدائم يعرض journalctl --list-boots و journalctl -b -1 الإقلاع السابق — وهذا ضروري عندما ينهار خادم.',
          'ما زال rsyslog يكتب السجلات النصية التقليدية: /var/log/messages (عام)، و /var/log/secure (المصادقة و sudo)، و /var/log/cron، و /var/log/maillog؛ و logger "text" يكتب مدخلًا تجريبيًا.',
          'الأولويات من الأشد إلى الأخف: emerg و alert و crit و err و warning و notice و info و debug.',
        ],
      },
      code: { lang: 'bash', src: `journalctl -u sshd --since today
journalctl -p err -b
journalctl -f                     # like tail -f

# Make the journal persistent
mkdir -p /var/log/journal
# or in /etc/systemd/journald.conf:  [Journal]  Storage=persistent
systemctl restart systemd-journald
journalctl --list-boots
journalctl -b -1 -p warning       # previous boot

logger "test from student"; tail -1 /var/log/messages` },
      sources: [MAN(1, 'journalctl'), MAN(5, 'journald.conf')],
    },
    {
      id: 'lx4-5', minutes: 8, title: t('Boot process, targets and GRUB2', 'عملية الإقلاع والأهداف و GRUB2'),
      points: {
        en: [
          'Boot order: firmware (BIOS or UEFI) → GRUB2 boot loader → kernel + initramfs → systemd (PID 1) → default.target and all its units.',
          'Targets group units: multi-user.target is a text-mode server, graphical.target adds the desktop, rescue.target is single-user with root login, emergency.target mounts root read-only.',
          'systemctl get-default shows the default target; systemctl set-default multi-user.target changes it persistently; systemctl isolate multi-user.target switches now.',
          'To pick a target for one boot only, press e at the GRUB menu and add systemd.unit=rescue.target to the line starting with linux, then Ctrl+X.',
          'Persistent kernel arguments: grubby --update-kernel=ALL --args="..." (or edit /etc/default/grub then regenerate with grub2-mkconfig); grubby --default-kernel shows the default.',
        ],
        ar: [
          'ترتيب الإقلاع: البرنامج الثابت (BIOS أو UEFI) ← محمّل الإقلاع GRUB2 ← النواة + initramfs ← systemd (العملية 1) ← default.target وكل وحداته.',
          'الأهداف تجمع الوحدات: multi-user.target خادم بوضع نصي، و graphical.target يضيف سطح المكتب، و rescue.target وضع مستخدم واحد بدخول root، و emergency.target يركّب الجذر للقراءة فقط.',
          'الأمر systemctl get-default يعرض الهدف الافتراضي، و systemctl set-default multi-user.target يغيّره بشكل دائم، و systemctl isolate multi-user.target ينتقل إليه الآن.',
          'لاختيار هدف لإقلاع واحد فقط اضغط e في قائمة GRUB وأضف systemd.unit=rescue.target إلى السطر الذي يبدأ بـ linux، ثم Ctrl+X.',
          'وسائط النواة الدائمة: grubby --update-kernel=ALL --args="..." (أو حرّر /etc/default/grub ثم أعد التوليد بـ grub2-mkconfig)، و grubby --default-kernel يعرض النواة الافتراضية.',
        ],
      },
      code: { lang: 'bash', src: `systemctl get-default              # graphical.target
systemctl set-default multi-user.target
systemctl isolate multi-user.target
systemctl list-dependencies multi-user.target | head

grubby --default-kernel
grubby --update-kernel=ALL --args="console=ttyS0"
grubby --info=ALL | grep args

# One-time, at the GRUB menu: press e, append to the "linux" line:
#   systemd.unit=rescue.target      then Ctrl+X` },
      sources: [MAN(7, 'bootup'), RH('managing_monitoring_and_updating_the_kernel', 'Managing, monitoring and updating the kernel')],
    },
    {
      id: 'lx4-6', minutes: 8, title: t('Resetting the root password and tuned profiles', 'استعادة كلمة مرور root وملفات tuned'),
      points: {
        en: [
          'Lost root password (console access needed): reboot, press e at the GRUB entry, add rd.break to the end of the linux line and press Ctrl+X; you get a switch_root shell inside the initramfs.',
          'The real root file system is mounted read-only at /sysroot: run mount -o remount,rw /sysroot, then chroot /sysroot, then passwd root.',
          'Because the new /etc/shadow has no correct SELinux label yet, run touch /.autorelabel before leaving; then type exit twice — the first relabel boot takes a while.',
          'An alternative is init=/bin/bash on the linux line; always follow the procedure in the current RHEL documentation and practise it on your VM before the exam.',
          'tuned applies performance profiles: systemctl enable --now tuned, tuned-adm list, tuned-adm recommend, tuned-adm profile virtual-guest, tuned-adm active to verify.',
        ],
        ar: [
          'كلمة مرور root مفقودة (يلزم وصول إلى الطرفية): أعد التشغيل، واضغط e على مدخل GRUB، وأضف rd.break إلى نهاية سطر linux واضغط Ctrl+X؛ فتحصل على صدفة switch_root داخل initramfs.',
          'نظام الملفات الجذر الحقيقي مركّب للقراءة فقط في /sysroot: نفّذ mount -o remount,rw /sysroot، ثم chroot /sysroot، ثم passwd root.',
          'لأن الملف /etc/shadow الجديد ليس له وسم SELinux صحيح بعد، نفّذ touch /.autorelabel قبل المغادرة، ثم اكتب exit مرتين — ويستغرق إقلاع إعادة الوسم الأول بعض الوقت.',
          'البديل هو init=/bin/bash على سطر linux؛ واتبع دائمًا الإجراء الموجود في توثيق RHEL الحالي وتدرّب عليه في جهازك الافتراضي قبل الاختبار.',
          'تطبّق أداة tuned ملفات أداء: systemctl enable --now tuned، و tuned-adm list، و tuned-adm recommend، و tuned-adm profile virtual-guest، و tuned-adm active للتحقق.',
        ],
      },
      code: { lang: 'bash', src: `# GRUB: e  ->  append "rd.break" to the linux line  ->  Ctrl+X
switch_root:/# mount -o remount,rw /sysroot
switch_root:/# chroot /sysroot
sh-5.1# passwd root
sh-5.1# touch /.autorelabel
sh-5.1# exit
switch_root:/# exit          # system relabels and boots

# tuned
dnf install -y tuned
systemctl enable --now tuned
tuned-adm recommend          # e.g. virtual-guest
tuned-adm profile virtual-guest
tuned-adm active` },
      sources: [RH('configuring_basic_system_settings', 'Configuring basic system settings'), RH('monitoring_and_managing_system_status_and_performance', 'Monitoring and managing system status and performance')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which command starts httpd now AND makes it start at every boot?', 'أي أمر يبدأ httpd الآن ويجعله يبدأ عند كل إقلاع؟'),
      options: ['systemctl start httpd', 'systemctl enable httpd', 'systemctl restart --boot httpd', 'systemctl enable --now httpd'], answer: 3,
      why: t('enable sets boot behaviour and --now also starts it. start alone is lost at reboot; enable alone waits for the next boot.', 'الأمر enable يضبط سلوك الإقلاع و --now يبدؤها أيضًا. أما start وحده فيضيع عند إعادة التشغيل، و enable وحده ينتظر الإقلاع التالي.') },
    { type: 'tf', q: t('kill PID without options sends SIGKILL (9).', 'الأمر kill PID بلا خيارات يرسل SIGKILL (9).'), answer: false,
      why: t('The default is SIGTERM (15), which lets the process clean up. SIGKILL needs kill -9.', 'الافتراضي هو SIGTERM (15) الذي يسمح للعملية بالتنظيف. أما SIGKILL فيحتاج kill -9.') },
    { type: 'fill', q: t('Make the server boot into text mode by default.', 'اجعل الخادم يُقلع في الوضع النصي افتراضيًا.'),
      template: 'systemctl set-default ___', options: ['multi-user.target', 'rescue.target', 'graphical.target', 'text.target'], answer: 0,
      why: t('multi-user.target is the full text-mode system with networking; rescue.target is single-user, and text.target does not exist.', 'الهدف multi-user.target هو النظام النصي الكامل مع الشبكة، و rescue.target وضع مستخدم واحد، و text.target غير موجود.') },
    { type: 'order', q: t('Order the RHEL boot sequence.', 'رتّب تسلسل إقلاع RHEL.'),
      items: t(['Firmware (BIOS/UEFI) runs POST', 'GRUB2 loads the kernel and initramfs', 'The kernel starts and mounts the root file system', 'systemd (PID 1) starts', 'default.target is reached'],
        ['يُجري البرنامج الثابت (BIOS/UEFI) الفحص الذاتي', 'يحمّل GRUB2 النواة و initramfs', 'تبدأ النواة وتركّب نظام الملفات الجذر', 'تبدأ systemd (العملية 1)', 'يُبلَغ الهدف default.target']),
      why: t('Firmware → boot loader → kernel/initramfs → systemd → target units.', 'البرنامج الثابت ← محمّل الإقلاع ← النواة/initramfs ← systemd ← وحدات الهدف.') },
    { type: 'bug', q: t('Root password reset after booting with rd.break. Which step is wrong?', 'استعادة كلمة مرور root بعد الإقلاع بـ rd.break. أي خطوة خاطئة؟'),
      lines: ['mount -o remount,rw /sysroot', 'chroot /sysroot', 'passwd root', 'rm /.autorelabel', 'exit'], answer: 3,
      why: t('You must CREATE the flag with touch /.autorelabel so SELinux relabels /etc/shadow; otherwise logins can fail.', 'يجب إنشاء العلامة بـ touch /.autorelabel كي يعيد SELinux وسم /etc/shadow، وإلا فقد يفشل الدخول.') },
    { type: 'mcq', q: t('What makes the systemd journal survive reboots on RHEL?', 'ما الذي يجعل سجل systemd يبقى بعد إعادة التشغيل في RHEL؟'),
      options: t(['Nothing — it is always persistent', 'Creating /var/log/journal (or Storage=persistent) and restarting systemd-journald', 'Running journalctl --save', 'Enabling rsyslog'],
        ['لا شيء — فهو دائم دائمًا', 'إنشاء /var/log/journal (أو Storage=persistent) وإعادة تشغيل systemd-journald', 'تنفيذ journalctl --save', 'تمكين rsyslog']), answer: 1,
      why: t('By default the journal lives in /run/log/journal (memory-backed). Persistent storage goes to /var/log/journal.', 'افتراضيًا يكون السجل في /run/log/journal (في الذاكرة)، والتخزين الدائم يكون في /var/log/journal.') },
    { type: 'mcq', q: t('A normal user wants a long job to use less CPU priority. Which is valid?', 'يريد مستخدم عادي أن تستخدم مهمة طويلة أولوية معالج أقل. أي أمر صحيح؟'),
      options: ['nice -n 10 ./job.sh', 'nice -n -10 ./job.sh', 'renice -n -5 -p 1', 'kill -STOP 1'], answer: 0,
      why: t('Higher nice = lower priority, and users may only raise their nice value. Negative values need root.', 'قيمة nice الأعلى = أولوية أقل، والمستخدمون يستطيعون رفع قيمة nice فقط. والقيم السالبة تحتاج root.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Service and boot drill on your VM: install httpd and chronyd and enable both at boot; mask a service you do not need; make the journal persistent and show logs from the previous boot; set the default target to multi-user.target; apply the tuned profile recommended for your VM; start three background sleep jobs, renice one and kill them with different signals; finally, practise the rd.break root-password reset twice and confirm SELinux relabelled the system.',
      'تمرين الخدمات والإقلاع على جهازك الافتراضي: ثبّت httpd و chronyd ومكّنهما عند الإقلاع؛ واحجب (mask) خدمة لا تحتاجها؛ واجعل السجل دائمًا واعرض سجلات الإقلاع السابق؛ واضبط الهدف الافتراضي على multi-user.target؛ وطبّق ملف tuned الموصى به لجهازك؛ وشغّل ثلاث مهام sleep في الخلفية وغيّر أولوية إحداها وأنهها بإشارات مختلفة؛ وأخيرًا تدرّب على استعادة كلمة مرور root بـ rd.break مرتين وتأكد من أن SELinux أعاد وسم النظام.'),
    checklist: t(['systemctl is-enabled shows enabled for httpd and chronyd after a reboot', 'The masked unit refuses to start', 'journalctl --list-boots shows more than one boot', 'systemctl get-default prints multi-user.target', 'tuned-adm active shows the recommended profile', 'Root login works with the new password and getenforce still says Enforcing'],
      ['يعرض systemctl is-enabled القيمة enabled لـ httpd و chronyd بعد إعادة التشغيل', 'الوحدة المحجوبة ترفض البدء', 'يعرض journalctl --list-boots أكثر من إقلاع واحد', 'يطبع systemctl get-default القيمة multi-user.target', 'يعرض tuned-adm active الملف الموصى به', 'دخول root يعمل بكلمة المرور الجديدة وما زال getenforce يعرض Enforcing']),
    xp: 50,
  },
};

/* ============================== lx5 ============================== */
const lx5 = {
  id: 'lx5', level: 'advanced', icon: 'Package',
  title: t('Software & Scheduling', 'البرامج والجدولة'),
  desc: t('Install and manage software with dnf, configure repositories with .repo files, query packages with rpm, BaseOS vs AppStream and modules, and schedule work with cron, systemd timers and at.',
    'تثبيت البرامج وإدارتها بـ dnf، وإعداد المستودعات بملفات .repo، والاستعلام عن الحزم بـ rpm، والفرق بين BaseOS و AppStream والوحدات (modules)، وجدولة الأعمال بـ cron ومؤقّتات systemd و at.'),
  lessons: [
    {
      id: 'lx5-1', minutes: 7, title: t('Managing packages with dnf', 'إدارة الحزم بـ dnf'),
      points: {
        en: [
          'RHEL software comes as RPM packages; dnf downloads them from repositories, resolves dependencies and verifies GPG signatures (yum is a compatibility name for dnf).',
          'Everyday commands: dnf search keyword, dnf info pkg, dnf install pkg, dnf remove pkg, dnf update (all or one package), dnf list installed.',
          'dnf provides /usr/sbin/semanage (or dnf provides "*/semanage") tells you which package ships a file — very useful when a command is missing.',
          'Package groups install a whole role: dnf group list, dnf group install "Development Tools"; dnf install ./local.rpm installs a local file with its dependencies.',
          'dnf history lists every transaction with an ID; dnf history info 7 shows details and dnf history undo 7 reverses it.',
        ],
        ar: [
          'تأتي برامج RHEL على شكل حزم RPM؛ ويحمّلها dnf من المستودعات ويحل الاعتماديات ويتحقق من تواقيع GPG (و yum اسم توافقي لـ dnf).',
          'أوامر يومية: dnf search keyword، و dnf info pkg، و dnf install pkg، و dnf remove pkg، و dnf update (للكل أو لحزمة واحدة)، و dnf list installed.',
          'الأمر dnf provides /usr/sbin/semanage (أو dnf provides "*/semanage") يخبرك أي حزمة توفّر ملفًا — مفيد جدًا عندما يكون أمر ما مفقودًا.',
          'مجموعات الحزم تثبّت دورًا كاملًا: dnf group list و dnf group install "Development Tools"؛ و dnf install ./local.rpm يثبّت ملفًا محليًا مع اعتمادياته.',
          'الأمر dnf history يسرد كل عملية مع رقم، و dnf history info 7 يعرض التفاصيل، و dnf history undo 7 يعكسها.',
        ],
      },
      code: { lang: 'bash', src: `dnf search "web server"
dnf info httpd
dnf install -y httpd
dnf provides "*/semanage"     # -> policycoreutils-python-utils
dnf install -y policycoreutils-python-utils
dnf list installed | grep ^http
dnf group list
dnf history
dnf history undo 7` },
      sources: [RH('managing_software_with_the_dnf_tool', 'Managing software with the DNF tool'), { label: 'DNF Command Reference', url: 'https://dnf.readthedocs.io/en/latest/command_ref.html' }],
    },
    {
      id: 'lx5-2', minutes: 7, title: t('Repositories and .repo files', 'المستودعات وملفات .repo'),
      points: {
        en: [
          'Repositories are defined in /etc/yum.repos.d/*.repo files in INI format: a [repo-id] section with name, baseurl (or mirrorlist/metalink), enabled and gpgcheck.',
          'On registered RHEL, subscription-manager manages the Red Hat repos; in the exam and in labs you are often given a URL for BaseOS and AppStream and must write the .repo file yourself.',
          'Keep gpgcheck=1 with a gpgkey= path or URL so packages are verified; gpgcheck=0 is only for trusted internal test repos.',
          'dnf repolist shows enabled repos (dnf repolist all includes disabled); dnf config-manager --add-repo URL (from dnf-plugins-core) writes a .repo file for you.',
          'After changing repos, run dnf clean all and dnf makecache (or just dnf repolist) to confirm the metadata downloads without errors.',
        ],
        ar: [
          'تُعرَّف المستودعات في ملفات /etc/yum.repos.d/*.repo بصيغة INI: قسم [repo-id] فيه name و baseurl (أو mirrorlist/metalink) و enabled و gpgcheck.',
          'في RHEL المسجّل يدير subscription-manager مستودعات Red Hat؛ أما في الاختبار والمختبرات فغالبًا يُعطى لك رابط لـ BaseOS و AppStream وعليك كتابة ملف .repo بنفسك.',
          'أبقِ gpgcheck=1 مع مسار أو رابط gpgkey= كي تُتحقَّق الحزم؛ و gpgcheck=0 فقط لمستودعات اختبار داخلية موثوقة.',
          'الأمر dnf repolist يعرض المستودعات المفعّلة (و dnf repolist all يشمل المعطّلة)، و dnf config-manager --add-repo URL (من dnf-plugins-core) يكتب ملف .repo نيابة عنك.',
          'بعد تغيير المستودعات نفّذ dnf clean all ثم dnf makecache (أو dnf repolist فقط) للتأكد من أن البيانات الوصفية تُحمَّل بلا أخطاء.',
        ],
      },
      code: { lang: 'ini', src: `# /etc/yum.repos.d/local.repo
[BaseOS]
name=Local BaseOS
baseurl=http://repo.example.com/rhel9/BaseOS
enabled=1
gpgcheck=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-redhat-release

[AppStream]
name=Local AppStream
baseurl=http://repo.example.com/rhel9/AppStream
enabled=1
gpgcheck=1
gpgkey=file:///etc/pki/rpm-gpg/RPM-GPG-KEY-redhat-release` },
      sources: [RH('managing_software_with_the_dnf_tool', 'Managing software with the DNF tool'), { label: 'DNF Configuration Reference', url: 'https://dnf.readthedocs.io/en/latest/conf_ref.html' }],
    },
    {
      id: 'lx5-3', minutes: 6, title: t('Querying packages with rpm', 'الاستعلام عن الحزم بـ rpm'),
      points: {
        en: [
          'rpm works on single packages and the local RPM database; dnf uses rpm underneath but adds repositories and dependency solving.',
          'rpm -qa lists all installed packages; rpm -q httpd checks one; rpm -qi shows info; rpm -ql lists its files; rpm -qc its config files; rpm -qd its docs.',
          'rpm -qf /etc/ssh/sshd_config tells you which installed package owns a file.',
          'Add -p to query a package file that is not installed: rpm -qlp ./tool.rpm; rpm -V pkg verifies installed files against the database (changed size, mode, checksum…).',
          'Prefer dnf install ./file.rpm over rpm -ivh, because dnf pulls in missing dependencies from your repos.',
        ],
        ar: [
          'يعمل rpm على حزم مفردة وعلى قاعدة بيانات RPM المحلية، ويستخدم dnf الأداة rpm من الداخل لكنه يضيف المستودعات وحل الاعتماديات.',
          'الأمر rpm -qa يسرد كل الحزم المثبّتة، و rpm -q httpd يفحص حزمة واحدة، و rpm -qi يعرض معلوماتها، و rpm -ql ملفاتها، و rpm -qc ملفات إعدادها، و rpm -qd توثيقها.',
          'الأمر rpm -qf /etc/ssh/sshd_config يخبرك أي حزمة مثبّتة تملك ملفًا.',
          'أضف -p للاستعلام عن ملف حزمة غير مثبّت: rpm -qlp ./tool.rpm؛ و rpm -V pkg يتحقق من الملفات المثبّتة مقابل قاعدة البيانات (تغيّر الحجم أو الوضع أو المجموع الاختباري…).',
          'فضّل dnf install ./file.rpm على rpm -ivh، لأن dnf يجلب الاعتماديات الناقصة من مستودعاتك.',
        ],
      },
      code: { lang: 'bash', src: `rpm -q openssh-server
rpm -qf /etc/ssh/sshd_config     # openssh-server-...
rpm -qc openssh-server           # its config files
rpm -ql httpd | grep bin
rpm -qa | wc -l                  # how many packages?
rpm -qip ./tool-1.0.rpm          # info from a file
rpm -V openssh-server            # what changed since install?` },
      sources: [RH('managing_software_with_the_dnf_tool', 'Managing software with the DNF tool')],
    },
    {
      id: 'lx5-4', minutes: 6, title: t('BaseOS, AppStream, modules and Flatpak', 'BaseOS و AppStream والوحدات و Flatpak'),
      points: {
        en: [
          'RHEL 8 and later split content into two main repositories: BaseOS (the core OS, stable for the whole release) and AppStream (user-space applications, languages and databases).',
          'You normally need both repos configured; many everyday tools, including httpd and container-tools, come from AppStream.',
          'Modules (dnf module list) let AppStream offer several streams of one application, e.g. different versions of a language runtime: dnf module enable name:stream, then install.',
          'RHEL 9 uses far fewer modules than RHEL 8 — many alternative versions ship as normal parallel packages — so check dnf module list on your exact release.',
          'Flatpak is supported on RHEL desktops for graphical applications (flatpak install from a configured remote); servers normally stick to RPMs and containers.',
        ],
        ar: [
          'منذ RHEL 8 يُقسَّم المحتوى إلى مستودعين رئيسيين: BaseOS (نظام التشغيل الأساسي، ثابت طوال الإصدار) و AppStream (تطبيقات المستخدم واللغات وقواعد البيانات).',
          'تحتاج عادة إلى إعداد المستودعين معًا؛ فكثير من الأدوات اليومية، ومنها httpd و container-tools، تأتي من AppStream.',
          'الوحدات (dnf module list) تتيح لـ AppStream تقديم عدة تيارات (streams) لتطبيق واحد، مثل إصدارات مختلفة من بيئة لغة: dnf module enable name:stream ثم التثبيت.',
          'يستخدم RHEL 9 وحدات أقل بكثير من RHEL 8 — فكثير من الإصدارات البديلة تأتي حزمًا متوازية عادية — لذا افحص dnf module list على إصدارك بالضبط.',
          'تقنية Flatpak مدعومة على أسطح مكتب RHEL للتطبيقات الرسومية (flatpak install من مصدر مُعد)، أما الخوادم فتعتمد عادة على حزم RPM والحاويات.',
        ],
      },
      code: { lang: 'bash', src: `dnf repolist
repo id          repo name
baseos           Red Hat Enterprise Linux 9 - BaseOS
appstream        Red Hat Enterprise Linux 9 - AppStream

dnf info httpd | grep -i repo     # From repo : appstream
dnf module list                   # streams available on THIS release
dnf group install -y "Container Management"   # or: dnf install container-tools` },
      sources: [RH('managing_software_with_the_dnf_tool', 'Managing software with the DNF tool'), { label: 'Flatpak documentation', url: 'https://docs.flatpak.org/en/latest/' }],
    },
    {
      id: 'lx5-5', minutes: 8, title: t('Recurring jobs with cron', 'المهام المتكررة بـ cron'),
      points: {
        en: [
          'crond runs scheduled jobs. Each user edits their own table with crontab -e, lists it with crontab -l and removes it with crontab -r; root can use crontab -u alice -e.',
          'A crontab line has five time fields then the command: minute (0-59) hour (0-23) day-of-month (1-31) month (1-12) day-of-week (0-7, 0 and 7 = Sunday).',
          'Field syntax: * every value, 1,15 a list, 1-5 a range, */10 every 10 units. Example: 30 2 * * 1-5 /root/backup.sh runs at 02:30 Monday to Friday.',
          'System jobs: /etc/crontab and files in /etc/cron.d/ add a user field before the command; scripts dropped in /etc/cron.daily/, cron.hourly/ … are run by run-parts / anacron.',
          'Cron uses a minimal environment: use full paths, redirect output to a log (>> /var/log/job.log 2>&1), and remember that % must be escaped as \\% in a crontab.',
        ],
        ar: [
          'تشغّل الخدمة crond المهام المجدولة. يحرّر كل مستخدم جدوله بـ crontab -e ويعرضه بـ crontab -l ويحذفه بـ crontab -r، ويستطيع root استخدام crontab -u alice -e.',
          'سطر crontab فيه خمسة حقول زمنية ثم الأمر: الدقيقة (0-59) والساعة (0-23) ويوم الشهر (1-31) والشهر (1-12) ويوم الأسبوع (0-7، و 0 و 7 = الأحد).',
          'صياغة الحقول: * كل القيم، و 1,15 قائمة، و 1-5 مدى، و */10 كل 10 وحدات. مثال: 30 2 * * 1-5 /root/backup.sh يعمل الساعة 02:30 من الاثنين إلى الجمعة.',
          'مهام النظام: /etc/crontab والملفات في /etc/cron.d/ تضيف حقل مستخدم قبل الأمر؛ والسكربتات الموضوعة في /etc/cron.daily/ و cron.hourly/ … يشغّلها run-parts / anacron.',
          'يستخدم cron بيئة مصغّرة: استخدم المسارات الكاملة، ووجّه الإخراج إلى سجل (>> /var/log/job.log 2>&1)، وتذكّر أن % يجب أن تُهرَّب هكذا \\% داخل crontab.',
        ],
      },
      example: t('Exam-style task: "User natasha must run /usr/bin/logger \'EX200 in progress\' every 2 minutes between 09:00 and 17:59 on weekdays." → crontab -u natasha -e with */2 9-17 * * 1-5 /usr/bin/logger "EX200 in progress".',
        'مهمة بأسلوب الاختبار: "يجب أن ينفّذ المستخدم natasha الأمر /usr/bin/logger \'EX200 in progress\' كل دقيقتين بين 09:00 و 17:59 أيام العمل." ← crontab -u natasha -e مع السطر */2 9-17 * * 1-5 /usr/bin/logger "EX200 in progress".'),
      code: { lang: 'text', src: `# m    h     dom mon dow   command
  30   2     *   *   1-5   /root/backup.sh >> /var/log/backup.log 2>&1
  */2  9-17  *   *   1-5   /usr/bin/logger "EX200 in progress"
  0    0     1   *   *     /usr/local/bin/monthly-report
  15   14    *   *   0     /usr/bin/dnf -y update

# /etc/cron.d/cleanup  (system file: has a USER field)
  0    3     *   *   *     root  find /tmp -mtime +7 -delete` },
      sources: [MAN(5, 'crontab'), MAN(1, 'crontab')],
    },
    {
      id: 'lx5-6', minutes: 7, title: t('systemd timers and at', 'مؤقّتات systemd و at'),
      points: {
        en: [
          'A systemd timer is a .timer unit that activates a .service unit with the same name: backup.timer starts backup.service.',
          'OnCalendar= sets wall-clock schedules such as daily, Mon..Fri 02:30 or *-*-* 06:00:00; OnBootSec= and OnUnitActiveSec= set delays; Persistent=true runs a missed job after downtime.',
          'Enable the TIMER, not the service: systemctl enable --now backup.timer; systemctl list-timers shows next and last runs; systemd-analyze calendar "Mon..Fri 02:30" checks an expression.',
          'Timers log to the journal (journalctl -u backup.service) and can use all unit features such as dependencies and resource limits — advantages over cron.',
          'at runs a command ONCE later: echo "/root/report.sh" | at now + 30 minutes or at 23:00; atq lists jobs and atrm 3 deletes job 3. The atd service must be running.',
        ],
        ar: [
          'المؤقّت في systemd وحدة .timer تُشغّل وحدة .service بالاسم نفسه: backup.timer يبدأ backup.service.',
          'الإعداد OnCalendar= يضبط جداول حسب الساعة مثل daily أو Mon..Fri 02:30 أو *-*-* 06:00:00؛ و OnBootSec= و OnUnitActiveSec= يضبطان تأخيرات؛ و Persistent=true يشغّل المهمة الفائتة بعد توقف الجهاز.',
          'مكّن المؤقّت لا الخدمة: systemctl enable --now backup.timer؛ و systemctl list-timers يعرض التشغيل التالي والأخير، و systemd-analyze calendar "Mon..Fri 02:30" يفحص التعبير.',
          'تسجّل المؤقّتات في journal (journalctl -u backup.service) وتستطيع استخدام كل ميزات الوحدات مثل الاعتماديات وحدود الموارد — وهذه ميزات على cron.',
          'الأمر at يشغّل أمرًا مرة واحدة لاحقًا: echo "/root/report.sh" | at now + 30 minutes أو at 23:00؛ و atq يسرد المهام و atrm 3 يحذف المهمة 3. ويجب أن تعمل الخدمة atd.',
        ],
      },
      code: { lang: 'ini', src: `# /etc/systemd/system/backup.service
[Unit]
Description=Nightly backup

[Service]
Type=oneshot
ExecStart=/usr/bin/tar -czf /backup/etc.tgz /etc

# /etc/systemd/system/backup.timer
[Unit]
Description=Run backup on weekdays at 02:30

[Timer]
OnCalendar=Mon..Fri 02:30
Persistent=true

[Install]
WantedBy=timers.target

# then: systemctl daemon-reload && systemctl enable --now backup.timer` },
      sources: [MAN(5, 'systemd.timer'), MAN(7, 'systemd.time')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which crontab line runs /root/clean.sh at 23:45 every Sunday?', 'أي سطر crontab يشغّل /root/clean.sh الساعة 23:45 كل يوم أحد؟'),
      options: ['23 45 * * 0 /root/clean.sh', '45 23 * * 0 /root/clean.sh', '45 23 0 * * /root/clean.sh', '* 23 45 * 7 /root/clean.sh'], answer: 1,
      why: t('Field order is minute, hour, day-of-month, month, day-of-week; Sunday is 0 (or 7).', 'ترتيب الحقول: الدقيقة ثم الساعة ثم يوم الشهر ثم الشهر ثم يوم الأسبوع، والأحد هو 0 (أو 7).') },
    { type: 'tf', q: t('To activate a systemd timer you enable the .timer unit, not the .service it triggers.', 'لتفعيل مؤقّت systemd تمكّن وحدة .timer لا وحدة .service التي يشغّلها.'), answer: true,
      why: t('The timer is what is hooked into timers.target; it starts the service when due.', 'المؤقّت هو المرتبط بـ timers.target، وهو يبدأ الخدمة عند حلول الموعد.') },
    { type: 'fill', q: t('Find which installed package owns /etc/httpd/conf/httpd.conf.', 'اعرف أي حزمة مثبّتة تملك الملف /etc/httpd/conf/httpd.conf.'),
      template: 'rpm ___ /etc/httpd/conf/httpd.conf', options: ['-qf', '-ql', '-qa', '-ivh'], answer: 0,
      why: t('-qf queries the package owning a File. -ql lists files of a package; -qa lists all packages.', 'الخيار -qf يستعلم عن الحزمة المالكة لملف. و -ql يسرد ملفات حزمة، و -qa يسرد كل الحزم.') },
    { type: 'order', q: t('Order the five time fields of a crontab line.', 'رتّب الحقول الزمنية الخمسة في سطر crontab.'),
      items: t(['Minute (0-59)', 'Hour (0-23)', 'Day of month (1-31)', 'Month (1-12)', 'Day of week (0-7)'],
        ['الدقيقة (0-59)', 'الساعة (0-23)', 'يوم الشهر (1-31)', 'الشهر (1-12)', 'يوم الأسبوع (0-7)']),
      why: t('m h dom mon dow command — e.g. 30 2 * * 1-5 runs at 02:30 on weekdays.', 'الترتيب m h dom mon dow ثم الأمر — مثل 30 2 * * 1-5 يعمل الساعة 02:30 أيام العمل.') },
    { type: 'bug', q: t('Which line of this .repo file is invalid?', 'أي سطر في ملف .repo هذا غير صالح؟'),
      lines: ['[AppStream]', 'name=Local AppStream', 'url=http://repo.example.com/rhel9/AppStream', 'enabled=1', 'gpgcheck=0'], answer: 2,
      why: t('The option is baseurl= (or mirrorlist=/metalink=). url= is not a dnf repo option, so the repo has no source.', 'الخيار الصحيح هو baseurl= (أو mirrorlist=/metalink=). أما url= فليس خيار مستودع في dnf، فيبقى المستودع بلا مصدر.') },
    { type: 'mcq', q: t('The semanage command is missing. How do you find which package provides it?', 'الأمر semanage غير موجود. كيف تعرف أي حزمة توفّره؟'),
      options: ['dnf provides "*/semanage"', 'rpm -qf semanage', 'dnf history semanage', 'rpm -qa semanage'], answer: 0,
      why: t('dnf provides searches repository metadata, including packages not installed. rpm -qf only knows installed files.', 'الأمر dnf provides يبحث في بيانات المستودعات بما فيها الحزم غير المثبّتة، أما rpm -qf فيعرف الملفات المثبّتة فقط.') },
    { type: 'mcq', q: t('You need /root/report.sh to run once, today at 22:00. Which tool fits best?', 'تحتاج إلى تشغيل /root/report.sh مرة واحدة اليوم الساعة 22:00. أي أداة أنسب؟'),
      options: ['crontab -e', 'systemctl enable report', 'tuned-adm', 'at 22:00'], answer: 3,
      why: t('at schedules one-time jobs; cron and timers are for recurring ones.', 'الأمر at يجدول مهامًا لمرة واحدة، أما cron والمؤقّتات فللمهام المتكررة.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Software and scheduling lab: write a .repo file for BaseOS and AppStream (from your install ISO or a local mirror) and prove dnf works with it; install httpd and the package that provides semanage; use rpm to list httpd\'s config files and the owner of /etc/ssh/sshd_config; undo one dnf transaction; then schedule three jobs — a cron job for user harry every 5 minutes, a systemd timer that archives /etc every weekday at 02:30 with Persistent=true, and an at job that runs once in 10 minutes.',
      'مختبر البرامج والجدولة: اكتب ملف .repo لـ BaseOS و AppStream (من قرص التثبيت أو مرآة محلية) وأثبت أن dnf يعمل به؛ وثبّت httpd والحزمة التي توفّر semanage؛ واستخدم rpm لعرض ملفات إعداد httpd ومالك /etc/ssh/sshd_config؛ وتراجع عن عملية dnf واحدة؛ ثم جدول ثلاث مهام — مهمة cron للمستخدم harry كل 5 دقائق، ومؤقّت systemd يؤرشف /etc كل يوم عمل الساعة 02:30 مع Persistent=true، ومهمة at تعمل مرة واحدة بعد 10 دقائق.'),
    checklist: t(['dnf repolist shows both repos with no errors', 'dnf provides was used to find the semanage package', 'rpm -qc and rpm -qf outputs are saved', 'dnf history shows the undone transaction', 'crontab -l -u harry shows */5 * * * *', 'systemctl list-timers shows the backup timer with a next run', 'atq showed the job and it ran (checked in the journal)'],
      ['يعرض dnf repolist المستودعين بلا أخطاء', 'استُخدم dnf provides لإيجاد حزمة semanage', 'حُفظ إخراج rpm -qc و rpm -qf', 'يعرض dnf history العملية التي تراجعت عنها', 'يعرض crontab -l -u harry السطر */5 * * * *', 'يعرض systemctl list-timers مؤقّت النسخ مع موعد التشغيل التالي', 'ظهرت المهمة في atq وتم تشغيلها (تحقّق في السجل)']),
    xp: 50,
  },
};

/* ============================== lx6 ============================== */
const lx6 = {
  id: 'lx6', level: 'advanced', icon: 'Database',
  title: t('Storage', 'التخزين'),
  desc: t('Block devices, MBR vs GPT partitioning with fdisk, gdisk and parted, XFS and ext4 file systems, persistent mounts in /etc/fstab with UUIDs, swap, LVM (create and extend) and network storage with NFS and autofs.',
    'أجهزة الكتل، والتقسيم بـ MBR مقابل GPT باستخدام fdisk و gdisk و parted، وأنظمة الملفات XFS و ext4، والتركيب الدائم في /etc/fstab باستخدام UUID، ومساحة التبديل (swap)، و LVM (الإنشاء والتوسيع) والتخزين الشبكي بـ NFS و autofs.'),
  lessons: [
    {
      id: 'lx6-1', minutes: 6, title: t('Block devices, MBR and GPT', 'أجهزة الكتل و MBR و GPT'),
      points: {
        en: [
          'Disks appear under /dev: /dev/sda (SATA/SCSI/USB), /dev/vda (virtio in a VM), /dev/nvme0n1 (NVMe); partitions add a number: sda1, vda2, nvme0n1p1.',
          'lsblk shows the tree of disks, partitions, LVM volumes and mount points; lsblk -f adds file system type, label and UUID; blkid prints UUIDs and types.',
          'MBR (msdos) partition tables support disks up to 2 TiB and 4 primary partitions (or 3 primary + 1 extended holding logical partitions).',
          'GPT supports far larger disks and 128 partitions by default, stores a backup table at the end of the disk, and is required for UEFI boot disks.',
          'Always check you are on the right, empty disk before partitioning: lsblk and df -h first — a wrong device name destroys data.',
        ],
        ar: [
          'تظهر الأقراص تحت /dev: /dev/sda (SATA/SCSI/USB)، و /dev/vda (virtio في الجهاز الافتراضي)، و /dev/nvme0n1 (NVMe)؛ وتضيف الأقسام رقمًا: sda1 و vda2 و nvme0n1p1.',
          'الأمر lsblk يعرض شجرة الأقراص والأقسام ومجلدات LVM ونقاط التركيب، و lsblk -f يضيف نوع نظام الملفات والوسم و UUID، و blkid يطبع UUID والأنواع.',
          'جداول أقسام MBR (msdos) تدعم أقراصًا حتى 2 TiB و 4 أقسام أساسية (أو 3 أساسية + 1 ممتد يحوي أقسامًا منطقية).',
          'جدول GPT يدعم أقراصًا أكبر بكثير و 128 قسمًا افتراضيًا، ويخزّن نسخة احتياطية من الجدول في نهاية القرص، وهو مطلوب لأقراص إقلاع UEFI.',
          'تأكد دائمًا أنك على القرص الصحيح والفارغ قبل التقسيم: lsblk و df -h أولًا — فاسم جهاز خاطئ يدمّر البيانات.',
        ],
      },
      code: { lang: 'bash', src: `lsblk
NAME          MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
vda           252:0    0   20G  0 disk
├─vda1        252:1    0    1G  0 part /boot
└─vda2        252:2    0   19G  0 part
  ├─rhel-root 253:0    0   17G  0 lvm  /
  └─rhel-swap 253:1    0    2G  0 lvm  [SWAP]
vdb           252:16   0    5G  0 disk          <- new, empty

lsblk -f /dev/vda
blkid /dev/vda1` },
      sources: [MAN(8, 'lsblk'), RH('managing_storage_devices', 'Managing storage devices')],
    },
    {
      id: 'lx6-2', minutes: 8, title: t('Partitioning with fdisk, gdisk and parted', 'التقسيم بـ fdisk و gdisk و parted'),
      points: {
        en: [
          'fdisk /dev/vdb is interactive and handles MBR and GPT: m help, p print, g new GPT label, o new MBR label, n new partition, t change type, d delete, w write, q quit without saving.',
          'Sizes are given as +1G or +500M at the "Last sector" prompt; change the type to "Linux swap" or "Linux LVM" when the partition will be used for those.',
          'gdisk is the GPT-only equivalent with almost the same keys; parted is scriptable: parted /dev/vdb mklabel gpt, then parted /dev/vdb mkpart data xfs 1MiB 1GiB.',
          'Nothing changes on disk with fdisk/gdisk until you press w; afterwards run partprobe /dev/vdb (or udevadm settle) so the kernel sees the new table.',
          'Leave free space if a task says so, and note the exact partition sizes requested — the exam may check them with lsblk.',
        ],
        ar: [
          'الأمر fdisk /dev/vdb تفاعلي ويتعامل مع MBR و GPT: m للمساعدة، و p للعرض، و g لوسم GPT جديد، و o لوسم MBR جديد، و n لقسم جديد، و t لتغيير النوع، و d للحذف، و w للكتابة، و q للخروج دون حفظ.',
          'تُعطى الأحجام بصيغة +1G أو +500M عند سؤال "Last sector"، وغيّر النوع إلى "Linux swap" أو "Linux LVM" عندما سيُستخدم القسم لهما.',
          'الأمر gdisk هو المكافئ الخاص بـ GPT بمفاتيح شبه متطابقة، و parted قابل للسكربتات: parted /dev/vdb mklabel gpt ثم parted /dev/vdb mkpart data xfs 1MiB 1GiB.',
          'لا يتغير شيء على القرص مع fdisk/gdisk حتى تضغط w، وبعدها نفّذ partprobe /dev/vdb (أو udevadm settle) كي ترى النواة الجدول الجديد.',
          'اترك مساحة حرة إن طلبت المهمة ذلك، وانتبه إلى أحجام الأقسام المطلوبة بالضبط — فقد يفحصها الاختبار بـ lsblk.',
        ],
      },
      code: { lang: 'text', src: `# fdisk /dev/vdb
Command (m for help): g                 # new GPT table
Command (m for help): n                 # partition 1
Partition number (1-128, default 1): <Enter>
First sector: <Enter>
Last sector, +/-sectors or +/-size{K,M,G,T,P}: +1G
Command (m for help): n                 # partition 2
...  Last sector: +2G
Command (m for help): t
Partition number (1,2, default 2): 2
Partition type or alias (type L to list all): lvm
Command (m for help): p                 # check
Command (m for help): w                 # write and exit
# partprobe /dev/vdb ; lsblk /dev/vdb` },
      sources: [MAN(8, 'fdisk'), RH('managing_storage_devices', 'Managing storage devices')],
    },
    {
      id: 'lx6-3', minutes: 8, title: t('File systems and persistent mounts', 'أنظمة الملفات والتركيب الدائم'),
      points: {
        en: [
          'XFS is the RHEL default (mkfs.xfs /dev/vdb1): fast and scalable, can grow but cannot shrink. ext4 (mkfs.ext4) can grow and shrink (shrinking only while unmounted).',
          'mount /dev/vdb1 /data attaches it now (the directory must exist); umount /data detaches it — "target is busy" means a process or shell is still inside (check with lsof or fuser -m).',
          '/etc/fstab makes mounts permanent. Six fields: device (use UUID=…), mount point, type, options (defaults), dump (0) and fsck order (0 for XFS; 1 root, 2 others for ext4).',
          'Use UUIDs from blkid because device names like /dev/vdb can change between boots; for network file systems add _netdev to the options.',
          'Always test before rebooting: systemctl daemon-reload, mount -a (or findmnt --verify) and df -h. A broken fstab line can drop the system into emergency mode.',
        ],
        ar: [
          'نظام XFS هو الافتراضي في RHEL (mkfs.xfs /dev/vdb1): سريع وقابل للتوسع، ويمكن تكبيره لا تصغيره. أما ext4 (mkfs.ext4) فيمكن تكبيره وتصغيره (التصغير فقط وهو غير مركّب).',
          'الأمر mount /dev/vdb1 /data يركّبه الآن (يجب أن يوجد المجلد)، و umount /data يفصله — ورسالة "target is busy" تعني أن عملية أو صدفة ما زالت داخله (افحص بـ lsof أو fuser -m).',
          'الملف /etc/fstab يجعل التركيب دائمًا. ستة حقول: الجهاز (استخدم UUID=…)، ونقطة التركيب، والنوع، والخيارات (defaults)، و dump (0)، وترتيب fsck (0 لـ XFS؛ و 1 للجذر و 2 للبقية في ext4).',
          'استخدم UUID من blkid لأن أسماء الأجهزة مثل /dev/vdb قد تتغير بين الإقلاعات، وأضف _netdev إلى خيارات أنظمة الملفات الشبكية.',
          'اختبر دائمًا قبل إعادة التشغيل: systemctl daemon-reload و mount -a (أو findmnt --verify) و df -h. فسطر fstab معطوب قد يُسقط النظام في وضع الطوارئ.',
        ],
      },
      code: { lang: 'bash', src: `mkfs.xfs /dev/vdb1
mkdir -p /data
blkid /dev/vdb1
/dev/vdb1: UUID="3c9e...-7a1f" TYPE="xfs" PARTUUID="..."

# /etc/fstab
UUID=3c9e...-7a1f   /data   xfs   defaults   0 0

systemctl daemon-reload
mount -a          # no output = good
findmnt /data
df -h /data` },
      sources: [MAN(5, 'fstab'), RH('managing_file_systems', 'Managing file systems')],
    },
    {
      id: 'lx6-4', minutes: 5, title: t('Swap space', 'مساحة التبديل (swap)'),
      points: {
        en: [
          'Swap is disk space the kernel uses when RAM is full; it can be a partition (type Linux swap), an LVM volume, or a file.',
          'mkswap /dev/vdb2 formats it; swapon /dev/vdb2 enables it now; swapon --show and free -h confirm the size.',
          'For a permanent swap add an fstab line with mount point none (or swap) and type swap: UUID=… none swap defaults 0 0, then systemctl daemon-reload and swapon -a.',
          'Optionally set pri= in the options to prefer one swap area over another; higher priority is used first.',
          'A swap file: fallocate -l 1G /swapfile (or dd), chmod 600 /swapfile, mkswap /swapfile, swapon /swapfile, and add /swapfile none swap defaults 0 0 to fstab.',
        ],
        ar: [
          'مساحة التبديل (swap) مساحة قرص تستخدمها النواة عندما تمتلئ الذاكرة RAM؛ ويمكن أن تكون قسمًا (من نوع Linux swap) أو مجلد LVM أو ملفًا.',
          'الأمر mkswap /dev/vdb2 يهيّئها، و swapon /dev/vdb2 يفعّلها الآن، و swapon --show و free -h يؤكدان الحجم.',
          'للتبديل الدائم أضف سطرًا في fstab بنقطة تركيب none (أو swap) ونوع swap: UUID=… none swap defaults 0 0، ثم systemctl daemon-reload و swapon -a.',
          'اختياريًا اضبط pri= في الخيارات لتفضيل مساحة تبديل على أخرى؛ فالأولوية الأعلى تُستخدم أولًا.',
          'ملف تبديل: fallocate -l 1G /swapfile (أو dd)، ثم chmod 600 /swapfile، ثم mkswap /swapfile، ثم swapon /swapfile، وأضف /swapfile none swap defaults 0 0 إلى fstab.',
        ],
      },
      code: { lang: 'bash', src: `mkswap /dev/vdb2
blkid /dev/vdb2          # UUID="9f1d..." TYPE="swap"
# /etc/fstab
UUID=9f1d...   none   swap   defaults   0 0

systemctl daemon-reload
swapon -a
swapon --show
free -h` },
      sources: [MAN(8, 'swapon'), MAN(8, 'mkswap')],
    },
    {
      id: 'lx6-5', minutes: 9, title: t('LVM: create and extend logical volumes', 'LVM: إنشاء المجلدات المنطقية وتوسيعها'),
      points: {
        en: [
          'LVM layers: physical volumes (PV, disks or partitions) are pooled into a volume group (VG), which is carved into logical volumes (LV) that hold file systems.',
          'Create: pvcreate /dev/vdb2, vgcreate vgdata /dev/vdb2 (add -s 8M to set the physical extent size), lvcreate -n lvweb -L 500M vgdata (or -l 50 extents, -l 100%FREE).',
          'The LV appears as /dev/vgdata/lvweb (also /dev/mapper/vgdata-lvweb); format, mount and add it to fstab like any block device.',
          'Grow: if the VG is short of space, vgextend vgdata /dev/vdc1; then lvextend -L +300M -r /dev/vgdata/lvweb — -r also grows the file system.',
          'Without -r, grow the file system yourself: xfs_growfs /mountpoint for XFS, resize2fs /dev/vgdata/lvweb for ext4. XFS cannot be shrunk.',
          'Inspect with pvs, vgs, lvs (short) or pvdisplay, vgdisplay, lvdisplay (detailed, including extent size and free extents).',
        ],
        ar: [
          'طبقات LVM: المجلدات الفيزيائية (PV، أقراص أو أقسام) تُجمع في مجموعة مجلدات (VG)، تُقطَّع إلى مجلدات منطقية (LV) تحمل أنظمة الملفات.',
          'الإنشاء: pvcreate /dev/vdb2، ثم vgcreate vgdata /dev/vdb2 (أضف -s 8M لضبط حجم الامتداد الفيزيائي)، ثم lvcreate -n lvweb -L 500M vgdata (أو -l 50 امتدادًا، أو -l 100%FREE).',
          'يظهر المجلد المنطقي باسم /dev/vgdata/lvweb (وأيضًا /dev/mapper/vgdata-lvweb)؛ هيّئه وركّبه وأضفه إلى fstab مثل أي جهاز كتل.',
          'التوسيع: إن نقصت مساحة VG نفّذ vgextend vgdata /dev/vdc1، ثم lvextend -L +300M -r /dev/vgdata/lvweb — والخيار -r يوسّع نظام الملفات أيضًا.',
          'بدون -r وسّع نظام الملفات بنفسك: xfs_growfs /mountpoint لـ XFS، و resize2fs /dev/vgdata/lvweb لـ ext4. ولا يمكن تصغير XFS.',
          'افحص بـ pvs و vgs و lvs (مختصر) أو pvdisplay و vgdisplay و lvdisplay (مفصّل، ويشمل حجم الامتداد والامتدادات الحرة).',
        ],
      },
      example: t('Exam-style task: "Create VG datastore with 16 MiB extents, LV database of 50 extents formatted ext4 mounted at /mnt/database at boot; later extend it to 1 GiB."',
        'مهمة بأسلوب الاختبار: "أنشئ VG باسم datastore بامتدادات 16 MiB، و LV باسم database بحجم 50 امتدادًا بنظام ext4 يُركَّب في /mnt/database عند الإقلاع؛ ثم وسّعه لاحقًا إلى 1 GiB."'),
      code: { lang: 'bash', src: `pvcreate /dev/vdb2
vgcreate -s 16M datastore /dev/vdb2
lvcreate -n database -l 50 datastore        # 50 x 16 MiB = 800 MiB
mkfs.ext4 /dev/datastore/database
mkdir -p /mnt/database
echo '/dev/datastore/database /mnt/database ext4 defaults 0 2' >> /etc/fstab
systemctl daemon-reload && mount -a

lvextend -L 1G -r /dev/datastore/database  # grow LV + ext4 together
lvs ; df -h /mnt/database
# XFS without -r:  xfs_growfs /mnt/web` },
      sources: [RH('configuring_and_managing_logical_volumes', 'Configuring and managing logical volumes')],
    },
    {
      id: 'lx6-6', minutes: 8, title: t('NFS client mounts and autofs', 'تركيب NFS على العميل و autofs'),
      points: {
        en: [
          'Install the client tools with dnf install nfs-utils; showmount -e nfs.example.com lists exports (with NFSv4-only servers you may need to mount the root and browse).',
          'Mount once: mount -t nfs nfs.example.com:/exports/share /mnt/share; permanent: nfs.example.com:/exports/share /mnt/share nfs defaults,_netdev 0 0 in /etc/fstab.',
          'autofs mounts on demand when someone enters the directory and unmounts after idle time: dnf install autofs, then systemctl enable --now autofs.',
          'A master map file in /etc/auto.master.d/name.autofs maps a base directory to a map file, e.g. /shares /etc/auto.shares; the map lines are key  options  server:/path.',
          'Wildcard maps serve many users at once: in the master map /home/guests /etc/auto.guests, and in the map * -rw,sync nfs.example.com:/home/guests/& (& is replaced by the key).',
          'Do not create the mount-point directories yourself for autofs keys: autofs creates them on access, so ls /shares may look empty until you cd /shares/work.',
        ],
        ar: [
          'ثبّت أدوات العميل بـ dnf install nfs-utils، و showmount -e nfs.example.com يسرد المشاركات (ومع خوادم NFSv4 فقط قد تحتاج إلى تركيب الجذر والتصفح).',
          'التركيب لمرة: mount -t nfs nfs.example.com:/exports/share /mnt/share؛ والدائم: nfs.example.com:/exports/share /mnt/share nfs defaults,_netdev 0 0 في /etc/fstab.',
          'يركّب autofs عند الطلب حين يدخل أحد إلى المجلد، ويفصل بعد مدة خمول: dnf install autofs ثم systemctl enable --now autofs.',
          'ملف الخريطة الرئيسية في /etc/auto.master.d/name.autofs يربط مجلدًا أساسيًا بملف خريطة، مثل /shares /etc/auto.shares؛ وأسطر الخريطة بالشكل key  options  server:/path.',
          'خرائط البدل (wildcard) تخدم مستخدمين كثيرين معًا: في الخريطة الرئيسية /home/guests /etc/auto.guests، وفي الخريطة * -rw,sync nfs.example.com:/home/guests/& (ويُستبدل & بالمفتاح).',
          'لا تنشئ مجلدات نقاط التركيب لمفاتيح autofs بنفسك: ينشئها autofs عند الوصول، لذا قد يبدو ls /shares فارغًا حتى تنفّذ cd /shares/work.',
        ],
      },
      code: { lang: 'bash', src: `dnf install -y nfs-utils autofs
showmount -e nfs.example.com

# /etc/auto.master.d/shares.autofs
/shares       /etc/auto.shares
/home/guests  /etc/auto.guests

# /etc/auto.shares
work   -rw,sync   nfs.example.com:/exports/work

# /etc/auto.guests   (wildcard: one line for every user)
*      -rw,sync   nfs.example.com:/home/guests/&

systemctl enable --now autofs
cd /shares/work && df -h .      # mounted on demand
su - guest01                    # home auto-mounted` },
      sources: [RH('managing_file_systems', 'Managing file systems')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('Which /etc/fstab line correctly mounts an XFS file system at /data at boot?', 'أي سطر في /etc/fstab يركّب نظام XFS في /data عند الإقلاع بشكل صحيح؟'),
      options: ['/data UUID=3c9e... xfs defaults 0 0', 'UUID=3c9e... xfs /data defaults 0 0', 'UUID=3c9e... /data xfs defaults 0 0', 'UUID=3c9e... /data defaults xfs 0 0'], answer: 2,
      why: t('Field order is device, mount point, type, options, dump, fsck.', 'ترتيب الحقول: الجهاز ثم نقطة التركيب ثم النوع ثم الخيارات ثم dump ثم fsck.') },
    { type: 'tf', q: t('An XFS file system can be shrunk with xfs_growfs.', 'يمكن تصغير نظام XFS بالأمر xfs_growfs.'), answer: false,
      why: t('XFS can only grow. To get a smaller XFS you must back up, recreate and restore.', 'نظام XFS يكبر فقط. وللحصول على XFS أصغر يجب أخذ نسخة احتياطية وإعادة إنشائه ثم الاستعادة.') },
    { type: 'fill', q: t('Grow the LV by 500 MiB and its file system in one command.', 'كبّر LV بمقدار 500 MiB مع نظام ملفاته بأمر واحد.'),
      template: 'lvextend -L +500M ___ /dev/vgdata/lvweb', options: ['-r', '-f', '-n', '-s'], answer: 0,
      why: t('-r (--resizefs) calls the right resize tool (xfs_growfs or resize2fs) after extending the LV.', 'الخيار -r (--resizefs) يستدعي أداة التحجيم المناسبة (xfs_growfs أو resize2fs) بعد توسيع LV.') },
    { type: 'order', q: t('Order the steps to put a new LVM volume into service.', 'رتّب خطوات تشغيل مجلد LVM جديد.'),
      items: ['pvcreate /dev/vdb1', 'vgcreate vgdata /dev/vdb1', 'lvcreate -n lvdata -L 1G vgdata', 'mkfs.xfs /dev/vgdata/lvdata', 'Add the fstab line, then mount -a'],
      why: t('PV → VG → LV → file system → persistent mount.', 'PV ← VG ← LV ← نظام الملفات ← التركيب الدائم.') },
    { type: 'bug', q: t('Which line of this autofs setup is wrong?', 'أي سطر في إعداد autofs هذا خاطئ؟'),
      lines: ['# /etc/auto.master.d/guests.autofs', '/home/guests  /etc/auto.guests', '# /etc/auto.guests', '*  -rw,sync  nfs.example.com:/home/guests/*'], answer: 3,
      why: t('In the map location the key is referenced with &, not *: nfs.example.com:/home/guests/&.', 'في موقع الخريطة يُشار إلى المفتاح بالرمز & لا *: nfs.example.com:/home/guests/&.') },
    { type: 'mcq', q: t('Why should /etc/fstab use UUID= instead of /dev/vdb1?', 'لماذا يجب أن يستخدم /etc/fstab الصيغة UUID= بدل /dev/vdb1؟'),
      options: t(['UUIDs mount faster', 'Device names can change between boots; the UUID stays with the file system', 'fstab does not accept /dev names', 'UUIDs enable encryption'],
        ['لأن UUID يركّب أسرع', 'لأن أسماء الأجهزة قد تتغير بين الإقلاعات، بينما يبقى UUID مع نظام الملفات', 'لأن fstab لا يقبل أسماء /dev', 'لأن UUID يفعّل التشفير']), answer: 1,
      why: t('Disk order can change when hardware is added; UUIDs and LVM paths are stable.', 'قد يتغير ترتيب الأقراص عند إضافة عتاد، بينما UUID ومسارات LVM ثابتة.') },
    { type: 'mcq', q: t('Which command activates every swap area listed in /etc/fstab?', 'أي أمر يفعّل كل مساحات التبديل المذكورة في /etc/fstab؟'),
      options: ['mkswap -a', 'mount -a swap', 'swapon --show', 'swapon -a'], answer: 3,
      why: t('swapon -a enables all swap entries from fstab; --show only lists active swap; mkswap formats.', 'الأمر swapon -a يفعّل كل مداخل التبديل في fstab، و --show يعرض النشطة فقط، و mkswap يهيّئ.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Storage lab on a VM with a spare 5 GiB disk: create a GPT table with a 1 GiB XFS partition mounted at /data, a 512 MiB swap partition, and a partition for LVM; build VG vgapp (8 MiB extents) with LV lvweb (300 MiB, XFS, /web) and LV lvdb (40 extents, ext4, /db); all mounts and swap persistent by UUID or LVM path; then extend lvweb to 600 MiB online; finally configure autofs so /shares/work mounts an NFS export on demand (use a second VM as the NFS server, or study the config if you do not have one). Reboot and verify everything.',
      'مختبر التخزين على جهاز افتراضي فيه قرص إضافي بحجم 5 GiB: أنشئ جدول GPT مع قسم XFS بحجم 1 GiB يُركَّب في /data، وقسم تبديل 512 MiB، وقسم لـ LVM؛ وابنِ VG باسم vgapp (امتدادات 8 MiB) مع LV باسم lvweb (300 MiB و XFS في /web) و LV باسم lvdb (40 امتدادًا و ext4 في /db)؛ وكل التركيبات والتبديل دائمة عبر UUID أو مسار LVM؛ ثم وسّع lvweb إلى 600 MiB وهو مركّب؛ وأخيرًا اضبط autofs كي يُركَّب /shares/work من مشاركة NFS عند الطلب (استخدم جهازًا افتراضيًا ثانيًا كخادم NFS، أو ادرس الإعداد إن لم يتوفر). أعد التشغيل وتحقق من كل شيء.'),
    checklist: t(['lsblk shows the requested partition sizes and types', 'vgdisplay shows PE Size 8.00 MiB', 'lvs shows lvweb 600 MiB and lvdb 320 MiB', 'df -h shows /data, /web and /db with the right file systems', 'swapon --show lists the new swap', 'mount -a and findmnt --verify report no errors', 'After reboot everything is mounted again and /shares/work mounts on access'],
      ['يعرض lsblk أحجام الأقسام وأنواعها المطلوبة', 'يعرض vgdisplay القيمة PE Size 8.00 MiB', 'يعرض lvs حجم lvweb بـ 600 MiB و lvdb بـ 320 MiB', 'يعرض df -h المسارات /data و /web و /db بأنظمة الملفات الصحيحة', 'يعرض swapon --show مساحة التبديل الجديدة', 'لا يبلّغ mount -a و findmnt --verify عن أخطاء', 'بعد إعادة التشغيل كل شيء مركّب مجددًا و /shares/work يُركَّب عند الوصول']),
    xp: 50,
  },
};

/* ============================== lx7 ============================== */
const lx7 = {
  id: 'lx7', level: 'pro', icon: 'Network',
  title: t('Networking & Remote Access', 'الشبكات والوصول عن بُعد'),
  desc: t('Read addresses and routes with ip, configure persistent networking with NetworkManager and nmcli, hostnames and name resolution, SSH keys and sshd_config, scp and rsync, firewalld zones and services, and time sync with chrony.',
    'قراءة العناوين والمسارات بـ ip، وإعداد الشبكة الدائم بـ NetworkManager و nmcli، وأسماء الأجهزة وتحليل الأسماء، ومفاتيح SSH و sshd_config، و scp و rsync، ومناطق firewalld وخدماته، ومزامنة الوقت بـ chrony.'),
  lessons: [
    {
      id: 'lx7-1', minutes: 6, title: t('Interfaces, addresses and routes with ip', 'الواجهات والعناوين والمسارات بـ ip'),
      points: {
        en: [
          'Interfaces have predictable names such as ens3, enp1s0 or eno1 (eth0 is common in some VMs and containers); lo is the loopback 127.0.0.1.',
          'ip addr (ip a) shows addresses; ip -br a gives a one-line summary; ip link shows link state and MAC addresses.',
          'ip route shows the routing table: the default via line is the gateway; ip route get 8.8.8.8 shows which route and source address would be used.',
          'Changes made with ip addr add … are temporary (lost at reboot or when NetworkManager reapplies); persistent settings belong in NetworkManager.',
          'Troubleshoot in layers: ip link (cable/link up?) → ip a (address?) → ip route (gateway?) → ping the gateway → ping a name (DNS?) → ss -tulpn (is the service listening?).',
        ],
        ar: [
          'للواجهات أسماء ثابتة متوقعة مثل ens3 أو enp1s0 أو eno1 (والاسم eth0 شائع في بعض الأجهزة الافتراضية والحاويات)، و lo هي واجهة الحلقة المحلية 127.0.0.1.',
          'الأمر ip addr (ip a) يعرض العناوين، و ip -br a يعطي ملخصًا بسطر واحد، و ip link يعرض حالة الوصلة وعناوين MAC.',
          'الأمر ip route يعرض جدول التوجيه: سطر default via هو البوابة، و ip route get 8.8.8.8 يعرض أي مسار وعنوان مصدر سيُستخدم.',
          'التغييرات بـ ip addr add … مؤقتة (تضيع عند إعادة التشغيل أو حين يعيد NetworkManager تطبيق إعداداته)؛ أما الإعدادات الدائمة فمكانها NetworkManager.',
          'شخّص الأعطال بالطبقات: ip link (هل الوصلة تعمل؟) ← ip a (هل يوجد عنوان؟) ← ip route (هل توجد بوابة؟) ← ping للبوابة ← ping لاسم (هل DNS يعمل؟) ← ss -tulpn (هل الخدمة تستمع؟).',
        ],
      },
      code: { lang: 'bash', src: `ip -br a
lo      UNKNOWN  127.0.0.1/8 ::1/128
ens3    UP       192.168.1.50/24 fe80::5054:ff:fe12:3456/64

ip route
default via 192.168.1.1 dev ens3 proto static metric 100
192.168.1.0/24 dev ens3 proto kernel scope link src 192.168.1.50

ping -c 3 192.168.1.1
ss -tulpn | grep :22      # sshd listening?` },
      sources: [MAN(8, 'ip-address'), MAN(8, 'ip-route')],
    },
    {
      id: 'lx7-2', minutes: 9, title: t('NetworkManager and nmcli', 'NetworkManager و nmcli'),
      points: {
        en: [
          'NetworkManager owns network configuration on RHEL. A device is a network interface; a connection is a saved profile of settings applied to a device. One device can have several profiles but only one active.',
          'nmcli device status and nmcli connection show list devices and profiles; nmcli connection show "name" prints every property.',
          'Create a static profile: nmcli connection add con-name NAME ifname ens3 type ethernet ipv4.method manual ipv4.addresses 192.168.1.50/24 ipv4.gateway 192.168.1.1 ipv4.dns 192.168.1.1.',
          'Change one with nmcli connection modify NAME property value (prefix + to add, e.g. +ipv4.addresses or +ipv4.dns); changes apply after nmcli connection up NAME.',
          'RHEL 9 stores profiles as keyfiles in /etc/NetworkManager/system-connections/*.nmconnection; nmtui is a menu-driven alternative and is perfectly fine in the exam.',
          'IPv6 works the same way with ipv6.method manual and ipv6.addresses; set connection.autoconnect yes so the profile comes up at boot.',
        ],
        ar: [
          'يتولى NetworkManager إعداد الشبكة في RHEL. الجهاز (device) واجهة شبكة، والاتصال (connection) ملف إعدادات محفوظ يُطبَّق على جهاز. ويمكن أن يكون للجهاز الواحد عدة ملفات لكن واحد فقط نشط.',
          'الأمران nmcli device status و nmcli connection show يسردان الأجهزة والملفات، و nmcli connection show "name" يطبع كل الخصائص.',
          'إنشاء ملف ثابت: nmcli connection add con-name NAME ifname ens3 type ethernet ipv4.method manual ipv4.addresses 192.168.1.50/24 ipv4.gateway 192.168.1.1 ipv4.dns 192.168.1.1.',
          'عدّل ملفًا بـ nmcli connection modify NAME property value (والبادئة + للإضافة، مثل +ipv4.addresses أو +ipv4.dns)، وتُطبَّق التغييرات بعد nmcli connection up NAME.',
          'يخزّن RHEL 9 الملفات بصيغة keyfile في /etc/NetworkManager/system-connections/*.nmconnection؛ و nmtui بديل بقوائم ومقبول تمامًا في الاختبار.',
          'يعمل IPv6 بالطريقة نفسها مع ipv6.method manual و ipv6.addresses، واضبط connection.autoconnect yes كي يعمل الملف عند الإقلاع.',
        ],
      },
      code: { lang: 'bash', src: `nmcli device status
nmcli connection show

nmcli connection add con-name static-ens3 ifname ens3 type ethernet \\
  ipv4.method manual ipv4.addresses 192.168.1.50/24 \\
  ipv4.gateway 192.168.1.1 ipv4.dns 192.168.1.1 \\
  connection.autoconnect yes

nmcli connection modify static-ens3 +ipv4.dns 8.8.8.8
nmcli connection modify static-ens3 +ipv4.addresses 10.0.0.50/24
nmcli connection up static-ens3
ip -br a show ens3
cat /etc/NetworkManager/system-connections/static-ens3.nmconnection` },
      sources: [RH('configuring_and_managing_networking', 'Configuring and managing networking'), { label: 'NetworkManager — nmcli reference', url: 'https://networkmanager.dev/docs/api/latest/nmcli.html' }],
    },
    {
      id: 'lx7-3', minutes: 6, title: t('Hostnames and name resolution', 'أسماء الأجهزة وتحليل الأسماء'),
      points: {
        en: [
          'hostnamectl shows the hostname and OS; hostnamectl set-hostname server1.example.com sets it permanently (stored in /etc/hostname).',
          '/etc/hosts maps names to addresses locally (192.168.1.20 web1.example.com web1); it is checked before DNS by default, as set in /etc/nsswitch.conf (hosts: files dns …).',
          '/etc/resolv.conf lists nameserver and search domains; on RHEL NetworkManager writes it from the connection\'s ipv4.dns settings, so change DNS with nmcli, not by editing the file.',
          'getent hosts web1 resolves exactly like applications do (files then DNS); host and dig (package bind-utils) query DNS servers directly.',
          'A wrong /etc/hosts entry overrides DNS silently — check it first when one server resolves a name differently from everyone else.',
        ],
        ar: [
          'الأمر hostnamectl يعرض اسم الجهاز ونظام التشغيل، و hostnamectl set-hostname server1.example.com يضبطه بشكل دائم (يُخزَّن في /etc/hostname).',
          'الملف /etc/hosts يربط الأسماء بالعناوين محليًا (192.168.1.20 web1.example.com web1)، ويُفحص قبل DNS افتراضيًا كما هو محدد في /etc/nsswitch.conf (hosts: files dns …).',
          'الملف /etc/resolv.conf يسرد خوادم الأسماء nameserver ونطاقات البحث search؛ وفي RHEL يكتبه NetworkManager من إعدادات ipv4.dns للاتصال، فغيّر DNS بـ nmcli لا بتحرير الملف.',
          'الأمر getent hosts web1 يحلّل الاسم كما تفعل التطبيقات تمامًا (الملفات ثم DNS)، و host و dig (الحزمة bind-utils) يسألان خوادم DNS مباشرة.',
          'مدخل خاطئ في /etc/hosts يتجاوز DNS بصمت — افحصه أولًا عندما يحلّل خادم واحد اسمًا بشكل مختلف عن الجميع.',
        ],
      },
      code: { lang: 'bash', src: `hostnamectl set-hostname server1.example.com
hostnamectl
cat /etc/hostname

echo '192.168.1.20  web1.example.com  web1' >> /etc/hosts
getent hosts web1
grep ^hosts /etc/nsswitch.conf     # hosts: files dns myhostname
cat /etc/resolv.conf               # Generated by NetworkManager
dnf install -y bind-utils && dig +short redhat.com` },
      sources: [MAN(1, 'hostnamectl'), MAN(5, 'hosts')],
    },
    {
      id: 'lx7-4', minutes: 9, title: t('SSH: keys, sshd_config and copying files', 'SSH: المفاتيح و sshd_config ونسخ الملفات'),
      points: {
        en: [
          'ssh user@host opens an encrypted shell; ssh user@host "command" runs one command remotely. The first connection asks you to trust the host key, saved in ~/.ssh/known_hosts.',
          'Key-based login: ssh-keygen -t ed25519 creates ~/.ssh/id_ed25519 (private — never share) and id_ed25519.pub; ssh-copy-id user@host appends the public key to the remote ~/.ssh/authorized_keys.',
          'Permissions matter: ~/.ssh should be 700 and authorized_keys 600, or sshd may refuse the key.',
          'The server is configured in /etc/ssh/sshd_config (and drop-ins in /etc/ssh/sshd_config.d/): PermitRootLogin, PasswordAuthentication, Port. Apply with systemctl reload sshd; sshd -t tests the syntax.',
          'RHEL 9 by default blocks password logins as root over SSH (PermitRootLogin prohibit-password); changing the port also needs SELinux (semanage port) and firewall updates.',
          'Copy files: scp file user@host:/path/ (scp -r for directories); rsync -av src/ user@host:/dest/ copies only changes, keeps permissions and can resume — prefer it for big trees.',
        ],
        ar: [
          'الأمر ssh user@host يفتح صدفة مشفّرة، و ssh user@host "command" ينفّذ أمرًا واحدًا عن بُعد. ويطلب الاتصال الأول الثقة بمفتاح المضيف الذي يُحفظ في ~/.ssh/known_hosts.',
          'الدخول بالمفاتيح: ssh-keygen -t ed25519 ينشئ ~/.ssh/id_ed25519 (خاص — لا تشاركه أبدًا) و id_ed25519.pub، و ssh-copy-id user@host يُلحق المفتاح العام بالملف ~/.ssh/authorized_keys البعيد.',
          'الصلاحيات مهمة: يجب أن يكون ~/.ssh بوضع 700 و authorized_keys بوضع 600، وإلا فقد يرفض sshd المفتاح.',
          'يُعدّ الخادم في /etc/ssh/sshd_config (والملفات الإضافية في /etc/ssh/sshd_config.d/): PermitRootLogin و PasswordAuthentication و Port. وطبّق بـ systemctl reload sshd، و sshd -t يفحص الصياغة.',
          'يمنع RHEL 9 افتراضيًا دخول root بكلمة مرور عبر SSH (PermitRootLogin prohibit-password)؛ وتغيير المنفذ يحتاج أيضًا إلى تحديث SELinux (semanage port) والجدار الناري.',
          'نسخ الملفات: scp file user@host:/path/ (و scp -r للمجلدات)؛ و rsync -av src/ user@host:/dest/ ينسخ التغييرات فقط ويحافظ على الصلاحيات ويمكنه الاستئناف — فضّله للأشجار الكبيرة.',
        ],
      },
      code: { lang: 'bash', src: `ssh-keygen -t ed25519            # Enter for defaults
ssh-copy-id student@server2
ssh student@server2 "hostname; uptime"

# /etc/ssh/sshd_config.d/50-hardening.conf
PermitRootLogin no
PasswordAuthentication no

sshd -t && systemctl reload sshd

scp /etc/hosts student@server2:/tmp/
rsync -av /var/www/html/ student@server2:/backup/html/` },
      sources: [MAN(5, 'sshd_config'), MAN(1, 'ssh-keygen')],
    },
    {
      id: 'lx7-5', minutes: 8, title: t('firewalld: zones, services and ports', 'firewalld: المناطق والخدمات والمنافذ'),
      points: {
        en: [
          'firewalld is the default firewall on RHEL. Each interface or source address belongs to a zone (public is the usual default) that lists what traffic is allowed in.',
          'firewall-cmd --get-default-zone, --get-active-zones and --list-all show the current state; --list-services lists allowed services.',
          'Allow by service name (defined in /usr/lib/firewalld/services/) or by port: firewall-cmd --add-service=http, firewall-cmd --add-port=8080/tcp.',
          'Without --permanent a change is runtime-only and disappears at reload/reboot; with --permanent it is saved but NOT active until firewall-cmd --reload. Do both, or use --runtime-to-permanent.',
          'Target a zone with --zone=internal; --remove-service and --remove-port undo rules; rich rules (--add-rich-rule) allow finer control such as one source network only.',
        ],
        ar: [
          'الأداة firewalld هي الجدار الناري الافتراضي في RHEL. كل واجهة أو عنوان مصدر ينتمي إلى منطقة (zone) — والمنطقة public هي الافتراضية عادة — تحدد ما يُسمح بدخوله.',
          'الأوامر firewall-cmd --get-default-zone و --get-active-zones و --list-all تعرض الحالة الحالية، و --list-services يسرد الخدمات المسموحة.',
          'اسمح باسم الخدمة (المعرّفة في /usr/lib/firewalld/services/) أو بالمنفذ: firewall-cmd --add-service=http، و firewall-cmd --add-port=8080/tcp.',
          'بدون --permanent يكون التغيير مؤقتًا ويختفي عند إعادة التحميل أو التشغيل، ومع --permanent يُحفظ لكنه لا يعمل حتى firewall-cmd --reload. افعل الاثنين، أو استخدم --runtime-to-permanent.',
          'حدّد منطقة بـ --zone=internal، و --remove-service و --remove-port يلغيان القواعد، والقواعد الغنية (--add-rich-rule) تسمح بتحكم أدق مثل شبكة مصدر واحدة فقط.',
        ],
      },
      code: { lang: 'bash', src: `systemctl enable --now firewalld
firewall-cmd --get-active-zones
firewall-cmd --list-all

firewall-cmd --permanent --add-service=http
firewall-cmd --permanent --add-service=https
firewall-cmd --permanent --add-port=8080/tcp
firewall-cmd --reload
firewall-cmd --list-services     # ... http https ssh

firewall-cmd --permanent --zone=public \\
  --add-rich-rule='rule family="ipv4" source address="10.0.0.0/24" service name="mysql" accept'` },
      sources: [RH('configuring_firewalls_and_packet_filters', 'Configuring firewalls and packet filters'), { label: 'firewalld — firewall-cmd manual', url: 'https://firewalld.org/documentation/man-pages/firewall-cmd.html' }],
    },
    {
      id: 'lx7-6', minutes: 6, title: t('Time and time zones: chrony and timedatectl', 'الوقت والمناطق الزمنية: chrony و timedatectl'),
      points: {
        en: [
          'Correct time matters for logs, Kerberos/IdM logins, TLS certificates and cron. RHEL syncs time with chronyd, configured in /etc/chrony.conf.',
          'Point chrony at a server with a line such as server classroom.example.com iburst (or pool …), then systemctl restart chronyd and make sure it is enabled.',
          'chronyc sources -v lists the time sources; a ^* marks the one currently selected. chronyc tracking shows the offset.',
          'timedatectl shows local time, time zone and whether NTP sync is active; timedatectl set-timezone Asia/Baghdad changes the zone, and timedatectl list-timezones lists them all.',
          'timedatectl set-ntp true turns network time sync on; tzselect is an interactive helper that prints the right zone name.',
        ],
        ar: [
          'الوقت الصحيح مهم للسجلات ودخول Kerberos/IdM وشهادات TLS و cron. ويزامن RHEL الوقت بخدمة chronyd التي تُعدّ في /etc/chrony.conf.',
          'وجّه chrony إلى خادم بسطر مثل server classroom.example.com iburst (أو pool …)، ثم systemctl restart chronyd وتأكد أنها مفعّلة.',
          'الأمر chronyc sources -v يسرد مصادر الوقت، والعلامة ^* تحدد المصدر المختار حاليًا. و chronyc tracking يعرض فرق الوقت.',
          'الأمر timedatectl يعرض الوقت المحلي والمنطقة الزمنية وإن كانت مزامنة NTP نشطة، و timedatectl set-timezone Asia/Baghdad يغيّر المنطقة، و timedatectl list-timezones يسردها كلها.',
          'الأمر timedatectl set-ntp true يشغّل مزامنة الوقت عبر الشبكة، و tzselect مساعد تفاعلي يطبع اسم المنطقة الصحيح.',
        ],
      },
      code: { lang: 'bash', src: `# /etc/chrony.conf  (comment out the default pool line, then add)
server classroom.example.com iburst

systemctl enable --now chronyd
systemctl restart chronyd
chronyc sources -v
MS Name/IP address          Stratum Poll Reach LastRx Last sample
^* classroom.example.com          2   6   377    12   +15us[ +20us] +/- 1ms

timedatectl set-timezone Asia/Baghdad
timedatectl set-ntp true
timedatectl` },
      sources: [RH('configuring_basic_system_settings', 'Configuring basic system settings (time synchronization)'), MAN(1, 'timedatectl')],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('You ran firewall-cmd --permanent --add-service=http but the website is still blocked. What is missing?', 'نفّذت firewall-cmd --permanent --add-service=http لكن الموقع ما زال محجوبًا. ما الناقص؟'),
      options: ['systemctl restart httpd', 'firewall-cmd --reload', 'firewall-cmd --add-port=http', 'setenforce 0'], answer: 1,
      why: t('--permanent writes the saved config only; --reload loads it into the running firewall.', 'الخيار --permanent يكتب الإعداد المحفوظ فقط، و --reload يحمّله إلى الجدار الناري الجاري.') },
    { type: 'tf', q: t('On RHEL, DNS servers should be set with nmcli because NetworkManager rewrites /etc/resolv.conf.', 'في RHEL يجب ضبط خوادم DNS بـ nmcli لأن NetworkManager يعيد كتابة /etc/resolv.conf.'), answer: true,
      why: t('Set ipv4.dns on the connection and bring it up; manual edits to resolv.conf are overwritten.', 'اضبط ipv4.dns على الاتصال ثم فعّله؛ فالتعديلات اليدوية على resolv.conf تُستبدل.') },
    { type: 'fill', q: t('Copy your public key to server2 for passwordless login.', 'انسخ مفتاحك العام إلى server2 للدخول دون كلمة مرور.'),
      template: '___ student@server2', options: ['ssh-copy-id', 'ssh-keygen', 'scp -k', 'ssh-add'], answer: 0,
      why: t('ssh-copy-id appends your public key to the remote ~/.ssh/authorized_keys with correct permissions.', 'الأمر ssh-copy-id يُلحق مفتاحك العام بالملف ~/.ssh/authorized_keys البعيد بالصلاحيات الصحيحة.') },
    { type: 'order', q: t('Order the steps to give ens3 a new persistent static address.', 'رتّب خطوات إعطاء ens3 عنوانًا ثابتًا دائمًا جديدًا.'),
      items: t(['nmcli device status (find the device)', 'nmcli connection add … ipv4.method manual ipv4.addresses …', 'nmcli connection up the new profile', 'ip -br a and ping the gateway to verify'],
        ['nmcli device status (اعرف الجهاز)', 'nmcli connection add … ipv4.method manual ipv4.addresses …', 'nmcli connection up للملف الجديد', 'ip -br a و ping للبوابة للتحقق']),
      why: t('Identify, create the profile, activate it, then verify.', 'حدّد الجهاز، ثم أنشئ الملف، ثم فعّله، ثم تحقق.') },
    { type: 'bug', q: t('These commands should allow HTTPS permanently and now. Which line is wrong?', 'هذه الأوامر يجب أن تسمح بـ HTTPS بشكل دائم والآن. أي سطر خاطئ؟'),
      lines: ['firewall-cmd --permanent --add-service=https', 'firewall-cmd --permanent --add-port=443', 'firewall-cmd --reload', 'firewall-cmd --list-services'], answer: 1,
      why: t('--add-port needs port/protocol, e.g. 443/tcp; without /tcp firewall-cmd rejects it. The service line already covers HTTPS anyway.', 'الخيار --add-port يحتاج المنفذ/البروتوكول مثل 443/tcp، ومن دون /tcp يرفضه firewall-cmd. وسطر الخدمة يغطي HTTPS أصلًا.') },
    { type: 'mcq', q: t('Which permissions does sshd expect on ~/.ssh and ~/.ssh/authorized_keys?', 'ما الصلاحيات التي يتوقعها sshd على ~/.ssh و ~/.ssh/authorized_keys؟'),
      options: ['777 and 666', '755 and 644', '700 and 600', '600 and 700'], answer: 2,
      why: t('Only the owner should access them; with StrictModes, sshd ignores keys that others can write.', 'يجب أن يصل إليها المالك وحده، ومع StrictModes يتجاهل sshd المفاتيح التي يستطيع الآخرون الكتابة عليها.') },
    { type: 'mcq', q: t('How do you set the time zone to Baghdad?', 'كيف تضبط المنطقة الزمنية على بغداد؟'),
      options: ['timedatectl set-timezone Asia/Baghdad', 'chronyc timezone Asia/Baghdad', 'date --zone Baghdad', 'hostnamectl set-timezone Asia/Baghdad'], answer: 0,
      why: t('timedatectl manages the time zone; chrony only synchronises the clock.', 'الأمر timedatectl يدير المنطقة الزمنية، أما chrony فيزامن الساعة فقط.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Two-VM network lab: give server1 a static IPv4 address, gateway and DNS with nmcli (plus a second address), set hostname server1.lab.example; add server2 to /etc/hosts; set up key-based SSH from server1 to server2 and disable root and password login on server2 with a drop-in file; rsync /etc from server1 to server2; on server2 allow http and 8080/tcp permanently in firewalld; configure chrony on both to use server1 as the time source (or a public pool) and set the time zone to Asia/Baghdad. Reboot both and verify.',
      'مختبر شبكة بجهازين افتراضيين: أعطِ server1 عنوان IPv4 ثابتًا وبوابة و DNS بـ nmcli (مع عنوان ثانٍ)، واضبط اسم الجهاز server1.lab.example؛ وأضف server2 إلى /etc/hosts؛ وأعدّ دخول SSH بالمفاتيح من server1 إلى server2 وعطّل دخول root والدخول بكلمة مرور على server2 بملف إضافي؛ وانسخ /etc من server1 إلى server2 بـ rsync؛ وعلى server2 اسمح بـ http و 8080/tcp بشكل دائم في firewalld؛ واضبط chrony على الجهازين لاستخدام server1 مصدرًا للوقت (أو مجمّعًا عامًا) واضبط المنطقة الزمنية على Asia/Baghdad. أعد تشغيل الجهازين وتحقق.'),
    checklist: t(['ip -br a shows both addresses after reboot', 'hostnamectl shows the new hostname', 'getent hosts server2 resolves from /etc/hosts', 'ssh to server2 works without a password; root login is refused', 'sshd -t passed before every reload', 'firewall-cmd --list-all on server2 shows http and 8080/tcp after reboot', 'chronyc sources shows ^* and timedatectl shows Asia/Baghdad'],
      ['يعرض ip -br a العنوانين بعد إعادة التشغيل', 'يعرض hostnamectl اسم الجهاز الجديد', 'يحلّل getent hosts server2 الاسم من /etc/hosts', 'يعمل ssh إلى server2 دون كلمة مرور، ويُرفض دخول root', 'نجح sshd -t قبل كل إعادة تحميل', 'يعرض firewall-cmd --list-all على server2 الخدمة http و 8080/tcp بعد إعادة التشغيل', 'يعرض chronyc sources العلامة ^* ويعرض timedatectl المنطقة Asia/Baghdad']),
    xp: 50,
  },
};

/* ============================== lx8 ============================== */
const lx8 = {
  id: 'lx8', level: 'pro', icon: 'ShieldCheck',
  title: t('Security, Scripting & RHCSA Prep', 'الأمان والسكربتات والتحضير لـ RHCSA'),
  desc: t('SELinux modes, contexts, file-context rules, booleans, ports and audit logs; bash scripting with variables, arguments, conditionals, loops and exit codes; rootless Podman containers run as systemd services with Quadlet; and a strategy for the hands-on EX200 exam.',
    'أوضاع SELinux وسياقاته وقواعد سياقات الملفات والمتغيرات المنطقية والمنافذ وسجلات التدقيق؛ وسكربتات bash بالمتغيرات والوسائط والشروط والحلقات ورموز الخروج؛ وحاويات Podman بلا صلاحيات root تعمل كخدمات systemd عبر Quadlet؛ واستراتيجية لاختبار EX200 العملي.'),
  lessons: [
    {
      id: 'lx8-1', minutes: 8, title: t('SELinux modes and contexts', 'أوضاع SELinux والسياقات'),
      points: {
        en: [
          'SELinux adds mandatory access control on top of normal permissions: even a root-owned service can only touch files, ports and processes its policy allows.',
          'Modes: enforcing (denies and logs), permissive (only logs — for troubleshooting) and disabled. getenforce shows the mode; setenforce 0 or 1 switches between permissive and enforcing until reboot.',
          'The boot-time mode is set in /etc/selinux/config (SELINUX=enforcing). Keep production systems — and your exam machine — in enforcing mode.',
          'Every file, process and port has a context user:role:type:level, e.g. system_u:object_r:httpd_sys_content_t:s0; the TYPE (…_t) is what the targeted policy mostly checks.',
          'See contexts with ls -Z (files), ps -eZ (processes) and id -Z (your shell). httpd runs as httpd_t and may read httpd_sys_content_t files such as /var/www/html.',
          'Moving (mv) a file keeps its old context, while creating or copying (cp) a file gives it the context of the destination directory — a classic cause of "403 Forbidden".',
        ],
        ar: [
          'يضيف SELinux تحكمًا إلزاميًا بالوصول فوق الصلاحيات العادية: حتى الخدمة التي يملكها root لا تستطيع لمس إلا الملفات والمنافذ والعمليات التي تسمح بها سياستها.',
          'الأوضاع: enforcing (يمنع ويسجّل)، و permissive (يسجّل فقط — لتشخيص الأعطال)، و disabled. و getenforce يعرض الوضع، و setenforce 0 أو 1 يبدّل بين permissive و enforcing حتى إعادة التشغيل.',
          'يُضبط وضع الإقلاع في /etc/selinux/config (SELINUX=enforcing). أبقِ أنظمة الإنتاج — وجهاز الاختبار — في وضع enforcing.',
          'لكل ملف وعملية ومنفذ سياق بالشكل user:role:type:level، مثل system_u:object_r:httpd_sys_content_t:s0؛ والنوع (…_t) هو ما تفحصه السياسة targeted غالبًا.',
          'اعرض السياقات بـ ls -Z (الملفات) و ps -eZ (العمليات) و id -Z (صدفتك). تعمل httpd بالنوع httpd_t ويمكنها قراءة ملفات httpd_sys_content_t مثل /var/www/html.',
          'نقل الملف (mv) يحتفظ بسياقه القديم، بينما الإنشاء أو النسخ (cp) يعطيه سياق المجلد الهدف — وهذا سبب كلاسيكي لخطأ "403 Forbidden".',
        ],
      },
      code: { lang: 'bash', src: `getenforce                       # Enforcing
setenforce 0 ; getenforce        # Permissive (until reboot)
setenforce 1
grep ^SELINUX= /etc/selinux/config
SELINUX=enforcing

ls -Z /var/www/html/index.html
unconfined_u:object_r:httpd_sys_content_t:s0 /var/www/html/index.html
ps -eZ | grep httpd              # system_u:system_r:httpd_t:s0 ...
mv ~/page.html /var/www/html/    # keeps user_home_t  -> 403!` },
      sources: [RH('using_selinux', 'Using SELinux')],
    },
    {
      id: 'lx8-2', minutes: 9, title: t('Fixing SELinux: fcontext, booleans, ports and audit logs', 'إصلاح SELinux: سياقات الملفات والمتغيرات المنطقية والمنافذ وسجلات التدقيق'),
      points: {
        en: [
          'Persistent file labels: semanage fcontext -a -t httpd_sys_content_t "/web(/.*)?" adds a rule, then restorecon -Rv /web applies it. chcon changes labels only until the next relabel.',
          'restorecon -Rv /path also fixes files that were moved in with the wrong label; semanage fcontext -l | grep /web shows your rules (semanage comes from policycoreutils-python-utils).',
          'Booleans switch policy features on or off: getsebool -a | grep httpd lists them; setsebool -P httpd_enable_homedirs on — without -P the change is lost at reboot.',
          'Services may only bind to ports labelled for them: semanage port -l | grep http_port_t; to run httpd on 82, semanage port -a -t http_port_t -p tcp 82 (and open the firewall).',
          'Denials are logged as AVC messages in /var/log/audit/audit.log: ausearch -m AVC -ts recent shows them; with setroubleshoot-server installed, journalctl and sealert explain them and suggest a fix.',
          'Troubleshoot in order: normal permissions → file context → boolean → port label. Never "fix" a problem by leaving SELinux permissive or disabled.',
        ],
        ar: [
          'وسوم الملفات الدائمة: semanage fcontext -a -t httpd_sys_content_t "/web(/.*)?" يضيف قاعدة، ثم restorecon -Rv /web يطبّقها. أما chcon فيغيّر الوسوم فقط حتى إعادة الوسم التالية.',
          'الأمر restorecon -Rv /path يصلح أيضًا الملفات التي نُقلت بوسم خاطئ، و semanage fcontext -l | grep /web يعرض قواعدك (ويأتي semanage من الحزمة policycoreutils-python-utils).',
          'المتغيرات المنطقية (booleans) تشغّل ميزات السياسة أو تطفئها: getsebool -a | grep httpd يسردها، و setsebool -P httpd_enable_homedirs on — وبدون -P يضيع التغيير عند إعادة التشغيل.',
          'لا تستطيع الخدمات الارتباط إلا بالمنافذ الموسومة لها: semanage port -l | grep http_port_t؛ ولتشغيل httpd على المنفذ 82 نفّذ semanage port -a -t http_port_t -p tcp 82 (وافتح الجدار الناري).',
          'تُسجَّل حالات المنع كرسائل AVC في /var/log/audit/audit.log: ausearch -m AVC -ts recent يعرضها، ومع تثبيت setroubleshoot-server يشرحها journalctl و sealert ويقترحان حلًا.',
          'شخّص بالترتيب: الصلاحيات العادية ← سياق الملف ← المتغير المنطقي ← وسم المنفذ. ولا "تصلح" مشكلة أبدًا بترك SELinux في وضع permissive أو disabled.',
        ],
      },
      example: t('Exam-style task: "The web server on this host serves files from /web on port 82 but users get errors. Fix it without disabling SELinux; it must keep working after reboot."',
        'مهمة بأسلوب الاختبار: "خادم الويب على هذا الجهاز يقدّم الملفات من /web على المنفذ 82 لكن المستخدمين يحصلون على أخطاء. أصلحه دون تعطيل SELinux، ويجب أن يستمر بالعمل بعد إعادة التشغيل."'),
      code: { lang: 'bash', src: `dnf install -y policycoreutils-python-utils
semanage fcontext -a -t httpd_sys_content_t "/web(/.*)?"
restorecon -Rv /web

semanage port -a -t http_port_t -p tcp 82
semanage port -l | grep ^http_port_t

setsebool -P httpd_enable_homedirs on
getsebool httpd_enable_homedirs

ausearch -m AVC -ts recent
firewall-cmd --permanent --add-port=82/tcp && firewall-cmd --reload
systemctl restart httpd && curl http://localhost:82/` },
      sources: [RH('using_selinux', 'Using SELinux')],
    },
    {
      id: 'lx8-3', minutes: 10, title: t('Bash scripting essentials', 'أساسيات سكربتات bash'),
      points: {
        en: [
          'A script starts with the shebang #!/bin/bash, is made executable with chmod +x script.sh and is run as ./script.sh (or bash script.sh).',
          'Variables: name="value" with no spaces around =; use them as "$name" — always quote, or values with spaces split into several words. $(command) captures a command\'s output.',
          'Arguments: $1 $2 … are positional parameters, $# their count, "$@" all of them, $0 the script name. Every command returns an exit code in $?: 0 = success, anything else = failure; end with exit N.',
          'Conditions: if [[ -f "$file" ]]; then … elif …; else …; fi. Tests: -f file, -d directory, -e exists, -z empty string, == string equal, -eq/-ne/-lt/-gt numbers; && and || chain on success/failure.',
          'Loops: for u in alice bob; do …; done, for i in {1..5}, for f in /etc/*.conf; while read -r line; do …; done < file reads a file line by line. Arithmetic: $((count + 1)).',
          'Print errors to stderr with echo "msg" >&2, and test scripts with bash -n (syntax check) or bash -x (trace every command).',
        ],
        ar: [
          'يبدأ السكربت بسطر shebang هو #!/bin/bash، ويُجعل قابلًا للتنفيذ بـ chmod +x script.sh، ويُشغَّل بـ ./script.sh (أو bash script.sh).',
          'المتغيرات: name="value" بلا مسافات حول =، واستخدمها هكذا "$name" — ضع علامات التنصيص دائمًا وإلا انقسمت القيم التي فيها مسافات إلى عدة كلمات. و $(command) يلتقط إخراج أمر.',
          'الوسائط: $1 و $2 … معاملات موضعية، و $# عددها، و "$@" كلها، و $0 اسم السكربت. ويعيد كل أمر رمز خروج في $?: 0 = نجاح وأي قيمة أخرى = فشل؛ وأنهِ بـ exit N.',
          'الشروط: if [[ -f "$file" ]]; then … elif …; else …; fi. والاختبارات: -f ملف، و -d مجلد، و -e موجود، و -z نص فارغ، و == تساوي النصوص، و -eq/-ne/-lt/-gt للأرقام؛ و && و || للربط عند النجاح أو الفشل.',
          'الحلقات: for u in alice bob; do …; done، و for i in {1..5}، و for f in /etc/*.conf؛ و while read -r line; do …; done < file يقرأ ملفًا سطرًا سطرًا. والحساب: $((count + 1)).',
          'اطبع الأخطاء إلى stderr بـ echo "msg" >&2، واختبر السكربتات بـ bash -n (فحص الصياغة) أو bash -x (تتبّع كل أمر).',
        ],
      },
      code: { lang: 'bash', src: `#!/bin/bash
# usage: ./checkusers.sh FILE   (one user name per line)
if [[ $# -ne 1 ]]; then
  echo "Usage: $0 FILE" >&2
  exit 1
fi
if [[ ! -f "$1" ]]; then
  echo "No such file: $1" >&2
  exit 2
fi
count=0
while read -r name; do
  [[ -z "$name" ]] && continue          # skip blank lines
  if getent passwd "$name" > /dev/null; then
    echo "$name exists"
  else
    echo "$name is missing"
  fi
  count=$((count + 1))
done < "$1"
echo "Checked $count names"
exit 0` },
      sources: [BASH, { label: 'GNU Bash Manual — Bash Conditional Expressions', url: 'https://www.gnu.org/software/bash/manual/html_node/Bash-Conditional-Expressions.html' }],
    },
    {
      id: 'lx8-4', minutes: 8, title: t('Containers with Podman (rootless)', 'الحاويات بـ Podman (بلا root)'),
      points: {
        en: [
          'Podman runs OCI containers without a central daemon and works rootless: a normal user can pull and run containers. Install with dnf install container-tools.',
          'Registries are configured in /etc/containers/registries.conf; podman login registry.redhat.io is needed for Red Hat\'s authenticated images, while registry.access.redhat.com serves public UBI images.',
          'Images: podman search, podman pull, podman images, podman rmi; skopeo inspect docker://IMAGE reads image metadata without pulling it.',
          'Run: podman run -d --name web -p 8080:80 -e KEY=value -v /host/dir:/ctr/dir:Z IMAGE. -d detaches, -p maps host:container ports, :Z relabels the volume for SELinux.',
          'Manage: podman ps (-a for stopped), podman logs web, podman exec -it web /bin/bash, podman stop web, podman rm web. Rootless containers cannot bind host ports below 1024 by default.',
          'Build your own image from a Containerfile with podman build -t myimage . — the same file format as a Dockerfile.',
        ],
        ar: [
          'يشغّل Podman حاويات OCI دون خدمة مركزية (daemon) ويعمل بلا صلاحيات root: فالمستخدم العادي يستطيع سحب الحاويات وتشغيلها. ثبّته بـ dnf install container-tools.',
          'تُعدّ السجلات (registries) في /etc/containers/registries.conf؛ ويلزم podman login registry.redhat.io لصور Red Hat التي تحتاج مصادقة، بينما يقدّم registry.access.redhat.com صور UBI العامة.',
          'الصور: podman search و podman pull و podman images و podman rmi؛ و skopeo inspect docker://IMAGE يقرأ بيانات الصورة دون سحبها.',
          'التشغيل: podman run -d --name web -p 8080:80 -e KEY=value -v /host/dir:/ctr/dir:Z IMAGE. الخيار -d للعمل في الخلفية، و -p يربط منافذ المضيف بالحاوية، و :Z يعيد وسم المجلد لـ SELinux.',
          'الإدارة: podman ps (و -a للمتوقفة)، و podman logs web، و podman exec -it web /bin/bash، و podman stop web، و podman rm web. ولا تستطيع الحاويات بلا root الارتباط بمنافذ المضيف تحت 1024 افتراضيًا.',
          'ابنِ صورتك من ملف Containerfile بـ podman build -t myimage . — وهي صيغة ملف Dockerfile نفسها.',
        ],
      },
      code: { lang: 'bash', src: `dnf install -y container-tools
podman pull registry.access.redhat.com/ubi9/ubi
skopeo inspect docker://registry.access.redhat.com/ubi9/ubi | head

mkdir -p ~/site && echo "Hello RHCSA" > ~/site/index.html
podman run -d --name web -p 8080:80 \\
  -v ~/site:/usr/share/nginx/html:Z docker.io/library/nginx
podman ps
curl http://localhost:8080          # Hello RHCSA
podman logs web
podman exec -it web /bin/bash
podman stop web && podman rm web` },
      sources: [RH('building_running_and_managing_containers', 'Building, running, and managing containers'), { label: 'Podman docs — podman run', url: 'https://docs.podman.io/en/latest/markdown/podman-run.1.html' }],
    },
    {
      id: 'lx8-5', minutes: 9, title: t('Containers as systemd services (Quadlet)', 'الحاويات كخدمات systemd (Quadlet)'),
      points: {
        en: [
          'To start a container at boot, let systemd manage it. Quadlet is the newer approach: you write a .container file and systemd generates the .service unit for you.',
          'Rootless user units go in ~/.config/containers/systemd/NAME.container (system-wide ones in /etc/containers/systemd/); then run systemctl --user daemon-reload and systemctl --user start NAME.service.',
          'A .container file has a [Container] section with Image=, ContainerName=, PublishPort=, Volume= and Environment=, plus [Install] WantedBy=default.target so it starts automatically.',
          'User services normally stop when the user logs out; loginctl enable-linger USER keeps the user\'s systemd instance running from boot without a login.',
          'The older method, podman generate systemd --new --files --name web, writes a unit file you copy to ~/.config/systemd/user/ and enable with systemctl --user enable --now; it is deprecated in favour of Quadlet but still seen.',
          'Log in as the real user (ssh user@localhost or a console), not with su, when managing --user units — su does not give you a proper user session.',
        ],
        ar: [
          'لتشغيل حاوية عند الإقلاع دع systemd يديرها. و Quadlet هو الأسلوب الأحدث: تكتب ملف .container ويولّد systemd وحدة .service نيابة عنك.',
          'وحدات المستخدم بلا root توضع في ~/.config/containers/systemd/NAME.container (ووحدات النظام كله في /etc/containers/systemd/)، ثم نفّذ systemctl --user daemon-reload و systemctl --user start NAME.service.',
          'ملف .container فيه قسم [Container] يحوي Image= و ContainerName= و PublishPort= و Volume= و Environment=، مع [Install] WantedBy=default.target كي يبدأ تلقائيًا.',
          'تتوقف خدمات المستخدم عادة عند خروجه؛ و loginctl enable-linger USER يُبقي نسخة systemd الخاصة بالمستخدم تعمل منذ الإقلاع دون دخول.',
          'الأسلوب الأقدم podman generate systemd --new --files --name web يكتب ملف وحدة تنسخه إلى ~/.config/systemd/user/ وتمكّنه بـ systemctl --user enable --now؛ وهو مهمل لصالح Quadlet لكنه ما زال يظهر.',
          'ادخل كالمستخدم الحقيقي (ssh user@localhost أو من الطرفية) لا بـ su عند إدارة وحدات --user — فـ su لا يعطيك جلسة مستخدم صحيحة.',
        ],
      },
      code: { lang: 'ini', src: `# ~/.config/containers/systemd/web.container
[Unit]
Description=Static web site in a rootless container

[Container]
Image=docker.io/library/nginx:latest
ContainerName=web
PublishPort=8080:80
Volume=%h/site:/usr/share/nginx/html:Z

[Install]
WantedBy=default.target

# As that user:
#   systemctl --user daemon-reload
#   systemctl --user start web.service
#   systemctl --user status web.service
# As root, once:
#   loginctl enable-linger student` },
      sources: [{ label: 'Podman docs — podman-systemd.unit (Quadlet)', url: 'https://docs.podman.io/en/latest/markdown/podman-systemd.unit.5.html' }, RH('building_running_and_managing_containers', 'Building, running, and managing containers')],
    },
    {
      id: 'lx8-6', minutes: 7, title: t('RHCSA exam strategy', 'استراتيجية اختبار RHCSA'),
      points: {
        en: [
          'EX200 is performance-based: you configure real systems by hand and they are graded afterwards. There is no internet — only man pages and /usr/share/doc. Check the current EX200 objectives on redhat.com before you book.',
          'Read every task fully and note exact names, UIDs, sizes, paths and ports; a correct setup with a typo in a name usually scores nothing.',
          'Manage time: do quick tasks first, skip anything that blocks you and come back. Tasks that others depend on (root password, network, repositories) come first.',
          'Make every change persistent: enable --now, --permanent plus --reload, setsebool -P, semanage instead of chcon, fstab entries by UUID — the grader reboots your machines.',
          'Reboot yourself before the end and verify each task: services active, mounts present, users can log in, SELinux still enforcing. A broken fstab or boot is worse than an unfinished task.',
          'Practise on Rocky Linux or AlmaLinux VMs (or a free RHEL developer subscription) until every objective takes minutes, without notes.',
        ],
        ar: [
          'اختبار EX200 قائم على الأداء: تُعدّ أنظمة حقيقية بيدك ثم تُصحَّح بعد ذلك. لا يوجد إنترنت — فقط صفحات الدليل و /usr/share/doc. وراجع أهداف EX200 الحالية على redhat.com قبل الحجز.',
          'اقرأ كل مهمة كاملة ودوّن الأسماء وأرقام UID والأحجام والمسارات والمنافذ بالضبط؛ فالإعداد الصحيح مع خطأ كتابي في اسم لا يحصل غالبًا على أي درجة.',
          'أدِر الوقت: أنجز المهام السريعة أولًا، وتجاوز ما يعطّلك وعُد إليه. والمهام التي تعتمد عليها غيرها (كلمة مرور root والشبكة والمستودعات) تأتي أولًا.',
          'اجعل كل تغيير دائمًا: enable --now، و --permanent مع --reload، و setsebool -P، و semanage بدل chcon، ومداخل fstab عبر UUID — فالمصحّح يعيد تشغيل أجهزتك.',
          'أعد التشغيل بنفسك قبل النهاية وتحقق من كل مهمة: الخدمات نشطة، والتركيبات موجودة، والمستخدمون يستطيعون الدخول، و SELinux ما زال enforcing. فـ fstab أو إقلاع معطوب أسوأ من مهمة غير مكتملة.',
          'تدرّب على أجهزة Rocky Linux أو AlmaLinux الافتراضية (أو اشتراك RHEL المجاني للمطورين) حتى يستغرق كل هدف دقائق دون ملاحظات.',
        ],
      },
      code: { lang: 'bash', src: `# Final check before you finish
systemctl reboot
# ... after login:
getenforce                                  # Enforcing
systemctl --failed                          # nothing failed?
findmnt --verify && df -h                   # all mounts back
swapon --show
systemctl is-enabled httpd chronyd autofs
firewall-cmd --list-all
id natasha ; sudo -l -U natasha
crontab -l -u natasha
nmcli connection show --active ; hostnamectl` },
      sources: [EX200],
    },
  ],
  quiz: [
    { type: 'mcq', q: t('httpd must serve files from /web after every reboot and relabel. Which pair of commands is correct?', 'يجب أن يقدّم httpd الملفات من /web بعد كل إعادة تشغيل وإعادة وسم. أي زوج أوامر صحيح؟'),
      options: ['chcon -R -t httpd_sys_content_t /web', 'setenforce 0', 'setsebool -P httpd_sys_content_t on', 'semanage fcontext -a -t httpd_sys_content_t "/web(/.*)?" ; restorecon -Rv /web'], answer: 3,
      why: t('semanage writes a persistent rule and restorecon applies it. chcon is lost on relabel, setenforce 0 disables protection, and httpd_sys_content_t is a type, not a boolean.', 'الأمر semanage يكتب قاعدة دائمة و restorecon يطبّقها. أما chcon فيضيع عند إعادة الوسم، و setenforce 0 يعطّل الحماية، و httpd_sys_content_t نوع لا متغير منطقي.') },
    { type: 'tf', q: t('setsebool httpd_enable_homedirs on (without -P) survives a reboot.', 'الأمر setsebool httpd_enable_homedirs on (بدون -P) يبقى بعد إعادة التشغيل.'), answer: false,
      why: t('Only -P writes the boolean to the policy on disk; otherwise it is a runtime change.', 'الخيار -P وحده يكتب المتغير في السياسة على القرص، وإلا فهو تغيير مؤقت.') },
    { type: 'fill', q: t('Allow httpd to listen on TCP port 82 under SELinux.', 'اسمح لـ httpd بالاستماع على المنفذ TCP 82 تحت SELinux.'),
      template: 'semanage port -a -t ___ -p tcp 82', options: ['http_port_t', 'httpd_t', 'httpd_sys_content_t', 'port_t'], answer: 0,
      why: t('Ports get port types; httpd_t may bind to ports labelled http_port_t. httpd_t is the process domain and httpd_sys_content_t is for files.', 'تأخذ المنافذ أنواع منافذ، ويمكن لـ httpd_t الارتباط بالمنافذ الموسومة http_port_t. أما httpd_t فنطاق العملية و httpd_sys_content_t للملفات.') },
    { type: 'order', q: t('Order the steps to run a rootless container as a boot-time service with Quadlet.', 'رتّب خطوات تشغيل حاوية بلا root كخدمة عند الإقلاع باستخدام Quadlet.'),
      items: t(['Write ~/.config/containers/systemd/web.container', 'systemctl --user daemon-reload', 'systemctl --user start web.service', 'systemctl --user status web.service shows active (running)'],
        ['اكتب ~/.config/containers/systemd/web.container', 'systemctl --user daemon-reload', 'systemctl --user start web.service', 'يعرض systemctl --user status web.service الحالة active (running)']),
      why: t('Quadlet generates web.service only on daemon-reload, so the file comes first and start/status after. For boot without a login, root also runs loginctl enable-linger student.', 'يولّد Quadlet الخدمة web.service فقط عند daemon-reload، لذا يأتي الملف أولًا ثم start و status. وللبدء عند الإقلاع دون دخول ينفّذ root أيضًا loginctl enable-linger student.') },
    { type: 'bug', q: t('This script should print "OK" when the file given as the first argument exists. Which line is wrong?', 'يجب أن يطبع هذا السكربت "OK" عندما يوجد الملف المعطى كوسيط أول. أي سطر خاطئ؟'),
      lines: ['#!/bin/bash', 'file = "$1"', 'if [[ -f "$file" ]]; then', '  echo "OK"', 'fi'], answer: 1,
      why: t('Bash assignments allow no spaces around =; file = "$1" runs a command named file. Write file="$1".', 'لا يسمح bash بمسافات حول = في الإسناد؛ فالسطر file = "$1" ينفّذ أمرًا اسمه file. اكتب file="$1".') },
    { type: 'mcq', q: t('Which command shows recent SELinux denials?', 'أي أمر يعرض حالات منع SELinux الأخيرة؟'),
      options: ['getenforce -v', 'restorecon -l', 'semanage boolean -l', 'ausearch -m AVC -ts recent'], answer: 3,
      why: t('Denials are AVC records in the audit log; ausearch filters them by type and time.', 'حالات المنع سجلات AVC في سجل التدقيق، و ausearch يصفّيها حسب النوع والوقت.') },
    { type: 'mcq', q: t('In bash, what does $# hold inside a script?', 'في bash، ماذا يحوي $# داخل سكربت؟'),
      options: t(['The exit code of the last command', 'The number of arguments passed to the script', 'The script\'s process ID', 'All arguments as one string'],
        ['رمز خروج آخر أمر', 'عدد الوسائط الممررة إلى السكربت', 'رقم عملية السكربت', 'كل الوسائط كنص واحد']), answer: 1,
      why: t('$# is the argument count; $? is the last exit code, $$ the PID and "$@" all arguments.', 'المتغير $# عدد الوسائط، و $? رمز آخر خروج، و $$ رقم العملية، و "$@" كل الوسائط.') },
    { type: 'tf', q: t('Moving a file with mv into /var/www/html gives it the directory\'s SELinux context automatically.', 'نقل ملف بـ mv إلى /var/www/html يعطيه سياق SELinux الخاص بالمجلد تلقائيًا.'), answer: false,
      why: t('mv keeps the original context (e.g. user_home_t). Run restorecon -Rv /var/www/html afterwards, or copy instead.', 'الأمر mv يحتفظ بالسياق الأصلي (مثل user_home_t). نفّذ restorecon -Rv /var/www/html بعده، أو انسخ بدل النقل.') },
  ],
  challenge: {
    kind: 'code',
    brief: t('Capstone — full RHCSA mock exam. Use two fresh VMs (Rocky/AlmaLinux or RHEL), set a 3-hour timer, no internet, and complete: (1) reset the root password of server2 with rd.break; (2) static IPv4 address, gateway, DNS and hostname with nmcli; (3) BaseOS and AppStream .repo files; (4) users and groups with given UIDs, password ageing and a sudo drop-in for one group; (5) a shared SGID directory with an ACL; (6) a cron job and a systemd timer; (7) a GPT partition with XFS on /data, swap, and an LVM volume extended online; (8) autofs home directories from NFS; (9) httpd on port 82 serving /web with correct SELinux context, port label and firewall rule; (10) a persistent journal and the recommended tuned profile; (11) a bash script that creates users from a file and returns proper exit codes; (12) a rootless container running as a Quadlet service that starts at boot. Then reboot both VMs and grade yourself against the checklist.',
      'المشروع الختامي — اختبار RHCSA تجريبي كامل. استخدم جهازين افتراضيين جديدين (Rocky/AlmaLinux أو RHEL)، واضبط مؤقتًا لثلاث ساعات، ودون إنترنت، وأنجز: (1) استعادة كلمة مرور root على server2 بـ rd.break؛ (2) عنوان IPv4 ثابت وبوابة و DNS واسم جهاز بـ nmcli؛ (3) ملفات .repo لـ BaseOS و AppStream؛ (4) مستخدمون ومجموعات بأرقام UID محددة وتقادم كلمات المرور وملف sudo إضافي لمجموعة؛ (5) مجلد مشترك بـ SGID مع ACL؛ (6) مهمة cron ومؤقّت systemd؛ (7) قسم GPT بنظام XFS على /data، وتبديل، ومجلد LVM يُوسَّع وهو مركّب؛ (8) مجلدات رئيسية بـ autofs من NFS؛ (9) httpd على المنفذ 82 يقدّم /web بسياق SELinux ووسم منفذ وقاعدة جدار ناري صحيحة؛ (10) سجل دائم وملف tuned الموصى به؛ (11) سكربت bash ينشئ مستخدمين من ملف ويعيد رموز خروج صحيحة؛ (12) حاوية بلا root تعمل كخدمة Quadlet تبدأ عند الإقلاع. ثم أعد تشغيل الجهازين وقيّم نفسك بقائمة التحقق.'),
    checklist: t(['All 12 tasks attempted within 3 hours using only man pages and /usr/share/doc', 'Both VMs boot cleanly; systemctl --failed is empty and getenforce says Enforcing', 'Network, hostname, repos, mounts, swap and LVM sizes are correct after reboot', 'Users, groups, sudo, SGID directory and ACLs pass login tests', 'curl http://server1:82 works from server2 and autofs homes mount on login', 'Cron job, timer, persistent journal and tuned profile are verified', 'The script handles bad input with non-zero exit codes and the Quadlet container is running after reboot'],
      ['جُرّبت المهام الاثنتا عشرة كلها خلال 3 ساعات باستخدام صفحات الدليل و /usr/share/doc فقط', 'يُقلع الجهازان بسلام، و systemctl --failed فارغ، و getenforce يعرض Enforcing', 'الشبكة واسم الجهاز والمستودعات والتركيبات والتبديل وأحجام LVM صحيحة بعد إعادة التشغيل', 'المستخدمون والمجموعات و sudo والمجلد بـ SGID وقوائم ACL تنجح في اختبارات الدخول', 'يعمل curl http://server1:82 من server2، وتُركَّب مجلدات autofs عند الدخول', 'تم التحقق من مهمة cron والمؤقّت والسجل الدائم وملف tuned', 'يتعامل السكربت مع الإدخال الخاطئ برموز خروج غير صفرية، والحاوية عبر Quadlet تعمل بعد إعادة التشغيل']),
    xp: 100,
  },
};

/* ============================== export ============================== */
const withVideos = (u) => ({ ...u, videos: VIDEOS5[u.id] || [] });

export const LINUX = {
  id: 'linux',
  title: t('Linux & RHCSA', 'Linux و RHCSA'),
  subtitle: t('From your first shell command to Red Hat Certified System Administrator (EX200) skills on RHEL',
    'من أول أمر في الصدفة إلى مهارات مدير أنظمة Red Hat المعتمد (EX200) على RHEL'),
  levels: LEVELS,
  units: [lx1, lx2, lx3, lx4, lx5, lx6, lx7, lx8].map(withVideos),
};

export default LINUX;
