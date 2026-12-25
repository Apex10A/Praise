# PORTFOLIO_BRIEF.md: update my portfolio (praise-ngvu.vercel.app)

You (Claude Code) cannot see my earlier planning chats, so this file is the source of truth.
Rule: use ONLY facts in this file. Never invent numbers, metrics, features or dates. If something is missing or unclear, ask me.

## How to work
1. First AUDIT only. Read the codebase and list every problem below that still exists (some may already be fixed). Show me the list and a plan. Wait for my OK.
2. Then change things in small steps. Keep the existing design and layout. This is a content and correctness pass, not a redesign.
3. After each step, tell me what changed and how to check it.

## Who I am
Praise Afolabi, Frontend Engineer, Lagos/Akure, Nigeria. 1.5+ years of PROFESSIONAL experience (use this number everywhere, never "3+").
Stack: Next.js, React, TypeScript, React Native, Tailwind, Zustand, Redux Toolkit, RTK Query, TanStack Query, Supabase, PostgreSQL, Vitest, Playwright, React Testing Library.
Open to frontend roles: Lagos onsite or remote.
Links: Portfolio https://praise-ngvu.vercel.app/ , GitHub https://github.com/Apex10A , LinkedIn https://linkedin.com/in/pafolabi740 , X https://x.com/dev_apexxr , Email pafolabi740@gmail.com

## Experience (correct versions)
**Frontend Engineer, Cleaques, Lagos. Oct 2025 – Nov 2026 (ENDED, do not say "present").**
- Cleaques Sport: built the complete Next.js (App Router) + TypeScript client for a grassroots sports platform (players, clubs, scouts, fans), including competitions, leaderboards, marketplace, wallet and referral flows with Stripe payments, using Redux Toolkit and RTK Query, Firebase push notifications and Google OAuth.
- Cleaques Bookings: multi-sided travel marketplace for the African and Caribbean diaspora (five booking verticals, three user roles, 130+ routes, Next.js 16, React 19, TypeScript). I solely built the vendor dashboard (analytics, multi-step listings, bulk booking management, payouts) and the admin panel (users, vendors, listings, bookings, payments, analytics, moderation), plus booking flows.
- Engineered a resilient API layer (authenticated and public fetch wrappers, proactive JWT refresh, 429 retry handling) with TanStack Query v5 and next-auth; structured multi-step booking state with Zustand.
- DO NOT claim live streaming or Zego. I did not build that.

**Frontend Engineer, VeendHQ, Lagos. Jun 2025 – Nov 2025.** (Techstars-backed fintech.)
- Built web and mobile interfaces for payroll loans, BNPL and other credit products; owned financial flows including loan applications and repayment dashboards across Next.js and React Native.
- Accessible, responsive UI with Chakra UI from design specs; shipped through code reviews and Git/Bitbucket workflows.

**Frontend Engineer, HNG Internship, Remote. Jan 2023 – Mar 2023.** Internship. Finalist (I will confirm the exact "two-time / back-to-back" wording, so don't state it until I do).

**Education:** BTech Software Engineering, Federal University of Technology, Akure (Aug 2020 – Aug 2026).

## New project to add
**Nigerian wedding website platform** (in progress): wedding sites made for Nigerian weddings, with Aso-ebi colours per family, a programme of events, WhatsApp RSVP, DJ song requests, built mobile-first for slow data. Next.js, TypeScript, Supabase. Add a card with status "In progress". Live demo link: [I will provide].

## Problems found on the portfolio earlier (VERIFY each in the code before fixing, they may have changed)
- Some "Live demo" buttons link to GitHub instead of the live site.
- Several GitHub links point to my profile instead of the specific repo.
- The Instagram link goes to the Instagram homepage, not my profile (or remove it).
- "Build Notes" shows "Video coming soon" on all four entries. Finish them or hide the section.
- Vendra is labelled "Coming Soon" but links to a live demo. Make the label and link agree.
- Experience section: HNG dates show 2022–2025, but the real dates are Jan–Mar 2023 and it was an internship. Cleaques still says "present". Fix both.
- Experience bullets are thin. Rewrite using the facts above (no invented metrics).
- Headline and about text must say 1.5+ years, not 3+.
- Ask me for a short description for any project card that has none.

## Done means
Every link works and goes to the right place, no "coming soon" dead ends, dates and years match my CV, the new project is listed, Lighthouse mobile has no new regressions.