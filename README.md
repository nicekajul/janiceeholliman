# Janice E. Holliman — Author Website

Premium, story-first site for author Janice E. Holliman (*I Am A Survivor*, *My Garden of
Roses*), built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting Started

```bash
npm install
cp .env.example .env.local   # fill in real values, see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

All real content (books, pricing, reviews, media, author bio/contact) lives in typed data
files under `/content`. Update those files rather than editing page markup when copy, prices,
or links change. Book/media images are currently placeholder blocks (`components/ui/
PlaceholderImage.tsx`) — swap them for real `next/image` usage once high-res cover art and an
author portrait are available.

## Environment variables

See `.env.example`. None are required for the site to build and run — the contact form and
newsletter capture degrade gracefully (visible error state) until configured.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` | Public POST endpoint the newsletter band submits `{ email }` to — point at a Google Apps Script Web App backed by a Sheet, or a provider like Buttondown/ConvertKit. |
| `RESEND_API_KEY` | API key for [Resend](https://resend.com), used by `app/api/contact/route.ts` to send contact form submissions. |
| `CONTACT_TO_EMAIL` | Inbox address that receives contact form submissions. |

## Required DNS / hosting redirects

The old book subdomains are retired and folded into `/books/[slug]` on the main domain.
Configure **301 redirects** at the DNS/host level (Vercel project settings, or your DNS
provider) once this site is live on `janiceeholliman.com`:

- `iamasurvivor.janiceeholliman.com` → `https://janiceeholliman.com/books/i-am-a-survivor`
- `mygardenofroses.janiceeholliman.com` → `https://janiceeholliman.com/books/my-garden-of-roses`

## Architecture notes

- Design tokens are CSS variables in `app/globals.css`, exposed to Tailwind via `@theme
  inline`. The hub uses the base tokens; each book page sets `data-theme="survivor"` or
  `data-theme="roses"` on its root element to recolor shared components (buttons, pricing
  cards, badges) without duplicating markup.
- `Reveal` (`components/ui/Reveal.tsx`) wraps scroll-triggered motion and respects
  `prefers-reduced-motion` via Framer Motion's `useReducedMotion`.
- `VideoEmbed` is a click-to-load YouTube facade (poster image + iframe on demand) to keep
  the media page and video-heavy sections fast.
- SEO: per-route `Metadata` exports, `Person` JSON-LD in the root layout, `Book` JSON-LD on
  each book page, `app/sitemap.ts`, and `app/robots.ts`.

## Deploy

Deploy target is Vercel. `npm run build` followed by `npm run start` locally reproduces the
production build.
