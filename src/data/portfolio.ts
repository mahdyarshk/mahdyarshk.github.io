export type Locale = 'en' | 'fa';

export type Role = {
  title: string;
  start: string;
  end: string;
  summary: string;
  tags: string[];
};

export type Position = {
  company: string;
  start: string;
  end: string;
  location: string;
  type: string;
  roles: Role[];
};

export type SkillGroup = { label: string; items: string[] };

export type PortfolioCopy = {
  locale: Locale;
  title: string;
  description: string;
  canonical: string;
  nav: { about: string; focus: string; experience: string; projects: string; skills: string; education: string; contact: string };
  hero: { eyebrow: string; name: string; persianName: string; lead: string; place: string; years: string; level: string; actions: string; terminal: string; terminalStatus: string; index: string; resumeUnavailable: string };
  about: { label: string; title: string; lead: string; paragraphs: string[] };
  focus: { label: string; title: string; items: Array<{ title: string; body: string; code: string }> };
  experience: { label: string; title: string; datesNote: string; positions: Position[] };
  projects: { label: string; title: string; heading: string; state: string; body: string; note: string };
  skills: { label: string; title: string; primary: SkillGroup; additional: SkillGroup; developing: SkillGroup; note: string };
  philosophy: { label: string; title: string; items: string[] };
  education: { label: string; title: string; degree: string; specialization: string; institution: string; year: string; yearNote: string; languages: string; english: string; englishLevel: string };
  contact: { label: string; title: string; body: string; email: string; github: string; linkedin: string };
  footer: { name: string; title: string; top: string };
};

const sharedPositions = (fa: boolean): Position[] => [
  {
    company: 'Hamta Sharif', start: 'Apr 2023', end: 'Present', location: fa ? 'تهران، ایران' : 'Tehran, Iran', type: fa ? 'تمام‌وقت · حضوری' : 'Full-time · On-site',
    roles: [
      { title: 'Software Engineer', start: 'Oct 2025', end: 'Present', summary: fa ? 'مالکیت فنی از تحلیل نیازمندی تا معماری، پیاده‌سازی، آزمون، استقرار و نگهداشت؛ ساخت سیستم‌های متصل به سرویس‌ها، کاربران و سخت‌افزار، محیط‌های گرافیکی لینوکسی، ابزارهای تشخیص سخت‌افزار صنعتی، سامانه‌های مدیریت ویدئو و ارتباطات بلادرنگ.' : 'Take end-to-end technical ownership from requirements and architecture through implementation, testing, deployment, and maintenance. Build connected services and device software, Linux-based graphical environments, industrial diagnostics, video management systems, and real-time communication systems.', tags: ['Linux', 'Backend', 'Hardware integration', 'System design'] },
      { title: 'Android Platform Engineer', start: 'Apr 2024', end: 'Sep 2025', summary: fa ? 'سفارشی‌سازی AOSP و توسعهٔ قابلیت‌های سطح سیستم؛ یکپارچه‌سازی با مدیریت متمرکز دستگاه‌ها و ساخت ابزار قابل‌تنظیم خودکارسازی ROM و انتشار.' : 'Customized AOSP and extended system-level features; integrated centralized device management and built configurable ROM build automation to simplify release workflows.', tags: ['Android', 'AOSP', 'Kotlin', 'Java', 'Build & release'] },
      { title: 'Android Software Engineer', start: 'Apr 2023', end: 'Mar 2024', summary: fa ? 'توسعهٔ اپلیکیشن‌های مدیریت دستگاه، ارتباطات، بهره‌وری و ابزارهای سیستمی؛ ساخت اپلیکیشن‌های VoIP و مدیریت از راه دور با Kotlin، Jetpack Compose، MVVM و Clean Architecture.' : 'Developed device management, communication, productivity, and system utility applications. Built VoIP and remote management apps using Kotlin, Jetpack Compose, MVVM, and Clean Architecture.', tags: ['Android', 'Kotlin', 'Jetpack Compose', 'VoIP'] },
    ],
  },
  {
    company: fa ? 'مهندس نرم‌افزار مستقل' : 'Self-employed', start: 'Oct 2021', end: 'Present', location: fa ? 'دورکاری' : 'Remote', type: fa ? 'مستقل' : 'Independent',
    roles: [{ title: fa ? 'مهندس نرم‌افزار مستقل' : 'Freelance Software Engineer', start: 'Oct 2021', end: 'Present', summary: fa ? 'طراحی و توسعهٔ اپلیکیشن‌ها، سرویس‌های بک‌اند، یکپارچه‌سازی سیستم و راهکارهای خودکارسازی؛ مدیریت چرخهٔ توسعه از تحلیل نیازمندی و معماری تا استقرار و نگهداشت.' : 'Design and develop custom applications, backend services, system integrations, and business automation. Independently manage delivery from requirements and architecture through deployment and maintenance.', tags: ['Backend', 'Integrations', 'Automation', 'IoT'] }],
  },
  {
    company: fa ? 'ویرا سافت‌ور' : 'Vira Software', start: 'Oct 2020', end: 'Sep 2021', location: fa ? 'تهران، ایران' : 'Tehran, Iran', type: fa ? 'تمام‌وقت · حضوری' : 'Full-time · On-site',
    roles: [{ title: 'BPMS Developer', start: 'Oct 2020', end: 'Sep 2021', summary: fa ? 'طراحی سامانه‌های کسب‌وکار از پایه، خودکارسازی گردش‌کار، مدیریت داده و گزارش‌گیری؛ توسعهٔ راهکارهای عملیاتی با ProcessMaker، PHP، JavaScript و MySQL.' : 'Designed business software systems, workflow automation, data management, and reporting from the ground up. Delivered operational solutions using ProcessMaker, PHP, JavaScript, and MySQL.', tags: ['ProcessMaker', 'PHP', 'JavaScript', 'MySQL'] }],
  },
];

