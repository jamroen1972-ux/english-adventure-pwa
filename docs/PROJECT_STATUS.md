# สถานะ 2026-12-22

README 10.8; cache v61. จัดทำ baseline จากไฟล์หลักที่อ่านได้ ยังไม่ยืนยัน deployment/runtime ของทุกส่วน และไม่ได้ตรวจทุกไฟล์/ประวัติ commit. งานต่อไปต้องตรวจ version ที่ออนไลน์, backend/credentials และ regression ตาม HANDOVER.

## รายงานการทดลองคลังคำศัพท์/ภาพ — ยังไม่สำเร็จตามเป้าหมายครู

**เป้าหมายที่ผู้ใช้ยืนยันล่าสุด:** ไม่ต้องการเพิ่มคำศัพท์ให้เกม English Adventure. ต้องการเพิ่มคลังภาพและสื่อประกอบการสอนให้ครูเลือกใช้ โดยแยกจากเกมเดิมและไม่เปลี่ยนระบบเกมเดิม.

### ผลงานที่ทำใน feature branch
- ข้อมูลรวม 1,200 รายการ: สัตว์ 589 และคำ/สิ่งของอื่น 611
- เพิ่ม loader และ mapping หมวดหมู่ 18 หมวด
- เปิด feature flag ใน branch ทดลอง
- ทดสอบ loader แยกส่วนผ่าน: จำนวนรวม 1,200, สัตว์ 589, ตรวจรายการซ้ำ/ข้อมูลขาด/โหลดออฟไลน์ได้ตามที่ออกแบบ
- คลังภาพถ่ายสัตว์จริงที่ตรวจสอบได้มี 3 ภาพเท่านั้น; รายการส่วนใหญ่เป็น emoji visual token ไม่ใช่ภาพถ่าย

### สิ่งที่ยังไม่ผ่าน
- การเปลี่ยนแปลงนี้มุ่งให้เกมโหลดคำศัพท์เพิ่ม จึงไม่ตรงกับคำขอเรื่องสื่อสำหรับครู
- ยังไม่มีคลังสื่อ/เมนูสำหรับครูที่ใช้งานได้จริง
- Preview URL ที่ผู้ใช้ทดสอบยังแสดงเหมือนเดิม; ไม่ได้ยืนยันว่า branch ถูก deploy
- ยังไม่มี browser/device QA หรือการยืนยันบน Android
- จึงยังห้ามเรียกงานนี้ว่า “คลังภาพ 1,000 ภาพพร้อมใช้” หรือ “เสร็จสมบูรณ์”

### การคุ้มครองระบบเดิม
- งานทดลองอยู่บน `feature/animal-photo-library-1000` เท่านั้น; ยังไม่ merge เข้า `main`
- feature flag ถูกเปิดบน branch เพื่อทดสอบการโหลดคลังคำศัพท์เข้ากับเกม ดังนั้นห้าม deploy branch นี้ขึ้น production ก่อนแก้ทิศทาง
- `main` ยังเป็นฐานระบบเดิมและต้องคงการเล่นเกมเดิมไว้
- งานถัดไปต้องสร้างคลังสื่อแยกจากเกม ไม่เพิ่มคำศัพท์เข้าเกม และทดสอบ regression ก่อนเสนอ merge/deploy

## Parent security update
Both feature/gemini-live-audio and feature/smart-live-classroom contain gemini-live-audio.js (not main). Existing PIN is six digits; new recovery codes ten digits. Device-verified PIN reset added, old recovery hash remains valid until replacement. Cache bumped on both branches. No automatic clearing or student data deletion. Email OTP pending verified backend and enrollment; no live deployment or device test confirmed. Commits e79869e and c95ce5e; cache 21bf4ba and ece5c99.

## Recovery policy revision (supersedes ten-digit requirement)
Both Live branches now allow user-selected recovery strings of at least six characters, no fixed length or required character mix. Existing normalization removes whitespace and lowercases; legacy hashes still accepted. PIN remains six digits. Cache parent-pin-v3. Commits 6bce727 and cb3337e. Email OTP and deployment/device QA remain pending. No data or existing credentials cleared.


## การเชื่อมบัญชีเดิมและ Cloud Hosting (บันทึก 2026-12-22)
- GitHub เป็นที่เก็บ source code; Cloudflare Pages น่าจะเป็น host ของ URL `.pages.dev` ที่ใช้ทดสอบ แต่ยังไม่ได้ตรวจ Dashboard ยืนยัน project/account จริง
- ต้องใช้บัญชี GitHub เดิมที่เข้าถึง repository และบัญชี Cloudflare เดิมที่เป็นเจ้าของ Pages project (หรือได้รับ authorization) เพื่อเชื่อม Git integration
- Production branch ต้องคงเป็น `main`; branch `feature/animal-photo-library-1000` ใช้ Preview เท่านั้น
- ตรวจ deployment record, branch และ commit SHA ก่อนทดสอบ URL; ห้าม merge หรือ deploy production โดยไม่มีอนุมัติ
- ยังไม่ยืนยันค่า build settings หรือสถานะ Git integration ใน Cloudflare Dashboard. README ยังกล่าวถึง GitHub Pages จึงต้องตรวจความต่างของเอกสารกับ hosting จริงก่อนแก้การตั้งค่า
- ห้ามส่งรหัสผ่าน, API token หรือ secret ผ่านแชต. ใช้ขั้นตอน authorize ของผู้ให้บริการเท่านั้น.
