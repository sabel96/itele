import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
export const collections = {
  guias: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      label: z.string(),
      heading: z.string(),
      intro: z.string(),
      action: z.string(),
      sources: z.boolean().default(false),
    }),
  }),
};
