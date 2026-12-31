import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PROJECT_CATEGORIES, PROJECT_STATUSES, TECH_GROUPS } from './lib/projects';

const projects = defineCollection({
  loader: glob({
    pattern: '**/[^_]*.md',
    base: './src/content/projects',
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(3),
      slug: z
        .string()
        .min(2)
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug harus huruf kecil, angka, dan tanda hubung.'),
      summary: z.string().min(20),
      category: z.enum(PROJECT_CATEGORIES),
      industry: z.string().min(2),
      client: z.string().min(2),
      clientDisclosure: z.enum(['public', 'anonymous', 'internal']),
      year: z.string().regex(/^\d{4}(?:\s*[–-]\s*(?:\d{4}|Sekarang))?$/, 'Gunakan format tahun, mis. 2025 atau 2025–2026.'),
      status: z.enum(PROJECT_STATUSES),
      featured: z.boolean().default(false),
      published: z.boolean().default(false),
      coverImage: image().optional(),
      coverAlt: z.string().optional(),
      gallery: z
        .array(
          z.object({
            image: image(),
            alt: z.string().min(5),
            caption: z.string().optional(),
          }),
        )
        .default([]),
      technologies: z
        .array(
          z.object({
            name: z.string().min(1),
            group: z.enum(TECH_GROUPS),
          }),
        )
        .default([]),
      responsibilities: z.array(z.string().min(2)).min(1),
      challenge: z.string().min(20),
      approach: z.string().min(20),
      solution: z.string().min(20),
      architectureSummary: z.string().optional(),
      outcomes: z.array(z.string().min(5)).min(1),
      links: z
        .array(
          z.object({
            label: z.string().min(2),
            url: z.url(),
          }),
        )
        .default([]),
      confidentiality: z.enum(['public', 'sanitized', 'restricted']).default('sanitized'),
    }),
});

export const collections = { projects };
