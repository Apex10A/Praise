import type { Experience, Project } from "@/lib/types";

export const DATA = {
  name: "Praise Afolabi",
  role: "Frontend Engineer",
  location: "Lagos/Akure, Nigeria",
  phone: "+234 816 086 2773",
  email: "pafolabi740@gmail.com",
  headline: "Frontend engineer, ready to play",
  intro:
    "I build accessible websites and mobile apps, with 1.5+ years of professional experience. Open to roles in Lagos and international remote roles.",
  about: `I'm a frontend engineer with <strong>1.5+ years of professional experience</strong> building web and mobile products with Next.js, React, TypeScript, and React Native. I draw in my spare time, so I care about the small design choices that make a product feel human.

Until November 2026 I was at <strong>Cleaques</strong>, where I built the complete web app for a grassroots sports platform, plus the vendor dashboard and admin panel for a travel marketplace serving the African and Caribbean diaspora.

Before that I was at <strong>VeendHQ</strong> in Lagos, a Techstars-backed fintech, building web and mobile screens for payroll loans and buy now, pay later. I was also a <strong>back-to-back HNG Internship finalist</strong>.

On my own projects I also work with Supabase and PostgreSQL, and I test with Vitest, Playwright, and React Testing Library.

When I'm not coding you'll usually find me drawing, in a self-development book, grinding PES 17 career mode, or watching FC Barcelona. Some loyalties don't expire.`,
  profile: [
    { label: "Position", value: "Frontend engineer" },
    { label: "Experience", value: "1.5+ years professional" },
    { label: "Available for", value: "Lagos and international remote roles" },
    { label: "Main tools", value: "Next.js, React, TypeScript, React Native" },
    { label: "Education", value: "BTech Software Engineering, FUTA" },
  ],
  experience: [
    {
      company: "Cleaques",
      role: "Frontend Engineer",
      period: "Oct 2025 – Nov 2026",
      location: "Lagos, Nigeria",
      url: "https://app.booking.cleaques.com",
      description: [
        "Cleaques Sport: built the complete web app for a grassroots sports platform used by players, clubs, scouts, and fans. It includes competitions, leaderboards, a marketplace, a wallet, referrals, and Stripe payments.",
        "Cleaques Bookings: worked on a travel marketplace for the African and Caribbean diaspora. I solely built the dashboard where vendors manage listings, bookings, and payouts, and the admin panel where staff manage the platform. I also worked on the booking flows.",
        "Made the app more dependable by keeping users signed in securely, retrying requests when the server is busy, and keeping track of details across multi-step bookings.",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Redux Toolkit",
        "RTK Query",
        "TanStack Query",
        "Zustand",
        "next-auth",
        "Stripe",
        "Firebase",
      ],
    },
    {
      company: "VeendHQ",
      role: "Frontend Engineer",
      period: "Jun 2025 – Nov 2025",
      location: "Lagos, Nigeria",
      url: "https://veendhq.com",
      description: [
        "Built web and mobile screens for payroll loans, buy now, pay later, and other credit products at a Techstars-backed fintech.",
        "Owned key customer journeys, including loan applications and the dashboards people use to track repayments.",
        "Turned designs into accessible screens that work on any device, and shipped them through team code reviews.",
      ],
      technologies: ["Next.js", "React Native", "Chakra UI", "Git", "Bitbucket"],
    },
    {
      company: "HNG Internship",
      role: "Frontend Engineer (Internship)",
      period: "Jan 2023 – Mar 2023",
      location: "Remote",
      url: "https://hng.tech",
      description: ["Back-to-back finalist in the HNG Internship, a remote internship program."],
      technologies: [],
    },
  ] satisfies Experience[],
  projects: [
    {
      slug: "stellarpress-laundry",
      title: "StellarPress Laundry",
      tagline: "A website and order system for a laundry business in Akure.",
      description:
        "I built this alone for a client. Customers can request a laundry service online and track their order until it's ready. Staff get a private dashboard to manage orders, customers, payments, and expenses in one place.",
      featured: true,
      category: "full-stack",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Tailwind CSS",
        "Vercel",
        "Resend",
        "Web Push",
        "Zod",
      ],
      external: "https://stellarpresslaundry.com",
      image: "/stellarpress.png",
    },
    {
      slug: "the-rail",
      title: "The Rail",
      tagline: "A clothing rail you can browse, for matching Nigerian menswear sets.",
      description:
        "I built this alone. Browse shirts on a virtual clothes rail, pull one out to see its matching Ankara trousers, and view the set on a model. Save favourites, choose sizes, and send the order straight to WhatsApp. The demo shows a fictional shop.",
      featured: true,
      category: "e-commerce",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "Motion",
        "Tailwind CSS",
        "Zod",
      ],
      github: "https://github.com/Apex10A/fashion",
      external: "https://fashion-alpha-azure.vercel.app",
      image: "/the-rail.png",
    },
    {
      slug: "imole",
      title: "Imole",
      tagline: "A skincare shop that builds your morning and night routine.",
      description:
        "I built this alone. A demo online shop for a made-up Nigerian skincare brand. Visitors pick their skin type and concern, and a morning and night routine builds itself. They can add products to a basket and send the order on WhatsApp.",
      featured: true,
      category: "e-commerce",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion", "Lenis"],
      github: "https://github.com/Apex10A/skincare",
      external: "https://skincare-one-umber.vercel.app",
      image: "/imole-light.png",
    },
    {
      slug: "nigerian-wedding-platform",
      title: "Nigerian Wedding Website Platform",
      tagline: "Wedding websites made for Nigerian weddings, styled like a Lagos party flyer.",
      description:
        "Guests can see the programme of events and each family's aso-ebi colours, then RSVP, order aso-ebi, and request songs for the DJ. It's designed for phones first, and the demo shows a fictional couple.",
      featured: true,
      category: "full-stack",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "PostgreSQL",
        "Zod",
      ],
      external: "https://wedding-party-drab.vercel.app",
      image: "/wedding.png",
    },
    {
      slug: "lantern",
      title: "Lantern — Visual Query Builder",
      tagline: "Search a database by building filters on screen, with no code.",
      description:
        "Databases usually need a special language to search them. Lantern lets people build a search by adding and dragging cards instead, then shows the matching code and tests it on sample data.",
      featured: true,
      category: "developer-tools",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Zustand",
        "Framer Motion",
        "@dnd-kit",
        "Vitest",
        "React Testing Library",
      ],
      github: "https://github.com/Apex10A/query-builder",
      external: "https://query-builder-six-gamma.vercel.app/",
      image: "/lantern.png",
    },
    {
      slug: "ember-and-pepper",
      title: "Ember & Pepper",
      tagline: "Pick your dishes, then send the order straight to WhatsApp.",
      description:
        "I built this alone. It's a menu website for small food vendors. Customers browse the dishes, add what they want and see a running total, then open WhatsApp with the order already written out. The demo shows a made-up Lagos food business.",
      featured: true,
      category: "e-commerce",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      github: "https://github.com/Apex10A/chow",
      external: "https://chow-three.vercel.app",
      image: "/ember-and-pepper.png",
    },
    {
      slug: "ai-page-summarizer",
      title: "AI Page Summarizer",
      tagline: "A Chrome extension that turns long web pages into short summaries.",
      description:
        "Open any article, click the extension, and get the main points and key insights. It remembers recent summaries for 24 hours and keeps the user's private AI key away from the websites they visit.",
      featured: false,
      category: "security",
      technologies: [
        "Chrome Extension",
        "Manifest V3",
        "JavaScript",
        "Gemini API",
        "Service Worker",
        "Chrome Storage API",
      ],
      github: "https://github.com/Apex10A/AI-Page-Summarizer-Chrome-Extension",
      image: "/extension.png",
    },
    {
      slug: "habit-tracker-pwa",
      title: "Habit Tracker PWA",
      tagline: "A habit tracker that still works without internet.",
      description:
        "Users create daily habits, tick them off, and build streaks. It can be installed on a phone like a normal app, and automated tests check that the main features keep working.",
      featured: false,
      category: "testing",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Vitest",
        "Playwright",
        "React Testing Library",
        "PWA",
      ],
      github: "https://github.com/Apex10A/Habit-tracker-mobile-first",
      external: "https://habit-tracker-mobile-first.vercel.app/",
      image: "/hhabit-tracker.png",
    },
    {
      slug: "editorial-portfolio-sveltekit",
      title: "Editorial Portfolio — SvelteKit",
      tagline: "A portfolio website designed like a newspaper front page.",
      description:
        "A design experiment with newspaper-style headlines, a dotted print-style portrait, and smooth scroll animations. I built it to explore Svelte, a different tool from the one I normally use.",
      featured: false,
      category: "experiments",
      technologies: [
        "SvelteKit",
        "Svelte 5",
        "TypeScript",
        "Tailwind CSS",
        "GSAP",
        "Vite",
      ],
      github: "https://github.com/Apex10A/svelte-kit-portfolio",
      external: "https://svelte-kit-portfolio.vercel.app/",
      image: "/portfolio.png",
    },
  ] satisfies Project[],
  education: [
    {
      degree: "BTech Software Engineering",
      institution: "Federal University of Technology, Akure (FUTA)",
      location: "Akure, Nigeria",
      period: "Aug 2020 – Aug 2026",
      description: [
        "Building a solid foundation in software engineering principles, algorithms, data structures, and system design.",
        "Applied academic knowledge through multiple hands-on software projects covering web development, application architecture, and software optimisation.",
      ],
    },
  ],
  awards: [
    {
      title: "HNG Internship Finalist",
      description:
        "Back-to-back finalist in the HNG Internship.",
    },
  ],
  socials: {
    github: "https://github.com/Apex10A",
    linkedin: "https://linkedin.com/in/pafolabi740",
    twitter: "https://x.com/dev_apexxr",
    email: "mailto:pafolabi740@gmail.com",
  },
  resume: {
    url: "/Praise_Afolabi_CV.pdf",
    fileName: "Praise_Afolabi_CV.pdf",
  },
  hiring: {
    headline: "Need a new signing?",
    message:
      "I'm open to frontend engineering roles in Lagos and international remote roles. Whether you're hiring or just want to talk shop, my inbox is open.",
  },
  navLinks: [
    { name: "Projects", href: "/#projects" },
    { name: "Experience", href: "/#experience" },
    { name: "Build Notes", href: "/#build-notes" },
    { name: "About", href: "/#about" },
    { name: "Contact", href: "/#contact" },
  ],
};
