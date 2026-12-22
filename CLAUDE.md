# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the MTechSolutions professional consulting website, built with Next.js and Tailwind CSS, deployed to GitHub Pages via static export.

## Development Commands

### Running the site locally

```bash
npm run dev
```

Visit `http://localhost:3000`.

### Installing dependencies

```bash
npm install
```

### Building for production

```bash
npm run build
```

Output is written to `out/`.

## Site Architecture

The Next.js app is at the repository root.

### Key directories

- **app/**: Next.js App Router. One folder per page: `services/[slug]`, `case-studies/[slug]`, `about`, `contact`, `insights` (noindex, not linked yet), `privacy`, `[legacy]` (old-URL redirects), plus `sitemap.ts`, `robots.ts` and `not-found.tsx`.
- **app/_lib/**: `site.ts` (constants and nav), `content.ts` (service and case study copy), `seo.ts` (metadata and JSON-LD).
- **app/_components/**: `ui/`, `site/`, `sections/`, `contact/`, `seo/`.
- **scripts/check-content.mjs**: blocks `npm run build` while `[CONFIRM: ...]` placeholders remain. Use `npm run build:draft` for previews.
- **public/**: Static assets (logo, Red Hat badge, OG image, favicon, CNAME)

### Configuration

- **next.config.ts**: static export (`output: 'export'`), `trailingSlash: true`, unoptimised images
- **tsconfig.json**: TypeScript configuration

## Domain and Deployment

- Production URL: https://www.mtechsolutions.ie
- CNAME file in `public/` for custom domain
- Repository: Mahons/mtechsolutions-website (renamed from redhat-notes, Dec 2026)
- Deployed via GitHub Actions on push to `main` (see `.github/workflows/deploy.yml`)
- Static output from `out/` is deployed to GitHub Pages
