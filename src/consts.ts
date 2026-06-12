// Central site configuration — single source of truth for SEO + branding.
export const SITE_URL = "https://ahmedbarabbud.com";

export const PERSON = {
  name: "Ahmed Barabbud",
  nameAr: "أحمد باربود",
  firstName: "Ahmed",
  lastName: "Barabbud",
  jobTitle: "IT & ERP Leader · Software Engineer · PMP",
  email: "ahmedbarabbud@gmail.com",
  phone: "+966 598 011 621",
  city: "Riyadh",
  region: "Riyadh Province",
  country: "Saudi Arabia",
  // sameAs links bind the entity "Ahmed Barabbud" across the web for search + AI.
  sameAs: [
    "https://www.linkedin.com/in/abarbod",
    "https://github.com/abarbod",
  ],
  knowsAbout: [
    "IT Leadership",
    "ERP Implementation",
    "Program & Portfolio Management",
    "Odoo",
    "ZATCA Phase 2 e-Invoicing",
    "Digital Transformation",
    "Laravel",
    "Python",
    "Cloud Infrastructure (AWS, Oracle Cloud)",
    "Multi-tenant SaaS",
    "Project Management (PMP)",
  ],
  credential: "PMP (Project Management Professional), PMI",
  // Personal-brand bits used in the hero/about
  initials: "AB",
  availability: "Available for select consulting & build projects",
  yearsExperience: "8+",
  whatsapp: "https://wa.me/966598011621",
};

export const SITE = {
  title: "Ahmed Barabbud — ERP, Software & Digital Transformation · Riyadh",
  tagline: "Companies don't fail from lack of effort. They fail from lack of a system.",
  description:
    "Ahmed Barabbud is a Riyadh-based IT & ERP leader, software engineer, and PMP-certified consultant. I diagnose, build, and run the ERP, custom software, business-intelligence, and ZATCA-compliant systems Saudi businesses grow on.",
  locale: "en",
  ogImage: "/og-default.png",
};

// Booking link for the primary "Book a call" CTA. Paste a Calendly (or similar)
// URL to enable one-click scheduling; otherwise CTAs fall back to /contact.
export const BOOKING_URL = ""; // e.g. "https://calendly.com/ahmedbarabbud/intro"

// Hero portrait. Drop a square photo at public/portrait.jpg and set this to true
// for an instant trust boost; until then the branded monogram shows instead.
export const PORTRAIT = {
  enabled: true,
  src: "/portrait.jpg",
};

// Contact form. Create a free form at https://formspree.io and paste its ID here
// (the part after /f/ in your endpoint). Until set, the form shows a friendly notice
// and falls back to the direct email link.
export const FORMSPREE_ID = "YOUR_FORM_ID";

// Optional privacy-friendly analytics. Set `domain` to enable Plausible
// (or leave empty to ship with no tracking script). Self-host or use plausible.io.
export const ANALYTICS = {
  plausibleDomain: "", // e.g. "ahmedbarabbud.com"
  plausibleSrc: "https://plausible.io/js/script.js",
};

// Primary navigation
export const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Résumé" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
