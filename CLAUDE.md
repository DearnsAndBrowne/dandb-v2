# Dearns & Browne Translations — Website

Public website for Dearns & Browne Translations, a two-person partnership specialising in pharmaceutical and medical translation (Italian, French, Spanish, Greek to English).

Live at: https://www.dearnsandbrowne.co.uk

## Stack

- **Astro 6** — static site generator, outputs pure HTML
- **Tailwind CSS 4** — utility-first styling, configured in `src/styles/global.css`
- **Alpine.js** — lightweight interactivity (mobile nav toggle, scroll-aware header)
- **GitHub Pages** — hosting, deployed via GitHub Actions to `gh-pages` branch
- No analytics, no form service, no CMS, no backend

## Project Structure

```
src/
  layouts/Layout.astro    — root HTML shell, meta tags, font loading
  pages/index.astro       — single page, imports all section components
  components/
    Nav.astro             — sticky header with scroll state (Alpine)
    Hero.astro            — full-screen landing with gradient, CTAs, badges
    Introduction.astro    — services overview (4 cards)
    LifeSciences.astro    — clinical trials / pharma / medical detail
    CertifiedTranslations.astro — certified translation info + doc list
    Team.astro            — Philippa & Annabel profiles
    Contact.astro         — email contact cards (no form service)
    Footer.astro          — nav, legal links, badges
  styles/global.css       — Tailwind imports + theme tokens
public/
  images/                 — logos, headshots, CIOL badges
  favicon/                — favicon package
  DandB Privacy Notice.pdf
  CNAME                   — custom domain for GitHub Pages
```

## Build & Deploy

```bash
npm run dev        # local dev server at localhost:4321
npm run build      # outputs static site to docs/
```

`docs/` is gitignored — CI builds and deploys it. The GitHub Actions workflow (`.github/workflows/deploy.yml`) runs on push to `main`, builds the site, and publishes to the `gh-pages` branch using `peaceiris/actions-gh-pages`.

**GitHub Pages must be configured to serve from: Branch `gh-pages` / root.**

## Design Decisions

### No analytics
Client preference — no Google Analytics or any tracking.

### No contact form
No third-party form service (Formspree etc.). Contact is via direct email links only. Three email addresses: `info@`, `philippa@`, `annabel@` — all `@dearnsandbrowne.co.uk`.

### Logo
Use `DandBcircle.svg` everywhere — the teal circle with white D&B monogram. Do NOT use the old `duru-db-inverse-*` files (wide horizontal logos with text — illegible at small sizes, removed from repo).

### CIOL Links
Every CIOL reference must link to a verifiable URL with the member's reference number, not the generic homepage:
- Philippa: https://www.ciol.org.uk/29964
- Annabel: https://www.ciol.org.uk/26514
- For generic "find a linguist" context: https://www.ciol.org.uk/find-a-linguist

### Colour palette
- Brand gradient: `from-violet-900 via-violet-800 to-teal-700`
- Primary accent: violet-700 (`#6d28d9`)
- Secondary accent: teal (from the existing D&B brand teal `rgb(11,129,127)`)
- Text on light: slate-700/900
- Contrast: use `text-teal-700` (not 600) on light backgrounds; `text-slate-400` (not 500/600) on dark backgrounds. CIOL links on light backgrounds must have `underline`, not colour alone.

### Accessibility
Target Lighthouse Accessibility 100. Key rules:
- All `<img>` elements must have `width` and `height` attributes
- All links must have descriptive text (no bare arrows like "↗")
- Maintain WCAG AA contrast ratios — see colour notes above

### Images
- Badge images are 150x150px PNGs — render at natural size, don't force-shrink
- Team headshots: `philippa.jpg`, `annabel.jpg`
- Unused stock images (pic01-06) and SDL Trados badges have been removed — do not re-add
- Banner variants of CIOL badges are kept but not currently used

## Content Notes

- Philippa: Italian & Spanish to English. University of Leeds teacher. CIOL MCIL.
- Annabel: Italian, French & Greek to English. Certified translations. Greek Embassy registered. Former CRO clinical trials assistant. CIOL MCIL.
- Partnership founded 2011, both MAs in Applied Translation Studies.
- Address: Menston, West Yorkshire, UK (do not publish full street address on the public site).
