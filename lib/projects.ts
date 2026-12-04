import { DATA } from "@/lib/constants";
import type {
  Project,
  ProjectCategory,
  ProjectFilter,
  ProjectStatus,
} from "@/lib/types";

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  "full-stack": "Full-stack",
  security: "Security",
  "developer-tools": "Developer Tools",
  testing: "Testing & Quality",
  experiments: "Experiments",
  productivity: "Productivity",
  "e-commerce": "E-commerce",
};

/** Statuses without a label (live) show no badge. */
export const PROJECT_STATUS_LABELS: Partial<Record<ProjectStatus, string>> = {
  "in-progress": "In progress",
  paused: "Paused",
};

export function getAllProjects(): Project[] {
  return DATA.projects;
}

/** "All" plus every category that has at least one project. */
export function getProjectFilters(): ProjectFilter[] {
  const projects = getAllProjects();
  const categories = Object.keys(PROJECT_CATEGORY_LABELS) as ProjectCategory[];

  return [
    { id: "all" as const, label: "All", count: projects.length },
    ...categories.map((id) => ({
      id,
      label: PROJECT_CATEGORY_LABELS[id],
      count: projects.filter((project) => project.category === id).length,
    })),
  ].filter((filter) => filter.count > 0);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}
