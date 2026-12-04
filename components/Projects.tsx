import ProjectBoard, { type BoardEntry } from "@/components/ProjectBoard";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { getAllProjects, getProjectFilters } from "@/lib/projects";

export default function Projects() {
  const projects = getAllProjects();

  const entries: BoardEntry[] = projects.map((project, index) => ({
    slug: project.slug,
    category: project.category,
    featured: project.featured,
    card: (
      <ProjectCard
        project={project}
        number={index + 1}
        variant={project.featured ? "starter" : "squad"}
      />
    ),
  }));

  return (
    <section id="projects" className="bg-chalk py-18 text-ink sm:py-22">
      <div className="container-page">
        <SectionHeading title="The line-up">
          {`${projects.length} projects I've built, from client work to experiments.`}
        </SectionHeading>
        <ProjectBoard entries={entries} filters={getProjectFilters()} />
      </div>
    </section>
  );
}
