import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const text = z.string().trim().min(1);
export const collections = { blog: defineCollection({
  loader: glob({ base:'./src/content/blog', pattern:'*.md', generateId: ({entry})=>entry.replace(/\.md$/, '') }),
  schema: z.object({title:text, description:text, pubDate:z.coerce.date(), category:text,
    seoTitle:text.optional(), updatedDate:z.coerce.date().optional(), draft:z.boolean().default(false),
    serviceSlugs:z.array(text).optional(), locationSlugs:z.array(text).optional()})
}) };
