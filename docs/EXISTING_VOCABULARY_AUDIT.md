# Existing Vocabulary Audit and Library Build

## Source snapshot
Read-only source inspection on 2026-12-22:
- `courses.js` on `main`: `afdbe8f0c063f2d346c23fdef56a77864f066e50`
- `animal-words.html` on `main`: `d5d9d3b69bd0eceb6ff2b26296c836c7b7812d5d`
- Animal subcatalog on `feature/animal-photo-library-1000`: `42317e9a89abcc30084d1394a154f72e3458c668`

## Existing source counts
- 38 course unit declarations, each with 10 vocabulary entries: 380 rows.
- Daily-life conversation arrays and extras: 84 tuple rows.
- Existing non-animal game categories: 39 rows.
- Raw non-animal source rows scanned: 503.
- After exact normalized-English deduplication across course units, daily-life entries, and game categories, and excluding terms already in the 588-entry animal catalog: **422 unique existing non-animal vocabulary entries**.
- Existing animal subcatalog: **588 entries**.
- Existing library total before new additions: **1,010 unique entries**.

## New additions
Added **190** new non-animal entries, selected to expand underrepresented categories including clothing subtypes, food, fruits and vegetables, household objects, appliances, school supplies, and transportation.

## Final count
- Existing animals: 588
- Existing non-animal words reused: 422
- New non-animal words: 190
- **Total: 1,200 unique English entries**

## Category allocation

| Category | Final count |
|---|---:|
| Animals | 588 |
| Numbers & quantities | 36 |
| Colors & shapes | 30 |
| Body parts | 31 |
| Clothing | 30 |
| Accessories & personal items | 22 |
| Food & drinks | 31 |
| Fruits & vegetables | 30 |
| Household items & furniture | 28 |
| Appliances | 22 |
| School supplies | 30 |
| Transportation | 24 |
| Places & buildings | 45 |
| People & occupations | 33 |
| Nature & weather | 32 |
| Sports & activities | 42 |
| Actions & daily routines | 69 |
| Community, health & safety | 77 |
| **Total** | **1,200** |

## Validation results
A fresh fetch of the committed unified catalog confirmed:
- 1,200 records and 1,200 unique normalized English names.
- 1,200 unique record IDs.
- 1,200 unique Thai display names after resolving six duplicate-translation cases (including plural/singular distinctions and color/food ambiguity).
- 0 missing required fields (ID, English name, Thai name, visual token, category).
- The 18-category target allocation sums to exactly 1,200.

## Visual coverage
Every record has one emoji-style visual token. This matches the existing game's visual approach and canvas texture pipeline. Color entries use explicit color swatches where supported. It does **not** mean the repository contains 1,200 separate photo or illustration files. Exact visual suitability and age-appropriate presentation still need a dedicated review before integration.

## Safety and implementation status
- The unified catalog is stored separately in `data/vocabulary-library.json`.
- The 588 animal records remain preserved in `data/animal-emoji-library.json`.
- Original `animal-words.html` and `courses.js` were not modified.
- The feature flag remains false.
- No integration, merge, or deployment has been performed.
- Thai translation, category assignment, and exact visual suitability still need dedicated review before game integration.


## First semantic and visual review batch (2026-12-22)
- Reviewed the 190 newly curated non-animal entries for Thai naming, category placement, and emoji relevance.
- Corrected several clearly mismatched visual tokens: tofu, dragon fruit, guava, raspberry, neck, belt, earrings, pepper, tape, and pencil case.
- The review is incremental, not a claim that all 1,200 entries have been individually verified. Some concepts have no exact dedicated emoji and use a reasonable representative symbol.
- Revalidated 1,200 records, unique English names, unique IDs, unique Thai display names, and all required fields after the corrections.


## Existing non-animal vocabulary review (2026-12-22)
- Reviewed the 422 pre-existing non-animal source records for Thai translation clarity, category fit, and visual relevance.
- Corrected weekday labels to include วัน and replaced number-like weekday visuals with calendar symbols; clarified lemon as เลมอน; adjusted visual tokens for eraser, catch, and collect stamps; changed favorite to ที่ชื่นชอบ.
- Reclassified classroom under places_buildings and turtle under reptiles. This changes the animal-category count to 589 and non-animal count to 611 while preserving the 1,200-entry total.
- Updated category totals in the manifest and revalidated unique IDs, English names, Thai display names, and required fields.
- This is a review pass, not a guarantee that every emoji is an exact depiction; some terms use representative symbols.


## Animal review — first correction batch (2026-12-22)
- Began the animal-library review, checking Thai naming and whether visual tokens identify the animal rather than merely its broad class.
- Corrected clear issues: African wild dog Thai name to สุนัขป่าแอฟริกา; replaced the dragon icon for blue dragon sea slug; changed the sea urchin icon that depicted a land hedgehog; replaced a beetle icon for water strider; and used a duck icon for teal duck rather than a color swatch.
- Kept representative marine-invertebrate symbols where no exact emoji exists; these remain approximate visual cues, not species-accurate illustrations.
- Clarified viper as งูวงศ์ไวเปอร์.
- Recalculated the library's top-level category totals from the actual records, resolving the stale 588-animal count in the catalog header. This is an incremental review; the remaining animal entries still require review.
- Validation after edits: 1200 entries; 1200 unique IDs; 1200 unique English names; 1200 unique Thai names; 0 missing required fields; category sum 1200.


