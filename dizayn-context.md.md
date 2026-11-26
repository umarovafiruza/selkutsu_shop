# DIZAYN KONTEKSTI (DESIGN SYSTEM & UI/UX GUIDELINES)

## 1. Umumiy Falsafa: "Silent Luxury Streetwear"
* **Yo‘nalish:** Minimalist, yuqori kontrastli, zamonaviy Street Style estetika.
* **Asosiy tamoyil:** Ekran bo‘shliq (whitespace) bilan nafas olishi kerak. Hech qanday ortiqcha bezak, rang-barang stikerlar, murakkab soyalar yoki standart kutubxona ikonkalari (FontAwesome, Material Icons va h.k.) ishlatilmaydi.
* **Kontrast dinamikasi:** Bosh vitrina (Hero) — to‘q, chuqur va dramatik (Dark Matte); Katalog va xarid hududi — toza, yorug‘ va xotirjam (Clean Light Minimal).

---

## 2. Ranglar Palitrasi (Color Tokens)

### Hero (Vitrina) — Dark Mode
* `--bg-hero`: `#0E0E10` (Matte Obsidian / To‘q grafit)
* `--bg-hero-card`: `#18181B` (Vitrina prevyu kartalari foni)
* `--text-hero-primary`: `#FFFFFF` (Asosiy sarlavha va narxlar)
* `--text-hero-muted`: `rgba(255, 255, 255, 0.06)` (Orqa fondagi gigant watermark matn)
* `--accent-hero`: `#FFFFFF` (Asosiy CTA tugma foni, matni `#0E0E10`)

### Katalog va Interfeys — Light Minimal
* `--bg-main`: `#FFFFFF` (Asosiy sahifa foni)
* `--bg-card`: `#F4F4F6` (Mahsulot kartasi foni — yumshoq kulrang)
* `--text-primary`: `#111111` (Asosiy matnlar)
* `--text-secondary`: `#71717A` (Qo‘shimcha ma’lumotlar, sub-label)
* `--border-subtle`: `#E4E4E7` (1px yupqa ajratuvchi chiziqlar)
* `--status-danger`: `#DC2626` (O‘lcham tugagan yoki o‘chirish amali)

---

## 3. Tipografiya (Typography)
Shriftlar Google Fonts orqali ulanadi:
* **Display / Sarlavhalar:** `'Space Grotesk'` yoki `'Syne'` (Weight: 700, Letter-spacing: `-0.03em`, Uppercase).
  * *Hero katta sarlavha:* `clamp(3rem, 7vw, 6.5rem)`
  * *Orqa fon Watermark:* `clamp(6rem, 16vw, 15rem)`
* **UI / Asosiy matn va Narxlar:** `'Inter'` (Weight: 400, 500, 600).
  * *Narxlar:* `tabular-nums` xususiyati yoqilgan holda (raqamlar bir tekis turishi uchun).

---

## 4. Navigatsiya va Ikonkalar Qoidasi
* **Zero-Icon Policy:** Tayyor ikonka shriftlari yoki SVG to‘plamlari ishlatilmaydi. Barcha tugmalar toza tipografiya bilan yoziladi:
  * Savatcha: `SAVAT (0)`
  * Filtrlar: `BARCHASI`, `KROSSOVKA`, `KEDA`
  * Yopish tugmasi: `YOPISH [×]` yoki oddiy `×`
* **Sticky Header:** Yuqori menyu skroll qilinganda silliq moslashadi (Hero ustida shaffof/oq matn, Katalog ustida oq fon/qora matn).

---

## 5. Komponentlar va Mikro-animatsiyalar
* **Hero Vitrina:**
  * Markazda fonsiz (PNG) oyoq kiyim tasviri, ostida yumshoq radial soya (`filter: drop-shadow(...)`).
  * Pastda 3–4 ta top modelning kichik prevyu kartalari. Bosilganda markazdagi rasm, nom, narx va orqa fondagi watermark matn silliq (`cubic-bezier(0.16, 1, 0.3, 1)`) almashadi.
* **Mahsulot Kartasi (Product Card):**
  * Kvadrat yoki `4:5` nisbatdagi `#F4F4F6` konteyner.
  * *Hover effekti:* Rasm `scale(1.06)` ga kattalashadi, kartaning pastki qismidan mavjud razmerlar qatori (`40  41  42  43`) silliq ko‘tarilib chiqadi.
  * Karta ostida faqat 2 ta element: chapda **Model nomi**, o‘ngda **Narxi**.
* **Slide-out Savatcha (Drawer):**
  * Ekranning o‘ng chetidan `420px` kenglikda chiqadigan panel. Orqa fon xiralashadi (`backdrop-filter: blur(6px)`).