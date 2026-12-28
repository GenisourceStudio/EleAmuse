# Ele-Amuse Website

A static-first, SEO-oriented B2B website for arcade and amusement equipment.

## Stack
- Astro + TypeScript
- Static site generation for product and category landing pages
- Product catalogue maintained as structured JSON
- Vercel deployment

## Development
```bash
npm install
npm run dev
npm run build
npm run preview
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the project structure and implementation decisions.

## Google Analytics 4

The shared site layout loads Google Analytics 4 on every page when a valid measurement ID is configured.

Set the following environment variable in Vercel for the Production environment (and Preview if you want preview traffic measured):

```bash
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Use the Measurement ID shown in Google Analytics under **Admin → Data streams → Web**. The ID must start with `G-`. If the variable is missing or invalid, the GA script is not rendered.

After deployment, verify the setup in **Reports → Realtime** in Google Analytics. Avoid adding the same GA tag through another plugin or Vercel integration, as that can double-count page views.
