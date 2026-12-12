# Figma references

This directory stores visual references and the context an agent needs to use them. [DESIGN.md](../../DESIGN.md) remains the project's source of truth for shared visual and content decisions. References describe specific screens, components, states, or proposed changes.

## Reference index

Add one row per reference as they are created:

| Area | Reference | Status | Relevant code |
| --- | --- | --- | --- |
| Home page | [Home reference](./home/README.md) | Unknown | [Home page](../../src/app/[locale]/page.tsx) |
| Article detail | [Article detail reference](./blog_post/README.md) | Unknown | [Article page](../../src/app/[locale]/[slug]/page.tsx) |

## Add a reference

1. Create a kebab-case directory under `design/references/`, such as `home-hero/`. Copy [REFERENCE.template.md](./REFERENCE.template.md) to `README.md` inside it and fill in the known details. Use relative links for repository files.
2. Link directly to the relevant Figma frame or node. Record the frame name, review date, status, scope, and any important responsive, theme, interaction, and content details. Use separate entries when designs have different scopes or approval statuses.
3. If permitted, save useful exports beside the notes in an `exports/` directory. Use descriptive names such as `desktop-light.png` and `mobile-dark.png`, and record viewport dimensions and the Figma version or date in the notes. Commit only assets appropriate for the repository; never commit credentials, private sharing tokens, or confidential material without authorization.
4. Add the reference to the index above and link relevant implementation files. Update the notes, exports, and review date together when the design changes. Mark superseded references and link their replacement instead of silently presenting them as current.

Keep design references here rather than in `public/`: they are for contributors and agents, not assets served by the application. Production assets belong in the appropriate application asset location.

## Agent workflow

Before changing a page or component, read the relevant `DESIGN.md` sections, find matching entries in the index, and read their notes. Inspect the linked Figma nodes if accessible; otherwise inspect the local exports and state any material gaps. Do not assume a missing variant or interaction is specified by a single screenshot.

An explicit user request takes precedence. Otherwise, use `DESIGN.md` for shared design rules and an approved, current reference for details specific to its stated scope. Draft, outdated, or superseded references are context, not approval to change the product. If an approved reference conflicts with `DESIGN.md`, or an essential detail is missing, flag the conflict and seek clarification before making the affected decision; continue independent work where possible. Never invent Figma details or claim to have inspected an inaccessible frame.
