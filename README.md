# VANTA — Trading Mentorship & Education

A premium, multi-page marketing site for VANTA, a fictional forex trading mentorship
institute. Built as a portfolio piece — all performance figures, testimonials, and
student stories are illustrative/demo content, clearly labelled as such throughout.

## Stack

- **React 19** + **Vite 6** — no meta-framework, plain client-side SPA
- **React Router 7** — routing, with route-level code splitting (`React.lazy`)
- **Tailwind CSS 4** — CSS-first config via `@theme` tokens in `src/index.css`
- **Framer Motion** — scroll reveals, page/step transitions, micro-interactions
- **React Hook Form + Zod** — the multi-step Apply form and Contact form
- **Embla Carousel** — homepage testimonial carousel
- **Lucide** — icons

No `react-helmet-async`: it doesn't yet support React 19 as a peer dependency, so
`src/lib/Seo.jsx` is a small native component that sets `document.title` and meta
tags per page instead.

## Structure

```
src/
  data/         content: nav, curriculum, insights (articles), faq, pricing,
                results, journey, resources — edit these to change site copy
  components/
    layout/     Header, MobileMenu, Footer, Layout (Outlet wrapper)
    ui/         Button, Container, Reveal, Accordion, FormField, PricingPlan,
                InsightCard, JourneyPath, PositionSizeCalculator, etc.
    sections/   PageHero, CTASection, LegalLayout — shared page-level blocks
    apply/      StepIndicator for the multi-step application form
  pages/        one file per route (see below)
  lib/          Seo.jsx, ScrollToTop.jsx, applySchema.js (zod schema)
```

## Routes

`/`, `/mentorship`, `/curriculum`, `/insights`, `/insights/:slug`, `/results`,
`/about`, `/resources`, `/pricing`, `/faq`, `/apply`, `/contact`,
`/legal/risk-disclaimer`, `/legal/privacy`, `/legal/terms`, plus a 404 catch-all.

## Commands

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint
```

## Notes on "live" functionality

- **Apply form** and **Contact form** are fully functional multi-step/validated
  forms (React Hook Form + Zod) but do not call a real backend — submission is
  simulated. Both clearly disclose this in their success states. Wiring either
  to a real endpoint or form service (e.g. a serverless function, Airtable,
  HubSpot) is a drop-in change to the `onSubmit` handler in
  `src/pages/Apply.jsx` / `src/pages/Contact.jsx`.
- **Position Size Calculator** (`/resources`) performs a real client-side
  calculation from user input — no backend involved, and it says so.
- **Pricing** is intentionally not hardcoded to specific numbers; tiers show
  `priceDisplay: "Shared during application"` by design (see `src/data/pricing.js`).

## Deployment

This is a static SPA — any static host works, but client-side routing needs a
rewrite rule so deep links (e.g. `/mentorship`) don't 404:
- **Netlify/Vercel**: usually automatic, or add a catch-all rewrite to `/index.html`.
- **GitHub Pages**: needs a `404.html` fallback trick (GitHub Pages has no native
  rewrite support) — not included here since no hosting target was specified.
