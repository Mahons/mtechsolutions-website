# MTechSolutions Website

Professional consulting website for MTechSolutions, built with Next.js.

## Live Site

[www.mtechsolutions.ie](https://www.mtechsolutions.ie)

## Development

```bash
npm install
npm run dev
```

Visit http://localhost:3000 to view the site locally.

## Draft content and the build check

Unconfirmed copy is written as `[CONFIRM: ...]`. It shows on the page as an amber "To confirm" marker.

- `npm run build:draft` builds a preview with the markers visible.
- `npm run build` (used by the deploy workflow) runs `scripts/check-content.mjs` first and **fails while any placeholder remains**, so draft copy cannot reach production by accident.
- `npm run check:content` lists every remaining placeholder with its file and line.

To preview a build locally: `npm run build:draft && python3 -m http.server 4173 -d out`, then open http://localhost:4173.

## Contact form

The site is static, so the form needs a form service to deliver messages.

- The contact form posts to a Formspark form (`formEndpoint` in `app/_lib/site.ts`), which emails each enquiry on. Spam filtering and deleting old submissions are set in the Formspark dashboard. `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` overrides the endpoint at build time; set it to an empty string to fall back to opening the visitor's email app.
- Without it, submitting opens the visitor's email app with the message filled in, so the form always works.
- The form, Calendly and email links are counted as `generate_lead`, `calendly_click` and `email_click` in Google Analytics, only for visitors who accept analytics cookies.
- Built-in spam checks: a hidden honeypot field and a 3-second minimum before submitting.

## Where things live

- `app/_lib/site.ts`: name, URLs, email, Calendly, LinkedIn and GA4 ID, plus navigation.
- `app/_lib/content.ts`: service and case study copy.
- `app/_lib/seo.ts`: page metadata helper and structured data.
- `app/_components/`: `ui/` (buttons, icons, markers), `site/` (header, footer, cookie consent and Google Analytics), `sections/` (page sections), `contact/` (form, Calendly).
- `app/[legacy]/`: redirect pages for old URLs from the previous site.

## Deployment

Every push to `main` builds the site and deploys it to production on GitHub Pages (`.github/workflows/deploy.yml`). Work on a branch and merge only when a change is ready to go live.

- Static export: `npm run build` writes the site to `out/`.
- Custom domain: `public/CNAME` (www.mtechsolutions.ie). The domain is also set under Settings > Pages.
- GitHub Pages cannot set HTTP headers or server-side redirects.

## About

MTechSolutions provides expert software architecture consulting services, led by Principal Software Architect Stephen Mahon with 25+ years of experience delivering award-winning solutions for Irish government and enterprise organisations.
