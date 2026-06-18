# Deploy & Go-Live Checklist — ahmedbarabbud.com

## 1. Build locally (one-time fix for the rollup error)
If `npm run build` errors with `@rollup/rollup-...`, do a clean install:
```
rm -rf node_modules package-lock.json
npm install
npm run build      # outputs to ./dist
npm run preview    # check locally at http://localhost:4321
```

## 2. Before you deploy — quick edits
- [ ] **Contact form:** in `src/pages/contact.astro`, replace `YOUR_FORM_ID` with your free Formspree form ID (formspree.io). The mailto + WhatsApp links already work without it.
- [ ] **OG image:** add `public/og-default.png` (1200×630) — used for link previews on LinkedIn/X/WhatsApp. A simple branded card with your name + tagline is enough.
- [ ] **Favicon:** `public/favicon.svg` exists; swap for your own mark if you like.
- [ ] Skim each page once for tone.

## 3. Deploy (any static host)
The site is fully static. Easiest options:
- **Cloudflare Pages / Netlify / Vercel:** connect the GitHub repo `abarbod/ahmed-barabbud-site`, build command `npm run build`, output dir `dist`. Point `ahmedbarabbud.com` DNS to the host.
- Build & upload `dist/` manually to any host.

## 4. After it's live (SEO + AI-SEO activation)
- [ ] **Google Search Console** (search.google.com/search-console): add the domain, verify, submit `https://ahmedbarabbud.com/sitemap.xml`, request indexing on key pages.
- [ ] **Bing Webmaster Tools:** add site, submit sitemap (also feeds some AI engines).
- [ ] **Analytics:** add GA4 or Plausible (privacy-friendly).
- [ ] Verify these load: `/sitemap.xml`, `/rss.xml`, `/robots.txt`, `/llms.txt`.
- [ ] Test a page in Google's Rich Results Test (search.google.com/test/rich-results) — confirm Person, BlogPosting, and FAQ schema are detected.
- [ ] Add the site URL to your LinkedIn (Website) and GitHub profile — backlinks help ranking and entity recognition.

## 5. What's already built in
- SEO meta + canonical + Open Graph/Twitter on every page (`BaseLayout.astro`).
- JSON-LD schema: Person + WebSite site-wide; BlogPosting + FAQPage + BreadcrumbList on posts; ProfessionalService on home/services; CreativeWork on projects.
- `robots.txt` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Applebot-Extended).
- `llms.txt` — a plain-text entity map for LLMs.
- Dynamic `sitemap.xml` and `rss.xml`.
- Answer-first summaries + FAQ blocks on blog posts (what AI engines quote).

## 6. Keep it growing (the part that compounds)
- Publish ~1 post/week in your clusters (ZATCA, Odoo, digital transformation, engineering). Two cornerstone posts are already in `src/content/blog/`.
- Each post: answer-first intro, question-style H2s, a FAQ block, internal links to a service + a case study, one CTA.
- Refresh cornerstone posts every few months and update the `updated:` date.

## Editing content
- **Projects:** `src/content/projects/*.md` (frontmatter: title, description, stack, outcome, featured, order).
- **Services:** `src/content/services/*.md`.
- **Blog:** `src/content/blog/*.md` (add `summary` for the answer box and `faqs:` for FAQ schema).
- **Site identity / nav:** `src/consts.ts`.
