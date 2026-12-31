import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  aggregateTechnologies,
  displayClientName,
  filterPublishedProjects,
  getNextProject,
  selectFeaturedProjects,
  statusClassName,
  type ProjectRecord,
} from './projects.ts';

const makeProject = (overrides: Partial<ProjectRecord['data']> = {}): ProjectRecord => ({
  id: overrides.slug ?? 'sample',
  data: {
    title: 'Sistem Operasional',
    slug: 'sistem-operasional',
    summary: 'Ringkasan sistem operasional untuk pengujian unit.',
    category: 'ERP & Operations',
    industry: 'Logistik',
    client: 'Perusahaan Logistik',
    clientDisclosure: 'anonymous',
    year: '2025',
    status: 'Completed',
    featured: false,
    published: true,
    technologies: [{ name: 'PostgreSQL', group: 'Database' }],
    responsibilities: ['Arsitektur Sistem'],
    challenge: 'Tantangan operasional yang terdokumentasi.',
    approach: 'Pendekatan analisis dan pengembangan bertahap.',
    solution: 'Solusi perangkat lunak custom.',
    outcomes: ['Proses pencatatan terpusat.'],
    confidentiality: 'sanitized',
    ...overrides,
  },
});

test('filterPublishedProjects mengecualikan proyek dengan published: false dan mengurutkan featured terlebih dahulu', () => {
  const list = [
    makeProject({ slug: 'draft-1', published: false, featured: true, year: '2026' }),
    makeProject({ slug: 'pub-old', published: true, featured: false, year: '2024' }),
    makeProject({ slug: 'pub-feat', published: true, featured: true, year: '2025' }),
  ];
  const result = filterPublishedProjects(list);
  assert.deepEqual(
    result.map((p) => p.data.slug),
    ['pub-feat', 'pub-old'],
  );
});

test('selectFeaturedProjects membatasi hasil dan hanya mengambil proyek published', () => {
  const list = [
    makeProject({ slug: 'a', published: true, featured: true, year: '2025' }),
    makeProject({ slug: 'b', published: true, featured: true, year: '2026' }),
    makeProject({ slug: 'c', published: false, featured: true, year: '2026' }),
  ];
  const result = selectFeaturedProjects(list, 4);
  assert.deepEqual(
    result.map((p) => p.data.slug),
    ['b', 'a'],
  );
});

test('aggregateTechnologies hanya menggabungkan teknologi dari proyek published', () => {
  const list = [
    makeProject({
      slug: 'draft-only',
      published: false,
      technologies: [{ name: 'SecretDB', group: 'Database' }],
    }),
    makeProject({
      slug: 'live-one',
      published: true,
      technologies: [{ name: 'PostgreSQL', group: 'Database' }],
    }),
  ];
  const agg = aggregateTechnologies(list);
  assert.ok(agg.Database.includes('PostgreSQL'));
  assert.ok(!agg.Database.includes('SecretDB'));
  assert.ok(agg.Frontend.includes('Astro'));
});

test('displayClientName menghormati clientDisclosure', () => {
  assert.equal(
    displayClientName({ client: 'PT Contoh', clientDisclosure: 'public', industry: 'Manufaktur' }),
    'PT Contoh',
  );
  assert.equal(
    displayClientName({ client: '', clientDisclosure: 'anonymous', industry: 'Logistik' }),
    'Perusahaan Logistik',
  );
  assert.equal(
    displayClientName({ client: 'Internal', clientDisclosure: 'internal', industry: 'Teknologi' }),
    'Aqetra Dev (Internal)',
  );
});

test('getNextProject melakukan navigasi melingkar dan mengembalikan null jika hanya 1 proyek', () => {
  const one = [makeProject({ slug: 'a' })];
  assert.equal(getNextProject(one, 'a'), null);

  const two = [makeProject({ slug: 'a' }), makeProject({ slug: 'b' })];
  assert.equal(getNextProject(two, 'a')?.data.slug, 'b');
  assert.equal(getNextProject(two, 'b')?.data.slug, 'a');
});

test('statusClassName memetakan semua status proyek dengan benar', () => {
  assert.equal(statusClassName('Completed'), 'status-completed');
  assert.equal(statusClassName('Confidential'), 'status-confidential');
});
