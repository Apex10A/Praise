import type { CaseStudy } from "@/lib/types";

export const theRailCaseStudy = {
  slug: "the-rail",
  overview:
    "The Rail is an online shop for Nigerian menswear that works like a real clothes rail. Each set is a plain shirt with matching Ankara trousers. Shoppers push along the rail, pull a shirt out to see its trousers, turn it around, save favourites, and order on WhatsApp. I built it alone. The shop, its prices and its photos are a demo.",
  problem:
    "Nigerian menswear is often sold as plain shirts with Ankara trousers matched to them, and the match is hard to see in flat photos sent over WhatsApp. I wanted a shop where the match is the first thing you notice. This was my starting idea, not the result of user research.",
  approach:
    "The site borrows what people already do in a shop: push along the rail, pull something out, look at it, put it back. A small patch of the trouser fabric sits on each shirt's chest pocket, and pointing at it or tapping it draws a line to the matching trousers. Every gesture had to do something useful or it was cut. The same sets are also available as a plain grid for anyone who prefers it.",
  architecture: [
    "A small script picks the rail or the grid before the page is drawn, so a device that needs the grid never flashes the rail first.",
    "The shopper moves along the rail by swiping, dragging, scrolling or using the arrow keys.",
    "Pulling a shirt out opens its details, and the matching trousers slide out from behind it.",
    "Saved sets hang on a hook in the header. They are kept in the browser, along with the sizes chosen.",
    "Ordering asks for a shirt size and a waist size, then opens WhatsApp with the set, sizes, price and link already written.",
    "Each set has its own page and preview image, so a shared link shows the right outfit.",
    "The owner adds, publishes or removes sets from a private admin page, and the shop refreshes after each change.",
  ],
  architectureTitle: "From Rail to Order",
  codeSnippet: {
    file: "src/view.ts",
    language: "typescript",
    caption:
      "This runs before the page is drawn. A choice the shopper made earlier always wins. Otherwise the grid is for people who ask for less motion, and for devices with both little memory and few processor cores.",
    code: `export const chooseViewScript = \`(() => {
  let view;
  try { view = localStorage.getItem(\${JSON.stringify(STORAGE_KEY)}); } catch {}
  if (!\${JSON.stringify(views)}.includes(view)) {
    const lowEnd = (navigator.deviceMemory ?? 8) <= 2 && (navigator.hardwareConcurrency ?? 8) <= 4;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    view = lowEnd || still ? "grid" : "rail";
  }
  document.documentElement.dataset.view = view;
})();\`;`,
  },
  decisions: [
    {
      title: "Ordering",
      choice: "WhatsApp instead of a checkout",
      rationale:
        "The sellers this is meant for already sell over WhatsApp. Online payment can wait until a real seller asks for it, so the first version has no cart, payments or stock tracking.",
    },
    {
      title: "The rail effect",
      choice: "CSS 3D transforms instead of WebGL",
      rationale:
        "CSS can already move, scale and angle the shirts to give the rail depth. A 3D graphics library would only be worth adding if it clearly earned its place.",
    },
    {
      title: "Slower devices and less motion",
      choice: "A grid with the same sets and the same details",
      rationale:
        "Nobody should miss out because of their device or motion settings. Low memory and few cores must both be true before the grid is chosen, because many capable phones report only four cores. A visible switch lets anyone change it, and the choice is remembered.",
    },
    {
      title: "Protecting the shop's data",
      choice: "Rules in the database, not only on the admin page",
      rationale:
        "Hiding a button does not stop someone from calling the database directly. Supabase row-level security lets the public read only published sets and lets only listed admins make changes.",
    },
    {
      title: "Saved sets",
      choice: "Stored in the browser, with no account",
      rationale:
        "Shoppers can save a set without signing up. The cost is that the list does not follow them to another device.",
    },
  ],
  limitations: [
    "The shop, prices and sizes are demo content, and the product photos were made with AI.",
    "It supports one shop per site.",
    "Orders are not recorded and stock is not tracked. Both happen in the WhatsApp chat.",
    "A set cannot be edited yet. The owner has to delete it and add it again.",
    "There are no automated tests yet.",
  ],
} satisfies CaseStudy;
