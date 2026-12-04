import Link from "next/link";
import ProjectThumbnail from "@/components/ProjectThumbnail";
import SectionHeading from "@/components/SectionHeading";
import { getBuildNotes } from "@/lib/build-notes";

export default function BuildNotes() {
  const buildNotes = getBuildNotes();

  if (buildNotes.length === 0) {
    return null;
  }

  return (
    <section id="build-notes" className="container-page pb-18 sm:pb-22">
      <SectionHeading title="Match highlights">
        Short videos on how I built these projects, and what broke along the
        way.
      </SectionHeading>

      <ul className="grid gap-x-9 gap-y-14 min-[900px]:grid-cols-2">
        {buildNotes.map((entry) => (
          <li key={entry.slug} className="flex flex-col gap-4">
            <ProjectThumbnail
              src={entry.project.image}
              alt={`${entry.project.title} screenshot`}
              sizes="(max-width: 900px) 100vw, 560px"
              className="border-chalk"
            />
            <h3 className="font-display text-[2.1rem] font-bold leading-none">
              {entry.project.title}
            </h3>
            <p>{entry.summary}</p>
            <Link
              href={entry.href}
              className="self-start py-2 font-bold text-card underline decoration-2 underline-offset-4 hover:text-chalk"
            >
              Watch the walkthrough
              {entry.duration && ` (${entry.duration})`}
              <span className="sr-only">: {entry.project.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
