# English Adventure — Animal Learning Visual Library (1,000)

## Revised direction (2026-12-22)
The user has changed the requirement from 1,000 real photographs to the original lightweight emoji / emoji-style visual approach. Do not continue sourcing 1,000 photographs as the primary deliverable.

## Goal
Build a library of 1,000 distinct animal vocabulary entries with lightweight emoji-style visuals, English names, Thai names, and useful categories/tags. Reuse the existing canvas texture approach in `animal-words.html` where practical.

## Verified baseline
- The current `animal-words.html` source contains 12 animal vocabulary entries in `ANIMALS`.
- A history audit covered the repository's available commit history back to the initial November 8, 2026 commit and inspected the November 13–16 uploads. The earliest `animal-words.html` snapshot found (commit `37c0f1bdf985`) also contains the same 12 animal entries. No 600-entry catalog or matching asset collection was found in the repository history or available branches. This does not rule out a local ZIP, backup, or another repository.
- It draws emoji glyphs into a canvas texture for the Three.js animal sprite.
- The game currently asks 9 questions per round (`TOTAL=9`).
- The source snapshot has an animals unit in `courses.js`; keep course vocabulary and game vocabulary aligned only through a deliberate, tested integration.
- Do not claim that the current repository contains 600 animal entries: that count has not been verified in the current source snapshot. First inspect Git history/assets or user-provided evidence if the earlier 600-item library needs to be recovered.

## Balanced animal coverage (2026-12-22)
- Keep the collection balanced: do not overrepresent predators, dangerous wildlife, or exotic species.
- Prioritize animals children may encounter in everyday surroundings: pets, farm animals, neighborhood birds, garden insects, common reptiles/amphibians, and familiar freshwater or household aquarium fish.
- Include wild and less familiar animals for biodiversity, but balance them with common local and domestic animals.
- Prefer clear, recognizable, age-appropriate emoji tokens; reuse a token when no species-specific emoji exists rather than choosing a misleading symbol.

## Visual rules
- Prefer native emoji glyphs rendered through the current canvas texture path.
- Emoji availability differs by device/OS. Provide a safe fallback glyph or simple colored symbol for unsupported emoji.
- Emoji may be reused only where a suitable distinct glyph does not exist; do not imply that every one of 1,000 species has a unique emoji.
- Do not add remote image downloads, image attribution requirements, or photo network dependencies to the emoji mode.
- Keep the UI fast: load only the vocabulary records needed for the current game/lesson; do not render 1,000 textures at startup.

## Data model
Each animal entry should have:
- stable unique `id`
- English common name
- Thai name
- emoji / visual token
- primary category
- optional scientific name
- optional tags and short learning fact

Avoid duplicate animal entries under alternate spellings. Keep common names age-appropriate and Thai translations reviewed.

## Suggested categories
Mammals, birds, reptiles, amphibians, fish, insects, arachnids, crustaceans, mollusks, and other invertebrates. Track the exact number of unique entries and category totals in the data file.

## Safe implementation sequence
1. **Completed:** audit repository history and current vocabulary data. No earlier 600-entry catalog was recoverable from the inspected repository history/branches. If the user has a local ZIP or backup, it can still be imported.
2. **Completed:** establish the canonical emoji catalog schema in `data/animal-emoji-library.json`, seeded with the 12 verified source entries.
3. **Pending:** expand the catalog from 12 to exactly 1,000 reviewed entries in batches, checking unique IDs, English names, Thai names, and category totals. Do not invent a recovered 600-item baseline.
4. Integrate the catalog into the existing animal game with the smallest possible code change. Preserve the existing 3D scene, controls, scoring, speech, sound, and game flow.
5. Keep the original 12-item mode available as a fallback during testing.
6. Test on Android and desktop, including emoji rendering differences, offline behavior, and game round selection.

## Rollback and release rules
- Keep all work on `feature/animal-photo-library-1000`; do not modify `main`.
- Keep the photo manifest and attribution document already created; they contain 3 verified photos and are retained as a separate optional archive, not the active visual mode.
- Do not delete or overwrite the existing game code.
- Use a feature flag or a clearly isolated data-source switch so the original 12-item mode can be restored immediately.
- Do not merge or deploy until both the expanded catalog and the original mode pass tests and the user approves.

## Current implementation status
- Canonical emoji data file currently contains 588 entries: 12 original game entries plus 576 additions. Batch 8 added 37 everyday and community animals, including household pets, farm-animal terms, familiar neighborhood birds, garden/household fauna, and common freshwater species.
- Batch checks confirmed unique IDs, English names, and Thai names at each write. Batch 8 added 37 entries across mammals, birds, reptiles, amphibians, fish, crustaceans, insects, invertebrates, and arachnids. The latest data validation found no duplicate IDs, English names, or Thai names and no missing required fields. Thai common names, category assignments, and taxonomic accuracy still require a dedicated review pass before game integration.
- The 1,000-entry target is **not yet complete**; 412 additional entries remain. The missing historical 600-entry source has not been fabricated.
- No game source file has been changed in this phase, so the current 12-item gameplay remains intact.

## Acceptance criteria
- Exactly 1,000 unique, valid animal vocabulary records before claiming completion.
- Each record has an English name, Thai name, visual token, and category.
- No duplicate IDs or duplicate animals under alternate spellings.
- Existing game mechanics, scoring, sounds, and speech remain unchanged.
- Unsupported emoji or missing data never blocks gameplay.
- Original mode remains available and tested.
