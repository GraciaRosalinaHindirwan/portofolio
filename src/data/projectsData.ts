import { fullstackProjects } from './projects/fullstackProjects';
import { uiuxProjects } from './projects/uiuxProjects';
import { mobileProjects } from './projects/mobileProjects';
import { cliProjects } from './projects/cliProjects';

export const CATEGORY_TABS = [
  'Fullstack',
  'UI/UX',
  'Mobile',
  'CLI',
] as const;

export const CATEGORIES = ['All', ...CATEGORY_TABS] as const;

export type CategoryTab = (typeof CATEGORY_TABS)[number];
export type Category = (typeof CATEGORIES)[number];

export interface ProjectLink {
  label: string;
  url: string;
  icon?: 'github' | 'figma' | 'live';
}

export interface TechStackItem {
  name: string;
  icon: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  year: string;
  tag: CategoryTab;
  description: string;
  coverGradient: string;
  image?: string;
  logo?: string;

  // === Detail Khusus untuk Full-Page Case Study Modal ===
  screenshots?: string[];
  problem?: string;
  solution?: string;
  team?: string;
  techStack?: TechStackItem[];
  links?: ProjectLink[];
}

export const PROJECTS_BY_CATEGORY: Record<CategoryTab, ProjectItem[]> = {
  Fullstack: fullstackProjects,
  'UI/UX': uiuxProjects,
  Mobile: mobileProjects,
  CLI: cliProjects,
};
