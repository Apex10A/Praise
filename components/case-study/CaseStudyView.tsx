import Link from "next/link";
import VideoEmbed from "@/components/build-notes/VideoEmbed";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProjectThumbnail from "@/components/ProjectThumbnail";
import StatusBadge from "@/components/StatusBadge";
import InlineCode from "@/components/case-study/InlineCode";
import CaseStudySection, {
  CaseStudyArchitectureFlow,
  CaseStudyCodeBlock,
  CaseStudyDecisionList,
  CaseStudyList,
} from "@/components/case-study/CaseStudySection";
import type { CaseStudy, Project } from "@/lib/types";

interface CaseStudyViewProps {
  project: Project;
  caseStudy: CaseStudy;
}

export default function CaseStudyView({
  project,
  caseStudy,
}: CaseStudyViewProps) {
  const { buildNote } = caseStudy;

  return (
    <>
      <Header />
      <main id="main">
        <article>
          <header className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14">
            <div className="kickoff-after flex flex-col items-start gap-5" style={{ "--delay": "0ms" } as React.CSSProperties}>
              <Link
                href="/#projects"
                className="py-2 font-semibold underline decoration-2 underline-offset-4 hover:text-card"
              >
                Back to all projects
              </Link>
              <StatusBadge status={project.status} />
              <h1 className="display text-[clamp(3rem,6vw,5rem)]">
                {project.title}
              </h1>
              <p className="text-xl">{project.tagline}</p>
              <p className="text-base">
                <span className="font-semibold">Built with: </span>
                {project.technologies.join(", ")}
              </p>
              <div className="flex flex-wrap gap-3.5">
                {project.external && (
                  <a
                    href={project.external}
                    target="_blank"
                    rel="noreferrer"
                    className="lift border-2 border-card bg-card px-6 py-3 font-bold text-ink hover:border-chalk hover:bg-chalk"
                  >
                    Live demo
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="lift border-2 border-chalk px-6 py-3 font-bold hover:bg-chalk hover:text-ink"
                  >
                    View code
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>

            <ProjectThumbnail
              src={project.image}
              alt={`${project.title} screenshot`}
              sizes="(max-width: 1024px) 100vw, 560px"
              preload
              className="kickoff-after border-chalk"
              video={
                project.video
                  ? { src: project.video, title: project.title }
                  : undefined
              }
            />
          </header>

          <div className="bg-chalk py-16 text-ink">
            <div className="container-page">
              <CaseStudySection id="overview" title="Overview">
                <p>
                  <InlineCode text={caseStudy.overview} />
                </p>
              </CaseStudySection>

              <CaseStudySection id="problem" title="Problem">
                <p>
                  <InlineCode text={caseStudy.problem} />
                </p>
              </CaseStudySection>

              <CaseStudySection id="approach" title="Approach">
                <p>
                  <InlineCode text={caseStudy.approach} />
                </p>
              </CaseStudySection>

              {caseStudy.architecture && caseStudy.architecture.length > 0 && (
                <CaseStudySection
                  id="architecture"
                  title={caseStudy.architectureTitle ?? "How it works"}
                >
                  <CaseStudyArchitectureFlow steps={caseStudy.architecture} />
                </CaseStudySection>
              )}

              {caseStudy.codeSnippet && (
                <CaseStudySection id="code" title="Code highlight">
                  <CaseStudyCodeBlock {...caseStudy.codeSnippet} />
                </CaseStudySection>
              )}

              {caseStudy.decisions.length > 0 && (
                <CaseStudySection id="decisions" title="Key decisions">
                  <CaseStudyDecisionList decisions={caseStudy.decisions} />
                </CaseStudySection>
              )}

              {caseStudy.outcomes && caseStudy.outcomes.length > 0 && (
                <CaseStudySection id="outcomes" title="Outcomes">
                  <CaseStudyList items={caseStudy.outcomes} />
                </CaseStudySection>
              )}

              {caseStudy.limitations && caseStudy.limitations.length > 0 && (
                <CaseStudySection id="limitations" title="Limitations">
                  <CaseStudyList items={caseStudy.limitations} />
                </CaseStudySection>
              )}

              {caseStudy.lessonsLearned &&
                caseStudy.lessonsLearned.length > 0 && (
                  <CaseStudySection id="learnings" title="What I learned">
                    <CaseStudyList items={caseStudy.lessonsLearned} />
                  </CaseStudySection>
                )}

              {buildNote?.videoUrl && (
                <CaseStudySection id="build-notes" title="Highlights">
                  <p className="mb-6">{buildNote.summary}</p>
                  <VideoEmbed
                    url={buildNote.videoUrl}
                    title={`${project.title} build walkthrough`}
                  />
                </CaseStudySection>
              )}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
