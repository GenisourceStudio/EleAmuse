# GEO Stage 3 — Product Fact Collection Queue

Generated from the active product catalogue on 2026-12-29. Scope: 168 active product records across 51 categories.

## Current coverage

| Fact group | Records populated | Coverage | Collection gap |
|---|---:|---:|---:|
| Power object | 155 | 92.3% | 13 |
| Rated voltage | 116 | 69.0% | 52 |
| Rated wattage | 147 | 87.5% | 21 |
| Player count | 48 | 28.6% | 120 |
| Dimensions | 0 | 0.0% | 168 |
| Net/product weight | 0 | 0.0% | 168 |
| Shipping / packing facts | 0 | 0.0% | 168 |
| Compliance evidence | 0 | 0.0% | 168 |
| Fact provenance records | 0 | 0.0% | 168 |

Power currently has 116 voltage values and 147 wattage values. The current structured `operation` field has 48 player-count values. No dimensions, weights, shipping records, compliance evidence or provenance records are currently populated in the corresponding structured fields.

## Supplier collection order

1. **Electrical compatibility (P1):** rated voltage, frequency, phase, current, rated power and plug/connector. Ask for the nameplate photo and the supplier's model-specific specification sheet.
2. **Physical fit (P1):** overall product dimensions, installation/operating clearance, access/doorway requirements and net weight. Ask for dimensioned drawings or a measured product sheet.
3. **Packing and logistics (P2):** packed dimensions, gross weight, packing method, carton/crate count and loading details. Use the final packing list, not estimated product dimensions.
4. **Operation (P2):** players, payment method, language, content/software version, included accessories and installation requirements.
5. **Compliance (P2, market-dependent):** destination market, exact model/configuration, applicable regulation/standard, declaration or test report, issuing body and document validity. Do not label a product certified without model-specific supporting evidence.

## Priority definitions

- **P1:** product lacks at least one of voltage, wattage, dimensions or weight. These gaps block reliable electrical compatibility, venue fit or freight planning.
- **P2:** remaining collection gaps, including detailed operating, packing and compliance facts. P2 does not mean optional when the buyer's destination or installation requires the information.

The attached CSV contains one row per active SKU, its current field coverage and a per-product missing-fact checklist. It is intended as a supplier follow-up queue, not as publishable product copy.

## Evidence and publication rules

- Request information per exact SKU and configuration; do not transfer values from visually similar models.
- Attach a source record using `factSources` for each newly verified fact.
- Keep unknown values blank. Do not estimate dimensions, weight, electrical ratings, certificates or lead times.
- Publish only confirmed facts. Compliance is market- and model-specific; collect the actual declaration/report and its scope.
- Re-run `npm run validate:data`, `npm run build` and `npm run validate:seo` after data updates.

## Category coverage snapshot

| Category | Products | Power records | Voltage | Wattage | Player count |
|---|---:|---:|---:|---:|---:|
| 360-rolling-car | 2 | 0 | 0 | 0 | 0 |
| 9d-virtual-reality-simulator | 8 | 8 | 7 | 7 | 6 |
| air-hockey-table | 6 | 6 | 5 | 6 | 2 |
| amusement-park-electric-car | 2 | 1 | 0 | 1 | 0 |
| arcade-drum-game | 1 | 1 | 1 | 1 | 0 |
| ball-shooting-arcade | 1 | 1 | 0 | 1 | 1 |
| ball-throwing-arcade-game | 2 | 2 | 0 | 2 | 1 |
| basketball-arcade-machine | 8 | 8 | 3 | 8 | 1 |
| bicycle-arcade-game-machine | 1 | 0 | 0 | 0 | 0 |
| bowling-arcade-game-machine | 4 | 3 | 2 | 3 | 3 |
| boxing-punch-machine | 9 | 9 | 9 | 9 | 3 |
| candy-vending-machine | 1 | 0 | 0 | 0 | 0 |
| carnival-games | 2 | 2 | 2 | 2 | 0 |
| classic-arcade-game-machine | 4 | 4 | 4 | 3 | 3 |
| claw-machine | 14 | 14 | 11 | 14 | 1 |
| coffee-vending-machine | 2 | 1 | 1 | 1 | 0 |
| coin-pusher-arcade-machine | 1 | 1 | 1 | 1 | 0 |
| cotton-candy-vending-machine | 1 | 1 | 1 | 1 | 0 |
| cut-your-prize-machine | 3 | 3 | 2 | 3 | 0 |
| dance-arcade-machine | 3 | 3 | 3 | 3 | 1 |
| electric-car | 2 | 2 | 1 | 2 | 1 |
| electronic-dart-machine | 3 | 3 | 2 | 3 | 0 |
| flight-simulator-arcade | 1 | 1 | 1 | 1 | 1 |
| foosball-table | 2 | 2 | 2 | 2 | 2 |
| gachapon-machine | 4 | 4 | 4 | 4 | 1 |
| go-kart | 1 | 1 | 1 | 0 | 1 |
| golf-simulator | 1 | 0 | 0 | 0 | 0 |
| hammer-game-arcade | 4 | 4 | 2 | 4 | 1 |
| human-claw-machine | 1 | 1 | 1 | 0 | 0 |
| ice-cream-vending-machine | 4 | 4 | 4 | 4 | 0 |
| interactive-floor-projector-game | 1 | 0 | 0 | 0 | 0 |
| kiddie-ride | 3 | 2 | 1 | 1 | 1 |
| kids-dance-arcade-machine | 1 | 1 | 1 | 1 | 1 |
| kids-motorcycle-arcade-machine | 1 | 1 | 1 | 1 | 0 |
| kids-racing-arcade-machine | 1 | 1 | 1 | 1 | 0 |
| mini-karaoke-booth | 2 | 2 | 2 | 1 | 2 |
| motorcycle-arcade-game-machine | 5 | 5 | 5 | 5 | 1 |
| other-prize-vending-machine | 6 | 6 | 2 | 6 | 0 |
| other-vending-machine | 1 | 1 | 1 | 1 | 0 |
| photo-booth | 3 | 3 | 0 | 3 | 0 |
| popcorn-vending-machine | 2 | 2 | 1 | 2 | 0 |
| racing-arcade-game-machine | 12 | 12 | 11 | 12 | 1 |
| racing-simulator | 1 | 0 | 0 | 0 | 1 |
| redemption-arcade-game-machine | 14 | 13 | 7 | 12 | 4 |
| redemption-game | 1 | 1 | 1 | 1 | 0 |
| ride-on-robot | 1 | 0 | 0 | 0 | 0 |
| robot-ride | 2 | 2 | 0 | 2 | 0 |
| shooting-arcade-game-machine | 10 | 10 | 10 | 10 | 7 |
| sport-arcade | 1 | 1 | 1 | 1 | 0 |
| water-shooting-arcade-game | 1 | 1 | 0 | 1 | 0 |
| whac-a-mole-arcade-game | 1 | 1 | 1 | 0 | 1 |
