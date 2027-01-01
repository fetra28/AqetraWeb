import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PROJECT_CATEGORIES, PROJECT_STATUSES, TECH_GROUPS } from './lib/projects';

// Bagian studi kasus yang diterjemahkan, dipakai oleh kedua koleksi.
const teksProyek = {
  title: z.string().min(3),
  summary: z.string().min(20),
  industry: z.string().min(2),
  client: z.string().min(2),
  coverAlt: z.string().optional(),
  responsibilities: z.array(z.string().min(2)).min(1),
  challenge: z.string().min(20),
  approach: z.string().min(20),
  solution: z.string().min(20),
  architectureSummary: z.string().optional(),
  outcomes: z.array(z.string().min(5)).min(1),
};
const links = z.array(z.object({ label: z.string().min(2), url: z.url() }));

const projects = defineCollection({
  loader: glob({
    pattern: '**/[^_]*.md',
    base: './src/content/projects',
  }),
  schema: ({ image }) =>
    z.object({
      ...teksProyek,
      slug: z
        .string()
        .min(2)
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug harus huruf kecil, angka, dan tanda hubung.'),
      category: z.enum(PROJECT_CATEGORIES),
      clientDisclosure: z.enum(['public', 'anonymous', 'internal']),
      year: z.string().regex(/^\d{4}(?:\s*[–-]\s*(?:\d{4}|Sekarang))?$/, 'Gunakan format tahun, mis. 2025 atau 2025–2026.'),
      status: z.enum(PROJECT_STATUSES),
      featured: z.boolean().default(false),
      published: z.boolean().default(false),
      coverImage: image().optional(),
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
      links: links.default([]),
      confidentiality: z.enum(['public', 'sanitized', 'restricted']).default('sanitized'),
    }),
});

// Terjemahan Inggris. Nama berkas harus sama dengan slug proyeknya.
const projectsEn = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/projects-en' }),
  schema: z.object({ ...teksProyek, links: links.optional() }),
});

export const collections = { projects, projectsEn };
