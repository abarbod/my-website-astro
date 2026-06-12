// Bilingual dictionary + helpers. English at "/", Arabic at "/ar".
// Keep keys identical across locales so pages can render in either language.
import { PERSON } from "../consts";

export const languages = {
  en: "English",
  ar: "العربية",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

/** Visible brand name, localized — Arabic script on AR pages. */
export const brandName = (lang: Lang): string => (lang === "ar" ? PERSON.nameAr : PERSON.name);

// Right-to-left languages get <html dir="rtl">.
export const rtlLangs: Lang[] = ["ar"];
export const isRtl = (lang: Lang) => rtlLangs.includes(lang);

export const ui = {
  en: {
    // Navigation
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.resume": "Résumé",
    "nav.blog": "Blog",
    "nav.about": "About",
    "nav.contact": "Contact",

    // Global CTAs
    "cta.book": "Book a free call",
    "cta.work": "Work with me",
    "cta.seeWork": "See my work",
    "cta.whatsapp": "WhatsApp me",
    "cta.allProjects": "All projects",
    "cta.getInTouch": "Get in touch",
    "cta.viewResume": "View résumé",

    // Hero
    "hero.eyebrow": "ERP · Cloud · SaaS · Riyadh",
    "hero.title.pre": "Companies don't fail from lack of effort. They fail from ",
    "hero.title.em": "lack of a system",
    "hero.title.post": ".",
    "hero.subtitle":
      "I'm Ahmed Barabbud. I design and build the systems that fix that — ERP, process optimization, and business intelligence, built for Saudi businesses.",
    "hero.availability": "Available for select consulting & build projects",
    "hero.trust": "Working across",
    "hero.proof": "PMP-certified · 8+ years shipping · the systems behind 120% growth",
    "cta.note": "Free 20-minute call. You'll leave with a clear plan, not a pitch.",

    // Personal brand
    "me.eyebrow": "Meet Ahmed",
    "me.pov": "I don't just advise. I build it, and I own the outcome.",
    "me.body":
      "I started in customer service, taught myself to code, and grew into running the entire digital and operational backbone of a multi-branch group. Today I help Saudi businesses make that same leap — turning manual, messy operations into systems that scale. I stay hands-on: I architect the solution and write the code that runs it.",
    "me.more": "More about me",
    "me.c1": "ERP & Odoo",
    "me.c2": "ZATCA Phase 2",
    "me.c3": "Multi-tenant SaaS",
    "me.c4": "Cloud · AWS · OCI",

    // Proof / stats
    "stats.title": "Proven results",
    "stats.lead": "At Mawan I rebuilt a multi-branch group's operations — from paper and spreadsheets to one integrated ERP I designed, shipped, and still run today. What changed:",
    "stats.case": "Read the full Mawan case study",
    "stats.s1": "faster order processing",
    "stats.s2": "higher production efficiency",
    "stats.s3": "revenue growth supported",
    "stats.n1": "manual entry → one workflow",
    "stats.n2": "on the factory floor",
    "stats.n3": "over three years, across 3 sites",

    // Why me
    "why.title": "Why work with me",
    "why.1.t": "I architect and ship",
    "why.1.d": "Not just advice — I design the system and write the code that runs your business.",
    "why.2.t": "Built for Saudi Arabia",
    "why.2.d": "ZATCA Phase 2, Odoo, Arabic/RTL, multi-branch retail — I know the local terrain.",
    "why.3.t": "Delivered with PMP discipline",
    "why.3.d": "Clear scope, KPIs, and risk management. Projects that land on time and pay off.",

    // Services
    "services.title": "How I help",
    "services.subtitle": "From strategy to shipped system — end to end, with PMP discipline.",
    "services.pageIntro": "I help Saudi businesses replace manual work with systems that scale. Here's how I can help.",
    "services.notSure": "Not sure what you need?",
    "services.notSureBody": "Book a free 20-minute call and we'll figure out the right approach together.",
    "proc.title": "How we'd work together",
    "proc.1.t": "Call",
    "proc.1.d": "A free 20-minute call to understand your goal — and whether I'm the right fit.",
    "proc.2.t": "Plan",
    "proc.2.d": "A clear scope, timeline, and fixed price. You know exactly what you're getting.",
    "proc.3.t": "Ship",
    "proc.3.d": "I build and deliver, with steady updates and results you can measure.",

    // Work
    "work.building": "What I'm building",
    "work.buildingSub": "Products I design, ship, and run — live in production.",
    "work.featured": "Featured work",
    "work.live": "Live",

    // Leadership
    "lead.title": "What I lead",
    "lead.body":
      "At Mawan I own the digital and operational backbone of a multi-branch group — running delivery as a portfolio across the parent company, sister companies, and a real-estate business.",
    "lead.1.t": "Portfolio delivery",
    "lead.1.d": "Plan, sequence, and ship projects across multiple group entities on shared infrastructure.",
    "lead.2.t": "40+ person operation",
    "lead.2.d": "Retail, factory, sales, HR, finance, and IT — structured with RACI and PMP discipline.",
    "lead.3.t": "~700 units/day",
    "lead.3.d": "Architected a workload-based fair-distribution algorithm across production lines.",
    "lead.4.t": "Hybrid cloud",
    "lead.4.d": "On-prem + Oracle Cloud + AWS with high availability, DR, and Power BI reporting.",

    // Testimonials
    "testi.title": "What people say",

    // Writing strip
    "writing.title": "Latest writing",
    "writing.sub": "Practical notes on ERP, ZATCA, business intelligence, and delivery.",
    "writing.all": "All articles",
    "writing.by": "Written by",
    "writing.authorBio": "IT & ERP leader, software engineer, and PMP-certified consultant in Riyadh. I diagnose, build, and run the systems Saudi businesses grow on.",

    // Audience / trust
    "home.forWho": "For Saudi businesses — retail, manufacturing, contracting, and services — that have outgrown spreadsheets.",

    // Brand statement band
    "brand.line": "A leader sees the big picture. The system reveals the details.",

    // Quote
    "quote.body":
      "The hardest part of digital transformation was never the technology — it was designing something the team actually wanted to use. Get that right, and the results follow.",
    "quote.author": "— Ahmed, on the Mawan ERP rollout",

    // Lead magnet
    "magnet.title": "Free: ZATCA Phase 2 Readiness Checklist",
    "magnet.body": "A practical checklist to see if your business is ready for Saudi e-invoicing — no signup wall.",
    "magnet.cta": "Get the checklist",

    // Final CTA
    "final.title": "Have a project or a problem worth solving?",
    "final.body": "Tell me what you're building. I'll tell you how I'd ship it — and what it takes.",

    // Contact
    "contact.title": "Let's talk",
    "contact.subtitle": "Tell me what you're building or the problem you're solving. I usually reply within a day.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "What can I help with?",
    "contact.send": "Send message",
    "contact.sending": "Sending…",
    "contact.success": "Thanks — your message is on its way. I'll reply within a day.",
    "contact.error": "Something went wrong. Please email me directly instead.",
    "contact.notConfigured": "The form isn't connected yet — please email me directly below.",
    "contact.direct": "Prefer direct?",
    "contact.alsoOn": "Also on",
    "contact.reachDirect": "Reach me directly",
    "contact.orForm": "Or send a message",
    "contact.mailtoOpening": "Opening your email app…",
    "contact.privacy": "By sending, you agree to how your data is handled.",
    "nav.privacy": "Privacy",

    // Footer
    "footer.explore": "Explore",
    "footer.connect": "Connect",
    "footer.rss": "RSS feed",
    "footer.rights": "All rights reserved.",
    "footer.role": "IT & ERP Leader · Software Engineer · PMP",
    "footer.location": "Riyadh, Saudi Arabia",

    // Blog
    "blog.title": "Blog",
    "blog.intro": "Practical guides on ERP, Odoo, ZATCA e-invoicing, project delivery, and digital transformation for Saudi businesses.",
    "blog.read": "Read",
    "blog.by": "By",
    "blog.inShort": "In short",
    "blog.faqTitle": "Frequently asked questions",
    "blog.soon": "Posts coming soon.",
    "blog.crumb": "Blog",
    "blog.needHelp": "Want help with this for your business?",

    // Projects
    "projects.listTitle": "Projects & case studies",
    "projects.listIntro": "Real systems I designed, shipped, and ran — each one a problem, a build, and a measurable result.",
    "projects.crumb": "Projects",
    "projects.grpProducts": "Products & SaaS",
    "projects.grpSystems": "ERP, Data & Cloud",
    "projects.grpConsulting": "Consulting & Operations",
    "project.live": "Live site",
    "project.github": "GitHub",
    "project.cta": "Want something like this built? Let's talk",

    // Experience
    "exp.title": "Experience",
    "exp.intro": "8+ years building and running production systems — IT and project leadership, ERP delivery, and software engineering.",
    "exp.certs": "Certifications",
    "exp.skillsTitle": "How I work",
    "exp.full": "View full résumé",
  },

  ar: {
    // Navigation
    "nav.services": "الخدمات",
    "nav.projects": "المشاريع",
    "nav.experience": "الخبرات",
    "nav.resume": "السيرة الذاتية",
    "nav.blog": "المدونة",
    "nav.about": "نبذة عني",
    "nav.contact": "تواصل",

    // Global CTAs
    "cta.book": "احجز مكالمة مجانية",
    "cta.work": "لنعمل معاً",
    "cta.seeWork": "شاهد أعمالي",
    "cta.whatsapp": "راسلني على واتساب",
    "cta.allProjects": "كل المشاريع",
    "cta.getInTouch": "تواصل معي",
    "cta.viewResume": "السيرة الذاتية",

    // Hero
    "hero.eyebrow": "أنظمة المؤسسات · السحابة · البرمجيات · الرياض",
    "hero.title.pre": "الشركات لا تفشل بسبب نقص الجهد، بل بسبب ",
    "hero.title.em": "غياب النظام",
    "hero.title.post": ".",
    "hero.subtitle":
      "أنا أحمد باربود، وأبني الأنظمة التي تسدّ هذه الفجوة: تخطيط موارد المؤسسات، وتحسين العمليات، وذكاء الأعمال، وكلها مصمّمة للسوق السعودي.",
    "hero.availability": "متفرّغ حالياً لعددٍ محدود من مشاريع الاستشارة والبناء",
    "hero.trust": "أعمل على",
    "hero.proof": "حاصل على PMP · أكثر من ٨ سنوات · الأنظمة وراء نمو ١٢٠٪",
    "cta.note": "مكالمة مجانية في ٢٠ دقيقة. ستخرج منها بخطة واضحة، لا بعرض بيع.",

    // Personal brand
    "me.eyebrow": "تعرّف عليّ",
    "me.pov": "لا أكتفي بالاستشارة، بل أبني الحل بنفسي وأتحمّل مسؤولية نتيجته.",
    "me.body":
      "بدأت في خدمة العملاء، وعلّمت نفسي البرمجة، حتى صرت أُدير العمود الفقري الرقمي والتشغيلي لمجموعة متعددة الفروع. واليوم أساعد الشركات السعودية على القفزة نفسها: أحوّل العمليات اليدوية المتعثّرة إلى أنظمة تنمو معها. وأبقى قريباً من التنفيذ، أُصمّم الحل وأكتب الشيفرة التي تُشغّله.",
    "me.more": "المزيد عني",
    "me.c1": "أنظمة ERP وأودو",
    "me.c2": "هيئة الزكاة (المرحلة الثانية)",
    "me.c3": "منصّات SaaS",
    "me.c4": "السحابة · AWS · OCI",

    // Proof / stats
    "stats.title": "نتائج مثبتة",
    "stats.lead": "في مَوَان أعدتُ بناء عمليات مجموعة متعددة الفروع، من الورق وجداول البيانات إلى نظام ERP واحد صمّمته وأطلقته وما زلت أُديره اليوم. وهذا ما تغيّر:",
    "stats.case": "اطّلع على دراسة حالة مَوَان كاملة",
    "stats.s1": "معالجة أسرع للطلبات",
    "stats.s2": "كفاءة إنتاج أعلى",
    "stats.s3": "نمو في الإيرادات دعمتُه",
    "stats.n1": "بعد استبدال الإدخال اليدوي",
    "stats.n2": "في أرض المصنع",
    "stats.n3": "على مدى ثلاث سنوات، عبر ٣ مواقع",

    // Why me
    "why.title": "لماذا تختارني",
    "why.1.t": "أُصمّم وأُنفّذ بنفسي",
    "why.1.d": "لا أكتفي بالنصيحة، بل أُصمّم النظام وأكتب الشيفرة التي تُشغّل عملك يوماً بيوم.",
    "why.2.t": "مبنيّ للسوق السعودي",
    "why.2.d": "أعرف أرض الميدان: المرحلة الثانية لهيئة الزكاة، وأودو، والعربية، والتجزئة متعددة الفروع.",
    "why.3.t": "تسليم بانضباط PMP",
    "why.3.d": "أضع نطاقاً واضحاً ومؤشرات أداء وإدارة مخاطر، وأُسلّم المشاريع في وقتها فتؤتي ثمارها.",

    // Services
    "services.title": "كيف أساعدك",
    "services.subtitle": "من الفكرة إلى نظامٍ يعمل، من البداية إلى النهاية وبانضباط PMP.",
    "services.pageIntro": "أساعد الشركات السعودية على ترك العمل اليدوي والانتقال إلى أنظمة تنمو معها. وإليك كيف أقدر أساعدك.",
    "services.notSure": "ما زلت غير متأكد مما تحتاج؟",
    "services.notSureBody": "احجز مكالمة مجانية في ٢٠ دقيقة، ولنحدّد المسار الأنسب لك معاً.",
    "proc.title": "كيف نعمل معاً",
    "proc.1.t": "مكالمة",
    "proc.1.d": "مكالمة مجانية في ٢٠ دقيقة لأفهم هدفك، وهل أنا الأنسب له.",
    "proc.2.t": "خطة",
    "proc.2.d": "نطاق واضح وجدول وسعر ثابت. تعرف تماماً ما الذي ستحصل عليه.",
    "proc.3.t": "تنفيذ",
    "proc.3.d": "أبني وأُسلّم، مع تحديثات منتظمة ونتائج تستطيع قياسها.",

    // Work
    "work.building": "ما أبنيه الآن",
    "work.buildingSub": "منتجات صمّمتها وأطلقتها وأُديرها، وتعمل اليوم في الإنتاج.",
    "work.featured": "أعمال مختارة",
    "work.live": "مباشر",

    // Leadership
    "lead.title": "ما أقوده",
    "lead.body":
      "في مَوَان أُدير العمود الفقري الرقمي والتشغيلي لمجموعة متعددة الفروع، وأقود التسليم كمحفظة مشاريع تمتدّ من الشركة الأم إلى الشركات الشقيقة وشركة عقارية.",
    "lead.1.t": "إدارة محفظة المشاريع",
    "lead.1.d": "أخطّط المشاريع وأرتّبها وأُسلّمها عبر عدة شركات في المجموعة على بنية تحتية واحدة.",
    "lead.2.t": "فريق يزيد على ٤٠ شخصاً",
    "lead.2.d": "تجزئة ومصنع ومبيعات وموارد بشرية ومالية وتقنية، نظّمتها بإطار RACI وانضباط PMP.",
    "lead.3.t": "نحو ٧٠٠ وحدة يومياً",
    "lead.3.d": "صمّمت خوارزمية توزّع العمل بعدالة على خطوط الإنتاج بحسب الحِمل.",
    "lead.4.t": "سحابة هجينة",
    "lead.4.d": "خوادم محلية وأوراكل كلاود وAWS، بتوافرٍ عالٍ وخطة تعافٍ وتقارير Power BI.",

    // Testimonials
    "testi.title": "آراء من تعاملوا معي",

    // Writing strip
    "writing.title": "أحدث المقالات",
    "writing.sub": "ملاحظات عملية في أنظمة ERP وهيئة الزكاة وذكاء الأعمال والتسليم.",
    "writing.all": "كل المقالات",
    "writing.by": "بقلم",
    "writing.authorBio": "قائد تقنية معلومات وأنظمة مؤسسات، ومهندس برمجيات، ومستشار حاصل على PMP في الرياض. أُشخّص وأبني وأُشغّل الأنظمة التي تنمو بها الأعمال السعودية.",

    // Audience / trust
    "home.forWho": "للأعمال السعودية في التجزئة والتصنيع والمقاولات والخدمات، التي تجاوزت مرحلة جداول البيانات.",

    // Brand statement band
    "brand.line": "القائد يرى الصورة الكبرى، لكن النظام يكشف التفاصيل.",

    // Quote
    "quote.body":
      "أصعب ما في التحول الرقمي لم يكن التقنية يوماً، بل أن تصمّم شيئاً يرغب الفريق فعلاً في استخدامه. اضبط هذه النقطة، وتأتي النتائج تباعاً.",
    "quote.author": "أحمد، من تجربة إطلاق نظام مَوَان",

    // Lead magnet
    "magnet.title": "مجاناً: قائمة جاهزية المرحلة الثانية لهيئة الزكاة",
    "magnet.body": "قائمة عملية تكشف مدى جاهزية عملك للفوترة الإلكترونية، دون أي تسجيل إلزامي.",
    "magnet.cta": "احصل على القائمة",

    // Final CTA
    "final.title": "لديك مشروع أو مشكلة تستحق الحل؟",
    "final.body": "أخبرني بما تبنيه، وسأقول لك كيف أُنفّذه وما الذي يتطلّبه فعلاً.",

    // Contact
    "contact.title": "لنتحدّث",
    "contact.subtitle": "أخبرني بما تبنيه أو بالمشكلة التي تشغلك، وعادةً أردّ خلال يوم.",
    "contact.name": "الاسم",
    "contact.email": "البريد الإلكتروني",
    "contact.message": "بماذا يمكنني مساعدتك؟",
    "contact.send": "إرسال الرسالة",
    "contact.sending": "جارٍ الإرسال…",
    "contact.success": "شكراً لك، رسالتك في طريقها إليّ وسأردّ خلال يوم.",
    "contact.error": "حدث خطأ ما، فراسلني عبر البريد مباشرةً من فضلك.",
    "contact.notConfigured": "النموذج غير مُفعّل بعد، فراسلني عبر البريد أدناه.",
    "contact.direct": "تفضّل التواصل المباشر؟",
    "contact.alsoOn": "تجدني أيضاً على",
    "contact.reachDirect": "تواصل معي مباشرة",
    "contact.orForm": "أو أرسل رسالة",
    "contact.mailtoOpening": "نفتح تطبيق بريدك…",
    "contact.privacy": "بإرسالك الرسالة، توافق على طريقة التعامل مع بياناتك.",
    "nav.privacy": "الخصوصية",

    // Footer
    "footer.explore": "استكشف",
    "footer.connect": "تواصل",
    "footer.rss": "خلاصة RSS",
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.role": "قائد تقنية معلومات وأنظمة مؤسسات · مهندس برمجيات · PMP",
    "footer.location": "الرياض، المملكة العربية السعودية",

    // Blog
    "blog.title": "المدونة",
    "blog.intro": "أدلّة عملية حول أنظمة ERP، وأودو، والفوترة الإلكترونية لهيئة الزكاة، وإدارة المشاريع، والتحول الرقمي للشركات السعودية.",
    "blog.read": "اقرأ",
    "blog.by": "بقلم",
    "blog.inShort": "باختصار",
    "blog.faqTitle": "الأسئلة الشائعة",
    "blog.soon": "مقالات قادمة قريباً.",
    "blog.crumb": "المدونة",
    "blog.needHelp": "تحتاج مساعدة في هذا الموضوع لمنشأتك؟",

    // Projects
    "projects.listTitle": "المشاريع ودراسات الحالة",
    "projects.listIntro": "أنظمة حقيقية صمّمتها وأطلقتها وأدرتها، كل واحدة منها مشكلة وحلٌّ مبنيّ ونتيجة تُقاس.",
    "projects.crumb": "المشاريع",
    "projects.grpProducts": "منتجات وحلول SaaS",
    "projects.grpSystems": "أنظمة ERP والبيانات والسحابة",
    "projects.grpConsulting": "الاستشارات والعمليات",
    "project.live": "الموقع المباشر",
    "project.github": "GitHub",
    "project.cta": "تريد بناء شيء مماثل؟ لنتحدّث",

    // Experience
    "exp.title": "الخبرات",
    "exp.intro": "أكثر من ٨ سنوات أبني وأُشغّل أنظمة تعمل في بيئات حقيقية: قيادة تقنية وإدارة مشاريع، وتسليم أنظمة ERP، وهندسة برمجيات.",
    "exp.certs": "الشهادات",
    "exp.skillsTitle": "كيف أعمل",
    "exp.full": "عرض السيرة الذاتية كاملة",
  },
} as const;

type UIKey = keyof (typeof ui)["en"];

/** Detect the active language from the URL path (/ar/... → "ar"). */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split("/");
  if (seg in languages) return seg as Lang;
  return defaultLang;
}

