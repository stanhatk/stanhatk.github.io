import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      cover: image(),
      // Same screen in dark mode. Turns the cover into a light/dark slider.
      coverDark: image().optional(),
      coverCaption: z.string().optional(),
      // CSS object-position for the cropped card, when the default (top) cuts off something important.
      coverFocus: z.string().optional(),
      // Lowest first.
      order: z.number(),
      featured: z.boolean().default(false),
      tags: z.array(z.string()).default([]),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      draft: z.boolean().default(false),
    }),
});

// File names are YYYY-MM-DD-slug and become /blog/YYYY/slug/.
const posts = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: "./src/content/posts", generateId: ({ entry }) => entry.replace(/\.mdx?$/, "") }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    categories: z.array(z.string()).default([]),
    comments: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, posts };
