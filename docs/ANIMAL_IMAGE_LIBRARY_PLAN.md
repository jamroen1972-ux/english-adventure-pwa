# English Adventure — Animal Photo Library (1,000)

## Goal
Add a library of 1,000 distinct, real animal photographs for English vocabulary learning. Do not use emoji, illustrations, generated look-alikes, or a single photo reused for multiple animals.

## Current baseline verified on main
- `animal-words.html` defines 12 animal entries and draws their emoji into a canvas texture for the Three.js game.
- `courses.js` has an `animals` unit with 10 vocabulary items in the current source snapshot.
- `index.html` opens Animal Words in an iframe.
- `sw.js` precaches the current game and app files; it does not currently define a photo library.
- The existing game mechanics, question flow, scoring, speech synthesis, and category selection should be preserved.

## Proposed data model
Create a central animal manifest. Each record should include:
- stable `id`
- English common name
- Thai name
- optional scientific name
- primary category and searchable tags
- photo URL (real photograph)
- source page URL
- creator/photographer
- license name and license URL
- concise English and Thai alt text
- optional learning sentence

Never publish a photo record unless the image URL is verified, the source page is recorded, and the license permits the intended educational use. Do not scrape or hotlink images from random websites.

## Proposed primary-category target (exactly 1,000 unique records)
- Mammals: 250
- Birds: 200
- Fish: 150
- Reptiles: 100
- Insects: 100
- Marine invertebrates: 100
- Amphibians: 50
- Other invertebrates: 50

Pets, farm animals, wild animals, habitats, and difficulty levels should be tags, not extra counts, so the total remains exactly 1,000.

## Image source and delivery
Prefer openly licensed media from Wikimedia Commons or another source with explicit reuse terms. Keep source and license attribution in the manifest and a human-readable attribution page. Prefer optimized WebP thumbnails at a consistent display size. Before choosing repository-hosted files versus a permitted image CDN, measure expected total size and verify the hosting terms. Do not add 1,000 unoptimized originals to the Git repository.

## Integration plan
1. Build and validate the manifest before changing the game.
2. Add a shared photo-library loader with graceful fallback when a photo is unavailable/offline.
3. Update only the animal sprite texture path in `animal-words.html`; keep the Three.js scene, ball movement, answer logic, scoring, sounds, and speech intact.
4. Add photo display to the appropriate learning cards only after checking the existing course rendering contract.
5. Update `sw.js` cache/version strategy only after the chosen hosting model is known. Do not precache 1,000 large remote photos.
6. Test desktop and Android, online/offline behavior, slow connections, missing images, and game scoring.

## Acceptance criteria
- Exactly 1,000 unique animal records; no duplicate IDs, image URLs, or identical animals under alternate spellings.
- Every record has English and Thai names, verified photo, source, creator, and license.
- All photos are actual photographs and visually depict the named animal.
- The game remains playable and existing scoring and speech behavior are unchanged.
- No changes are made directly to `main` until the feature branch passes review and tests.

## Current status
Repository audit completed; feature branch created. No application source files have been modified yet. Asset sourcing and manifest construction are pending.