## Animal review — mammal batch 2 (2026-12-22)
- Reviewed a first batch of mammal records for Thai naming and misleading visual tokens.
- Clarified aardwolf as ไฮยีนาดิน; added a child-friendly clarification for echidna; removed visually misleading tokens where the available emoji depicted another species (including black-footed ferret, capybara, and dugong).
- Used neutral paw symbols for species without a dedicated emoji rather than substituting an unrelated animal. Emoji coverage remains symbolic, not species-accurate artwork.
- Revalidated the unified catalog: 1,200 records; 1,200 unique IDs; 1,200 unique normalized English names; 1,200 unique Thai display names; 0 missing required fields; animal-category entries remain 589.


## Animal review — mammal batch 3 (2026-12-22)
- Continued checking mammal entries for obvious species-to-emoji mismatches.
- Replaced the seal token for manatee, zebra token for okapi, and otter token for platypus; used a neutral paw token for spotted hyena because no exact dedicated emoji is available.
- Revalidated the 1,200-entry catalog and uniqueness/required-field checks. Mammal review remains in progress.


## Animal review — bird batch 1 (2026-12-22)
- Began review of bird entries for Thai-name accuracy and category clarity.
- Corrected clear translation issues: Black-necked stilt to นกตีนเทียนคอดำ; Bustard to นกกระทาใหญ่; Common loon to นกดำน้ำใหญ่; Common raven to อีกาใหญ่.
- Revalidated the complete catalog: 1,200 records, 589 animal-category entries, unique IDs/English/Thai names, and no missing required fields. Bird review remains in progress.


## Animal review — bird batch 2 (2026-12-22)
- Continued the bird review beyond the first 70 records, checking Thai labels, category placement, and whether visual tokens suggested an unrelated species.
- Replaced the penguin symbol for Puffin and the eagle symbol for Secretary bird with a neutral bird symbol; neither has a suitable dedicated emoji in the current visual style.
- Other generic bird symbols remain representative cues, not species-accurate illustrations. Remaining animal categories still require review before integration.
- The 1,200-entry library remains separate from game source; feature flag remains disabled.


## Animal review — reptiles, fish, amphibians and insects (2026-12-22)
- Checked these categories for clear Thai-label and visual-token mismatches.
- Updated Thai labels for Asian common toad, caecilian, marsh frog, painted turtle, Atlantic herring, and sea cucumber.
- Replaced misleading insect emoji assignments for dragonfly, dragonfly nymph, flea, louse, leaf insect, water strider, mayfly, tsetse fly and whitefly with a neutral small-creature symbol. This is a representative emoji, not an exact illustration.
- The catalog remains 1,200 entries (589 animals and 611 non-animal vocabulary items). Review is ongoing; no game source, main branch, deployment, or feature flag was changed.


## Animal review — crustaceans, mollusks and other invertebrates (2026-12-22)
- Reviewed all 15 crustacean, 21 mollusk, 11 invertebrate, and 5 arachnid records for obvious Thai naming, category, and emoji mismatches.
- Reclassified horseshoe crab out of crustaceans: it is a chelicerate, not a true crustacean; placed it under the broader invertebrates category.
- Replaced misleading snail/shell/spider-like emoji for blue dragon sea slug, nudibranch, harvestman, and tick with a neutral small-creature cue; changed sea cucumber to a worm-like cue. These are representative emoji, not exact illustrations.
- Clarified Harvestman in Thai as แมงขายาว (ฮาร์เวสต์แมน) to avoid incorrectly teaching it as a true spider.
- This is an incremental language/category/visual review, not a claim of complete taxonomic validation. The library remains 1,200 entries (589 animals and 611 non-animal entries); feature flag remains disabled and no game source, main branch, merge, or deployment was changed.


## Animal review — additional mammal and bird corrections (2026-12-22)
- Continued the incremental mammal and bird review, focusing only on clear wording or visual-cue issues found in this pass.
- Clarified Jackal as หมาจิ้งจอก to distinguish it from หมาใน (dhole); clarified Moose as กวางมูส; used the more standard child-facing สุนัข for Dog; and expanded Manatee as แมนนาที (วัวทะเล) to distinguish it from dugong.
- Improved the Thai wording for Black-crowned night heron to นกยางกลางคืนมงกุฎดำ. Retained neutral bird symbols for Kiwi and Secretary bird because the available emoji do not depict those species accurately.
- This remains an incremental review; no claim is made that all mammal or bird entries have been fully taxonomically verified. The 1,200-entry catalog balance and disabled feature flag are preserved.


## Animal subcatalog synchronization — review batch 9 (2026-12-22)
- Compared the animal-only subcatalog against the reviewed animal records in the unified 1,200-entry library.
- Found 41 stale animal records in the subcatalog, where Thai labels, visual tokens, or category placement lagged behind the reviewed unified catalog. Synchronized those records to the unified source.
- Added the existing course-sourced Turtle record to the animal subcatalog so it now contains all 589 animal-category records represented in the unified library.
- Preserved existing IDs; no game source was modified. The subcatalog is now a synchronized data source, not a claim that all 589 animals have been taxonomically validated.


## Post-synchronization validation (2026-12-22)
- Freshly fetched and parsed the unified library and animal subcatalog after batch 9.
- Confirmed 1,200 total records: 589 animal-category entries and 611 non-animal entries.
- Confirmed 1,200 unique IDs, 1,200 unique normalized English names, 1,200 unique normalized Thai names, and zero missing required fields.
- Confirmed the animal subcatalog contains 589 records, has no duplicate English names, and matches the unified animal records on Thai name, visual token, and category with zero synchronization differences.
- Feature flag remains disabled. The original gameplay files remain unchanged; integration and deployment have not been performed.
