import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace(/\.(?:md|mdx)$/i, '').replaceAll('/', '--'),
  }),
  schema: z.object({
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string(),
    description: z.string(),
    locale: z.enum(['en', 'fa']),
    translationKey: z.string(),
    published: z.boolean().default(false),
    updated: z.coerce.date().optional(),
    repository: z.httpUrl().optional(),
    release: z.httpUrl().optional(),
  }),
});

export const collections = { projects };
