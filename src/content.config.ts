import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/blog', pattern: '**/[^_]*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      // `src` is a path relative to the post (e.g. ./cover.png); Astro
      // resizes and re-encodes it at build time.
      heroImage: z.object({ src: image(), alt: z.string() }).optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/projects', pattern: '**/[^_]*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    imageUrl: z
      .string()
      .refine(
        (v) => /^(https?:\/\/|\/)/.test(v),
        'imageUrl must be an absolute URL or a root-relative path',
      )
      .optional(),
    demoUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
