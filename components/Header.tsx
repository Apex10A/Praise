import Link from "next/link";
import { getBuildNotes } from "@/lib/build-notes";
import { DATA } from "@/lib/constants";

// The Build Notes section only renders once a walkthrough video exists.
const navLinks = DATA.navLinks.filter(
  (link) => link.href !== "/#build-notes" || getBuildNotes().length > 0
);

export default function Header() {
  return (
    <header className="border-b-[3px] border-chalk bg-pitch text-chalk">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 py-3">
        <Link
          href="/"
          className="py-1.5 font-display text-[26px] font-extrabold leading-tight hover:text-card"
        >
          {DATA.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-x-5 sm:gap-x-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="nav-link inline-block py-2.5 text-base font-semibold hover:text-card sm:text-lg"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
