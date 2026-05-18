# DOM Basic Lab

แบบฝึกหัดสำหรับฝึกใช้งาน DOM API เบื้องต้น ครอบคลุมการเลือก Element, การแก้ไข Element และการจัดการ Event

---

## วิธีเริ่มต้น

1. เปิดโฟลเดอร์ของแบบฝึกหัดที่ต้องการทำ
2. เปิดไฟล์ `index.html` ในเบราว์เซอร์
3. เปิดไฟล์ `script.js` แล้วเขียนโค้ดในส่วน `// TODO`
4. กด **F12** เพื่อเปิด DevTools และตรวจสอบผลลัพธ์ใน Console

---

## Module 1 — การเลือก Element (Selecting Elements)

| แบบฝึกหัด | หัวข้อ | API ที่ใช้ |
|---|---|---|
| [01](./01-selecting-elements/01/) | เข้าถึง `<div>` `<ul>` `<li>` ตัวแรกและตัวที่สอง | DOM traversal |
| [02](./01-selecting-elements/02/) | เข้าถึง `<h2>` (4 วิธี) | `querySelector`, `querySelectorAll`, `getElementsByClassName`, `getElementsByTagName` |
| [03](./01-selecting-elements/03/) | เข้าถึง `<li>` ตัวที่ 3 (4 วิธี) | `querySelector`, `querySelectorAll`, `getElementById`, `getElementsByTagName` |
| [04](./01-selecting-elements/04/) | เข้าถึง `<li>` ตัวที่ 2 (5 วิธี) | `querySelector`, `querySelectorAll`, `getElementsByClassName`, `getElementById`, `getElementsByTagName` |

---

## Module 2 — การแก้ไข Element (Manipulating Elements)

| แบบฝึกหัด | หัวข้อ |
|---|---|
| [01](./02-manipulating-elements/01/) | Alert ค่าใน `<li>` ทุกตัว |
| [02](./02-manipulating-elements/02/) | สร้าง `<li>` จาก `prompt()` + เขียนฟังก์ชัน `clear()` |
| [03](./02-manipulating-elements/03/) | เข้าถึง `<li>` ตัวที่ 3 ด้วย 4 วิธี (ทบทวน) |
| [04](./02-manipulating-elements/04/) | เปลี่ยนสี `button` ด้วย `style` property และ class |

---

## Module 3 — การจัดการ Event (Working with Events)

| แบบฝึกหัด | หัวข้อ |
|---|---|
| [01](./03-working-with-events/01/) | Form submit handler (3 วิธี: HTML-attribute, DOM property, addEventListener) + ลบ handler |
| [02](./03-working-with-events/02/) | ยกเลิกการส่ง form ด้วย `preventDefault()` |
| [03](./03-working-with-events/03/) | ยืนยันก่อน redirect จาก `<a>` tag |
| [04](./03-working-with-events/04/) | `click` และ `input` events บน `<input>` |
| [05](./03-working-with-events/05/) | ปุ่มซ่อนตัวเองเมื่อถูกคลิก |
| [06](./03-working-with-events/06/) | ปุ่มซ่อน `<h1>` เมื่อถูกคลิก |
| [07](./03-working-with-events/07/) | Toggle ซ่อน/แสดงข้อความ + เปลี่ยน label ปุ่ม |
| [08](./03-working-with-events/08/) | ตรวจสอบความถูกต้องของเบอร์โทรศัพท์ |
| [09](./03-working-with-events/09/) | Dropdown จังหวัด → อำเภอ (Cascading select) |
| [10](./03-working-with-events/10/) | Counter พร้อมปุ่ม +, - และ Reset |

---

## โครงสร้างไฟล์

```
dom-basic-lab/
├── README.md
├── 01-selecting-elements/
│   ├── 01/  (index.html, script.js)
│   ├── 02/  (index.html, script.js)
│   ├── 03/  (index.html, script.js)
│   └── 04/  (index.html, script.js)
├── 02-manipulating-elements/
│   ├── 01/  (index.html, script.js)
│   ├── 02/  (index.html, script.js)
│   ├── 03/  (index.html, script.js)
│   └── 04/  (index.html, script.js, style.css)
└── 03-working-with-events/
    ├── 01/  (index.html, script.js)
    ├── 02/  (index.html, script.js)
    ├── 03/  (index.html, script.js)
    ├── 04/  (index.html, script.js)
    ├── 05/  (index.html, script.js)
    ├── 06/  (index.html, script.js)
    ├── 07/  (index.html, script.js)
    ├── 08/  (index.html, script.js, style.css)
    ├── 09/  (index.html, script.js, style.css)
    └── 10/  (index.html, script.js, style.css)
```
