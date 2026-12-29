# GEO Stage 5 Wave B — Supplier Evidence Intake

## Purpose

This is an internal collection worksheet for supplier-confirmed facts. It is not public product copy. Start from the exact SKU and configuration; one row represents one fact supported by one evidence reference.

## Files

- `docs/supplier-fact-evidence-intake.csv`: one pre-filled row per active product. Duplicate a product row for each additional fact.
- `docs/GEO-STAGE3-PRODUCT-FACT-DATA-CONTRACT.md`: canonical product field names and provenance model.
- `docs/product-fact-collection-queue.csv`: current gap checklist.

## Required supplier evidence

| Fact group | Ask supplier for | Preferred evidence |
|---|---|---|
| Electrical | Voltage, frequency, phase, current, rated watts, plug/connector, starting load | Exact-model nameplate photo plus model-specific specification sheet |
| Physical fit | Overall L/W/H, operating clearance, access/doorway needs, net weight | Dimensioned drawing or measured specification sheet |
| Packing | Packed L/W/H, gross weight, carton/crate count, packing method, loading details | Final packing list / crate marking photos |
| Operation | Player capacity, payment method, language, software/content version, accessories, installation needs | Approved configuration sheet or written supplier confirmation |
| Compliance | Destination market, exact model/configuration, applicable standard, document number, issuer, scope, validity | Actual declaration/test report with matching model scope |

## Workflow

1. Confirm SKU, model and configuration against the product record.
2. Request evidence from the supplier; do not infer values from photos, similar models or category averages.
3. Enter one row per confirmed field. Use canonical paths such as `power.voltage`, `dimensions.length`, `weight.value`, `shipping.packedWeight.value`, or `operation.players`.
4. Record the evidence filename or controlled document reference. Do not paste confidential credentials or private supplier contact details into public product data.
5. Set review status to `verified` only after checking that the evidence applies to the exact SKU/configuration and the value/unit are legible and internally consistent.
6. Only then update `src/data/products.json` and add a matching `factSources` record.

## Publication safeguards

- Keep unknowns blank; do not use zero, TBD, guessed values or another model's specifications.
- Separate product net dimensions/weight from packed dimensions/gross weight.
- Compliance is market-, model- and configuration-specific. A generic certificate image is not sufficient evidence.
- A source reference in the public feed is provenance metadata, not publication of the confidential source document itself.
- Do not add a fact to product JSON while its review status is pending or rejected.

## Current baseline

The active catalogue contains 168 products. The existing audit found zero structured `factSources` records, zero dimensions/weights, and zero shipping/compliance records. This worksheet prepares collection; it does not claim suppliers have supplied or verified any facts.
