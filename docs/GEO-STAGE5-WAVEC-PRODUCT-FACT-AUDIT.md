# GEO Stage 5 Wave C — Product Fact Evidence Audit

## Scope

The audit evaluates a deliberately bounded fact contract across active products. It distinguishes three different states:

- **Missing:** no publishable value is present.
- **Populated but unsupported:** a value is present but no matching `factSources.field` record exists.
- **Sourced:** a value and a provenance record for the exact field both exist.

A source record is provenance metadata, not independent proof that the document is authentic or correctly scoped. Human review must still verify the SKU/configuration and evidence.

## Audited fields

- Electrical: voltage, frequency, phase, current, rated watts and plug.
- Operation: players, payment, language, software version and accessories.
- Physical: product length, width, height and net weight.
- Logistics: packed dimensions, packed weight, packing method, carton count and Incoterm.
- Compliance: market, standard, document reference, issuer and validity date.

Only explicitly defined paths are included. If a future product schema uses different names, update the contract deliberately rather than silently treating unrelated fields as equivalent.

## Run

`npm run audit:product-facts`

The command creates:
- `reports/product-fact-audit.json`: machine-readable totals, group coverage, per-field counts, product ranking and anomalies.
- `reports/product-fact-audit.csv`: one row per active product, sorted by unsupported facts and missing facts.

## Interpretation

- Population coverage = populated facts / all possible facts in the defined contract.
- Evidence coverage = populated facts with a matching source record / populated facts.
- Unsupported facts are populated values without a source record matching the exact field path.
- Source-only anomalies include source records that point to a missing value, fields outside the audited contract, or incomplete source metadata.

The report is a collection prioritisation tool, not a certification audit. It does not infer missing facts, fetch private supplier documents, validate document authenticity, or claim a product is compliant.
