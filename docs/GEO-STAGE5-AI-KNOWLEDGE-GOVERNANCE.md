# GEO Stage 5 — AI Knowledge Governance

## Purpose

Keep machine-readable answers useful without allowing general buyer education to become an unsupported Ele-Amuse commercial promise.

## Answer classes

| answerType | Meaning | Required handling |
| --- | --- | --- |
| `published-guidance` | A summary of published Ele-Amuse buyer guidance | Link the source; do not extend it into an unstated guarantee |
| `general-buying-guidance` | General procurement education | Attribute as general guidance, not a product-specific fact |
| `product-specific-confirmation` | Depends on the exact model/configuration | State that the buyer must confirm the exact SKU/configuration |
| `sales-confirmation-required` | Depends on current commercial or operational status | Obtain written confirmation from sales |
| `written-confirmation-required` | A commercial term that must be documented | Never infer a term from another page or product |
| `market-and-model-specific-confirmation` | Depends on destination law and exact model/configuration | Request applicable market documents for the exact product |

## Source policy

- FAQ records must include at least one canonical URL on `https://www.ele-amuse.com`.
- Prefer the most specific official guide or product page over a generic index.
- Keep source URLs attached to the answer in the JSON feed.
- A source link means the answer is grounded in that page; it does not certify that the page contains a binding commercial offer.
- Product specifications should only be exposed when present in the source catalogue and, where applicable, supported by a model-specific supplier record.
- Missing values remain unknown. Do not estimate dimensions, weights, electrical requirements, lead times, prices, stock, warranty, shipping costs or compliance status.

## Change control

When changing a product fact or buyer FAQ:
1. Identify the exact product SKU/configuration or FAQ record.
2. Record the official page or supplier evidence used.
3. Update the value and its source together.
4. For supplier-only facts, record source type, reference and verification date in the product `factSources` array.
5. Re-run `npm run validate:data`, `npm run validate:ai-knowledge`, `npm run build` and `npm run validate:seo`.
6. Review any answer that could be read as a warranty, availability, certification, delivery or price commitment.

## Current coverage

- Active catalogue: 168 products across 51 categories.
- Buyer FAQ: 15 records.
- The current product catalogue does not yet have per-field `factSources` records. Treat the product fact collection queue as the worklist; do not imply that all catalogue facts have supplier evidence attached.
- This governance layer validates FAQ structure and canonical source origins. It does not independently verify the truth of supplier claims or guarantee crawler indexing/citation.

## Measurement boundaries

Keep these metrics separate:
- Endpoint availability: HTTP response and payload validity.
- Bot requests: requests observed in trustworthy server/CDN logs, with bot identity treated cautiously.
- Search indexing: confirmed by the relevant search platform.
- AI citations/referrals: observed in the relevant product's reporting or attributable referral data.

Do not claim actual AI citations from robots.txt access, sitemap presence, or JSON endpoint availability alone.