/** Returns a translator t("key") bound to a language, falling back to English. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? ui[defaultLang][key];
  };
}

/** Build a locale-aware path. EN stays at "/path", others get "/ar/path". */
export function localizePath(path: string, lang: Lang): string {
  const clean = "/" + path.replace(/^\/+/, "");
  if (lang === defaultLang) return clean === "/" ? "/" : clean;
  return clean === "/" ? `/${lang}` : `/${lang}${clean}`;
}

/** Strip any locale prefix to get the canonical (English) path. */
export function unlocalizePath(pathname: string): string {
  const parts = pathname.split("/");
  if (parts[1] in languages && parts[1] !== defaultLang) {
    return "/" + parts.slice(2).join("/");
  }
  return pathname;
}

// All routes exist in both languages. Static routes are listed; dynamic
// detail pages (/blog/*, /projects/*) match by prefix.
export const localizedRoutes = [
  "/", "/services", "/about", "/contact",
  "/projects", "/resume", "/blog", "/privacy",
];

export function isLocalizedRoute(path: string): boolean {
  const base = unlocalizePath(path);
  if (localizedRoutes.includes(base)) return true;
  return base.startsWith("/blog/") || base.startsWith("/projects/");
}

/** Locale-aware href: localizes routes that exist in both languages,
 *  otherwise returns the canonical English path (prevents 404s). */
export function navHref(path: string, lang: Lang): string {
  return isLocalizedRoute(path) ? localizePath(path, lang) : path;
}
