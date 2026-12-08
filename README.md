# Every Child's Journey Foundation — website

New trilingual (English / Spanish / Brazilian Portuguese) website for Every Child's Journey Foundation, a Miami 501(c)(3).
Built to follow [web.dev](https://web.dev/) guidance, with donations as the main goal and a zero hosting cost.

## Stack

| Piece | Tool | Cost |
|---|---|---|
| Framework | [Astro](https://astro.build) (static HTML, very little JavaScript) | Free |
| Hosting + functions | Netlify free plan, deployed from this repository | Free |
| AI assistant | Gemini API through a Netlify function (`netlify/functions/guide.mts`) | Free tier |
| Analytics | GA4 with Consent Mode v2 and real-user Core Web Vitals | Free |
| Forms | Netlify Forms (newsletter) | Free |
| Donations | Stripe Payment Links (`STRIPE_ONCE` / `STRIPE_MONTHLY` in `src/data/site.ts`; no API key), PayPal as backup. Partner ref sent as `client_reference_id` | Stripe fees only |

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Settings in Netlify (environment variables)

- Analytics: Google Tag Manager container `GTM-T797VVBW` is in `src/layouts/Base.astro`. Configure GA4 and Google Ads inside GTM. Site events pushed to the dataLayer: `donate_cta_click`, `begin_checkout`, `donation_complete`, `sign_up`, `ai_guide_open`, `web_vitals`.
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

## Donation thank-you letter and tax receipt

`netlify/functions/stripe-webhook.mts` (`/api/stripe-webhook`) emails the board-approved letter and receipt after every paid gift
(one-time: `checkout.session.completed` and `checkout.session.async_payment_succeeded`; monthly: `invoice.paid`), BCC to the sending mailbox.

Netlify environment variables:
- `STRIPE_WEBHOOK_SECRET`: signing secret of the Stripe webhook endpoint `https://everychildsjourney.org/api/stripe-webhook` (we_1UkG0qFIKku8Ue6Utc2FHkKS)
- `GMAIL_USER`: the Workspace mailbox that sends (e.g. the contact address)
- `GMAIL_APP_PASSWORD`: a Google app password for that mailbox (needs 2-Step Verification)

## Hosting

Netlify project `ecjf-website` (auto-deploys from `main`), primary domain `everychildsjourney.org`.
DNS at GoDaddy: `@` A 75.2.60.5, `www` CNAME `ecjf-website.netlify.app`. Mail records (MX/TXT) belong to Google Workspace: leave them alone.
