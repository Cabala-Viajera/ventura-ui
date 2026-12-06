# AGENTS.md

This file provides guidance to AI coding agents (including Claude Code) when working with code in this repository.

## Quick Start Commands

- **Dev server**: `npm run dev` - Start Next.js dev server with Turbopack
- **Build**: `npm run build` - Production build with Turbopack
- **Start**: `npm start` - Run production server
- **Lint**: `npm run lint` - Run ESLint
- **Format**: `npm run format` - Format all files with Prettier
- **Format check**: `npm run format:check` - Check if files are formatted
- **Test**: `npm run test` - Run Vitest tests
- **Test single file**: `npm run test -- path/to/file.test.tsx`
- **Pre-commit hooks**: `npm run pre-commit` - Runs lint-staged

## Project Architecture

### Stack
- **Framework**: Next.js 16 (App Router, Server Components enabled)
- **Styling**: Tailwind CSS v4 with PostCSS
- **CMS**: Sanity for blog content management
- **Testing**: Vitest with jsdom for component testing
- **Linting**: ESLint with Next.js config + Prettier for formatting
- **CI/CD**: Husky for git hooks (pre-commit, pre-push)

### Directory Structure

```
src/
├── app/                # Routes, layouts, metadata, and global styles
│   ├── [locale]/       # Localized pages and root layout
│   └── api/            # API routes
├── components/         # Reusable React components
├── hooks/              # Custom React hooks
├── models/             # TypeScript types/interfaces
├── skeletons/          # Loading skeleton components
├── utils/              # Utilities (Sanity client, constants)
└── i18n/               # Localization configuration and messages
```

### Key Patterns

**Component Organization**: Components in `src/components/` generally follow this structure:
- `ComponentName/ComponentName.tsx` - Main component file
- `ComponentName/index.ts` - Barrel export for clean imports
- Shared components are re-exported in `src/components/index.ts` for cleaner imports (`@components`)

**TypeScript Path Aliases** (in tsconfig.json):
- `@/*` → `src/*` (root alias)
- `@components` → `src/components/index`
- `@hooks` → `src/hooks/index`
- `@utils/sanityClient` → `src/utils/sanity`
- `@skeletons` → `src/skeletons/index`
- `@models` → `src/models/index`

**Async/Server Components**: Most page components and data-fetching components are async (e.g., `MainBlogList` fetches from Sanity). Use `Suspense` with skeleton loaders for proper UX.

### Sanity Integration

- **Client setup**: `src/utils/sanity.ts` exports `sanityClient` and `builder` (for image URLs)
- **Environment variables**: 
  - `NEXT_PUBLIC_SANITY_PROJECT_ID` (public)
  - `NEXT_PUBLIC_SANITY_DATASET` (defaults to 'development', public)
- **Image handling**: Use Sanity's image URL builder to optimize images. Images from Sanity CDN are whitelisted in `next.config.ts`

### Styling

Use [DESIGN.md](./DESIGN.md) as the source of truth for visual and content decisions. Read the relevant sections before changing a page or component, including its component reference when available.

Before visual work, also check the [Figma reference index](./design/references/README.md) for the relevant page or component. Read its reference notes and inspect the linked frames or local exports when available. Treat references as task-specific visual evidence; if they conflict with `DESIGN.md` or the requested change, follow the resolution guidance in the index.

- Use Tailwind CSS v4 utilities backed by the shared tokens in `src/app/globals.css`. Reuse those tokens for colors, typography, spacing, corner radii, and motion.
- When writing or changing Tailwind classes, follow the project's `tailwind-lint` rules and prefer the canonical utilities it suggests. Run `npm run lint:tailwind` to check your changes.
- Pair semantic colors with their matching foregrounds, such as `bg-primary` with `text-on-primary`. Check changes in both light and dark modes using the header theme toggle. Light mode is the default.
- Use Crimson Pro for editorial headings, Recursive for body text, navigation, and controls, and Spline Sans Mono with tabular numerals for dates and trail metadata. The locale layout loads all three through `next/font`.
- **Icons**: Font Awesome v7 with React integration (pre-configured to prevent CSS duplication in layout.tsx)

### Testing

- **Test environment**: jsdom (configured in vitest.config.mts)
- **Test discovery**: Files named `*.test.tsx` or `*.test.ts`
- **React Testing Library**: Available for component testing (`@testing-library/react`)
- **Test co-location**: Place test files next to the component they test (e.g., `Card.tsx` + `Card.test.tsx`)
- **Example**: `src/components/Card/Card.test.tsx`

### Custom Hooks

- **Location**: `src/hooks/`
- **Pattern**: Each custom hook gets its own file
- **Export**: Re-export all hooks from `src/hooks/index.ts` for clean imports via `@hooks`
- **Import**: `import { useCustomHook } from '@hooks'`

## Git Workflow

### Branch Naming Convention

- Name new working branches `<type>/<short-description>` using lowercase kebab-case for the description.
- Use `feature` for new features, `fix` for bug fixes, `style` for visual changes, `refactor` for internal restructuring, `docs` for documentation, `test` for test changes, and `chore` for tooling or maintenance.
- Examples: `feature/add-newsletter-signup`, `fix/locale-root-params`, `style/update-design-system`.

### Commit Message Convention

- When creating a commit, follow the [Gitmoji convention](https://gitmoji.dev/).
- Start the commit subject with one emoji that matches the primary change, followed by a space and a concise, imperative description: `<emoji> <description>`.
- Use ✨ for new features, 🐛 for bug fixes, 💄 for UI or styling changes, ♻️ for refactoring, 📝 for documentation, ✅ for tests, and 🔧 for configuration changes.
- Examples: `💄 Update travel footer colors`, `✨ Add newsletter signup`, `📝 Document commit conventions`.

**Pre-commit hook** (Husky + lint-staged):
- Auto-formats changed files with Prettier

**Pre-push hook**:
- Runs `npm run lint` - ensures no linting errors
- Runs `npm run format:check` - ensures code is formatted

## Code Style & Standards

- **ESLint rules**:
  - Strict TypeScript mode enabled
  - Unused variables are errors (`@typescript-eslint/no-unused-vars`)
  - Next.js core web vitals
  - Prettier integration (no conflicting rules)
- **Import style**: Use path aliases when available; prefer named exports from component indices
- **TypeScript**: Strict mode enabled; all types should be properly typed

## Environment Setup

The project requires `.env` file with Sanity credentials:
- `NEXT_PUBLIC_SANITY_PROJECT_ID` - Your Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` - Sanity dataset name (optional, defaults to 'development')

Note: These are public environment variables (prefixed with `NEXT_PUBLIC_`), so they can be committed to version control.

## Notes for Future Development

- The app uses Next.js Server Components by default. Client components are opt-in with `'use client'`
- The `[slug]/page.tsx` handles dynamic routing for blog posts
- The app is built with Turbopack for faster builds and development
- Consider using Suspense + skeleton components for better perceived performance when fetching from Sanity

## Ventura CMS
- Ventura CMS is our CMS for this project always at the same level of the project "../ventura-cms"

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
