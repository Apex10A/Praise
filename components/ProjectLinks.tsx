import Link from "next/link";
import { hasCaseStudy } from "@/lib/case-studies";
import type { Project } from "@/lib/types";

const linkClass =
  "inline-block py-2 font-bold text-grass underline decoration-2 underline-offset-4 hover:text-ink";

export default function ProjectLinks({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-x-6">
      {hasCaseStudy(project.slug) && (
        <li>
          <Link href={`/projects/${project.slug}`} className={linkClass}>
            Case study<span className="sr-only">: {project.title}</span>
          </Link>
        </li>
      )}
      {project.external && (
        <li>
          <a
            href={project.external}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            Live demo
            <span className="sr-only">
              : {project.title} (opens in a new tab)
            </span>
          </a>
        </li>
      )}
      {project.github && (
        <li>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            Code
            <span className="sr-only">
              : {project.title} (opens in a new tab)
            </span>
          </a>
        </li>
      )}
    </ul>
  );
}
