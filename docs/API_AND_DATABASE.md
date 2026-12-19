# API and storage
app.js ใช้ MyMemory translation endpoint และ browser speech APIs; ไม่พบ API key ในไฟล์หลักที่อ่าน. ตรวจ integration เพิ่มเติมก่อนสรุปว่าทั้ง repo ไม่มี key. ข้อมูลเรียนและโปรไฟล์ต้องรักษา local state; ตรวจ loadState/save.
## Hosts observed (รวมลิงก์ ไม่ใช่ทุก host เป็น API)

- app.js: https://api.mymemory.translated.net

- learning-plus.js: 

- courses.js: 

- index.html: https://fonts.googleapis.com, https://fonts.gstatic.com

- sw.js: 

ห้ามบันทึกค่าคีย์จริงหรือ token. ยังไม่ได้ตรวจ runtime secrets.

## Verified API inventory
- MyMemory Translation API: https://api.mymemory.translated.net/get ; app.js translateText/translatePairText; q and langpair; no API key supplied in current code. Public quota applies; 500-byte request limit in app.
- Web Speech API: browser SpeechRecognition/webkitSpeechRecognition for microphone, speechSynthesis for teacher/interpreter pronunciation; app.js and learning-plus.js. No developer key in app; browser permissions and language voices required.
- Google Fonts: index.html stylesheet; no key. GitHub Pages hosts static PWA, no app API key. No Gemini key found in inspected core files; other games not fully audited.
