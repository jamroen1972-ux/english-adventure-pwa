# English Adventure — ส่งมอบ

Repo: `jamroen1972-ux/english-adventure-pwa`.

README ระบุ 10.8; `sw.js` cache `english-adventure-v61` (คนละตัวเลขกับ app version). PWA. `index.html` เป็น UI; `app.js` จัด state, profile, course/version, report, translation/interpreter, quiz; `courses.js` เนื้อหา ป.1–6; `learning-plus.js` จัด daily timer, eye break, vocabulary, reading, listening, spelling, sentence order, A–Z assessment. `phonics-p1.html` ถึง `phonics-p6.html`, `animal-words.html`, `word-jump-grades-3-6/` เป็นกิจกรรมแยก. `sw.js` และ `manifest.webmanifest` คุม offline/install. ใช้คู่มือในโปรไฟล์ตาม README.

ทดสอบทุกระดับ, คะแนนเดิม, speech/mic, translator, timer, offline update. Deploy ตามการตั้งค่าของโฮสต์จริงและตรวจ deployment ก่อนแจ้งว่าสำเร็จ. ยังไม่ audit ไฟล์เกมทั้งหมดหรือ runtime. ดู `FEATURE_MAP.md` และ `API_AND_DATABASE.md`.

## รายงานงานเพิ่มคลังสื่อสำหรับครู — 22 ธันวาคม 2569

### ความต้องการที่ยืนยันล่าสุด
- ต้องคงเกม English Adventure เดิมไว้เหมือนเดิม ไม่เพิ่มจำนวนคำศัพท์เข้าไปในเกม ไม่เปลี่ยนวิธีเล่น หน้าจอ หรือระบบคะแนน
- งานที่ต้องการคือเพิ่มคลังภาพ/สื่อประกอบการสอนให้ครูเลือกใช้แยกจากเกมเดิม เช่น สัตว์เลี้ยง สัตว์ฟาร์ม สัตว์ป่า นก สัตว์น้ำ สิ่งของรอบตัว และธรรมชาติ
- ไม่ถือว่าคลังคำศัพท์ที่เกมโหลดไปใช้เป็นคลังสื่อสำหรับครู และไม่ถือว่าเพิ่มข้อมูลคำศัพท์ในเกมคือการทำสื่อการสอนสำเร็จ

### สิ่งที่ทำไปแล้วในรอบทดลอง (ยังไม่ถือว่าส่งมอบ)
- สร้าง/จัดระเบียบข้อมูลคำศัพท์รวม 1,200 รายการบน feature branch: สัตว์ 589 รายการ และคำ/สิ่งของที่ไม่ใช่สัตว์ 611 รายการ
- เพิ่ม loader เพื่ออ่าน ตรวจสอบ และแปลงข้อมูลดังกล่าวให้เป็นรูปแบบที่เกมเดิมใช้ได้
- เปิด feature flag บน branch ทดลอง และแก้ mapping หมวดหมู่
- ทดสอบ loader แบบแยกส่วนด้วยข้อมูลจริง: โหลดได้ 1,200 รายการ, สัตว์ 589, หมวดหมู่ 18; ตรวจพบรายการซ้ำ/ข้อมูลขาด/โหลดออฟไลน์แล้วปฏิเสธตามที่ออกแบบ
- การทดสอบข้างต้นเป็น unit/integration-style source test เท่านั้น ไม่ใช่การทดสอบการเล่นจริงบนเบราว์เซอร์หรือ Android
- คลังภาพถ่ายสัตว์จริงที่มีการตรวจสอบในรอบนี้มีเพียง 3 ภาพ (แมวบ้าน, สุนัขจิ้งจอกแดง, สิงโตแอฟริกา); รายการสัตว์ส่วนใหญ่ใช้ emoji visual token ไม่ใช่ภาพถ่ายจริง

### ปัญหาและเหตุที่ยังไม่สำเร็จ
- สิ่งที่ทำไปเน้นขยายคำศัพท์ที่เกมโหลดไปใช้ ซึ่งไม่ตรงกับเป้าหมายล่าสุดที่ต้องการเพิ่มสื่อให้ครู
- ยังไม่มีหน้าหรือเมนูคลังสื่อการสอนแยกสำหรับครูที่ทำงานได้จริง
- ลิงก์ Preview ที่ผู้ใช้ทดสอบยังแสดงระบบเดิม จึงยังไม่มีหลักฐานว่า branch ทดลองถูก deploy ไปยัง URL นั้น
- ยังไม่ได้ยืนยัน deployment จาก Cloudflare Pages และยังไม่ได้ทดสอบการใช้งานจริงบน Android/อุปกรณ์ครู
- ยังไม่ควรกล่าวว่าคลังภาพสัตว์ 1,000 ภาพหรือคลังสื่อสำหรับครูพร้อมใช้งาน

### สถานะความปลอดภัยและการเผยแพร่
- งานทดลองอยู่บน branch `feature/animal-photo-library-1000` เท่านั้น
- ยังไม่ได้ merge เข้า `main` และยังไม่มีหลักฐานว่า deploy งาน branch นี้ขึ้น production
- ห้ามนำ branch ทดลองนี้ขึ้น production เพราะ feature flag ถูกเปิดเพื่อทดสอบการโหลดคลังคำศัพท์เข้ากับเกม ซึ่งอาจทำให้เกมเปลี่ยนจากระบบเดิม
- ระบบเดิมบน `main` ยังเป็นฐานอ้างอิงสำหรับการคงการเล่นเกมแบบเดิม

