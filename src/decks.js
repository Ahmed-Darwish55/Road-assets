// The registry of presentations published on this site.
// To add one: see "Adding a presentation" in README.md.
//
//   slug      URL path: /presentations/<slug>
//   src       a standalone HTML deck under public/decks/<slug>/
//   slides    number of slides, shown on the card
//   thumb     a 16:10 screenshot of the deck under public/decks/<slug>/, shown on the card
export const DECKS = [
  {
    slug: "rga-command-centre",
    title: { ar: "مركز القيادة والتحكم — رحلة المنصة الموحدة", en: "Command and Control Centre — the unified platform journey" },
    summary: { ar: "من مصادر متفرقة… إلى مصدر واحد للمعلومات.", en: "From scattered sources to a single source of information." },
    updated: "2026-12-02",
    slides: 30,
    src: "/decks/rga-command-centre/index.html",
    thumb: "/decks/rga-command-centre/thumb.jpg",
  },
];
