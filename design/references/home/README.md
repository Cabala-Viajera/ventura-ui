# Home page reference

- **Scope:** Home page layout, including navigation, hero, latest articles, author section, and footer.
- **Status:** Unknown; approval and currency have not been established.
- **Figma:** Unknown; no Figma link or frame name was supplied.
- **Last reviewed:** 2026-12-05; source version and original design date unknown.
- **Relevant code:** [Home page](../../../src/app/[locale]/page.tsx), [home hero](../../../src/app/_components/HomeHero/), and [author section](../../../src/app/_components/AboutMe/).

## Variants and exports

| Variant / state | Viewport | Figma frame | Local reference |
| --- | --- | --- | --- |
| Responsive HTML; primarily light styling | Not fixed | Unknown | [Home reference HTML](./exports/home-reference.html) |

## Design intent

The HTML presents an editorial travel blog called “Wayfarer Ledger,” with a featured story, an article grid, and an author profile. Its copy and branding are reference content; use the project's current content and [design system](../../../DESIGN.md) for product decisions. The file was moved here from `.agents/homeReference.html` without changing its contents.

## Behavior and accessibility

The HTML includes responsive classes and hover styling. It does not establish approved interaction behavior, complete accessibility requirements, or a full set of dark-mode states. It loads Tailwind, fonts, and images from external URLs, so rendering may depend on network access and those resources remaining available.

## Decisions and history

- 2026-12-05: Organized the existing local HTML as a reference. Approval status, Figma origin, and any later revisions are unknown.