### แนวทางทำต่อที่ถูกต้อง
1. หยุดการเพิ่มคำศัพท์เข้าเกมและไม่ขยาย scope ของเกมเดิม
2. ออกแบบคลังสื่อการสอนแยกจากเกม โดยให้ครูค้นหา/เลือกภาพตามหมวดหมู่ได้
3. ตรวจแหล่งภาพ สิทธิ์ใช้งาน คุณภาพ และความเหมาะสมของภาพแต่ละรายการก่อนเพิ่ม
4. ทดสอบคลังสื่อแยกจากระบบเกม และทดสอบ regression ว่าเกมเดิมไม่เปลี่ยน
5. ให้ผู้ใช้ตรวจบน Android/อุปกรณ์จริงก่อนพิจารณา merge หรือ deploy
6. เก็บทางย้อนกลับไปยังระบบเดิม และไม่เปลี่ยน `main` โดยไม่มีการอนุมัติ



## การนำโครงการกลับมาเชื่อมกับบัญชีเดิมและ Cloud Hosting

### แยกหน้าที่ของบัญชี
- **GitHub account เดิม** เป็นที่เก็บ source code/repository และ branch ของโครงการ
- **Cloudflare Pages** เป็นบริการ hosting/deployment ที่น่าจะให้ URL ลงท้าย `.pages.dev` ที่ใช้ทดสอบอยู่ การมี URL ดังกล่าวบ่งชี้ถึง Cloudflare Pages แต่ยังไม่ได้ตรวจ Dashboard เพื่อยืนยัน project/account และการตั้งค่าจริง
- การเชื่อม GitHub กับ Cloudflare Pages ทำให้ Cloudflare ดึง source จาก repository และสร้าง deployment ตาม branch ที่ตั้งค่าไว้ ไม่ใช่การย้าย source code ไปไว้ใน Cloudflare
- README ปัจจุบันยังมีคำแนะนำ GitHub Pages จึงต้องตรวจและปรับเอกสาร deployment ให้ตรงกับ hosting ที่ใช้งานจริงก่อนเปลี่ยนระบบ

### ขั้นตอนเมื่อใช้บัญชีเดิม
1. เข้าสู่ระบบ GitHub ด้วยบัญชีเดิมที่เป็นเจ้าของหรือมีสิทธิ์เข้าถึง repository `jamroen1972-ux/english-adventure-pwa`
2. ตรวจว่า repository, branch `main` และ branch ทดลอง `feature/animal-photo-library-1000` ยังอยู่ครบ
3. เข้าสู่ Cloudflare Dashboard ด้วยบัญชีเดิมที่เป็นเจ้าของ Pages project (หากไม่ใช่บัญชีเดียวกัน ต้องให้เจ้าของบัญชีอนุญาตการเชื่อมต่อ GitHub)
4. เปิด Workers & Pages แล้วตรวจหา Pages project ที่ให้ URL `english-adventure-live-test.pages.dev` อย่าสร้าง project ใหม่หรือเปลี่ยน production project ก่อนยืนยันว่าเป็น project เดิม
5. ตรวจ Git integration ว่าเชื่อมกับ repository ที่ถูกต้อง และตรวจ production branch ว่าชี้ไปที่ `main`
6. เปิดใช้/ตรวจ Preview deployments สำหรับ branch ทดลอง โดยให้ branch `feature/animal-photo-library-1000` เป็น Preview เท่านั้น ห้ามตั้งเป็น production branch
7. ตรวจ build settings กับโครงสร้างไฟล์จริงก่อนสั่ง deploy; ยังไม่ควรเดาค่าคำสั่ง build หรือ output directory จากไฟล์ `netlify.toml` เพียงอย่างเดียว
8. เมื่อ Cloudflare แสดง deployment สำเร็จ ให้ตรวจชื่อ branch และ commit SHA ว่าตรงกับ branch ทดลอง จากนั้นจึงเปิด Preview URL ทดสอบ
9. ห้าม merge, เปลี่ยน production branch หรือ deploy ทับลิงก์เดิม จนกว่าผู้ใช้จะอนุมัติหลังทดสอบเกมเดิมและคลังสื่อแยกเรียบร้อย

### ข้อควรระวัง
- **ไม่จำเป็นต้องย้าย repository ไปบัญชีใหม่** หากบัญชีเดิมยังเข้าถึง GitHub และ Cloudflare project ได้
- การเชื่อม Cloudflare เป็นเรื่องของ hosting/deployment; ไม่ใช่การเชื่อมฐานข้อมูลหรือการเพิ่มคำศัพท์เข้าเกม
- หากไม่มีสิทธิ์ Cloudflare Dashboard ต้องให้เจ้าของบัญชีเดิมดำเนินการ authorize หรือเชิญผู้ดูแล ไม่ขอรหัสผ่านหรือ token ผ่านแชต
- ณ วันที่บันทึก ยังไม่มีการยืนยันจาก Dashboard ว่า Pages project เชื่อมกับ repository/branch ใด และยังไม่ได้ deploy Preview branch สำเร็จ
