# Animal photo library manifest schema (v1)

The canonical data file is `data/animal-photo-library.json`.

Top-level fields:
- `schemaVersion`: integer, currently 1
- `featureEnabled`: boolean; must remain false during development
- `sourcePolicy`: short human-readable policy
- `items`: array of verified photo records

Each item must contain:
```json
{
  "id": "domestic-cat-001",
  "englishName": "Domestic cat",
  "thaiName": "แมวบ้าน",
  "scientificName": "Felis catus",
  "category": "mammals",
  "tags": ["pet", "domestic"],
  "imageUrl": "verified direct image URL",
  "sourcePageUrl": "verified file description page URL",
  "creator": "credited photographer",
  "licenseName": "Creative Commons Attribution-ShareAlike 4.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
  "altEn": "A real photograph of a domestic cat.",
  "altTh": "ภาพถ่ายจริงของแมวบ้าน"
}
```

The example is a schema illustration only, not an approved image record. Do not copy it into the live manifest as a verified photo. Empty `items` means no photos have passed review yet.
