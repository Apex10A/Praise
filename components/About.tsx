import SectionHeading from "@/components/SectionHeading";
import { DATA } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="bg-chalk py-18 text-ink sm:py-22">
      <div className="container-page">
        <SectionHeading title="Player profile" />

        <div className="grid gap-12 lg:grid-cols-[1fr_24rem] lg:gap-16">
          <div data-reveal className="max-w-2xl space-y-5">
            {DATA.about.split("\n\n").map((paragraph) => (
              <p
                key={paragraph}
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            ))}
          </div>

          <dl data-reveal className="self-start border-[3px] border-pitch">
            {DATA.profile.map((fact) => (
              <div
                key={fact.label}
                className="border-b-2 border-pitch px-5 py-4 last:border-b-0"
              >
                <dt className="text-base font-semibold text-grass">
                  {fact.label}
                </dt>
                <dd className="font-display text-2xl font-bold leading-tight">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
