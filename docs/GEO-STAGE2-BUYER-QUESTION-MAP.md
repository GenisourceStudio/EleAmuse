# GEO Stage 2 — Buyer Question Map & Content Gap Analysis

Date: 2026-12-29  
Repository: https://github.com/GenisourceStudio/EleAmuse  
Production origin: https://www.ele-amuse.com/

## 1. Objective

Stage 2 turns the existing product catalogue and editorial library into a buyer-question knowledge structure that is useful to both commercial buyers and answer engines.

The goal is not to publish a large volume of generic FAQ pages. Each answer should:
- answer the buyer's question directly and early;
- explain the decision criteria and trade-offs;
- link to relevant Ele-Amuse category and product pages;
- distinguish published catalogue facts from details that must be confirmed in a quotation;
- avoid unsupported company, compliance, warranty, delivery, pricing, and performance claims.

This document is a content architecture and gap analysis. It does not claim that any AI platform has ingested, cited, or recommended Ele-Amuse.

## 2. Existing content inventory

Repository data inspected on 2026-12-29:
- 168 active products in `src/data/products.json`;
- 51 category landing pages represented in `src/data/category-seo.ts`;
- 13 editorial articles represented in `src/data/blog.json` and `src/data/blog-seo.ts`.

Existing articles already address these broad themes:
- supplier evaluation and due diligence;
- wholesale / bulk orders, MOQ, mixed models, container loading, and spare parts;
- importing arcade machines from China, Incoterms, and shipping;
- FEC equipment planning and starting an FEC;
- indoor play centre equipment selection and age zoning;
- children's arcade machine selection;
- VR simulator space, power, and capacity;
- certification-document checks;
- redemption games versus prize machines;
- industry terminology.

The content strategy should deepen and connect these pages before creating near-duplicate articles.

## 3. Buyer question map

Priority is based on commercial intent, relevance to the existing catalogue, and the ability to answer responsibly with available information.

| Cluster | Representative buyer questions | Existing destination / coverage | Gap and next action | Priority |
|---|---|---|---|---|
| Supplier due diligence | How do I evaluate an arcade machine supplier? What should a quotation include? How can I compare two suppliers fairly? | `/blog/how-to-evaluate-arcade-machine-supplier/` | Strengthen with a reusable RFQ checklist and a side-by-side quotation comparison template. Avoid implying Ele-Amuse has unverified factory credentials. | P1 |
| Wholesale and MOQ | Can I mix arcade machine models in one order? What is MOQ? What affects bulk pricing? | `/blog/arcade-machine-wholesale-bulk-order-guide/` | Clarify that MOQ and price depend on the specific model and quotation; connect to relevant category pages. Explain what information buyers should submit for a comparable quote. | P1 |
| Import and logistics | FOB vs CIF: which should an arcade buyer choose? What information is needed to estimate freight? How should machines be packed for export? | `/blog/importing-arcade-machines-from-china/` | Add a buyer-side landed-cost worksheet and a shipping information checklist. Do not publish generic freight rates or promise shipping times. | P1 |
| Product selection by venue | What machines suit an FEC, mall, arcade, or indoor play centre? How should I balance age groups and floor space? | `/blog/family-entertainment-center-equipment-list/`, `/blog/indoor-playground-equipment-guide/`, `/blog/how-to-start-a-family-entertainment-center/` | Create stronger navigation between venue guides and category pages; add a concise venue-to-category decision matrix where evidence supports it. | P1 |
| Technical specification | What voltage, power, dimensions, player capacity, and clearance should I check before ordering? | Product detail pages; VR guide | Standardize specification presentation and add a technical RFQ checklist. Never fill missing dimensions, weight, voltage, or power by inference. | P1 |
| Installation and site readiness | What site information is needed before buying? How do I check access, floor loading, power, clearance, and operating space? | Partial coverage in FEC and VR guides | Add a site-readiness checklist, clearly separating general planning advice from model-specific confirmation. | P2 |
| Quality inspection and acceptance | What should I inspect before shipment? What evidence should I request? How should a buyer record defects? | Supplier checklist | Expand into a practical pre-shipment inspection and acceptance checklist. Do not claim Ele-Amuse offers a specific inspection service unless confirmed. | P2 |
| Warranty, parts, and after-sales | Which spare parts should I order? What should an after-sales agreement define? | Supplier checklist and wholesale guide | Explain the questions buyers should put in writing: warranty scope, exclusions, response channel, parts list, availability, and costs. Do not invent Ele-Amuse warranty terms. | P2 |
| Compliance and destination market | Which documents and standards apply in my country? Are CE, RoHS, FCC, or UL interchangeable? | `/blog/ce-rohs-ul-certification-checklist/` | Clarify jurisdiction and product-scope dependence; point buyers to the relevant authority or qualified compliance professional. Never imply one certificate covers every market. | P2 |
| Category-specific buying | How do I choose a claw machine, redemption game, kiddie ride, racing game, or VR simulator? | 51 category pages; several category guides | Add focused comparison sections to existing category pages or create only the highest-demand category guides after query validation. | P2 |
| Commercial evaluation | How do I estimate revenue, utilization, payback, and operating costs? | FEC startup and redemption articles | Provide a transparent calculation framework with editable assumptions, not guaranteed ROI or unsupported market benchmarks. | P3 |
| Distributor / repeat orders | What should a distributor include in a product shortlist and replenishment plan? | Wholesale and supplier guides | Add distributor-oriented selection and repeat-order checklist if sales enquiries confirm demand. | P3 |

