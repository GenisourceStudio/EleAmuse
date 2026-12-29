# EleAmuse Design System

**Version:** 1.0.0  
**Direction:** Royal Indigo / Industrial  
**Status:** Stage 0 foundation

## Brand positioning

EleAmuse is a professional amusement equipment sourcing and project-support partner. The visual system should communicate industrial reliability, precision, global B2B professionalism, and practical product knowledge — not a consumer arcade storefront.

## Core palette

| Token | Value | Role |
|---|---|---|
| Primary | `#292F55` | Main brand identity, primary actions |
| Primary hover | `#3A426F` | Hover and active states |
| Primary deep | `#171B32` | Dark surfaces, footer, dark hero |
| Secondary | `#515F91` | Links, secondary actions, emphasis |
| Accent | `#8995BA` | Supporting graphics, focus accents |
| Highlight | `#E5E8F1` | Light brand-tinted surfaces |

## Neutral palette

| Token | Value | Role |
|---|---|---|
| Background | `#F4F5F9` | Page and section backgrounds |
| Surface | `#FFFFFF` | Cards and content surfaces |
| Surface muted | `#E9ECF1` | Subtle surface contrast |
| Text | `#303642` | Primary text |
| Text secondary | `#555E6D` | Body and supporting text |
| Text muted | `#7D8796` | Metadata and low-emphasis text |
| Border | `#C5CBD4` | Controls and dividers |
| Border subtle | `#E9ECF1` | Card and section boundaries |

## Functional colors

Functional colors are reserved for status and feedback. They are not part of the brand identity.

- Success: `#27845B`
- Warning: `#B77932`
- Error: `#B94B4B`
- Info: `#347C91`

The official WhatsApp green is retained only on the WhatsApp contact action as a recognizable third-party service affordance.

## Typography

- Headings: Manrope, with Inter and system sans-serif fallbacks.
- Body: Inter, then DM Sans and system sans-serif fallbacks.
- Technical labels and numeric specifications: Roboto Mono, then system monospace.
- Existing DM Sans declarations remain temporarily supported to avoid changing page typography unexpectedly during Stage 0.

## Shape, spacing, and layout

- Small radius: 4px.
- Medium radius: 6px.
- Large radius: 8px.
- Standard content max width: 1280px.
- Reference section spacing: 96px desktop; reduce responsively on smaller screens.
- Prefer 1px dividers, restrained shadows, consistent image ratios, and aligned grid layouts.
- Avoid oversized pill cards, excessive gradients, neon colors, and game-like UI decoration.

## Usage principles

1. Primary is reserved for the strongest brand signals and primary calls to action.
2. Secondary is used for links, secondary actions, and restrained emphasis.
3. Accent and Highlight are supporting colors, not large-area replacements for Primary.
4. Most content remains on white or cool-gray surfaces for readability.
5. Status colors must not be used as decorative brand colors.
6. Use real equipment, manufacturing, and project imagery; do not fabricate operational claims or business metrics.

## Stage 0 implementation notes

- Tokens and compatibility aliases live in `src/styles/brand.css`.
- `BaseLayout.astro` imports the brand stylesheet globally and exposes the matching browser theme color.
- Existing routes, page content, product data, blog data, SEO metadata, structured data, analytics, and the approved company-led homepage composition are preserved.
- Existing page-level legacy color literals will be migrated component-by-component in subsequent stages. Do not add new page-specific hex values; use semantic tokens.
