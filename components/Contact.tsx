import { DATA } from "@/lib/constants";

export default function Contact() {
  return (
    <section id="contact" className="bg-card py-16 text-ink sm:py-20">
      <div className="container-page flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <div data-reveal className="max-w-2xl">
          <h2 className="display text-[clamp(3rem,7vw,5.5rem)]">
            {DATA.hiring.headline}
          </h2>
          <p className="mt-4 text-xl">{DATA.hiring.message}</p>
        </div>

        <div data-reveal className="flex flex-col items-start gap-3">
          <a
            href={DATA.socials.email}
            className="lift border-2 border-ink bg-ink px-6 py-3 font-bold text-white hover:bg-card hover:text-ink"
          >
            {DATA.email}
          </a>
          <a
            href={`tel:${DATA.phone.replace(/\s/g, "")}`}
            className="py-2 font-bold underline decoration-2 underline-offset-4 hover:no-underline"
          >
            {DATA.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
