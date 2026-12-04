import { DATA } from "@/lib/constants";

const links = [
  { name: "GitHub", href: DATA.socials.github },
  { name: "LinkedIn", href: DATA.socials.linkedin },
  { name: "X", href: DATA.socials.twitter },
];

export default function Footer() {
  return (
    <footer className="bg-pitch text-chalk">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-8">
        <p>
          {DATA.name}, {DATA.location}
        </p>
        <ul className="flex flex-wrap gap-x-7">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-block py-2.5 font-semibold underline decoration-2 underline-offset-4 hover:text-card"
              >
                {link.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
