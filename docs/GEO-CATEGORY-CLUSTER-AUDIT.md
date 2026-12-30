# GEO Category Cluster Audit

**Status:** Audit only — no category, product assignment, URL, or redirect changed.  
**Scope:** 51 active category landing pages and 168 active products on the current `main` catalogue snapshot.  
**Purpose:** Identify taxonomy overlap and useful buyer-navigation clusters without collapsing commercially distinct product types or inventing product facts.

## Executive findings

- The catalogue contains 51 active categories for 168 active products.
- 31 categories contain only one or two products. This is a prioritisation signal, not proof that those pages should be removed: a narrow category can still serve a distinct commercial search intent.
- The strongest taxonomy candidates for manual review are:
  1. `ride-on-robot` and `robot-ride`: closely overlapping naming and product intent.
  2. `redemption-game` and `redemption-arcade-game-machine`: closely overlapping redemption-game intent.
  3. `dance-arcade-machine` and `kids-dance-arcade-machine`: possible parent/child relationship; retain separate URLs only if the catalogue and search intent support a meaningful child segment.
  4. `sport-arcade`: currently contains an air-hockey table product and may be a misplaced category assignment.
  5. `ball-shooting-arcade`, `ball-throwing-arcade-game`, and `basketball-arcade-machine`: related skill-game theme, but not synonyms; keep distinct unless the actual machines and buyer intent prove otherwise.
- Broad equipment clusters should be implemented first as navigation/internal-link groups, not as URL consolidation.

## Evidence and limitations

The audit uses the current product `category` assignments, product names/IDs, and the existing category SEO keyword/intro/buyer-focus/factors configuration. It does not include supplier catalogue verification, search-console query data, keyword-volume data, or a visual inspection of every product. Therefore, all proposed reassignment and URL consolidation items below are review candidates, not approved changes.

## Category inventory

| Category | Active products | Initial interpretation |
|---|---:|---|
| 360-rolling-car | 2 | Distinct ride-on attraction |
| 9d-virtual-reality-simulator | 8 | VR / motion simulator cluster |
| air-hockey-table | 6 | Air hockey tables |
| amusement-park-electric-car | 2 | Park electric ride-on vehicles |
| arcade-drum-game | 1 | Rhythm / drum game |
| ball-shooting-arcade | 1 | Ball skill game; one basketball-named product |
| ball-throwing-arcade-game | 2 | Ball throwing / target games |
| basketball-arcade-machine | 8 | Basketball arcade machines |
| bicycle-arcade-game-machine | 1 | Interactive bicycle game |
| bowling-arcade-game-machine | 4 | Bowling arcade games |
| boxing-punch-machine | 9 | Boxing / punch strength games |
| candy-vending-machine | 1 | Candy vending |
| carnival-games | 2 | Carnival skill games |
| classic-arcade-game-machine | 4 | Classic cabinets / console stations |
| claw-machine | 14 | Prize crane machines |
| coffee-vending-machine | 2 | Coffee vending |
| coin-pusher-arcade-machine | 1 | Coin pusher |
| cotton-candy-vending-machine | 1 | Cotton candy vending |
| cut-your-prize-machine | 3 | Skill-based prize cutting |
| dance-arcade-machine | 3 | Dance / rhythm games |
| electric-car | 2 | Children's electric ride-on cars |
| electronic-dart-machine | 3 | Electronic dart machines |
| flight-simulator-arcade | 1 | Flight simulator |
| foosball-table | 2 | Foosball / table football |
| gachapon-machine | 4 | Capsule toy vending |
| go-kart | 1 | Go-kart |
| golf-simulator | 1 | Golf simulator |
| hammer-game-arcade | 4 | Hammer / strength-test games |
| human-claw-machine | 1 | Human-sized claw attraction |
| ice-cream-vending-machine | 4 | Ice cream vending |
| interactive-floor-projector-game | 1 | Interactive projection |
| kiddie-ride | 3 | Traditional kiddie rides |
| kids-dance-arcade-machine | 1 | Kids dance game |
| kids-motorcycle-arcade-machine | 1 | Kids motorcycle simulator |
| kids-racing-arcade-machine | 1 | Kids driving game |
| mini-karaoke-booth | 2 | Karaoke booths / singing machines |
| motorcycle-arcade-game-machine | 5 | Motorcycle racing arcade games |
| other-prize-vending-machine | 6 | Mixed prize vending / redemption products |
| other-vending-machine | 1 | Balloon vending |
| photo-booth | 3 | Photo booths |
| popcorn-vending-machine | 2 | Popcorn vending |
| racing-arcade-game-machine | 12 | Arcade car racing games |
| racing-simulator | 1 | Dedicated racing simulator |
| redemption-arcade-game-machine | 14 | Ticket / prize redemption arcade games |
| redemption-game | 1 | Toy redemption game |
| ride-on-robot | 1 | Robot ride-on attraction |
| robot-ride | 2 | Robot ride-on attractions |
| shooting-arcade-game-machine | 10 | Shooting arcade games |
| sport-arcade | 1 | Sports game; current product name indicates air hockey |
| water-shooting-arcade-game | 1 | Water-shooting arcade game |
| whac-a-mole-arcade-game | 1 | Whac-a-mole game |

