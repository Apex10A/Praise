import SectionHeading from "@/components/SectionHeading";
import { DATA } from "@/lib/constants";

export default function Experience() {
  return (
    <section id="experience" className="container-page py-18 sm:py-22">
      <SectionHeading title="Past seasons">
        Where I&apos;ve worked, and what I built there.
      </SectionHeading>

      <ol>
        {DATA.experience.map((exp) => (
          <li
            key={exp.company}
            data-reveal
            className="grid gap-x-10 gap-y-4 border-t-2 border-pitch-edge py-8 lg:grid-cols-[17rem_1fr]"
          >
            <div>
              <h3 className="font-display text-4xl font-bold leading-none">
                {exp.url ? (
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-pitch-edge decoration-2 underline-offset-4 hover:text-card"
                  >
                    {exp.company}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  exp.company
                )}
              </h3>
              <p className="mt-3 font-semibold text-card">{exp.period}</p>
              <p>{exp.role}</p>
              <p>{exp.location}</p>
            </div>

            <div className="max-w-3xl">
              {exp.description.length === 1 ? (
                <p>{exp.description[0]}</p>
              ) : (
                <ul className="list-disc space-y-3 pl-5 marker:text-card">
                  {exp.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {exp.technologies.length > 0 && (
                <p className="mt-5 text-base">
                  <span className="font-semibold">Tools: </span>
                  {exp.technologies.join(", ")}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
