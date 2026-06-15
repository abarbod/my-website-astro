import type { APIRoute } from "astro";
import { SITE_URL } from "../consts";
import { localizedBlog, localizedProjects, entryKey } from "../lib/content";

// Static routes that exist in both languages.
const BILINGUAL_PATHS = [
  "/", "/services", "/about", "/contact",
  "/projects", "/resume", "/blog", "/privacy",
];

const arPath = (path: string) => (path === "/" ? "/ar" : `/ar${path}`);

export const GET: APIRoute = async () => {
  const urls: { loc: string; lastmod?: string }[] = [];

  for (const path of BILINGUAL_PATHS) {
    urls.push({ loc: new URL(path, SITE_URL).href });
    urls.push({ loc: new URL(arPath(path), SITE_URL).href });
  }

  // Blog posts (both languages).
  for (const lang of ["en", "ar"] as const) {
    const posts = await localizedBlog(lang);
    for (const post of posts) {
      const key = entryKey(post.slug);
      const d = post.data.updated ?? post.data.date;
      urls.push({
        loc: new URL(lang === "ar" ? `/ar/blog/${key}` : `/blog/${key}`, SITE_URL).href,
        lastmod: d ? new Date(d).toISOString() : undefined,
      });
    }
  }

  // Projects (both languages).
  for (const lang of ["en", "ar"] as const) {
    const projects = await localizedProjects(lang);
    for (const project of projects) {
      const key = entryKey(project.slug);
      urls.push({ loc: new URL(lang === "ar" ? `/ar/projects/${key}` : `/projects/${key}`, SITE_URL).href });
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}</url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
