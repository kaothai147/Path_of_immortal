# Path of Immortal

เกมบำเพ็ญเซียนตัวละครเดียว เล่นในเบราว์เซอร์ เริ่มจากปุถุชนในโลกมนุษย์ ฝึกตน ข้ามทัณฑ์สวรรค์ ครองเมือง สถาปนาสำนัก จนถึงแดนดาราจักร

**เล่นเลย:** https://kaothai147.github.io/Path_of_immortal/

**ภาคใหม่ วิถีสวรรค์ · Path of Heaven:** https://kaothai147.github.io/Path_of_immortal/heaven/ (อยู่ในโฟลเดอร์ `heaven/`)

## ไฟล์
- `index.html` ตัวเกมพร้อมเล่น (ไฟล์เดียว ไม่ต้องติดตั้งอะไร)
- `src/` ซอร์สแยกเป็นส่วน ๆ (`p1.html` คือหัวไฟล์และ CSS ส่วน `p*.js` คือระบบต่าง ๆ)
- `build.sh` ต่อซอร์สตามลำดับเป็น `index.html` ใหม่

## เซฟ
เกมเซฟไว้ในเบราว์เซอร์ของผู้เล่นเอง (localStorage) และส่งออก/นำเข้ารหัสเซฟได้จากเมนู

## ระบบออนไลน์ (Firebase)
ไฟล์ `src/fb.js` เชื่อมเกมกับ Firebase เมื่อเปิดนอก claude.ai (เช่น GitHub Pages) ใช้
- Firestore: เซฟออนไลน์ ร่างเงา และการครองเมือง/สำนักร่วมกัน (กฎใน `firestore.rules`)
- Realtime Database: ห้องเล่นด้วยกัน ล็อบบี้ และเห็นผู้เล่นคนอื่น (กฎใน `database.rules.json`)
- Authentication แบบ Anonymous: ไอดีผู้เล่นหนึ่งไอดีต่อหนึ่งเบราว์เซอร์

ถ้า `FBCFG.apiKey` ใน `src/fb.js` ว่าง เกมจะเล่นแบบออฟไลน์ตามปกติ
