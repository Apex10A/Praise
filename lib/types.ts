export type ProjectCategory =
  | "full-stack"
  | "security"
  | "developer-tools"
  | "testing"
  | "experiments"
  | "productivity"
  | "e-commerce";

export interface ProjectFilter {
  id: ProjectCategory | "all";
  label: string;
  count: number;
}

export type ProjectStatus = "live" | "in-progress" | "paused";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  featured: boolean;
  category: ProjectCategory;
  status?: ProjectStatus;
  technologies: string[];
  /** Omit when the repo is private; the source link is hidden. */
  github?: string;
  /** Omit when there is no live demo; the demo link is hidden. */
  external?: string;
  image: string;
  /** Short silent clip of the site in use, shown over the screenshot. */
  video?: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  url?: string;
  description: string[];
  technologies: string[];
}

export interface Award {
  title: string;
  description: string;
}

export interface CaseStudyDecision {
  title: string;
  choice: string;
  rationale: string;
}

export interface CaseStudyCodeSnippet {
  file: string;
  language: string;
  code: string;
  caption: string;
}

export interface BuildNote {
  summary: string;
  topics: string[];
  duration?: string;
  videoUrl?: string;
}

export interface CaseStudy {
  slug: string;
  overview: string;
  problem: string;
  approach: string;
  architecture?: string[];
  architectureTitle?: string;
  codeSnippet?: CaseStudyCodeSnippet;
  decisions: CaseStudyDecision[];
  outcomes?: string[];
  limitations?: string[];
  lessonsLearned?: string[];
  buildNote?: BuildNote;
}
