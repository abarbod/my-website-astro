// Bilingual service offers — rendered on the homepage and /services in both languages.
import type { Lang } from "./ui";

export interface ServiceOffer {
  title: string;
  description: string;
  outcome: string;
}

export const SERVICES: Record<Lang, ServiceOffer[]> = {
  en: [
    {
      title: "Business Diagnosis",
      description:
        "Before any software: I review your operations, analyze profitability, and surface the performance gaps — delivered as a clear executive diagnostic report.",
      outcome: "Know exactly where you're losing money.",
    },
    {
      title: "ERP Implementation",
      description:
        "Run sales, inventory, accounting, and HR from one system instead of juggling separate programs and spreadsheets. I set it up, integrate it, train your team, and take it live — Odoo or a custom build in Laravel, Python, and TypeScript.",
      outcome: "One system that runs the whole business.",
    },
    {
      title: "Process Optimization",
      description:
        "Re-engineer procedures, cut waste, and tighten the purchase-to-production flow so the business runs lean and predictable.",
      outcome: "Less waste, a faster cycle.",
    },
    {
      title: "Business Intelligence",
      description:
        "See your sales, profit, and branch performance the moment you log in, instead of waiting on reports someone assembles by hand. Executive dashboards and detailed profitability analysis, built on data you can trust.",
      outcome: "Decisions backed by data, not guesswork.",
    },
    {
      title: "Custom Software & SaaS",
      description:
        "When off-the-shelf won't fit, I build it — production web apps and multi-tenant SaaS in Laravel, Python, and TypeScript, with the APIs and cloud to run them.",
      outcome: "Software shaped around how you actually work.",
    },
    {
      title: "ZATCA Phase 2 Compliance",
      description:
        "Get compliant with Saudi ZATCA Phase 2 e-invoicing. POS and ERP integration, e-invoice generation, and continuous compliance monitoring.",
      outcome: "ZATCA-ready, without the headache.",
    },
  ],
  ar: [
    {
      title: "تحليل وتشخيص الأعمال",
      description:
        "قبل أي برمجيات، أراجع عملياتك الحالية، وأحلّل الربحية، وأكشف مواطن الخلل في الأداء، ثم أُسلّمك تقريراً تنفيذياً واضحاً.",
      outcome: "تعرف بالضبط أين تخسر مالك.",
    },
    {
      title: "تنفيذ أنظمة ERP",
      description:
        "تتابع المبيعات والمخزون والمحاسبة والموارد البشرية من نظام واحد، بدل التنقّل بين برامج وجداول متفرّقة. أُعدّه وأربطه وأدرّب فريقك وأُطلقه على أرض الواقع، بأودو أو بنظام مخصّص أطوّره باستخدام Laravel وPython وTypeScript.",
      outcome: "نظام واحد يُدير عملك كله.",
    },
    {
      title: "تحسين العمليات",
      description:
        "أعيد هندسة الإجراءات، وأقلّل الهدر، وأضبط تدفّق الشراء والإنتاج، حتى يسير العمل بسلاسة وبلا مفاجآت.",
      outcome: "هدر أقل، ودورة عمل أسرع.",
    },
    {
      title: "ذكاء الأعمال والتقارير",
      description:
        "ترى مبيعاتك وأرباحك وأداء فروعك فور دخولك، بدل انتظار تقارير تُجمَع يدوياً. لوحات متابعة للإدارة وتحليل ربحية مفصّل، مبنية على بيانات تثق بها.",
      outcome: "قرارات تستند إلى الأرقام لا إلى التخمين.",
    },
    {
      title: "برمجيات مخصّصة وحلول SaaS",
      description:
        "حين لا تجد حلاً جاهزاً يناسبك، أبنيه لك من الصفر: تطبيقات ويب ومنصّات SaaS تخدم عدّة منشآت على نظام واحد، أطوّرها باستخدام Laravel وPython وTypeScript، مع الواجهات البرمجية والبنية السحابية التي تشغّلها.",
      outcome: "برمجيات مبنية على طريقة عملك الفعلية.",
    },
    {
      title: "الامتثال للمرحلة الثانية من هيئة الزكاة",
      description:
        "أجعل عملك متوافقاً مع الفوترة الإلكترونية في مرحلتها الثانية: أربط نقاط البيع وأنظمة ERP، وأُصدر الفواتير الإلكترونية، وأتابع الامتثال أولاً بأول.",
      outcome: "جاهزية كاملة لهيئة الزكاة، دون عناء.",
    },
  ],
};