## Recommended buyer-navigation clusters

These are cross-links and navigation groupings. They do not imply that the underlying category URLs should be merged.

### 1. Prize, redemption and vending

Include:
- Claw machines
- Human claw machine
- Coin pusher
- Redemption arcade games
- Other prize vending
- Cut-your-prize machines
- Gachapon / capsule vending
- Candy, popcorn, cotton candy, coffee and ice-cream vending
- Other vending

**Buyer journey:** prize attraction selection, redemption mechanics, replenishment, payment, consumables, operator workflow and local rules.

**Implementation:** add a useful “Prize, Redemption & Vending” discovery hub or related-category block. Keep food/beverage vending distinguishable from prize games; do not imply the same compliance or operating requirements.

### 2. Sports, skill and competitive games

Include:
- Basketball arcade machines
- Ball shooting / throwing games
- Bowling arcade games
- Air hockey tables
- Foosball tables
- Electronic darts
- Boxing / hammer strength games
- Carnival games
- Whac-a-mole

**Buyer journey:** player throughput, footprint, game format, payment/ticket integration, durability, consumables and maintenance.

**Implementation:** cross-link related game formats and relevant buying guides. Keep basketball, bowling, air hockey and strength-test formats as distinct categories.

### 3. Racing, driving and ride-on attractions

Include:
- Racing arcade games
- Racing simulators
- Motorcycle racing arcade games
- Kids racing / motorcycle arcade games
- Go-karts
- Electric ride-on cars
- Amusement-park electric cars
- 360 rolling cars
- Kiddie rides
- Robot rides

**Buyer journey:** intended age group, rider capacity, floor/track requirements, power and charging, safety controls, supervision, installation and service.

**Implementation:** group discovery links by experience type (arcade simulator vs physical ride-on attraction). Do not merge physical rides with video simulators simply because both use “racing” language.

### 4. Music, rhythm and interactive entertainment

Include:
- Dance arcade machines
- Kids dance arcade machines
- Drum games
- Karaoke booths

**Buyer journey:** player positions, content and language, licensing, sound control, footprint and software updates.

**Implementation:** cross-link these formats as “Music & Rhythm Games”, while retaining kids-specific pages only if there is distinct product coverage and buyer intent.

### 5. VR, simulators and immersive attractions

Include:
- 9D VR simulators
- Flight simulators
- Golf simulators
- Racing simulators
- Interactive floor projection

**Buyer journey:** installation footprint, content/software, motion or tracking system, room conditions, operator training, power and maintenance.

**Implementation:** a “Simulators & Immersive Attractions” discovery cluster is useful, but preserve separate categories for different equipment and installation needs.

### 6. Cabinets and social entertainment

