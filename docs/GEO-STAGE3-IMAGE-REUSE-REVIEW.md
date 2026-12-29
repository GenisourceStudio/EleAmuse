# GEO Stage 3 — Shared Product Image Review Queue

Date: 2026-12-29
Source: `src/data/products.json`, 168 active product records.
Status: metadata collision review only; no image file has been visually certified or changed in this pass.

## Findings

The catalogue references 52 distinct image paths from more than one product record. At least 64 product records are affected. Some reuse is expected for duplicate listings, product variants, or shared family imagery. Other clusters span visibly different product categories based on product names and deserve priority review.

**Important:** A path collision is not proof that the image is wrong. Product names and directory names are triage signals only. Before changing any image mapping, compare the actual asset with the supplier's product photos or approved catalogue.

## Confirmed catalogue-level mismatch candidates

A second, product-record-level inspection found four records with the exact same primary image and exact same four-image gallery. All four point to the `Dora-Hockey`, `Lightning-Hockey`, `Magic-U-side-Hockey`, and `Speed-Air-Hockey` directories, despite their product names identifying three unrelated categories.

| Product slug | Product name | Current primary image | Assessment |
|---|---|---|---|
| `crazy-ball-bowling-game-machine` | Crazy Ball Bowling Game Machine | `/img/products/Dora-Hockey/01.webp` | High-confidence metadata mismatch; bowling product mapped to a hockey-named asset set. |
| `dart-fly-electronic-dart-board-machine` | Dart Fly Electronic Dart Board Machine | `/img/products/Dora-Hockey/01.webp` | High-confidence metadata mismatch; dart product mapped to a hockey-named asset set. |
| `king-of-the-hammer-machine-arcade` | King Of The Hammer Machine Arcade | `/img/products/Dora-Hockey/01.webp` | High-confidence metadata mismatch; hammer game mapped to a hockey-named asset set. |
| `strong-man-arcade-hammer-with-drink-bonus` | Strong Man Arcade Hammer With Drink Bonus | `/img/products/Dora-Hockey/01.webp` | High-confidence metadata mismatch; hammer game mapped to a hockey-named asset set. |

This is a high-confidence **catalogue mapping issue**, based on product category names and asset directory names. The actual image pixels and supplier identity have not been independently verified in this pass, so it is not described as a visually confirmed mismatch.

The repository contains separate `Crazy-Bowling`, `X5-Dart-Machine`, `X8-Dart-Machine`, and `Hercules` asset directories. They are not automatically substituted: similarly named products may be different models, and no reliable evidence yet ties those directories to the four records above. No safe replacement mapping is currently established.

**Remediation status:** `needs_supplier_confirmation`. Obtain the four products' approved original photos (ideally a front view plus detail/gallery views), then update the records independently. Until then, do not reuse another model's imagery as a guessed replacement.

## Priority A — review first

| Shared asset path | Product records referencing it | Why it needs review |
|---|---|---|
| `/img/products/Dora-Hockey/01.webp` and `01-card.webp` | 4 Players Air Hockey Table; Lightning Hockey Kids Air Hockey Table; Crazy Ball Bowling Game Machine; Dart Fly Electronic Dart Board Machine; King Of The Hammer Machine Arcade; Strong Man Arcade Hammer With Drink Bonus | One hockey-named asset is used across hockey, bowling, darts and hammer-game product records. |
| `/img/products/Magic-U-side-Hockey/01.webp` | Curved Air Hockey Table For Sale; Lightning Hockey Kids Air Hockey Table; Crazy Ball Bowling Game Machine; Dart Fly Electronic Dart Board Machine; King Of The Hammer Machine Arcade; Strong Man Arcade Hammer With Drink Bonus | Hockey-named asset is reused in unrelated game categories. |
| `/img/products/Speed-Air-Hockey/01.webp` | Custom Speed Air Hockey Table; Lightning Hockey Kids Air Hockey Table; Crazy Ball Bowling Game Machine; Dart Fly Electronic Dart Board Machine; King Of The Hammer Machine Arcade; Strong Man Arcade Hammer With Drink Bonus | Hockey-named asset is reused in unrelated game categories. |
| `/img/products/Lightning-Hockey/02.webp` | Lightning Hockey Kids Air Hockey Table; Crazy Ball Bowling Game Machine; Dart Fly Electronic Dart Board Machine; King Of The Hammer Machine Arcade; Strong Man Arcade Hammer With Drink Bonus; Arcade Hyper Air Hockey Table | Gallery image spans hockey, bowling, darts and hammer-game listings. |
| `/img/products/Street-Fighter/01.webp` | 55 Inches Street Fighter Arcade Game Cabinet; Treasure Of Egypt Coin Pusher Arcade Machine; Ball Monster Ticket Redemption Game Arcade; Shark/Dinosaur Wheel Ticket Redemption Arcade | A fighting-cabinet-named asset is reused across redemption and coin-pusher products. |
| `/img/products/Fighting-Arcade-Game-Machine/01.webp` | 32-inch Display Classic Arcade Cabinet; Treasure Of Egypt Coin Pusher Arcade Machine; 3 Players Magic Ball Miracle Redemption Arcade Machine; Ball Monster Ticket Redemption Game Arcade; Crazy Toy City 2 Ticket Redemption Game Machine; Dragon Orb Ticket Redemption Game Machine; Funny Carnival Ball Throwing Ticket Redemption Arcade Games; Shark/Dinosaur Wheel Ticket Redemption Arcade | Generic cabinet asset is used in multiple redemption-game galleries; verify each placement. |
| `/img/products/Console-Games/01.webp` | PS/Xbox/Switch Console Games Arcade; Treasure Of Egypt Coin Pusher Arcade Machine; 3 Players Magic Ball Miracle Redemption Arcade Machine; Ball Monster Ticket Redemption Game Arcade; Crazy Toy City 2 Ticket Redemption Game Machine; Dragon Orb Ticket Redemption Game Machine; Funny Carnival Ball Throwing Ticket Redemption Arcade Games; Shark/Dinosaur Wheel Ticket Redemption Arcade | Console-games asset is reused across unrelated redemption-game galleries. |

