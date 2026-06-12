// Service FAQ — objection-handling, shown on /services and emitted as FAQPage schema.
import type { Lang } from "./ui";

export interface QA { q: string; a: string; }

export const SERVICE_FAQS: Record<Lang, QA[]> = {
  en: [
    {
      q: "How do we get started?",
      a: "With a free 20-minute call. We talk through your goal, I tell you honestly whether I'm the right fit, and if so we agree a small, fixed-scope first phase.",
    },
    {
      q: "How much does it cost?",
      a: "Every engagement begins with a fixed-scope first phase, priced after our call — so you know the cost before any work starts. No open-ended hourly surprises.",
    },
    {
      q: "Do you work with small and mid-sized businesses?",
      a: "Yes. Saudi SMEs are my focus — across retail, manufacturing, contracting, and services. The approach scales from a single process fix to a full ERP.",
    },
    {
      q: "Do you only advise, or do you build it too?",
      a: "Both. I diagnose and advise, then build and run the system myself. You get one accountable person from strategy to go-live, not a hand-off chain.",
    },
    {
      q: "Can you get us compliant with ZATCA Phase 2?",
      a: "Yes. I integrate e-invoicing with your POS or ERP and can monitor compliance continuously, so it doesn't quietly break after go-live.",
    },
    {
      q: "Are you remote or on-site?",
      a: "I'm based in Riyadh and work across Saudi Arabia — on-site where it helps, remote where it's faster.",
    },
  ],
  ar: [
    {
      q: "كيف نبدأ؟",
      a: "بمكالمة مجانية في ٢٠ دقيقة. نتحدّث عن هدفك، وأخبرك بصدق إن كنت الأنسب له، فإن كان كذلك نتّفق على مرحلة أولى صغيرة بنطاق ثابت.",
    },
    {
      q: "كم التكلفة؟",
      a: "كل عمل يبدأ بمرحلة أولى بنطاق ثابت، يُحدَّد سعرها بعد مكالمتنا، فتعرف التكلفة قبل أن يبدأ أي عمل. بلا مفاجآت مفتوحة بالساعة.",
    },
    {
      q: "هل تعمل مع المنشآت الصغيرة والمتوسطة؟",
      a: "نعم. المنشآت السعودية الصغيرة والمتوسطة محور عملي، في التجزئة والتصنيع والمقاولات والخدمات. والنهج يتوسّع من إصلاح عملية واحدة إلى نظام ERP كامل.",
    },
    {
      q: "هل تكتفي بالاستشارة أم تبني أيضاً؟",
      a: "الاثنان. أُشخّص وأستشير، ثم أبني النظام وأُشغّله بنفسي. تحصل على شخص واحد مسؤول من الاستراتيجية إلى الإطلاق، لا سلسلة تسليم.",
    },
    {
      q: "هل تجعلنا متوافقين مع المرحلة الثانية لهيئة الزكاة؟",
      a: "نعم. أربط الفوترة الإلكترونية بنقاط البيع أو نظام ERP لديك، وأستطيع متابعة الامتثال باستمرار حتى لا ينكسر بصمت بعد الإطلاق.",
    },
    {
      q: "هل تعمل عن بُعد أم في الموقع؟",
      a: "مقرّي الرياض وأعمل في أنحاء السعودية، حضورياً حيث يفيد، وعن بُعد حيث يكون أسرع.",
    },
  ],
};
