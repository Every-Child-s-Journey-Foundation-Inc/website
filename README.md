# Every Child's Journey Foundation — website

New bilingual (English / Spanish) website for Every Child's Journey Foundation, a Miami 501(c)(3).
Built to follow [web.dev](https://web.dev/) guidance, with donations as the main goal and a zero hosting cost.

## Stack

| Piece | Tool | Cost |
|---|---|---|
| Framework | [Astro](https://astro.build) (static HTML, very little JavaScript) | Free |
| Hosting + functions | Netlify free plan, deployed from this repository | Free |
| AI assistant | Gemini API through a Netlify function (`netlify/functions/guide.mts`) | Free tier |
| Analytics | GA4 with Consent Mode v2 and real-user Core Web Vitals | Free |
| Forms | Netlify Forms (newsletter) | Free |
| Donations | PayPal today; Zeffy embed planned | 0% platform fee |

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Settings in Netlify (environment variables)

- `PUBLIC_GA_ID`: GA4 measurement ID (G-XXXXXXX). Without it, no analytics load.
- `GEMINI_API_KEY`: key from Google AI Studio. Without it, the Journey Guide answers with simple built-in replies.
- `GEMINI_MODEL` (optional): defaults to `gemini-2.5-flash`.

## Where to edit content

All organization facts, programs, donation amounts and translations live in `src/data/site.ts`.
Lines marked `TODO` need confirmation from the foundation before launch (impact figures, donation tier descriptions, brand colors).

## web.dev checklist (built in)

- Core Web Vitals: static pages, no render-blocking third-party scripts, fixed layout (CLS 0), real-user metrics sent to GA4 with `web-vitals`.
- Speculation Rules prerender the Donate page; cross-document View Transitions.
- Accessibility: skip link, visible focus, labelled forms, `lang` per page, `prefers-reduced-motion`, color contrast checked.
- SEO and discovery: unique titles and descriptions, canonical and `hreflang`, schema.org `NGO` + `DonateAction`, sitemap, `robots.txt`, `llms.txt`.
- PWA: web app manifest and a service worker with an offline page.
- Security: HSTS, Content Security Policy and other headers in `netlify.toml`.
- Google Ad Grants: conversion events on the thank-you page (`purchase`, `sign_up`) and `begin_checkout` on the donate form.

Lighthouse (mobile, local build, Dec 2026): Performance 100, Accessibility 100, Best Practices 100, SEO 100 on `/es/` and `/en/donate/`.