## Priority B — confirm whether family reuse is intentional

| Shared asset path | Product records | Review note |
|---|---|---|
| `/img/products/Universal-Duck-Set/01.webp` and `01-card.webp` | Catch Ducks Carnival Game Machine; Treasure Of Egypt Coin Pusher Arcade Machine; 3 Players Magic Ball Miracle Redemption Arcade Machine; Ball Monster Ticket Redemption Game Arcade; Crazy Toy City 2 Ticket Redemption Game Machine; Dragon Orb Ticket Redemption Game Machine; Funny Carnival Ball Throwing Ticket Redemption Arcade Games; Shark/Dinosaur Wheel Ticket Redemption Arcade | Shared duck-set asset spans several redemption categories. Confirm whether it is a common accessory or a copied gallery item. |
| `/img/products/Lucky-Tower-Crane/02.webp` | 4 Players Lucky Tower Crane Toy Catching Claw Machine; Catch Uuu Toy Claw Machine Arcade Game; Sciencnfiction Fully Transparent Claw Crane Game Machine; Capsule Pro Capsule Prize Redemption Game Machine; Crazy Monster Ball Catch Prize Redemption Arcade Machine; Mech Warrior Capsule Prize Machine | Several claw/capsule products; possible family imagery, but each listing still needs product-level relevance. |
| `/img/products/Master-of-pitching/04.webp` | Ball Throwing Video Arcade Game; Treasure Carnival Prize Redemption Game Machine | Confirm whether the image represents a shared ball-game module or is misassigned. |
| `/img/products/Human-doll-machine-with-lights/01.webp` | Custom Human Claw Machine; Toys Star Stick Push Prize Redemption Arcade | Confirm product relevance before retaining cross-listing gallery reuse. |
| `/img/products/VR-Beat-Hero/01.webp` | VR Beat Saber Arcade Game Machine; Super Engine 6DOF Racing Simulator With 3 Screen | Cross-category VR/racing reuse requires supplier-photo confirmation. |

## Likely intentional duplicates / variants — lower priority

- `/img/products/Transformers/*`: two similarly named Transformers gun arcade listings share the same image set. Confirm whether they are duplicate catalogue entries or distinct configurations.
- `/img/products/3D-dynamic-high-definition-tour/*`: two similarly named 3D dynamic racing listings share the image set. Confirm whether the second listing is a variant.
- `/img/products/Dazzling-Century/*`: two dance-game listings share imagery; likely related products, but verify configuration differences.
- `/img/products/Lucky-Cat/*`: two prize-machine listings share imagery; verify they are identical models or variants.

## Recommended remediation workflow

1. Open each Priority A asset and compare it with the supplier's approved product photo and the corresponding product specification sheet.
2. Mark each product-image pair as `verified_match`, `shared_family_asset`, `incorrect`, or `needs_supplier_confirmation`.
3. For incorrect mappings, update only the affected product record's image path; do not rename or overwrite shared source assets.
4. Rebuild and run `validate:data`, `build`, and `validate:seo`; confirm gallery thumbnails and product detail image switching.
5. Re-run this collision report. Intentional shared assets should remain documented so they are not repeatedly flagged.

## Limitations

This report was generated from file-path references and product record names. It is not a visual image-classification result and does not establish that any listed image is incorrect. No product image mapping has been modified.
