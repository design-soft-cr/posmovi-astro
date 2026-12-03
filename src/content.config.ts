import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(90),
      h1: z.string().max(110).optional(),
      description: z.string().min(50).max(180),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default("Equipo POSMOVI"),
      category: z.string(),
      tags: z.array(z.string()).min(1),
      readTime: z.number().int().positive().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      cover: image(),
      imageAlt: z.string()
    })
});
export const collections = { blog };
