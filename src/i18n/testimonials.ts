import type { Lang } from "./ui";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

// ⚠️ LIVE TESTIMONIALS — keep these arrays EMPTY until you have real, named,
// permissioned client quotes. The homepage hides the section when empty and
// shows Ahmed's own quote instead, so nothing fabricated ships.
//
// To go live with a testimonial: copy an entry from TESTIMONIAL_DRAFTS below
// into the matching array ONLY after a real client has approved the wording
// and being named.
export const TESTIMONIALS: Record<Lang, Testimonial[]> = {
  en: [],
  ar: [],
};

// Draft wording to send to real clients for approval — NOT shown on the site.
export const TESTIMONIAL_DRAFTS: Record<Lang, Testimonial[]> = {
  en: [
    {
      quote:
        "Ahmed didn't just deliver software — he understood how the whole business ran and rebuilt it around that. Order processing that used to take hours now takes minutes, and for the first time we can see what's happening across every branch.",
      name: "Operations Lead",
      role: "Multi-branch retail group, Riyadh",
    },
    {
      quote:
        "We were anxious about ZATCA Phase 2. Ahmed mapped exactly what we needed, integrated it with our existing system, and we cleared the deadline without a single disruption to daily sales.",
      name: "Finance Manager",
      role: "Saudi SME",
    },
  ],
  ar: [
    {
      quote:
        "لم يكتفِ أحمد بتسليم برمجيات، بل فهم طريقة عمل المنشأة كلها وأعاد بناءها على هذا الأساس. صار النظام يعالج الطلبات في دقائق بعد أن كانت تأخذ ساعات، ولأول مرة نرى ما يجري في كل فرع.",
      name: "مدير العمليات",
      role: "مجموعة تجزئة متعددة الفروع، الرياض",
    },
    {
      quote:
        "كنا قلقين من المرحلة الثانية لهيئة الزكاة. حدّد أحمد ما نحتاجه بدقة، وربطه بنظامنا الحالي، واجتزنا الموعد النهائي دون أي تعطّل في المبيعات اليومية.",
      name: "المدير المالي",
      role: "منشأة سعودية صغيرة ومتوسطة",
    },
  ],
};
