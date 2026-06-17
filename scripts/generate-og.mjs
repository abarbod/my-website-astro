// Generates public/og-default.png (1200x630) from a brand SVG using sharp.
// Run: node scripts/generate-og.mjs
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const out = join(__dirname, "..", "public", "og-default.png");

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1d4ed8"/>
      <stop offset="100%" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <!-- subtle grid -->
  <g stroke="#334155" stroke-opacity="0.25" stroke-width="1">
    ${Array.from({ length: 24 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="630"/>`).join("")}
    ${Array.from({ length: 13 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="1200" y2="${i * 50}"/>`).join("")}
  </g>
  <!-- monogram -->
  <rect x="80" y="190" width="160" height="160" rx="32" fill="url(#accent)"/>
  <text x="160" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="84" font-weight="700" fill="#ffffff" text-anchor="middle">AB</text>
  <!-- eyebrow -->
  <text x="300" y="225" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" letter-spacing="3" fill="#38bdf8">ERP · CLOUD · SAAS · RIYADH</text>
  <!-- name -->
  <text x="300" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="700" fill="#ffffff">Ahmed Barabbud</text>
  <!-- tagline: the manifesto -->
  <text x="300" y="358" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="400" fill="#cbd5e1">Companies don't fail from lack of effort.</text>
  <text x="300" y="402" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="600" fill="#ffffff">They fail from lack of a system.</text>
  <!-- footer line -->
  <rect x="300" y="470" width="80" height="5" rx="2.5" fill="url(#accent)"/>
  <text x="300" y="515" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="500" fill="#94a3b8">PMP-certified · Odoo · ZATCA Phase 2 · 8+ years shipping</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(out);
console.log("Wrote", out);
