// Helpers for bilingual content collections.
// Convention: English entries live at `<key>.md`; Arabic at `ar/<key>.md`.
import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "../i18n/ui";

export const isArSlug = (slug: string) => slug.startsWith("ar/");
export const entryKey = (slug: string) => slug.replace(/^ar\//, "");

/** Path to a blog post in the given language (by its shared key). */
export const blogPath = (key: string, lang: Lang) =>
  lang === "ar" ? `/ar/blog/${key}` : `/blog/${key}`;

/** Path to a project in the given language (by its shared key). */
export const projectPath = (key: string, lang: Lang) =>
  lang === "ar" ? `/ar/projects/${key}` : `/projects/${key}`;

/** Blog posts for one language, newest first, drafts removed. */
export async function localizedBlog(lang: Lang) {
  const all = await getCollection("blog");
  return all
    .filter((p) => !p.data.draft && (lang === "ar" ? isArSlug(p.slug) : !isArSlug(p.slug)))
    .sort((a, b) => +new Date(b.data.date) - +new Date(a.data.date));
}

/** Projects for one language, ordered. */
export async function localizedProjects(lang: Lang) {
  const all = await getCollection("projects");
  return all
    .filter((p) => (lang === "ar" ? isArSlug(p.slug) : !isArSlug(p.slug)))
    .sort((a, b) => a.data.order - b.data.order);
}

/** getStaticPaths entries for a blog route in one language. */
export async function blogPaths(lang: Lang) {
  const posts = await localizedBlog(lang);
  return posts.map((post) => ({ params: { slug: entryKey(post.slug) }, props: { post } }));
}

/** getStaticPaths entries for a project route in one language. */
export async function projectPaths(lang: Lang) {
  const projects = await localizedProjects(lang);
  return projects.map((project) => ({ params: { slug: entryKey(project.slug) }, props: { project } }));
}

export type BlogEntry = CollectionEntry<"blog">;
export type ProjectEntry = CollectionEntry<"projects">;
