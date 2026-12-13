# Article detail reference

- **Scope:** Article detail page, including the article header, photography, prose, author bio, comments, navigation, and footer.
- **Status:** Unknown; approval and currency have not been established.
- **Figma:** Unknown; no Figma link or frame name was supplied.
- **Last reviewed:** 2026-12-12; source version and original design date unknown.
- **Relevant code:** [Article page](../../../src/app/[locale]/[slug]/page.tsx) and [Sanity content rendering](../../../src/components/Sanity/SanityComponents.tsx).

## Variants and exports

| Variant / state | Viewport | Figma frame | Local reference |
| --- | --- | --- | --- |
| Responsive HTML; light styling | Not fixed | Unknown | [Article detail HTML](./exports/article_detail_crossing_the_granite_spires.html) |

## Design intent

The export presents a Wayfarer Ledger city guide with a narrow article header and prose, a wider hero image, a budget facts strip, an author card, and a comments section. Despite the export filename, the visible article is about Lisbon. Its branding, copy, and example data are reference content; use the project's current content and [design system](../../../DESIGN.md) for product decisions.

## Behavior and accessibility

The HTML contains responsive classes, image alt text, labels, and some focus styles. The comment button is a static example, and the export does not establish approved interaction behavior, complete accessibility requirements, or dark-mode states. It loads Tailwind, fonts, and images from external URLs, so rendering may depend on network access and those resources remaining available. Some links point to paths outside this reference directory and may not work locally.

## Decisions and history

- 2026-12-12: Documented the existing local HTML export. Approval status, Figma origin, and any later revisions are unknown.
