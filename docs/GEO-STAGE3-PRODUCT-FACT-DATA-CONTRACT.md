# GEO Stage 3 — Product Fact Data Contract

Status: schema contract and validation only. No missing product specifications have been inferred or populated.

## Principles

1. Publish only facts supported by a supplier specification, approved product catalogue, test report, packing list or written supplier confirmation.
2. Missing values remain missing. Do not use category averages or a similar model's specifications as substitutes.
3. Distinguish product operating specifications from shipment/packing specifications.
4. Keep the existing `power`, `operation` and `specs` fields backward-compatible; structured fields are optional and may be introduced product by product.
5. Record provenance for newly collected facts. A value without evidence must not be treated as verified.

## Canonical field contract

| Area | Field | Type / rule | Example (illustrative only) |
|---|---|---|---|
| Electrical | `power.voltage` | string or positive number | `"220 V"` |
| Electrical | `power.frequency` | string or positive number | `"50 Hz"` |
| Electrical | `power.phase` | string or positive number | `"Single phase"` |
| Electrical | `power.current` | string or positive number | `"6.8 A"` |
| Electrical | `power.watts` | positive number | `1500` |
| Electrical | `power.plug` | non-empty string | `"Type I"` |
| Operation | `operation.players` | positive integer | `2` |
| Operation | `operation.payment` | string, when confirmed | `"Token / card"` |
| Dimensions | `dimensions.length/width/height` | positive numbers; unit required | `{ "length": 120, "width": 80, "height": 190, "unit": "cm" }` |
| Weight | `weight.value` | positive number; unit required | `{ "value": 95, "unit": "kg" }` |
| Shipping | `shipping.packedDimensions` | length/width/height + unit | Obtain from packing list |
| Shipping | `shipping.packedWeight` | value + unit | Obtain from packing list |
| Shipping | `shipping.incoterm` | string plus named place/version | e.g. supplier-confirmed Incoterm |
| Compliance | `compliance` | market, standard/directive, document and scope | Record only for the exact model/configuration |

The examples above explain shape only. They are not claims about any Ele-Amuse product.

## Provenance

Optional `factSources` is an array of evidence records:

```json
{
  "field": "power.voltage",
  "sourceType": "supplier_spec_sheet",
  "reference": "supplier document filename or URL",
  "verifiedAt": "2026-12-29"
}
```

- `field`: exact product field supported by this evidence.
- `sourceType`: e.g. `supplier_spec_sheet`, `approved_catalogue`, `test_report`, `packing_list`, `written_confirmation`.
- `reference`: stable document name, URL or internal reference; do not put credentials here.
- `verifiedAt`: optional ISO date `YYYY-MM-DD`.
- Keep source documents in the appropriate controlled project storage; do not embed confidential supplier files in public product data.

## Validation implemented

`npm run validate:data` now checks:
- required product identity fields and unique IDs/slugs;
- `power` is an object, watts is positive, and optional electrical text/numeric fields are non-empty/positive;
- `operation.players` is a positive integer;
- `specs` is an array of labelled, non-empty values;
- optional `factSources` records contain field, sourceType and reference, with valid optional dates.

This first validator intentionally does not require dimensions, weight, compliance or provenance for every product. That would incorrectly fail the current catalogue, where many facts have not yet been collected. It also does not invent values or auto-mark facts as verified.

## Collection priority

1. Electrical compatibility: voltage, frequency, phase, current, plug and rated power.
2. Physical fit: machine dimensions, access/clearance and installation requirements.
3. Logistics: packed dimensions, gross/net weight, packing method and loading details.
4. Operation: player capacity, payment, language, software/content version and accessories.
5. Compliance: target market, exact applicable standard, model scope and supporting declaration/report.

Collect these from supplier-approved records per SKU/configuration. Recheck the product page rendering whenever structured fields are added.
