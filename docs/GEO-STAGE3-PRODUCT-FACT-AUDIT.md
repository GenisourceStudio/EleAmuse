# GEO Stage 3 — Product Fact Data Audit

Date: 2026-12-29
Scope: 168 active product records in `src/data/products.json`.
Method: deterministic field-presence and cross-record image-path analysis. This is a data-quality audit, not a claim that absent values are unavailable from suppliers or that shared images are necessarily incorrect.

## Executive summary

Core catalogue identity fields are populated across all 168 active products. However, product facts are unevenly represented, and the current `specs` array does not provide a structured dimensional/weight profile. A separate image review is warranted because several image paths are reused across different product records.

## Field coverage

| Field | Records populated | Coverage |
|---|---:|---:|
| SKU | 168 / 168 | 100% |
| Product name | 168 / 168 | 100% |
| English name | 168 / 168 | 100% |
| Category | 168 / 168 | 100% |
| MOQ | 168 / 168 | 100% |
| Main image | 168 / 168 | 100% |
| Image gallery | 168 / 168 | 100% |
| Short description | 168 / 168 | 100% |
| Power object | 155 / 168 | 92.3% |
| Voltage | 116 / 168 | 69.0% |
| Wattage | 147 / 168 | 87.5% |
| Player count | 48 / 168 | 28.6% |
| Specs array | 168 / 168 | 100% |
| Structured dimension/weight label in specs | 0 / 168 | 0% |

Notes:
- The 13 products without a `power` object should not be assumed to have no electrical requirements; their specifications need supplier confirmation.
- Voltage strings currently vary in formatting (for example, `220V`, `220 V`, `AC220V`, and range/tolerance expressions). Preserve source meaning; normalize into canonical fields only after confirming the exact electrical rating.
- The `specs` array contains only a `Delivery time` label across the 168 active products. The delivery-time values are free text, not a normalized lead-time model.

## Image-path reuse

- 52 distinct image paths are referenced by more than one active product.
- 64 active product records are affected by at least one shared path.
- Reuse may be legitimate for shared components, common product-family photography, or a legacy catalogue asset. It must not be treated as a confirmed defect without visual review.
- Prioritize products whose primary image and gallery assets overlap with unrelated product families. Confirm image-to-product identity before replacing any path.

## Recommended data model (proposal only)

Do not mass-populate fields from generic descriptions or infer specifications from product names/images. Keep unknown values absent/null until confirmed by a supplier or an approved source document.

Suggested structured groups:
- `dimensions`: length, width, height, unit; packed dimensions separately.
- `weight`: net and gross weight, unit.
- `power`: voltage range, frequency, phase, rated watts, current, plug/connection details where confirmed.
- `operation`: player count/capacity and operating mode.
- `installation`: indoor/outdoor suitability, clearance, floor/surface requirements, access constraints where confirmed.
- `commercial`: MOQ, lead-time ranges, warranty scope, packing details, shipping terms; distinguish confirmed values from quote-dependent values.
- `provenance`: source type, source reference, verification date, and verification status for each high-impact fact.

For compatibility, keep existing fields while introducing a versioned, validated schema in a later implementation stage. Do not rename or remove current fields in this audit phase.

## Priority order

1. **P0 — Image identity review:** review the 52 shared image paths, starting with primary/card images used by multiple unrelated product records. Correct only verified mismatches.
2. **P1 — Electrical facts:** verify voltage, frequency, phase, wattage and connection details for each product. Normalize formatting only after source confirmation.
3. **P1 — Physical logistics:** collect product and packed dimensions, net/gross weight, package count and installation/access requirements from supplier documents.
4. **P2 — Operating facts:** confirm player capacity, age/weight limits where applicable, payment interfaces, content/language and included accessories.
5. **P2 — Commercial facts:** separate standard lead time from quantity-dependent production schedule, and distinguish confirmed MOQ from quote-dependent conditions.

## GEO / SEO implications

- Search and answer engines benefit from consistent, explicit product facts, but fabricated or over-generalized specifications create trust and conversion risk.
- Product pages should show only confirmed values and label quote-dependent details as requiring confirmation.
- Structured data should reflect visible, supported facts; do not add fabricated dimensions, availability, price, ratings, shipping, or warranty values.
- The buyer verification section added in Stage 2 Wave C remains the safe fallback for missing specifications.

## Acceptance criteria for the next implementation stage

- A documented product schema with units, allowed formats, optionality, and provenance rules.
- Automated validation for malformed values, duplicate identifiers, invalid category references, and image-path collisions (reported for review, not automatically rejected where reuse is intentional).
- A review queue for missing high-value fields; no auto-generated supplier facts.
- A verified image-to-product mapping for the highest-priority shared-image cases.
- Product pages and JSON-LD render only confirmed facts.

## Limitations

This audit checks the current catalogue data only. It does not verify supplier specifications, image content, physical product compliance, stock, lead times, or commercial terms. Shared image paths are a review signal, not proof of incorrect imagery.
