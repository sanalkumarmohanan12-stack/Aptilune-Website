# Aptilune website

The public website for Aptilune, the AI learning platform: what prospects see before they sign in. It presents the
product (the AI instructor, Watch and Try it, the voice assistant, the AI course studio, assessments and dashboards),
and turns visitors into demo requests and product-tour sign-ups.

The learning app itself is the separate `Aptilune` repository. This site links to it for **Sign in** and **Take the
product tour** (the app's `/explore` page for prospects).

**Stack:** Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, the same as the app.

## Set up

Needs Node 22.12 or later.

```bash
cp .env.example .env.local    # then fill in the values
npm install
npm run dev                   # http://localhost:3010 (the app uses 3002)
```

## Settings

| Setting | What it does |
| --- | --- |
| `APP_URL` | The address of the Aptilune app. Sign in and the product tour link there. |
| `SITE_URL` | This site's own address, for search engines and link previews. |
| `LEADS_EMAIL` | Where demo requests are emailed. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `EMAIL_FROM` | The email server, as in the app. Without them, demo requests are written to the server's log. |

`APP_URL` and `SITE_URL` are read when the site is built, so rebuild after changing them.

## Changing the words

Almost all the copy is in [src/lib/site.ts](src/lib/site.ts): the navigation, the features, the steps of "How it
works", the Platform and Solutions pages, and the FAQ. The product name, tagline and logo files are in
[src/lib/brand.ts](src/lib/brand.ts), as in the app. The hero's headline is in
[src/app/(site)/page.tsx](src/app/(site)/page.tsx).

## Where things are

| Path | What it does |
| --- | --- |
| `src/app/(site)/page.tsx` | The home page |
| `src/app/(site)/platform/` | The platform, part by part |
| `src/app/(site)/solutions/` | Who it's for: compliance, software training, onboarding, customers |
| `src/app/(site)/demo/` | Book a demo: the form, and the server action that emails it |
| `src/app/(site)/layout.tsx` | The bar at the top and the footer, around every page |
| `src/app/globals.css` | Theme colours (the same as the app's), buttons and page transitions |
| `src/components/night-sky.tsx` | The logo's night: moon, stars, hills, and the path to the gold star |
| `src/components/mocks/` | Working copies of the product: the lesson player (Watch and Try it), the assistant, the AI studio and the dashboard. Case Manager, Maya and the figures in them are made up. |
| `src/components/blocks.tsx` | Section headings, feature cards, the FAQ and the closing invitation |
| `src/lib/email.ts` | Sending email |
| `public/aptilune/` | The logo files, copied from the app |

## Put it online

On Vercel, import the repository and set the settings above. For Azure or any other host, the `Dockerfile` builds a
container that runs on port 3000.

## Commands

`npm run dev`, `build`, `start`, `lint`, `typecheck`.