const en: PortfolioCopy = {
  locale: 'en', title: 'Mahdyar Shekari — Software Engineer', description: 'Software engineer focused on backend systems, platform engineering, and practical software architecture.', canonical: '/',
  nav: { about: 'About', focus: 'Focus', experience: 'Experience', projects: 'Projects', skills: 'Skills', education: 'Education', contact: 'Contact' },
  hero: { eyebrow: 'SOFTWARE ENGINEER / BACKEND & PLATFORM', name: 'Mahdyar Shekari', persianName: 'مهدیار شکاری', lead: 'Building dependable software across services, devices, and the systems between them.', place: 'Tehran, Iran', years: '6+ years in software engineering', level: 'Mid-level', actions: 'Let’s talk', terminal: 'WORKSPACE / LOCAL', terminalStatus: 'SESSION READY', index: 'Engineer across the stack', resumeUnavailable: 'Résumé download is paused until public contact details are approved.' },
  about: { label: '01 / PROFILE', title: 'Curious about how the whole system works.', lead: 'Backend and platform engineering, grounded in end-to-end ownership.', paragraphs: ['My experience spans application development, Android platform engineering, Linux-based systems, backend services, and hardware integration. I enjoy understanding how systems work, connecting their components, and turning complex requirements into maintainable software.', 'I approach engineering with curiosity, attention to detail, and a strong sense of technical ownership.'] },
  focus: { label: '02 / ENGINEERING FOCUS', title: 'Where software meets the real world.', items: [ { title: 'Backend systems', body: 'Services, APIs, databases, integrations, and business logic.', code: '01 / SERVICES' }, { title: 'Platform engineering', body: 'Linux, Android, AOSP, device management, and system software.', code: '02 / SYSTEMS' }, { title: 'Software architecture', body: 'System design, maintainability, reliability, and technical decisions.', code: '03 / DESIGN' }, { title: 'Infrastructure & automation', body: 'Containers, CI/CD, build systems, deployment, and release engineering.', code: '04 / DELIVERY' } ] },
  experience: { label: '03 / EXPERIENCE', title: 'Different layers. Clear ownership.', datesNote: 'Dates shown in the Gregorian calendar.', positions: sharedPositions(false) },
  projects: { label: '04 / SELECTED WORK', title: 'Built with a reason to exist.', heading: 'Independent case studies', state: 'Release preparation', body: 'Public project case studies are being prepared. Only work explicitly cleared for release will appear here.', note: 'No private or employer-owned project details are published.' },
  skills: { label: '05 / TOOLKIT', title: 'A practical, layered toolkit.', primary: { label: 'Primary, résumé-listed languages', items: ['Kotlin', 'Python', 'PHP', 'Java', 'JavaScript', 'TypeScript'] }, additional: { label: 'Additional languages & technologies', items: ['Go', 'Rust', 'C++', 'C#', 'SQL', 'Linux', 'Android', 'AOSP', 'Jetpack Compose', 'Docker', 'Bash', 'NGINX', 'Caddy', 'GitHub Actions', 'GitLab CI/CD', 'Gradle', 'Bazel', 'VoIP / SIP', 'Asterisk', 'WebSocket', 'IoT', 'Hardware integration', 'FastAPI', 'Django', 'Flask', 'Node.js', 'PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Redis', 'Qt / QML', 'React', 'Next.js', 'React Native', 'Expo'] }, developing: { label: 'Currently developing', items: ['Go backend development', 'Distributed systems', 'Reliable software architecture'] }, note: 'Additional technologies reflect résumé-listed experience and exposure; no proficiency levels are implied.' },
  philosophy: { label: '06 / PRINCIPLES', title: 'Engineering choices should hold up over time.', items: ['Understand the problem before choosing the technology.', 'Prefer maintainable solutions over unnecessary complexity.', 'Take ownership beyond implementation.', 'Use modern tools and AI-assisted workflows thoughtfully.'] },
  education: { label: '07 / EDUCATION & LANGUAGES', title: 'A foundation in software systems.', degree: 'B.Sc. in Computer Engineering', specialization: 'Specialization in Software Systems Design', institution: 'Islamic Azad University, Pardis Branch', year: '2026', yearNote: 'Graduation year · Gregorian', languages: 'Languages', english: 'English', englishLevel: 'B2 Upper Intermediate · EF SET Certified' },
  contact: { label: '08 / CONTACT', title: 'Start with a good question.', body: 'For opportunities and conversations about backend and platform engineering.', email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' },
  footer: { name: 'Mahdyar Shekari', title: 'Software Engineer · Backend & Platform', top: 'Back to top ↑' },
};

const fa: PortfolioCopy = {
  locale: 'fa', title: 'مهدیار شکاری — مهندس نرم‌افزار', description: 'مهندس نرم‌افزار با تمرکز بر سیستم‌های بک‌اند، مهندسی پلتفرم و معماری کاربردی نرم‌افزار.', canonical: '/fa/',
  nav: { about: 'درباره', focus: 'تمرکز', experience: 'تجربه', projects: 'پروژه‌ها', skills: 'مهارت‌ها', education: 'تحصیلات', contact: 'ارتباط' },
  hero: { eyebrow: 'مهندس نرم‌افزار / بک‌اند و پلتفرم', name: 'مهدیار شکاری', persianName: 'Mahdyar Shekari', lead: 'ساخت نرم‌افزار قابل‌اتکا در پیوند میان سرویس‌ها، دستگاه‌ها و سیستم‌ها.', place: 'تهران، ایران', years: 'بیش از ۶ سال تجربهٔ مهندسی نرم‌افزار', level: 'سطح میانی', actions: 'گفت‌وگو کنیم', terminal: 'WORKSPACE / LOCAL', terminalStatus: 'SESSION READY', index: 'مهندسی در لایه‌های گوناگون', resumeUnavailable: 'دریافت رزومه تا زمان تأیید اطلاعات تماس برای انتشار متوقف است.' },
  about: { label: '۰۱ / معرفی', title: 'کنجکاو نسبت به شیوهٔ کار کل سیستم.', lead: 'مهندسی بک‌اند و پلتفرم، با مسئولیت‌پذیری از ابتدا تا انتها.', paragraphs: ['تجربهٔ من توسعهٔ اپلیکیشن، مهندسی پلتفرم اندروید، سیستم‌های مبتنی بر لینوکس، سرویس‌های بک‌اند و یکپارچه‌سازی سخت‌افزار را دربر می‌گیرد. از شناخت شیوهٔ کار سیستم‌ها، پیوند دادن اجزای آن‌ها و تبدیل نیازهای پیچیده به نرم‌افزار نگهداشت‌پذیر لذت می‌برم.', 'در مهندسی با کنجکاوی، دقت و حس مسئولیت‌پذیری فنی کار می‌کنم.'] },
  focus: { label: '۰۲ / تمرکز مهندسی', title: 'جایی که نرم‌افزار به دنیای واقعی می‌رسد.', items: [ { title: 'سیستم‌های بک‌اند', body: 'سرویس‌ها، APIها، پایگاه‌های داده، یکپارچه‌سازی و منطق کسب‌وکار.', code: '01 / سرویس‌ها' }, { title: 'مهندسی پلتفرم', body: 'لینوکس، اندروید، AOSP، مدیریت دستگاه و نرم‌افزار سطح سیستم.', code: '02 / سیستم‌ها' }, { title: 'معماری نرم‌افزار', body: 'طراحی سیستم، نگهداشت‌پذیری، قابلیت اطمینان و تصمیم‌های فنی.', code: '03 / طراحی' }, { title: 'زیرساخت و خودکارسازی', body: 'کانتینرها، CI/CD، سیستم ساخت، استقرار و مهندسی انتشار.', code: '04 / تحویل' } ] },
  experience: { label: '۰۳ / تجربهٔ حرفه‌ای', title: 'لایه‌های متفاوت؛ مسئولیت روشن.', datesNote: 'همهٔ تاریخ‌ها بر پایهٔ تقویم میلادی هستند.', positions: sharedPositions(true) },
  projects: { label: '۰۴ / کارهای منتخب', title: 'ساخته‌شده با دلیلی روشن.', heading: 'مطالعات موردی مستقل', state: 'آماده‌سازی انتشار', body: 'مطالعات موردی پروژه‌ها برای انتشار عمومی آماده می‌شوند. فقط کارهایی که انتشارشان صریحاً تأیید شده باشد در این بخش قرار می‌گیرند.', note: 'جزئیات پروژه‌های خصوصی یا متعلق به کارفرما منتشر نمی‌شوند.' },
  skills: { label: '۰۵ / ابزارها', title: 'ابزارهایی کاربردی در چند لایه.', primary: { label: 'زبان‌های اصلی درج‌شده در رزومه', items: ['Kotlin', 'Python', 'PHP', 'Java', 'JavaScript', 'TypeScript'] }, additional: { label: 'زبان‌ها و فناوری‌های دیگر', items: ['Go', 'Rust', 'C++', 'C#', 'SQL', 'Linux', 'Android', 'AOSP', 'Jetpack Compose', 'Docker', 'Bash', 'NGINX', 'Caddy', 'GitHub Actions', 'GitLab CI/CD', 'Gradle', 'Bazel', 'VoIP / SIP', 'Asterisk', 'WebSocket', 'IoT', 'یکپارچه‌سازی سخت‌افزار', 'FastAPI', 'Django', 'Flask', 'Node.js', 'PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Redis', 'Qt / QML', 'React', 'Next.js', 'React Native', 'Expo'] }, developing: { label: 'در حال یادگیری و گسترش تجربه', items: ['توسعهٔ بک‌اند با Go', 'سیستم‌های توزیع‌شده', 'معماری نرم‌افزار قابل‌اتکا'] }, note: 'فناوری‌های دیگر بر اساس تجربه و آشنایی درج‌شده در رزومه آمده‌اند و نشان‌دهندهٔ سطح مهارت یکسان نیستند.' },
  philosophy: { label: '۰۶ / اصول کاری', title: 'تصمیم‌های مهندسی باید در گذر زمان دوام بیاورند.', items: ['پیش از انتخاب فناوری، مسئله را بشناسید.', 'راهکار نگهداشت‌پذیر را به پیچیدگی غیرضروری ترجیح دهید.', 'فراتر از پیاده‌سازی، مسئولیت کار را بپذیرید.', 'از ابزارهای نو و گردش‌کارهای مبتنی بر هوش مصنوعی سنجیده استفاده کنید.'] },
  education: { label: '۰۷ / تحصیلات و زبان‌ها', title: 'پایه‌ای در طراحی سیستم‌های نرم‌افزاری.', degree: 'کارشناسی مهندسی کامپیوتر', specialization: 'گرایش طراحی سیستم‌های نرم‌افزاری', institution: 'دانشگاه آزاد اسلامی، واحد پردیس', year: '۲۰۲۶', yearNote: 'سال فارغ‌التحصیلی · میلادی', languages: 'زبان‌ها', english: 'انگلیسی', englishLevel: 'متوسط رو به بالا B2 · دارای گواهی EF SET' },
  contact: { label: '۰۸ / ارتباط', title: 'از یک پرسش خوب شروع کنیم.', body: 'برای فرصت‌های شغلی و گفت‌وگو دربارهٔ مهندسی بک‌اند و پلتفرم.', email: 'ایمیل', github: 'گیت‌هاب', linkedin: 'لینکدین' },
  footer: { name: 'مهدیار شکاری', title: 'مهندس نرم‌افزار · بک‌اند و پلتفرم', top: 'بازگشت به بالا ↑' },
};

export const portfolio: Record<Locale, PortfolioCopy> = { en, fa };
