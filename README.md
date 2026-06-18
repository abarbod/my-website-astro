# ahmedbarabbud.com

Personal brand and consulting site for **Ahmed Barabbud** — IT & ERP leader, software engineer, and PMP‑certified consultant in Riyadh. Fully **bilingual (English + Arabic, RTL)**, fast, static, and SEO/AEO‑optimized.

> Companies don't fail from lack of effort. They fail from lack of a system.

## Tech stack

- **[Astro 5](https://astro.build)** — static output, zero unnecessary JS
- **Tailwind CSS v4** (via the Vite plugin)
- **Content collections** for projects, blog posts, and services (Markdown)
- **Bilingual i18n** — English at `/`, Arabic at `/ar/`, with RTL, `hreflang`, and a language switcher
- Brand fonts: **Sora** (Latin display) + **IBM Plex Sans Arabic**

## Quick start

```sh
npm install
npm run dev        # http://localhost:4321  (and /ar/)
npm run build      # outputs static site to ./dist/
npm run preview    # preview the production build
```

| Command | Action |
| :-- | :-- |
| `npm run dev` | Local dev server at `localhost:4321` |
| `npm run build` | Build the static site to `./dist/` |
| `npm run preview` | Preview the build locally |
| `node scripts/generate-og.mjs` | Regenerate the Open Graph share image |
| `node scripts/generate-mocks.mjs` | Regenerate project cover art + portrait mock |

## Project structure

```text
src/
├── components/        UI + page components (Home, ServicesPage, BlogArticle, …)
├── content/
│   ├── projects/      case studies — EN at root, AR under projects/ar/
│   ├── blog/          posts — EN at root, AR under blog/ar/
│   └── services/      service entries
├── i18n/
│   ├── ui.ts          the bilingual string dictionary (EN + AR) + helpers
│   ├── services.ts    service offers (bilingual)
│   ├── faqs.ts        services FAQ (bilingual, drives FAQPage schema)
│   ├── cv.ts          résumé data (bilingual)
│   └── testimonials.ts client quotes (kept empty until real, approved ones)
├── layouts/BaseLayout.astro   SEO meta, Open Graph, JSON‑LD, fonts, hreflang
├── lib/content.ts     bilingual content‑collection helpers
├── pages/             routes; Arabic mirrors live under pages/ar/
└── consts.ts          site identity, contact, and config flags
public/                favicon, robots.txt, llms.txt, og image, project covers
scripts/               image generators (sharp)
```

## Editing content

- **Projects:** add a Markdown file in `src/content/projects/` (English) and its translation in `src/content/projects/ar/` with the **same filename**. Frontmatter: `title, description, date, stack, outcome, featured, order` (+ optional `link`, `repo`).
- **Blog:** same pattern in `src/content/blog/` (+ `ar/`). Add `summary` for the answer box and `faqs:` (q/a) for FAQ schema.
- **Services & FAQ:** `src/i18n/services.ts` and `src/i18n/faqs.ts`.
- **UI strings:** `src/i18n/ui.ts` — keep EN and AR keys in sync.
- **Site identity / contact:** `src/consts.ts`.

A new project/post automatically appears in listings, the sitemap, and (for posts) the RSS feed.

## Configuration (before go‑live)

In `src/consts.ts`:

| Flag | Purpose |
| :-- | :-- |
| `FORMSPREE_ID` | Connect the contact form. Until set, the form composes a pre‑filled email (mailto) — so it still works. |
| `BOOKING_URL` | Calendly/Cal.com link for "Book a call". Falls back to the contact page when empty. |
| `PORTRAIT` | Set `enabled: true` and drop a real photo at `public/portrait.jpg` (currently a generated mock). |
| `ANALYTICS.plausibleDomain` | Enable privacy‑friendly analytics. |

**Testimonials** live in `src/i18n/testimonials.ts` and are intentionally empty — only add real, named, permissioned quotes.

## What's built in

- SEO meta + canonical + Open Graph/Twitter on every page
- JSON‑LD: `Person` + `WebSite` site‑wide; `BlogPosting` + `FAQPage` + `BreadcrumbList` on posts; `ProfessionalService` + `FAQPage` on services; `CreativeWork` on projects
- `robots.txt` (allows AI crawlers), `llms.txt`, dynamic `sitemap.xml` and `rss.xml`
- Bilingual privacy policy (PDPL‑aware) and a custom 404
- Arabic written to a strict "عربية بيضاء" style guide — clear, modern, no machine‑translation artefacts

## Deploy

Static output — deploy `dist/` to any host. Easiest: connect this repo to **Cloudflare Pages / Netlify / Vercel** (build `npm run build`, output `dir dist`), then point `ahmedbarabbud.com` at it. Full checklist in [`DEPLOY.md`](./DEPLOY.md).
