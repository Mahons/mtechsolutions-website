# MTechSolutions Website

Professional consulting website for MTechSolutions, built with Next.js.

## Live Site

[www.mtechsolutions.ie](https://www.mtechsolutions.ie)

## Development

The Next.js site is located in the `mtechsolutions-site/` directory.

```bash
cd mtechsolutions-site
npm install
npm run dev
```

Visit http://localhost:3000 to view the site locally.

## Deployment

Every push to `main` builds the site and deploys it to production on GitHub Pages (`.github/workflows/deploy.yml`). Work on a branch and merge only when a change is ready to go live.

- Static export: `npm run build` in `mtechsolutions-site/` writes the site to `mtechsolutions-site/out/`.
- Custom domain: `mtechsolutions-site/public/CNAME` (www.mtechsolutions.ie). The domain is also set under Settings > Pages.
- GitHub Pages cannot set HTTP headers or server-side redirects.

## About

MTechSolutions provides expert software architecture consulting services, led by Principal Software Architect Stephen Mahon with 25+ years of experience delivering award-winning solutions for Irish government and enterprise organisations.