Include:
- Classic arcade cabinets
- Shooting arcade games
- Photo booths
- Mini karaoke booths

**Implementation:** cross-link where venue planning intent overlaps; avoid forcing these into a single product taxonomy.

## High-priority taxonomy review queue

| Priority | Current category / product evidence | Suggested review | Why it needs review | Safe action before supplier confirmation |
|---|---|---|---|---|
| P1 | `ride-on-robot` (1) + `robot-ride` (2) | Check whether these are one category intent | Category names and product naming overlap strongly | Add reciprocal related-category links; do not redirect yet |
| P1 | `redemption-game` (1) + `redemption-arcade-game-machine` (14) | Check if the single product belongs in the larger redemption category | Both express redemption-game intent | Cross-link and inspect the exact product configuration before reassignment |
| P1 | `sport-arcade` (1), product `arcade-hyper-air-hockey-table` | Review category assignment | Product name is explicitly an air-hockey table | Flag as probable taxonomy mismatch; confirm actual product before moving |
| P2 | `dance-arcade-machine` (3) + `kids-dance-arcade-machine` (1) | Decide parent/child or one unified dance category | Narrow kids category may be a subset rather than a separate equipment family | Add related link; preserve URLs pending intent and product review |
| P2 | `ball-shooting-arcade` (1) + `ball-throwing-arcade-game` (2) + `basketball-arcade-machine` (8) | Review individual product mechanics | Related ball-skill theme, but names do not prove equivalent game mechanics | Keep separate; use a shared skill-games cluster |
| P2 | `racing-arcade-game-machine` (12) + `racing-simulator` (1) + `motorcycle-arcade-game-machine` (5) | Clarify arcade cabinet vs simulator taxonomy | Similar racing intent, different vehicle/control and installation formats | Cross-link by racing experience; do not consolidate |
| P2 | `electric-car` (2) + `amusement-park-electric-car` (2) + `360-rolling-car` (2) + `kiddie-ride` (3) | Review ride format and age/venue positioning | Related physical attractions but potentially different operation and safety requirements | Create ride-on discovery group; keep product categories separate |
| P3 | `other-vending-machine` (1), product `balloon-vending-machine` | Decide whether this deserves a dedicated landing page | Generic “other” label is weak and does not describe the specific product | Keep current URL until replacement taxonomy and redirect plan are approved |
| P3 | `kids-racing-arcade-machine` (1), product `kids-spaceship-driving-arcade-machine` | Verify whether this is racing or a broader kids driving attraction | Product name indicates spaceship driving rather than conventional racing | Keep assignment until actual game content is confirmed |

## Recommended implementation order

1. **Low risk:** add related-category links and shared cluster navigation to the existing category pages.
2. **Content layer:** create focused buyer guides for the shared purchasing questions within each cluster; link them to relevant category pages.
3. **Data review:** confirm P1 product/category mismatches against supplier catalogue, product photos and model descriptions.
4. **SEO decision:** only consolidate categories when search intent, product fit and content overlap are all demonstrated. If consolidation is approved, implement a permanent redirect from the retired URL and update canonical, sitemap, internal links and AI feeds together.
5. **Measurement:** use Search Console query/page data once access is available; do not use category product count alone as the basis for noindexing or deletion.

## Explicit non-actions

- No category was deleted, renamed, merged, or noindexed.
- No product was reassigned.
- No redirect or canonical changed.
- No new product, technical specification, certification, price, availability or supplier capability was invented.
- No claim is made about keyword volume, ranking, traffic or AI citations.

## Acceptance criteria for the next implementation wave

- Existing category URLs remain stable unless a separately approved migration plan exists.
- Category-to-product mapping remains complete and unique under the existing data model.
- Cluster links point only to existing canonical category or guide URLs.
- Category pages remain useful as standalone landing pages; cluster links do not replace buyer-specific content.
- `npm run validate:data`, `npm run validate:ai-knowledge`, `npm run audit:product-facts`, `npm run build` and `npm run validate:seo` pass.
