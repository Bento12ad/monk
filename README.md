# บัตรเชิญงานอุปสมบท (Digital Ordination Invitation)

เว็บไซต์บัตรเชิญร่วมงานอุปสมบทแบบหน้าเดียว ออกแบบในโทนสีงาช้าง ครีมอุ่น และทองแชมเปญ เหมาะสำหรับการส่งลิงก์ผ่าน LINE บนมือถือและเปิดดูได้สวยงามบนทุกหน้าจอ

## การแก้ไขข้อมูลงาน

ข้อมูลทั้งหมดของงานถูกรวมไว้ที่ไฟล์เดียว:

- [`src/config/invitation.ts`](src/config/invitation.ts)

สามารถแก้ไขได้โดยตรง:
- ชื่อนาค (`hero.candidateName`, `invitation.candidateSummary`)
- วันที่และเวลา (`hero.dateLabel`, `hero.timeLabel`, `calendarEvent`)
- คำเรียนเชิญและชื่อเจ้าภาพ (`invitation`)
- กำหนดการพิธีการ (`schedule`) — เรียงตามลำดับเวลาตั้งแต่ `๐๖.๐๐ น.` ถึง `๑๑.๓๐ น.`
- ชื่อวัด ที่อยู่ ภาพวัด และลิงก์ Google Maps (`venue`)
- ข้อมูลเพิ่มเติม เช่น การแต่งกาย ที่จอดรถ และคำแนะนำ (`additionalInfo`)
- ช่องทางร่วมทำบุญ / QR Code พร้อมเพย์ (`merit`)
- คำขอบคุณ คำอวยพรมงคล และเบอร์ติดต่อ/LINE ID เจ้าภาพ (`closing`)

## การแชร์ผ่าน LINE (Open Graph)

เมื่อนำเว็บไซต์ขึ้นใช้งานจริง (เช่น Vercel หรือ Netlify) ให้ตั้งค่า Environment Variable:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

เพื่อให้รูปตัวอย่างลิงก์ (`public/images/og-invitation.jpg`) และข้อมูล Open Graph แสดงผลอย่างถูกต้องเมื่อส่งลิงก์ในห้องแชท LINE

## คำสั่งที่ใช้

```bash
npm run dev       # เปิดเซิร์ฟเวอร์พัฒนา (http://localhost:3000)
npm run typecheck # ตรวจสอบ TypeScript
npm run lint      # ตรวจสอบโค้ดด้วย ESLint
npm run build     # สร้างไฟล์สำหรับใช้งานจริง
npm run start     # รันเวอร์ชัน Production
```
