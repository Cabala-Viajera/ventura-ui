# Cábala Viajera

A bilingual travel journal built with Next.js App Router, Tailwind CSS, and Sanity. Spanish is the default locale; English pages use the `/en` prefix. The related CMS is maintained in `../ventura-cms`.

## Getting started

Install dependencies with `npm install`, then create `.env.local` with the Sanity project ID and, optionally, its dataset:

```dotenv
NEXT_PUBLIC_SANITY_PROJECT_ID=your-sanity-project-id
NEXT_PUBLIC_SANITY_DATASET=development
```

The dataset defaults to `development`. Start the development server with `npm run dev` and open [http://localhost:3000](http://localhost:3000). The home page lives in `src/app/[locale]/page.tsx`; translations and localized paths live in `src/i18n/`.

## Common commands

- `npm run dev` — start the development server.
- `npm run build` / `npm start` — build and serve the production app.
- `npm run lint` / `npm run lint:tailwind` — check JavaScript, TypeScript, and Tailwind classes.
- `npm run format:check` — check formatting; `npm run format` writes formatting changes.
- `npm run test` — run Vitest; use `npm run test -- path/to/file.test.tsx` for a single file.

## Design references

[DESIGN.md](./DESIGN.md) describes the shared design system. The [reference index](./design/references/README.md) records page-specific visual references and their status. Shared theme tokens are in `src/app/globals.css`.

## Newsletter signup

The footer subscribes new email addresses immediately through Resend and preserves
existing unsubscribe preferences. Set these
server-only variables in `.env.local` and in your hosting provider's environment:

```dotenv
RESEND_API_KEY=your-resend-api-key
RESEND_SEGMENT_ID=your-newsletter-segment-id
```

Create a newsletter segment in the Resend dashboard and copy its ID. Create an
API key with contact-management access (a sending-only key is insufficient).
Keep the API key private: never prefix it with `NEXT_PUBLIC_` or commit it.
Restart the development server after changing environment variables.

To verify the integration, submit a test email in the footer and check that it
appears subscribed in the configured segment. Repeat the submission to verify
that no duplicate is created. Unsubscribe the test contact in Resend, then submit
again to verify that it remains unsubscribed and its segment membership does not
change. Accepted submissions receive the same neutral response regardless of
subscription status. Check the form on mobile and with keyboard navigation.

Previously unsubscribed readers must contact admin@cabalaviajera.com to rejoin.
Support must verify ownership of the email address before manually reactivating
the contact in Resend and ensuring it belongs to the newsletter segment. Public
signup submissions never reactivate existing contacts.

This integration only collects subscribers. Send newsletter campaigns through
Resend; it does not send welcome emails, confirmation emails, or post notifications.
Missing configuration or provider failures display a retry message.
