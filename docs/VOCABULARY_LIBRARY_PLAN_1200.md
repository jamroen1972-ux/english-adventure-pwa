# English Adventure — Master Vocabulary & Visual Library (1,200)

## Approved direction — 2026-12-22

The approved project goal is **1,200 distinct English vocabulary entries with one matching visual per entry**. This is a balanced, everyday vocabulary library for children, not a 1,200-animal collection.

Preserve and reuse the existing animal catalog and all verified vocabulary already present in the game/course files. Do not discard or overwrite the original learning experience.

## Current verified starting point

- `data/animal-emoji-library.json` on `feature/animal-photo-library-1000` contains **588 animal entries**.
- Current animal JSON audit: 588 records; 0 duplicate IDs; 0 duplicate normalized English names; 0 duplicate Thai names; no count is inferred from a missing historical 600-entry backup.
- The animal catalog uses emoji-style visual tokens rendered through the existing canvas texture approach. These are not 588 separate image files.
- The current `main` snapshot of `animal-words.html` already has 12 core animal terms plus categories for fruits, colors, numbers, and body parts. `courses.js` contains additional grade-specific vocabulary. Those sources must be audited before new words are added.
- The earlier animal-only plan's 1,000 target is superseded by this master 1,200-word target. The animal file remains an independent subcatalog.

## Target allocation

| # | Category | Target |
|---:|---|---:|
| 1 | Animals | 588 retained entries |
| 2 | Numbers & quantities | 36 |
| 3 | Colors & shapes | 36 |
| 4 | Body parts | 36 |
| 5 | Clothing | 36 |
| 6 | Accessories & personal items | 36 |
| 7 | Food & drinks | 36 |
| 8 | Fruits & vegetables | 36 |
| 9 | Household items & furniture | 36 |
| 10 | Appliances | 36 |
| 11 | School supplies | 36 |
| 12 | Transportation | 36 |
| 13 | Places & buildings | 36 |
| 14 | People & occupations | 36 |
| 15 | Nature & weather | 36 |
| 16 | Sports & activities | 36 |
| 17 | Actions & daily routines | 36 |
| 18 | Community, health & safety | 36 |
| | **Total** | **1,200** |

The 17 non-animal categories contribute 612 entries. The 588 existing animal records are retained, giving 1,200. The final category totals were adjusted after auditing the existing game, course units, and daily-life vocabulary; see `docs/EXISTING_VOCABULARY_AUDIT.md` and `data/vocabulary-library-manifest.json` for the final allocation.

## Vocabulary selection principles

- Prioritize words children encounter at home, school, in their neighborhood, and in daily life.
- Include useful subtypes, not only broad labels. For clothing, for example: shirt, T-shirt, polo shirt, blouse, jacket, sweater, dress, skirt, jeans, shorts, socks, shoes.
- Keep a balanced mix of common and slightly more advanced words, with Thai meanings appropriate to context.
- Do not inflate counts with trivial spelling variants, plurals, near-synonyms, or duplicate concepts.
- Numbers should include both number words and useful quantity concepts; distinguish number symbols from counted-object phrases.
- Actions must be valid base-form verbs or clearly defined phrases, and examples must be grammatically natural.
- Maintain age-appropriate content and balanced representation. Do not overfocus on predators or rare wildlife.

## Visual standard

- Every final vocabulary record must have exactly one clearly matching visual asset/reference.
- The existing 588 animal records currently use emoji-style tokens. Retain them as their existing visual mode; do not describe them as individual photo files.
- For the other categories, choose a consistent lightweight illustration/emoji-style approach compatible with the current app unless a later approved design changes it.
- Visuals must be recognizable, uncluttered, child-friendly, and semantically accurate. A shirt entry should show a shirt; a number entry should show the number clearly; avoid generic symbols that misrepresent the word.
- Track visual coverage separately from vocabulary count. Do not claim 1,200 completed images until 1,200 entries each have a validated visual.

## Data and quality requirements

Each vocabulary record should include:
- stable unique ID
- English word or phrase
- Thai meaning
- category and optional subcategory
- one visual token or visual asset reference
- optional pronunciation/audio key and short learning note

Before accepting a batch:
1. Check duplicates against the entire existing catalog and course/game vocabulary.
2. Check English spelling, Thai meaning, part of speech, and age appropriateness.
3. Check the visual matches the exact word.
4. Validate required fields and category totals.
5. Record exactly how many new unique entries and visuals were added.

## Safe implementation sequence

1. **Approved:** use this 1,200-entry, 18-category master plan.
2. Audit existing animal data, `animal-words.html`, and `courses.js`; build a cross-source inventory before adding words.
3. Create a separate general-vocabulary catalog; do not mix non-animal words into `animal-emoji-library.json`.
4. Reuse existing unique words and visuals where they fit. Add only missing entries to reach the category targets.
5. Complete and validate the library in batches, maintaining a progress ledger.
6. Only after the catalog is complete and reviewed, design a minimal integration with the game and course packs.
7. Keep original gameplay and original data as fallback. Lazy-load only relevant records; do not preload all visuals.
8. Test on Android and desktop before asking for release approval.

## Branch and release safeguards

- Work only on `feature/animal-photo-library-1000` during this phase.
- Do not modify `main`, merge, or deploy without explicit approval.
- Do not modify game source while the master library is being inventoried and built.
- Keep feature flags disabled until integration has been tested.
- Never claim that background work will continue after the conversation ends unless a real automation has been configured.
- Preserve rollback to the original game data and gameplay.

## Current phase status

- Master plan: approved; documented in this file.
- Existing animal subcatalog: 588 records; retained unchanged and verified for duplicate IDs, English names, and Thai names.
- Initial read-only source scan completed; see `docs/EXISTING_VOCABULARY_AUDIT.md`.
- Existing game has five vocabulary groups; course source has 12 grade/term packs and 38 unit declarations. Exact unique course-word count still requires parsing actual entry arrays separately from sentence templates.
- Unified vocabulary catalog: built at `data/vocabulary-library.json` with 1,200 unique English entries.
- Existing non-animal vocabulary reused: 422 unique entries; new non-animal entries added: 190.
- Cross-source exact-English duplicate check: passed for the unified catalog.
- Every entry has an emoji-style visual token; these are not separate photo files.
- Thai translation, category, and visual suitability review: pending before integration.
- Game source, main branch, merge, and deployment: untouched.
