# English Adventure — Existing Vocabulary Source Audit

## Scope and method

Initial read-only inventory of the current `main` branch source files on 2026-12-22. This audit is a discovery record only; it does not modify the game or course source.

Sources inspected:
- `animal-words.html` — blob `d5d9d3b69bd0eceb6ff2b26296c836c7b7812d5d`
- `courses.js` — blob `afdbe8f0c063f2d346c23fdef56a77864f066e50`

## Current game vocabulary groups

The `animal-words.html` source currently defines these five game categories:
- Animals: 12 core terms
- Fruits: 10 terms
- Colors: 10 terms
- Numbers: 10 terms
- Body parts: 9 terms

These groups are part of the existing game and must be retained. The animal terms overlap with the 588-entry animal subcatalog and must be deduplicated by normalized English name before integration.

## Existing course structure

The current `courses.js` source defines 12 grade/term course packs (Grades 1–6, terms 1–2) and 38 named lesson units. The course units already cover many of the proposed master categories, including:
- classroom and school supplies
- colors and numbers
- family and people
- toys and games
- body parts
- snacks and food
- clothing
- places and directions
- actions and daily routines
- playground, hobbies, and sports-like activities
- rooms and household items
- community helpers and occupations
- transportation
- health and healthy habits
- nature, environment, and weather
- shopping, culture, technology, and travel

## Course unit names found

1. My Classroom
2. Colors Around Me
3. Count with Me
4. My Family
5. Toys and Games
6. My Body
7. Snack Time
8. My Daily Routine
9. What I Wear
10. Places Near Me
11. Let’s Help
12. At the Playground
13. Feelings and Kind Words
14. Fun After School
15. My Week
16. Rooms at Home
17. Community Helpers
18. Getting Around
19. Healthy Habits
20. School Subjects
21. Around Town
22. Helping at Home
23. At the Shops
24. Find the Way
25. Nature Watch
26. Health Matters
27. Our Environment
28. Weather Report
29. Compare and Choose
30. Culture Connects Us
31. Solve a Problem
32. Technology Today
33. Plan a Trip
34. My Future
35. Stories and Ideas
36. Give Good Advice
37. Make a Project

The source scan reports 38 `unit(...)` declarations, including the opening Sounds A–F unit. The named list above has 37 items because the generic opening sound unit is excluded from the category-oriented list; keep this distinction explicit until the full course data parser is audited.

## Important limitation

This first scan confirms that the project already contains vocabulary beyond the 588 animal entries. It does **not** yet establish the exact number of unique course vocabulary records: the course file contains reusable sentence-pattern templates as well as vocabulary tuples, so a simple text-pattern count would overcount templates as words.

Do not claim that all existing non-animal vocabulary has been counted or deduplicated yet. The next audit must parse the actual `unit(...)` entry arrays and compare their English terms against one another, the five game categories, and the animal catalog.

## Next steps

1. Parse actual course unit entry arrays (not sentence-pattern templates).
2. Normalize English terms and Thai meanings; review plural/singular, phrase variants, and near-duplicates.
3. Map every existing unique term to one of the 17 non-animal master categories.
4. Count existing validated terms toward each category's target of 36.
5. Add only the missing words and one matching visual per missing record.
6. Keep `main` unchanged until the catalog is complete and integration is separately approved.
