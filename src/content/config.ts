import { defineCollection, z } from "astro:content";

// Blog: SEO + AI-SEO ready (description for meta, updated for freshness, FAQ for FAQPage schema)
const blogCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    author: z.string().default("Ahmed Barabbud"),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
    // Answer-first summary that AI engines can quote directly
    summary: z.string().optional(),
    // FAQ pairs render an on-page FAQ + FAQPage JSON-LD
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .optional(),
  }),
});

const projectsCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date().optional(),
    image: z.string().optional(),
    link: z.string().optional(),
    repo: z.string().optional(),
    stack: z.array(z.string()).optional(),
    outcome: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const servicesCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    outcome: z.string().optional(),
    order: z.number().default(99),
  }),
});

export const collections = {
  blog: blogCollection,
  projects: projectsCollection,
  services: servicesCollection,
};
