This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3100](http://localhost:3100) with your browser to see the result.

## Local API configuration

To use the **contact form** (email) and **address autocomplete** locally:

1. Copy the example env file:
   ```bash
   cp .env.local.example .env.local
   ```
2. Edit `.env.local` and set:
   - **GOOGLE_PLACES_API_KEY** — from [Google Cloud Console](https://console.cloud.google.com/) (enable Places API, create an API key).
   - **RESEND_API_KEY** — from [Resend](https://resend.com/api-keys) (keys start with `re_`).
   - **CONTACT_FORM_TO_EMAIL** — email address where contact form submissions are sent.
   - **CONTACT_FORM_FROM_EMAIL** (optional) — sender address; if omitted, Resend’s test sender is used (you can only send to your Resend account email).
3. Restart the dev server after changing `.env.local`.

### Content and enquiries

There is no admin panel. Projects, services, testimonials and page text live in Firestore, and are edited in the [Firebase console](https://console.firebase.google.com/):

| Collection | What it holds |
|---|---|
| `projects`, `services`, `testimonials` | One document per item. Field names are in `lib/firestore-types.ts`. |
| `pages` | Text for `home`, `about` and `contact`. Fields are in `lib/page-content.ts`. |
| `config/projectFilters` | Filter tabs on /projects. |
| `incoming_leads` | A copy of every contact form enquiry. |

Changes show on the site within about 5 minutes. Project images go in Firebase Storage under `content/projects/`.

The server needs `FIREBASE_PROJECT_ID` and `FIREBASE_SERVICE_ACCOUNT_KEY` (see `.env.local.example`). Without them the site shows its built-in fallback content.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

### Cursor IDE: “params/searchParams are being enumerated” console errors

In Next.js 15+, `params` and `searchParams` are Promises. Cursor’s component inspector (on click/hover) serializes React props and can call `Object.keys()` on those Promises, which triggers Next’s sync-dynamic-apis error. **This is not a bug in the app:** all route code correctly `await`s `params`/`searchParams` before use. To reduce the noise you can:

- Ignore the console error (the app behaves correctly), or
- Turn off Cursor’s “click to show component” / DOM inspector for this project, or
- Report to Cursor that serializing page props should not enumerate Promise values (see [Next.js sync-dynamic-apis](https://nextjs.org/docs/messages/sync-dynamic-apis)).

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
