# Ele-Amuse Website Architecture

Astro 5 + TypeScript, static output on Vercel. Product facts are maintained in `src/data/products.json`; each active product and category is rendered to a dedicated HTML route at build time. Shared shell and styling live in `src/layouts` and `src/styles`.

## URL policy
Product URLs: `/products/{slug}/`; category URLs: `/categories/{category}/`. Keep existing slugs and paths stable; add redirects before any URL changes.

## Images
Product JSON image paths are preserved. Until the archive is committed to `public/img`, image elements fall back to the existing production domain. Do not switch Vercel production to this repository until the image archive is imported and path validation passes.

## SEO & Analytics
Pages include unique titles, descriptions and canonical URLs. Next stages: sitemap, JSON-LD, redirects, GA4/GTM event tracking for product views, quote clicks and inquiry submission. Measurement IDs must be supplied before enabling analytics.

## Development
`npm install && npm run dev`; `npm run build`; `npm run validate:data`.
