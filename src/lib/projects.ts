import { teknologiFondasi } from './situs.ts';

export const PROJECT_CATEGORIES = [
  'Business Systems',
  'ERP & Operations',
  'Web Applications',
  'Automation & Integration',
  'Internal Products',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export const PROJECT_STATUSES = [
  'Completed',
  'In Development',
  'Internal Product',
  'Prototype',
  'Confidential',
] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const TECH_GROUPS = [
  'Frontend',
  'Backend',
  'Database',
  'Infrastructure',
  'Integration',
  'Quality Assurance',
] as const;

export type TechGroup = (typeof TECH_GROUPS)[number];

export interface ProjectTechnology {
  name: string;
  group: TechGroup;
}

export interface ProjectRecord {
  id: string;
  data: {
    title: string;
    slug: string;
    summary: string;
    category: ProjectCategory;
    industry: string;
    client: string;
    clientDisclosure: 'public' | 'anonymous' | 'internal';
    year: string;
    status: ProjectStatus;
    featured: boolean;
    published: boolean;
    coverImage?: { src: string; width: number; height: number; format: string } | string;
    coverAlt?: string;
    gallery?: { image: { src: string; width: number; height: number; format: string } | string; alt: string; caption?: string }[];
    technologies: ProjectTechnology[];
    responsibilities: string[];
    challenge: string;
    approach: string;
    solution: string;
    architectureSummary?: string;
    outcomes: string[];
    links?: { label: string; url: string }[];
    confidentiality: 'public' | 'sanitized' | 'restricted';
  };
}

export const statusClassName = (status: ProjectStatus): string => {
  switch (status) {
    case 'Completed':
      return 'status-completed';
    case 'In Development':
      return 'status-in-development';
    case 'Internal Product':
      return 'status-internal-product';
    case 'Prototype':
      return 'status-prototype';
    case 'Confidential':
      return 'status-confidential';
  }
};

export const statusLabel = (status: ProjectStatus): string => {
  switch (status) {
    case 'Completed':
      return 'Completed';
    case 'In Development':
      return 'In Development';
    case 'Internal Product':
      return 'Internal Product';
    case 'Prototype':
      return 'Prototype';
    case 'Confidential':
      return 'Confidential';
  }
};

export const displayClientName = (project: Pick<ProjectRecord['data'], 'client' | 'clientDisclosure' | 'industry'>): string => {
  if (project.clientDisclosure === 'public') return project.client;
  if (project.clientDisclosure === 'internal') return 'Aqetra Dev (Internal)';
  return project.client || `Perusahaan ${project.industry}`;
};

export const filterPublishedProjects = <T extends { data: { published: boolean; featured: boolean; year: string } }>(
  projects: T[],
): T[] =>
  projects
    .filter((p) => p.data.published === true)
    .sort((a, b) => {
      if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
      return b.data.year.localeCompare(a.data.year);
    });

export const selectFeaturedProjects = <T extends { data: { published: boolean; featured: boolean; year: string } }>(
  projects: T[],
  limit = 4,
): T[] => {
  const published = filterPublishedProjects(projects);
  const featured = published.filter((p) => p.data.featured);
  return (featured.length > 0 ? featured : published).slice(0, limit);
};

export const aggregateTechnologies = (
  projects: { data: { published: boolean; technologies: ProjectTechnology[] } }[],
): Record<TechGroup, string[]> => {
  const map: Record<TechGroup, Set<string>> = {
    Frontend: new Set(teknologiFondasi.Frontend),
    Backend: new Set(teknologiFondasi.Backend),
    Database: new Set(teknologiFondasi.Database),
    Infrastructure: new Set(teknologiFondasi.Infrastructure),
    Integration: new Set(teknologiFondasi.Integration),
    'Quality Assurance': new Set(teknologiFondasi['Quality Assurance']),
  };

  for (const project of projects) {
    if (!project.data.published) continue;
    for (const tech of project.data.technologies) {
      map[tech.group].add(tech.name);
    }
  }

  return {
    Frontend: [...map.Frontend],
    Backend: [...map.Backend],
    Database: [...map.Database],
    Infrastructure: [...map.Infrastructure],
    Integration: [...map.Integration],
    'Quality Assurance': [...map['Quality Assurance']],
  };
};

export const getNextProject = <T extends { data: { slug: string } }>(projects: T[], currentSlug: string): T | null => {
  if (projects.length <= 1) return null;
  const idx = projects.findIndex((p) => p.data.slug === currentSlug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
};
