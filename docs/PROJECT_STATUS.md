# สถานะ 2026-12-19
README 10.8; cache v61.
จัดทำ baseline จากไฟล์หลักที่อ่านได้ ยังไม่ยืนยัน deploy หรือ runtime และไม่ได้ตรวจทุกไฟล์/ประวัติ commit. งานต่อไป: ตรวจ version ที่ออนไลน์, backend/credentials, regression ตาม HANDOVER. อัปเดตเอกสารทุก release.

## Parent security update
Both feature/gemini-live-audio and feature/smart-live-classroom contain gemini-live-audio.js (not main). Existing PIN is six digits; new recovery codes ten digits. Device-verified PIN reset added, old recovery hash remains valid until replacement. Cache bumped on both branches. No automatic clearing or student data deletion. Email OTP pending verified backend and enrollment; no live deployment or device test confirmed. Commits e79869e and c95ce5e; cache 21bf4ba and ece5c99.

## Recovery policy revision (supersedes ten-digit requirement)
Both Live branches now allow user-selected recovery strings of at least six characters, no fixed length or required character mix. Existing normalization removes whitespace and lowercases; legacy hashes still accepted. PIN remains six digits. Cache parent-pin-v3. Commits 6bce727 and cb3337e. Email OTP and deployment/device QA remain pending. No data or existing credentials cleared.
