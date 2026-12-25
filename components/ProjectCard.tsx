import ProjectLinks from "@/components/ProjectLinks";
import ProjectThumbnail from "@/components/ProjectThumbnail";
import StatusBadge from "@/components/StatusBadge";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/types";

const MAX_VISIBLE_TECHNOLOGIES = 5;

interface ProjectCardProps {
  project: Project;
  /** Shirt number: the project's place in the line-up. */
  number: number;
  variant: "starter" | "squad";
}

export default function ProjectCard({
  project,
  number,
  variant,
}: ProjectCardProps) {
  const isStarter = variant === "starter";

  return (
    <article
      className={cn(
        "group flex flex-col gap-5",
        !isStarter &&
          "border-t-2 border-ink py-8 md:flex-row md:items-start md:gap-8"
      )}
    >
      <ProjectThumbnail
        src={project.image}
        alt={`${project.title} screenshot`}
        sizes={
          isStarter
            ? "(max-width: 900px) 100vw, 560px"
            : "(max-width: 768px) 100vw, 280px"
        }
        className={cn("thumb-zoom", !isStarter && "md:w-70 md:shrink-0")}
        video={
          isStarter && project.video
            ? { src: project.video, title: project.title }
            : undefined
        }
      />

      <div className="flex min-w-0 items-start gap-4 sm:gap-5">
        <p
          aria-hidden="true"
          className="shirt-number w-14 shrink-0 font-display text-7xl font-extrabold leading-[0.8] tracking-tight text-grass sm:w-18 sm:text-[5.5rem]"
        >
          {number}
        </p>
        <div className="flex min-w-0 flex-col gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h4 className="font-display text-[2.1rem] font-bold leading-none">
              {project.title}
            </h4>
            <StatusBadge status={project.status} />
          </div>
          {isStarter && <p className="font-semibold">{project.tagline}</p>}
          <p className="max-w-prose">{project.description}</p>
          <p className="text-base text-grass">
            <span className="sr-only">Built with </span>
            {project.technologies.slice(0, MAX_VISIBLE_TECHNOLOGIES).join(", ")}
          </p>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