## 4. Recommended Stage 2 implementation order

### Wave A — Improve existing high-intent pages

1. Supplier evaluation: add an RFQ field checklist and quotation comparison criteria.
2. Wholesale guide: add a clear explanation of model-level MOQ, mixed-order questions, and quote inputs.
3. Import guide: add a landed-cost worksheet structure and clarify buyer/seller responsibilities under the chosen Incoterm.
4. FEC equipment list: add a venue planning matrix linking audience / zone / attraction type to existing categories.
5. VR guide: connect technical requirements to actual product specifications and explicitly flag missing data for confirmation.

These updates should be made in existing articles rather than creating competing pages for the same search intent.

### Wave B — Build supporting trust and operational answers

6. Add a pre-shipment inspection checklist.
7. Add an after-sales and spare-parts buyer checklist.
8. Improve the certification article with destination-market caveats and primary-source links.
9. Improve selected category pages with concise buyer FAQs that are specific to the category and not copied across all 51 pages.

### Wave C — Expand only after demand validation

10. Add category-specific buying guides for the highest-value categories based on Search Console query data and sales enquiries.
11. Add a transparent arcade equipment ROI calculator or worksheet only after assumptions and input definitions are reviewed.
12. Add distributor-specific content if the enquiry pipeline confirms this audience.

## 5. Answer format standard

Use the following structure for buyer-answer sections where appropriate:

1. **Direct answer** — a concise answer in the opening paragraph.
2. **When it matters** — explain which buyer or venue situation changes the decision.
3. **What to compare** — list measurable criteria, trade-offs, and documents.
4. **What to confirm before ordering** — model-specific or destination-specific details.
5. **Related products and categories** — link to relevant canonical Ele-Amuse pages.
6. **Related guide** — link to one or two genuinely relevant articles.

Avoid manufacturing FAQ blocks whose answers merely repeat category introductions. FAQ structured data must not be added solely to seek a rich result; visible content must be useful and accurate first.

## 6. Evidence and claim governance

### Facts that may be stated from current catalogue data

- Product and category names, published descriptions, and available technical fields.
- The catalogue's current active product and category counts, when kept in sync with the source data.
- A product's published MOQ field, with the qualification that final order terms must be confirmed in the quotation.
- Delivery estimates only where they are explicitly present on the relevant product record, and only with the same quantity conditions and caveats.

### Claims that must not be invented

Do not state or imply any of the following unless the business provides verifiable, current evidence:
- factory ownership, factory size, manufacturing capacity, or years in business;
- certifications, test reports, or destination-market approvals for a specific model;
- standard warranty duration, response SLA, spare-parts stock, or lifetime support;
- universal MOQ, fixed wholesale prices, guaranteed production or shipping lead times;
- installation coverage, shipping routes, customs outcomes, or guaranteed delivery;
- revenue, utilization, payback, or ROI guarantees.

Where a value is not published, use wording such as: "Confirm the model-specific value, applicable market requirements, and commercial terms in the written quotation."

### External evidence

For regulatory and safety topics, link to the relevant official regulator or standards organization for the destination market. Do not cite supplier blogs as the sole authority for legal or certification requirements. Record the source and review date when adding claims that can change.

## 7. Internal-linking rules

- Every new or materially revised buyer guide should link to the most relevant category landing pages and a small number of representative product pages.
- Category pages should link to one relevant buyer guide when it genuinely helps the purchase decision.
- Product pages should link to their parent category and, where useful, one relevant guide.
- Use descriptive anchor text; avoid repeated generic anchors such as "click here".
- Do not add sitewide links to every guide from every product page.
- Keep canonical URLs and trailing-slash conventions consistent with the existing site.

## 8. Measurement plan

After publication, evaluate:
- Search Console impressions, clicks, CTR, and query coverage for the target buyer questions;
- organic landing-page engagement and progression to product / contact pages;
- qualified enquiries and the questions prospects still ask;
- crawl/indexing status for new or updated canonical URLs;
- answer accuracy and freshness during periodic editorial review.

GA4 access and event validation were not available during the previous Stage 1 work. Do not treat conversion measurement as verified until the relevant events can be observed in the analytics property.

## 9. Stage 2 acceptance checklist

- [x] Existing product, category, and article inventory reviewed.
- [x] Buyer question clusters mapped to existing content and identified gaps.
- [x] Priority order defined to reduce duplicate / cannibalizing content.
- [x] Unsupported-claim rules documented.
- [x] Answer structure and internal-linking rules documented.
- [ ] Wave A article updates implemented and reviewed.
- [ ] Wave B supporting answers implemented and reviewed.
- [ ] Build, data, and SEO validation pass after content changes.
- [ ] Production deployment and representative page checks completed.
- [ ] Search Console and enquiry feedback reviewed after sufficient data accrues.
