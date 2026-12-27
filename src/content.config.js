import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { glob } from 'astro/loaders' // Not available with legacy API

const blogPosts = defineCollection({
  loader: glob({ pattern: ['**/*.md', '**/*.mdx'], base: './content/blog' }),
  schema: z.object({
    date: z.coerce.date(),
    isPublished: z.boolean().default(false),
    slug: z.string(),
    series: z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
    tags: z.array(z.string()).optional(),
    title: z.string(),
  }),
})

const projects = defineCollection({
  loader: glob({
    pattern: ['**/*.md', '**/*.mdx'],
    base: './content/projects',
  }),
  schema: ({ image }) => z.object({
    date: z.coerce.date(),
    isPublished: z.boolean().default(true),
    mainImage: z.object({
      src: image(),
      alt: z.string().trim().min(1),
    }).optional(),
    liveProjectLink: z.string().url(),
    slug: z.string(),
    summary: z.string(),
    title: z.string(),
  }),
})

const journal = defineCollection({
  loader: glob({
    pattern: ['**/*.md', '**/*.mdx'],
    base: './content/journal',
  }),
  schema: z.object({
    date: z.coerce.date(),
    isPublished: z.boolean().default(false),
    slug: z.string(),
    title: z.string(),
  }),
})

export const collections = {
  blogPosts,
  projects,
  journal,
}
