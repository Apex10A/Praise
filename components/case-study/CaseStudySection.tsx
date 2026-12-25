import InlineCode from "@/components/case-study/InlineCode";
import type { CaseStudyDecision } from "@/lib/types";

export default function CaseStudySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-reveal
      className="grid scroll-mt-6 grid-cols-1 gap-x-10 gap-y-4 border-t-2 border-ink py-10 first:border-t-0 first:pt-0 lg:grid-cols-[17rem_minmax(0,1fr)]"
    >
      <h2 className="font-display text-4xl font-bold leading-none">{title}</h2>
      <div className="min-w-0 max-w-3xl">{children}</div>
    </section>
  );
}

export function CaseStudyDecisionList({
  decisions,
}: {
  decisions: CaseStudyDecision[];
}) {
  return (
    <ul className="space-y-8">
      {decisions.map((decision) => (
        <li key={decision.title}>
          <h3 className="text-xl font-bold">{decision.title}</h3>
          <p className="mt-2">
            <span className="font-semibold text-grass">Choice: </span>
            <InlineCode text={decision.choice} />
          </p>
          <p className="mt-2">
            <span className="font-semibold text-grass">Why: </span>
            <InlineCode text={decision.rationale} />
          </p>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-3 pl-5 marker:text-grass">
      {items.map((item) => (
        <li key={item}>
          <InlineCode text={item} />
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyArchitectureFlow({ steps }: { steps: string[] }) {
  return (
    <ol className="space-y-5">
      {steps.map((step, index) => (
        <li key={step} className="flex gap-5">
          <span
            className="w-8 shrink-0 font-display text-4xl font-extrabold leading-[0.85] text-grass"
            aria-hidden="true"
          >
            {index + 1}
          </span>
          <p className="min-w-0 break-words">
            <InlineCode text={step} />
          </p>
        </li>
      ))}
    </ol>
  );
}

export function CaseStudyCodeBlock({
  file,
  language,
  code,
  caption,
}: {
  file: string;
  language: string;
  code: string;
  caption: string;
}) {
  return (
    <figure>
      <figcaption className="mb-4">
        <InlineCode text={caption} />
      </figcaption>
      <div className="bg-ink text-chalk">
        <p className="border-b-2 border-pitch-line px-5 py-3 font-mono text-sm">
          {file}
        </p>
        <pre
          tabIndex={0}
          role="region"
          aria-label={`Code from ${file}`}
          className="overflow-x-auto p-5 font-mono text-sm leading-relaxed"
          data-language={language}
        >
          <code>{code}</code>
        </pre>
      </div>
    </figure>
  );
}
