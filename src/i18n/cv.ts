// Bilingual CV data — single source for the Résumé page.
import type { Lang } from "./ui";

export interface Role {
  title: string;
  org: string;
  dates: string;
  points: string[];
}

interface CV {
  summary: string;
  roles: Role[];
  pmTitle: string;
  pm: string[];
  adminTitle: string;
  admin: string[];
  projectsTitle: string;
  projects: string[];
  certs: string[];
  education: string;
  educationSchool: string;
  languages: string;
}

export const CV: Record<Lang, CV> = {
  en: {
    summary:
      "PMP-certified IT and ERP leader with 8+ years delivering IT, ERP, and software projects on time and on budget. I own the digital and operational backbone of a scaling multi-branch group — planning scope, managing vendors, and leading cross-functional teams across production, sales, finance, and HR. My delivery cut order-processing time 40%, lifted production efficiency 30%, and supported 120% revenue growth.",
    roles: [
      {
        title: "Senior Manager, IT & Purchasing",
        org: "Mawan Co.",
        dates: "Sep 2019 – Present · Riyadh",
        points: [
          "Own IT and business projects end to end for a multi-branch group — planning scope, timelines, and budgets, then delivering across sales, production, finance, and HR.",
          "Run delivery as a portfolio across the parent company, sister companies, and a real-estate business on shared infrastructure, reporting to group ownership.",
          "Built a custom Laravel ERP integrated with Qoyod, Jisr, POS, SMS, and labeling — cut order-processing time 40% and lifted production efficiency 30%.",
          "Architected a workload-based fair-distribution algorithm across production lines (~700 units/day).",
          "Drove the digital transformation behind 120% revenue growth over three years and a faster multi-branch rollout (Riyadh, Jeddah, factory).",
          "Architected and manage a hybrid cloud (on-prem + Oracle Cloud + AWS) with high availability and disaster recovery.",
          "Structured departments with RACI; ran international procurement and vendor negotiations; built Power BI dashboards and SQL analytics for executive reporting.",
        ],
      },
      {
        title: "Software Developer",
        org: "Digital Commerce Co. Ltd",
        dates: "2018 – Sep 2019 · Riyadh",
        points: [
          "Delivered e-commerce and logistics platforms (PHP/Laravel, Vue.js, MySQL) that improved transaction efficiency and fulfillment speed.",
          "Built a purchasing and shipping automation platform for Gulf-market Amazon sellers, integrating carrier and payment APIs.",
          "Built API integrations that streamlined inventory tracking and payment processing.",
        ],
      },
      {
        title: "Customer Service Quality Supervisor",
        org: "Digital Commerce Co. Ltd",
        dates: "Jun 2015 – 2018 · Riyadh",
        points: [
          "Coordinated across IT, logistics, and sales to resolve complex, escalated issues — work that led into systems delivery.",
          "Monitored service-quality KPIs and delivered improvements that reduced response errors.",
          "Ran training on service policies and procedures across support teams.",
        ],
      },
    ],
    pmTitle: "Project & program management",
    pm: [
      "PMP-certified; Agile (Scrum/Kanban) and Waterfall delivery.",
      "Scope, schedule, and cost control with clear KPIs and lessons-learned.",
      "Risk management and proactive mitigation across multi-entity portfolios.",
      "Stakeholder and executive reporting; requirements gathering and sign-off.",
      "RACI-based accountability and structured change management.",
    ],
    adminTitle: "Administrative & operational leadership",
    admin: [
      "International procurement and supplier negotiation across product lines.",
      "Departmental structuring, policies, SOPs, and workflow design.",
      "Vendor and contract management; budgeting and cost governance.",
      "Team leadership and training across a 40+ person operation.",
      "Executive decision-support with Power BI dashboards and SQL analytics.",
    ],
    projectsTitle: "Key projects",
    projects: [
      "Full ERP System (Mawan): Laravel + Qoyod + Jisr integrating manufacturing, sales, inventory, HR, and financial reporting.",
      "Odoo ERP Implementation: end-to-end setup across manufacturing, inventory, sales, and accounting, with data migration and onboarding.",
      "Hybrid Cloud Architecture: on-prem + OCI + AWS with high availability, disaster recovery, and cost governance.",
    ],
    certs: [
      "PMP® — Project Management Professional (PMI)",
      "Odoo ERP Setup, Configuration & Integration",
      "Oracle Cloud / VMware",
    ],
    education: "Bachelor's in Business Administration, 2019",
    educationSchool: "Taibah University, Saudi Arabia",
    languages: "Arabic — Native · English — Advanced (business communication)",
  },
  ar: {
    summary:
      "قائد تقنية معلومات وأنظمة مؤسسات حاصل على PMP، بخبرة أكثر من ٨ سنوات في تسليم مشاريع تقنية وERP وبرمجيات في وقتها وضمن ميزانيتها. أملك العمود الفقري الرقمي والتشغيلي لمجموعة متعددة الفروع آخذة في النمو، فأخطّط النطاق وأُدير المورّدين وأقود فرقاً متعدّدة الوظائف عبر الإنتاج والمبيعات والمالية والموارد البشرية. وقد خفّض تسليمي زمن معالجة الطلبات ٤٠٪، ورفع كفاءة الإنتاج ٣٠٪، ودعم نمواً في الإيرادات بنسبة ١٢٠٪.",
    roles: [
      {
        title: "مدير أول، تقنية المعلومات والمشتريات",
        org: "شركة مَوَان",
        dates: "سبتمبر ٢٠١٩ – حتى الآن · الرياض",
        points: [
          "أملك مشاريع التقنية والأعمال من البداية إلى النهاية لمجموعة متعددة الفروع، فأخطّط النطاق والجداول والميزانيات ثم أُسلّمها عبر المبيعات والإنتاج والمالية والموارد البشرية.",
          "أُدير التسليم كمحفظة مشاريع عبر الشركة الأم والشركات الشقيقة وشركة عقارية على بنية تحتية مشتركة، مع رفع التقارير إلى ملّاك المجموعة.",
          "بنيت نظام ERP مخصّصاً باستخدام Laravel، متكاملاً مع قيود وجِسر ونقاط البيع والرسائل والملصقات، فخفّض زمن معالجة الطلبات ٤٠٪ ورفع كفاءة الإنتاج ٣٠٪.",
          "صمّمت خوارزمية توزّع العمل بعدالة على خطوط الإنتاج بحسب الحِمل (نحو ٧٠٠ وحدة يومياً).",
          "قُدت التحوّل الرقمي وراء نمو في الإيرادات بنسبة ١٢٠٪ خلال ثلاث سنوات، وتوسّعاً أسرع عبر الفروع (الرياض وجدة والمصنع).",
          "صمّمت وأُدير سحابة هجينة (خوادم محلية وأوراكل كلاود وAWS) بتوافر عالٍ وخطة تعافٍ من الكوارث.",
          "نظّمت الأقسام بإطار RACI؛ وأدرت المشتريات الدولية ومفاوضات المورّدين؛ وبنيت لوحات Power BI وتحليلات SQL لتقارير الإدارة العليا.",
        ],
      },
      {
        title: "مطوّر برمجيات",
        org: "شركة التجارة الرقمية المحدودة",
        dates: "٢٠١٨ – سبتمبر ٢٠١٩ · الرياض",
        points: [
          "سلّمت منصّات تجارة إلكترونية ولوجستيات (PHP/Laravel، Vue.js، MySQL) حسّنت كفاءة المعاملات وسرعة التنفيذ.",
          "بنيت منصّة أتمتة شراء وشحن لبائعي أمازون في السوق الخليجي، مع ربط واجهات شركات الشحن والدفع.",
          "بنيت تكاملات برمجية بسّطت تتبّع المخزون ومعالجة المدفوعات.",
        ],
      },
      {
        title: "مشرف جودة خدمة العملاء",
        org: "شركة التجارة الرقمية المحدودة",
        dates: "يونيو ٢٠١٥ – ٢٠١٨ · الرياض",
        points: [
          "نسّقت بين التقنية واللوجستيات والمبيعات لحلّ القضايا المعقّدة والمصعّدة، وهو عمل قادني إلى تسليم الأنظمة.",
          "تابعت مؤشّرات جودة الخدمة وقدّمت تحسينات خفّضت أخطاء الاستجابة.",
          "أدرت تدريباً على سياسات الخدمة وإجراءاتها عبر فرق الدعم.",
        ],
      },
    ],
    pmTitle: "إدارة المشاريع والبرامج",
    pm: [
      "حاصل على PMP؛ تسليم رشيق (Scrum/Kanban) وتقليدي (Waterfall).",
      "ضبط النطاق والجدول والتكلفة بمؤشّرات أداء واضحة ودروس مستفادة.",
      "إدارة المخاطر والتخفيف الاستباقي عبر محافظ متعدّدة الكيانات.",
      "رفع التقارير لأصحاب المصلحة والإدارة العليا؛ وجمع المتطلّبات واعتمادها.",
      "مساءلة قائمة على RACI وإدارة تغيير منظّمة.",
    ],
    adminTitle: "القيادة الإدارية والتشغيلية",
    admin: [
      "مشتريات دولية ومفاوضات مورّدين عبر خطوط المنتجات.",
      "هيكلة الأقسام، والسياسات، وإجراءات التشغيل، وتصميم سير العمل.",
      "إدارة المورّدين والعقود؛ والموازنات وحوكمة التكاليف.",
      "قيادة الفرق والتدريب عبر عملية تضمّ أكثر من ٤٠ شخصاً.",
      "دعم قرارات الإدارة بلوحات Power BI وتحليلات SQL.",
    ],
    projectsTitle: "أبرز المشاريع",
    projects: [
      "نظام ERP كامل (مَوَان): مبنيّ على Laravel ومتكامل مع قيود وجِسر، يربط التصنيع والمبيعات والمخزون والموارد البشرية والتقارير المالية.",
      "تطبيق أودو ERP: إعداد كامل عبر التصنيع والمخزون والمبيعات والمحاسبة، مع ترحيل البيانات والتدريب.",
      "معمارية سحابة هجينة: خوادم محلية وأوراكل كلاود وAWS، بتوافر عالٍ وخطة تعافٍ وحوكمة للتكاليف.",
    ],
    certs: [
      "شهادة PMP لإدارة المشاريع (PMI)",
      "إعداد أودو ERP وتهيئته وتكامله",
      "أوراكل كلاود / VMware",
    ],
    education: "بكالوريوس إدارة أعمال، ٢٠١٩",
    educationSchool: "جامعة طيبة، السعودية",
    languages: "العربية: اللغة الأم · الإنجليزية: متقدّمة (لغة أعمال)",
  },
};
