import { DATA } from "@/lib/constants";

export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden border-b-[3px] border-chalk"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1280 620"
        preserveAspectRatio="xMidYMid slice"
        className="pitch-markings absolute inset-0 h-full w-full fill-none stroke-pitch-line stroke-[3]"
      >
        <path pathLength={1} d="M900 0V620" />
        <circle pathLength={1} cx="900" cy="310" r="190" />
        <path pathLength={1} d="M1280 130H1130V490H1280" />
      </svg>

      <div className="container-page relative flex flex-col items-start gap-7 py-16 sm:py-20 lg:py-24">
        <h1 className="display max-w-[940px] text-[clamp(3.6rem,11vw,9.25rem)] tracking-[-0.015em]">
          {DATA.headline}
        </h1>
        <p className="max-w-xl text-xl">{DATA.intro}</p>
        <div className="flex flex-wrap gap-3.5">
          <a
            href={DATA.socials.email}
            className="border-2 border-card bg-card px-6 py-3 font-bold text-ink hover:border-chalk hover:bg-chalk"
          >
            Email me
          </a>
          <a
            href={DATA.resume.url}
            download={DATA.resume.fileName}
            className="border-2 border-chalk bg-pitch px-6 py-3 font-bold hover:bg-chalk hover:text-ink"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
