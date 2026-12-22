# Vocabulary Library Integration Plan (Review Draft)

## Scope and safety
- Target branch: `feature/animal-photo-library-1000`.
- Integrate the reviewed 1,200-entry library only after a separate approval to modify gameplay source.
- Do not modify `main`, merge, or deploy as part of this plan.
- Keep the existing 12-animal gameplay list and current category pools as the fallback.
- Keep `featureEnabled: false` until the integrated build passes the acceptance checks below.

## Existing implementation observed
- `animal-words.html` currently defines a hard-coded `ANIMALS` array and a `CATS` object, then assigns the active `POOL` from those in-file arrays.
- The game builds visual textures on demand through its texture helper and caches them; this is compatible with lazy visual creation.
- `courses.js` defines grade/version course packs independently in `COURSE_BANK`. It should not be rewritten as part of the first library integration.

## Proposed integration sequence
1. Add a small library loader module that fetches `data/vocabulary-library.json` only when the library feature is enabled.
2. Validate the payload before use: schema version, total count, required fields, supported category, unique IDs, and non-empty visual token.
3. Convert a selected vocabulary record into the existing game tuple shape at the boundary only; keep the canonical JSON record unchanged.
4. Load only the selected category or current round's small sample into the active pool. Do not preload 1,200 textures or create all texture objects at startup.
5. If fetch, validation, or parsing fails, fall back automatically to the existing hard-coded `ANIMALS` and `CATS` pools. Never leave the game with an empty pool.
6. Preserve the existing scoring, question flow, local best-score storage, UI, and touch controls.
7. Keep course packs in `courses.js` unchanged during this first integration. Course-pack expansion should be a separate change after the core game is verified.

## Acceptance checks
- Default/off mode behaves exactly like the current game.
- Enabled mode can select records from all intended library categories without changing question/answer semantics.
- Fallback works when the JSON file is unavailable, malformed, or fails validation.
- Only the active category/round creates visual textures; no bulk texture preloading.
- Thai labels and emoji/color tokens render correctly on supported browsers and the Android head unit.
- Score, progress, restart, category selection, and saved best score remain functional.
- The original 12-animal pool is still available as a rollback path.

## Implementation status (2026-12-22)
- Added `vocabulary-library-loader.js`: fetches the unified JSON only when called, validates schema version, library ID, 1,200-item count, required fields, duplicate IDs/English/Thai names, and supported categories.
- The loader groups the 589 animal entries into one `animals` game category and maps the 611 non-animal entries into the 17 everyday-learning categories.
- Added a disabled-by-default integration hook in `animal-words.html`. When enabled, it loads the selected category data through the loader; if loading or validation fails, the original hard-coded game pools remain the fallback.
- No changes were made to `courses.js`, scoring, question flow, saved-score keys, rendering logic, or the existing 12-animal fallback.
- `USE_EXPANDED_LIBRARY` remains `false`; the manifest's `featureEnabled` remains `false`. No merge or deployment has occurred.

## Checks completed
- Confirmed the source JSON contains 1,200 entries: 589 animals and 611 non-animals.
- Confirmed the loader is referenced by the game page and the default feature flag is off.
- Confirmed the original animal fallback is still present.
- Confirmed the loader groups all catalog records into 18 game categories (animals plus 17 non-animal categories).
- Ran an isolated JavaScript simulation of the loader against the actual 1,200-entry JSON: successful load, 18 categories, 589/611 split, duplicate-ID rejection, missing-field rejection, offline rejection, and malformed-schema rejection all passed.
- Parsed the loader and the game's inline JavaScript with the JavaScript Function constructor; both passed syntax checks.
- Updated the game menu to await the library load before displaying categories when the feature flag is enabled. The menu therefore exposes the expanded categories only after a successful load.
- These are source-level and isolated loader tests, not a real browser session. Three.js rendering, audio, touch interaction, full gameplay, and Android/head-unit rendering remain unverified.
