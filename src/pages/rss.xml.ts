import type { APIRoute } from "astro";
import { SITE_URL, PERSON, SITE } from "../consts";
import { localizedBlog, entryKey } from "../lib/content";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async () => {
  const posts = await localizedBlog("en");

  const items = posts
    .map((p) => {
      const link = new URL(`/blog/${entryKey(p.slug)}`, SITE_URL).href;
      return `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(p.data.date).toUTCString()}</pubDate>
      <description>${esc(p.data.description)}</description>
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(PERSON.name)} — Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>${esc(SITE.description)}</description>
    <language>en</language>
${items}
  </channel>
</rss>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
