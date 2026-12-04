import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main
      id="main"
      className="container-page flex min-h-screen flex-col items-start justify-center gap-5"
    >
      <h1 className="display text-[clamp(3rem,8vw,6rem)]">Offside</h1>
      <p className="text-xl">
        This project page doesn&apos;t exist, or it hasn&apos;t been published
        yet.
      </p>
      <Link
        href="/#projects"
        className="bg-card px-6 py-3 font-bold text-ink hover:bg-chalk"
      >
        See all projects
      </Link>
    </main>
  );
}
