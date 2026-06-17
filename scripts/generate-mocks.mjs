// Generates branded mock images (project thumbnails + portrait) into public/.
// Run: node scripts/generate-mocks.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdirSync } from "node:fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pub = join(__dirname, "..", "public");
const projDir = join(pub, "projects");
mkdirSync(projDir, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const grid = (w, h) =>
  `<g stroke="#ffffff" stroke-opacity="0.07" stroke-width="1">
    ${Array.from({ length: Math.ceil(w / 40) }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="${h}"/>`).join("")}
    ${Array.from({ length: Math.ceil(h / 40) }, (_, i) => `<line x1="0" y1="${i * 40}" x2="${w}" y2="${i * 40}"/>`).join("")}
  </g>`;

const projects = [
  { slug: "mawan-erp", name: "Mawan ERP", tag: "Custom Laravel ERP", c1: "#1d4ed8", c2: "#0ea5e9" },
  { slug: "airsynthix", name: "AirSynthix", tag: "AI crew scheduling", c1: "#0f172a", c2: "#1d4ed8" },
  { slug: "saj", name: "Saj · صاج", tag: "WhatsApp ordering", c1: "#0ea5e9", c2: "#22d3ee" },
  { slug: "mysheetapi", name: "MySheetAPI", tag: "Sheets to REST API", c1: "#1e40af", c2: "#6366f1" },
  { slug: "zatca-platform", name: "ZATCA Phase 2", tag: "e-Invoicing compliance", c1: "#0369a1", c2: "#0ea5e9" },
  { slug: "aquila", name: "Aquila", tag: "Insurance pricing engine", c1: "#334155", c2: "#1d4ed8" },
  { slug: "zatca-pos-direct", name: "ZATCA POS Direct", tag: "Odoo e-invoicing module", c1: "#0369a1", c2: "#06b6d4" },
  { slug: "workload-algorithm", name: "Workload Engine", tag: "Fair distribution", c1: "#7c3aed", c2: "#2563eb" },
  { slug: "hybrid-cloud", name: "Hybrid Cloud", tag: "On-prem + OCI + AWS", c1: "#0f172a", c2: "#0ea5e9" },
  { slug: "bi-dashboards", name: "BI Dashboards", tag: "Power BI · profitability", c1: "#1e40af", c2: "#38bdf8" },
  { slug: "ecommerce-logistics", name: "E-Commerce", tag: "Laravel · Vue logistics", c1: "#1d4ed8", c2: "#22d3ee" },
  { slug: "amazon-automation", name: "Seller Automation", tag: "Purchasing & shipping", c1: "#334155", c2: "#0ea5e9" },
  { slug: "business-diagnosis", name: "Business Diagnosis", tag: "Profitability review", c1: "#155e75", c2: "#2563eb" },
  { slug: "process-optimization", name: "Process Optimization", tag: "Lean re-engineering", c1: "#1e3a8a", c2: "#06b6d4" },
];

const W = 900, H = 675;

for (const p of projects) {
  const svg = `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${p.c1}"/>
      <stop offset="100%" stop-color="${p.c2}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  ${grid(W, H)}
  <!-- window chrome dots -->
  <circle cx="44" cy="44" r="7" fill="#ffffff" fill-opacity="0.5"/>
  <circle cx="70" cy="44" r="7" fill="#ffffff" fill-opacity="0.3"/>
  <circle cx="96" cy="44" r="7" fill="#ffffff" fill-opacity="0.2"/>
  <text x="56" y="${H - 150}" font-family="Sora, Segoe UI, Arial, sans-serif" font-size="64" font-weight="800" fill="#ffffff">${esc(p.name)}</text>
  <text x="58" y="${H - 100}" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="400" fill="#ffffff" fill-opacity="0.85">${esc(p.tag)}</text>
  <rect x="58" y="${H - 70}" width="64" height="5" rx="2.5" fill="#ffffff" fill-opacity="0.9"/>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(join(projDir, `${p.slug}.png`));
  console.log("Wrote projects/" + p.slug + ".png");
}

// Portrait mock (square) — branded avatar placeholder
const PW = 640;
const portrait = `
<svg width="${PW}" height="${PW}" viewBox="0 0 ${PW} ${PW}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1d4ed8"/>
      <stop offset="100%" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <rect width="${PW}" height="${PW}" fill="url(#pg)"/>
  ${grid(PW, PW)}
  <!-- simple person silhouette -->
  <circle cx="${PW / 2}" cy="245" r="115" fill="#ffffff" fill-opacity="0.92"/>
  <path d="M120 ${PW} C120 470 230 405 320 405 C410 405 520 470 520 ${PW} Z" fill="#ffffff" fill-opacity="0.92"/>
  <text x="${PW / 2}" y="${PW - 34}" font-family="Sora, Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" fill="#1d4ed8" text-anchor="middle">Ahmed</text>
</svg>`;
await sharp(Buffer.from(portrait)).jpeg({ quality: 86 }).toFile(join(pub, "portrait.jpg"));
console.log("Wrote portrait.jpg");
