# English Adventure — Animal Vocabulary Subcatalog

## Scope update — 2026-12-22

The former animal-only target of 1,000 entries is superseded. The approved project-wide goal is now **1,200 vocabulary entries with one matching visual per entry across 18 balanced categories**. See `docs/VOCABULARY_LIBRARY_PLAN_1200.md` for the master plan and allocation.

This file now documents only the animal subcatalog. Preserve all 588 current animal entries. Do not add non-animal terms to this file.

## Verified current state

- `data/animal-emoji-library.json` contains 588 entries.
- Categories: mammals 189; birds 190; reptiles 46; fish 55; amphibians 21; insects 35; crustaceans 15; mollusks 21; invertebrates 11; arachnids 5.
- Audit: 0 duplicate IDs; 0 duplicate normalized English names; 0 duplicate Thai names.
- Visual mode: emoji-style tokens rendered through the existing canvas texture path. These are not separate image files.
- Existing animal entries are retained as part of the 1,200-word master library.
- Thai common names, category assignments, and taxonomy still need dedicated review before game integration.

## Balanced animal coverage

Keep the animal subset balanced. Prioritize pets, farm animals, neighborhood birds, garden insects, common reptiles and amphibians, and familiar freshwater or aquarium fish. Wild and rare species may remain, but must not dominate the collection.

## Data rules

Each animal record must have a stable unique ID, English common name, Thai name, visual token, and primary category. Optional scientific names, tags, and short learning facts may be added later. Avoid alternate spellings or near-duplicate species records that inflate the count.

## Safe implementation rules

- Work only on `feature/animal-photo-library-1000`.
- Keep `featureEnabled` false until integration has been tested.
- Do not modify game source while the master vocabulary library is being inventoried and built.
- Preserve the original game mode as fallback.
- Do not merge or deploy without explicit approval.
