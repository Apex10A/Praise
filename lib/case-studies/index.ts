import { aiPageSummarizerCaseStudy } from "@/lib/case-studies/ai-page-summarizer";
import { habitTrackerCaseStudy } from "@/lib/case-studies/habit-tracker-pwa";
import { lanternCaseStudy } from "@/lib/case-studies/lantern";
import { theRailCaseStudy } from "@/lib/case-studies/the-rail";
import type { CaseStudy } from "@/lib/types";

const CASE_STUDIES: CaseStudy[] = [
  theRailCaseStudy,
  aiPageSummarizerCaseStudy,
  lanternCaseStudy,
  habitTrackerCaseStudy,
];

export function getAllCaseStudies(): CaseStudy[] {
  return CASE_STUDIES;
}

export function getAllCaseStudySlugs(): string[] {
  return CASE_STUDIES.map((caseStudy) => caseStudy.slug);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((caseStudy) => caseStudy.slug === slug);
}

export function hasCaseStudy(slug: string): boolean {
  return CASE_STUDIES.some((caseStudy) => caseStudy.slug === slug);
}
