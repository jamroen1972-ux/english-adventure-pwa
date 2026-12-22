# Animal photo library ingestion and verification

## Current state
The photo library is intentionally disabled. `data/animal-photo-library.json` starts with zero approved records. Do not infer that the target count has been met.

## Required fields per record
- `id`: stable unique slug
- `englishName`, `thaiName`
- `scientificName` (when verified)
- `category` and `tags`
- `imageUrl`: direct image URL verified from the source API
- `sourcePageUrl`: human-readable file description page
- `creator`: credited creator, not merely uploader
- `licenseName` and `licenseUrl`
- `altEn`, `altTh`

## Wikimedia Commons verification
Use the Commons MediaWiki Action API to retrieve image information and extended metadata (`prop=imageinfo`, `iiprop=url|extmetadata`). Verify the actual file page, creator/artist, license short name, license URL, and direct thumbnail URL for every record. The Commons documentation notes that license/author fields are not uniformly structured, so automated ingestion must reject missing or ambiguous fields. See [Commons machine-readable data](https://commons.wikimedia.org/wiki/Commons:Machine-readable_data).

## Review rules
1. Confirm the image is a real photograph and clearly depicts the named animal.
2. Reject illustrations, icons, collages, ambiguous subjects, duplicate photographs, and images with unclear licensing.
3. Keep the file page URL and creator attribution with every record.
4. Prefer small generated thumbnails; do not commit large original files without measuring repository impact.
5. Add records in reviewable batches. Report verified count separately from the 1,000 target.
6. Keep `featureEnabled` false until the library and fallback path have passed tests.

## Rollback
The manifest is additive and disabled by default. Do not remove or replace legacy emoji/canvas rendering. Any future loader must fail closed: missing/invalid manifest, network errors, or failed image loads must retain the legacy rendering.
