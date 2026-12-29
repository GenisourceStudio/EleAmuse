# GEO Stage 1 — Technical Foundation Audit

Date: 2026-12-29  
Repository: https://github.com/GenisourceStudio/EleAmuse  
Production origin: https://www.ele-amuse.com/

## Scope

Stage 1 covers crawl access, sitemap discovery, static HTML delivery, canonical URLs, structured data, and machine-readable brand context. This is a technical foundation audit, not a claim that an AI platform will cite or recommend the brand.

## Repository findings

| Area | Finding | Status |
|---|---|---|
| Rendering | Astro configured with `output: "static"`; pages are generated at build time. | Pass |
| Canonical host | Astro `site` is set to `https://www.ele-amuse.com`; BaseLayout emits canonical URLs. | Pass |
| Trailing slash | Astro and Vercel both use trailing-slash URLs. | Pass |
| Sitemap | `@astrojs/sitemap` is installed and configured; SEO validator expects `sitemap-index.xml`. | Pass in configuration; production response not independently verified |
| Robots | `public/robots.txt` allows all user agents and points to the production sitemap index. No crawler is explicitly blocked in the file. | Pass in repository |
| Structured data | BaseLayout emits Organization, WebSite and BreadcrumbList JSON-LD; product pages add Product, blog posts add BlogPosting, and guides add Article / CollectionPage. | Pass in source |
| Product offers | Product schema does not invent price, availability, or Offer data where the site does not publish verified values. | Intentional |
| Social metadata | BaseLayout emits Open Graph and Twitter card metadata. | Pass in source |
| Analytics | GA4 is wired through a Vercel environment variable; Vercel Analytics is integrated. | Existing implementation |
| Automated checks | CI runs data validation, Astro build, and the SEO validator. | Pass in workflow configuration |

## Changes made in Stage 1

1. Expanded the Organization JSON-LD entity with the website's existing business description and a conservative `knowsAbout` list based on product categories represented in the catalogue.
2. Added `public/llms.txt` as an optional, human-readable and AI-readable site guide. It links to canonical pages and avoids unsupported claims about factory ownership, certifications, export coverage, pricing, or manufacturing capacity.
3. Extended `scripts/validate-seo.mjs` to check that the built `robots.txt` allows crawling and that the built `llms.txt` exists and contains the official brand and canonical site URL.

## Important distinction about AI crawlers

The current wildcard rule `User-agent: * / Allow: /` already permits compliant crawlers by default. Adding many redundant per-bot allow groups would not grant access that is currently denied. Actual access can still be affected by hosting, CDN, WAF, rate limits, bot verification, or provider-specific crawler behavior.

`llms.txt` is an optional discovery aid. It is not a Google ranking factor, a guaranteed AI ingestion mechanism, or a substitute for accessible HTML, crawlable links, accurate structured data, and useful content.

## Production verification limitation

The GitHub repository and build configuration were inspected. The production website's HTTP responses could not be independently fetched during this audit, so the following remain deployment checks rather than confirmed passes:

- HTTP status and redirect chain for `/robots.txt`, `/sitemap-index.xml`, `/llms.txt`, homepage, product pages, and blog pages.
- Whether the deployed sitemap contains only canonical `https://www.ele-amuse.com/` URLs.
- Whether CDN / WAF rules permit Googlebot, Bingbot, OAI-SearchBot, GPTBot, ClaudeBot, and PerplexityBot requests.
- Whether rendered production HTML contains the expected canonical, JSON-LD, and visible page content.

These checks should be completed against the deployed production origin after the GitHub Actions build and Vercel deployment succeed.

## Acceptance criteria

- [x] Static HTML generation is configured.
- [x] Canonical host and trailing slash conventions are configured.
- [x] Sitemap integration and robots sitemap reference are configured.
- [x] Existing structured data covers organization, website, breadcrumbs, products, and editorial content.
- [x] No broad crawler disallow rule exists in the repository robots file.
- [x] Organization entity context is improved.
- [x] Optional `llms.txt` is added.
- [x] CI validates robots crawl allowance and llms.txt presence.
- [x] Production HTTP checks completed: `/`, `/robots.txt`, `/sitemap-index.xml`, `/sitemap-0.xml`, `/llms.txt`, `/products/`, `/guides/`, `/blog/`, `/about/`, and `/contact/` returned HTTP 200.
- [x] Deployed sitemap contains 240 unique URLs, all on the canonical `www.ele-amuse.com` host.
- [x] Production homepage, a product detail page, and a blog article were inspected: canonical URLs and one H1 were present; expected Organization / WebSite / BreadcrumbList / Product / BlogPosting JSON-LD types were present.
- [x] Production Vercel deployment for commit `2a8ba18949766b31f841f9b0647bb1aa9ab865eb` reached READY and passed desktop/mobile browser smoke tests.
- [ ] Actual crawler fetches and CDN/WAF treatment for Googlebot, Bingbot, OAI-SearchBot, GPTBot, ClaudeBot, and PerplexityBot remain unverified. A successful request to `robots.txt` with a bot user-agent does not prove that the full site is crawlable by that bot.
