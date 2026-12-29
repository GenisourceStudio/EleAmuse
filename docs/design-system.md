# EleAmuse Design System

**Version:** 2.0.0  
**Direction:** Electric Cobalt / Industrial  
**Status:** Stage 0 brand foundation

## Brand positioning

EleAmuse is a professional amusement equipment sourcing and project-support partner. The visual system combines the vivid cobalt-blue and metallic-silver character of the EA logo with an industrial B2B presentation: precise, dependable, modern, and globally minded. It should not resemble either a dark steel catalogue or a neon consumer-tech storefront.

## Brand identity

- **Brand name:** EleAmuse
- **Visual direction:** Electric Cobalt Industrial
- **Primary identity:** Electric cobalt blue with cool metallic silver
- **Supporting character:** White space, pale blue-gray surfaces, restrained deep-blue contrast
- **Brand principle:** The logo may use glossy gradients; the website UI primarily uses accessible solid colors.

## Core brand palette

| Token | Value | Role |
|---|---|---|
| Primary | `#0757C8` | Main brand identity, primary actions, active navigation |
| Primary hover | `#0649AA` | Hover and pressed states |
| Primary deep | `#002F78` | Hero overlays, footer, dark surfaces |
| Secondary | `#286FC2` | Secondary actions, links, selected states |
| Electric accent | `#0B84F3` | Small highlights, indicators, decorative details |
| Metallic silver | `#AFC3DC` | Metallic-inspired details and supporting graphics |
| Silver light | `#E5ECF5` | Pale brand-tinted surfaces |

## Neutral palette

| Token | Value | Role |
|---|---|---|
| Background | `#F4F7FB` | Main page and section background |
| Surface | `#FFFFFF` | Cards, forms, and content surfaces |
| Surface muted | `#EAF0F7` | Subtle surface contrast |
| Text primary | `#263547` | Headings and primary body text |
| Text secondary | `#596B80` | Supporting copy |
| Text muted | `#8293A5` | Metadata and low-emphasis labels |
| Border | `#D7E0EB` | Controls and dividers |
| Border subtle | `#EAF0F7` | Card and section boundaries |

## Functional colors

Functional colors are reserved for status and feedback, not brand decoration.

- Success: `#27845B`
- Warning: `#B77932`
- Error: `#B94B4B`
- Info: `#347C91`

The official WhatsApp green is retained only on the WhatsApp contact action as a recognizable third-party service affordance.

## Gradient rules

Gradients are selective brand expressions, not default component backgrounds.

- **Hero:** `#002F78 → #0047AB → #0757C8 → #0B84F3`, layered over a real industrial or company photograph with the strongest contrast behind text.
- **Brand accent:** `#0047AB → #0757C8 → #168BFA`, used sparingly for promotional brand moments.
- **Metallic detail:** `#AFC3DC → #F5F8FC → #91A9C7`, limited to decorative highlights; never use for long text.

## Color balance

Reference visual balance: approximately 48% cool-white background, 27% white content surfaces, 15% primary brand blue, and 10% combined electric-blue and silver accents. This is a visual guide, not a rigid per-page quota.

## Typography

- Headings: Manrope, with Inter and system sans-serif fallbacks.
- Body: Inter, then DM Sans and system sans-serif fallbacks.
- Technical labels and numeric specifications: Roboto Mono, then system monospace.
- Existing DM Sans declarations remain temporarily supported to avoid changing page typography unexpectedly during Stage 0.

## Shape, spacing, and layout

- Small radius: 4px; medium: 6px; large: 8px.
- Standard content max width: 1280px.
- Reference section spacing: 96px desktop; reduce responsively.
- Prefer 1px dividers, restrained shadows, consistent image ratios, and aligned grid layouts.
- Avoid oversized pill cards, excessive gradients, neon glows, and game-like UI decoration.

## Component usage

1. Use Primary for the main CTA, key navigation states, and important links.
2. Use Primary Deep for dark photographic overlays and the footer, not as the dominant color on every page.
3. Use Electric Accent sparingly for small emphasis, icons, indicators, and interaction details.
4. Keep product and editorial content on white or cool-light surfaces.
5. Keep body text dark and high contrast; do not place small text on bright blue.
6. Keep Silver as a supporting material cue rather than a large text color.
7. Preserve the WhatsApp green only for the WhatsApp affordance.

## Stage 0 implementation notes

- Semantic tokens and compatibility aliases live in `src/styles/brand.css`.
- `BaseLayout.astro` exposes the matching browser theme color.
- Existing routes, page content, product data, blog data, SEO metadata, structured data, analytics, and the approved company-led homepage composition are preserved.
- Existing page-level legacy color literals will be migrated component-by-component in later stages. New styles must use semantic tokens instead of introducing unrelated hex values.
