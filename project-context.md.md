# LOYIHA KONTEKSTI (PROJECT CONTEXT & ARCHITECTURE)

## 1. Loyiha Haqida Umumiy Ma’lumot
* **Nomi:** Streetwear Footwear E-Commerce (Erkaklar Street Style oyoq kiyimlari onlayn do‘koni)
* **Maqsad:** Faqat erkaklar street style oyoq kiyimlarini (krossovka, keda, retro/chunky sneakers) sotishga mo‘ljallangan, tez ishlaydigan, minimalist va yuqori konversiyali veb-sayt.
* **Foydalanuvchi darajasi:** O‘rganuvchi dasturchi uchun tushunarli, toza va ortiqcha kutubxonalarsiz (Zero-dependency) arxitektura.

---

## 2. Texnik Stek (Tech Stack)
* **Frontend:** Vanilla HTML5, CSS3 (Custom Properties, Flexbox, Grid), Vanilla JavaScript (ES6+).
* **Ma’lumotlar bazasi (V1):** Brauzer `localStorage` (mahsulotlar katalogi, savatcha holati va buyurtmalar tarixi uchun) + boshlang‘ich `products.js` (seed data).
* **Integratsiya:** Telegram Bot API (`fetch` POST so‘rovi orqali buyurtmalarni to‘g‘ridan-to‘g‘ri Telegram adminga yuborish).
* **To‘lov tizimi:** Mavjud emas (buyurtma qoldiriladi, menejer bog‘lanadi).

---

## 3. Sahifalar va Funksional Tuzilma (4 Asosiy Modul)

### A. Asosiy Sahifa (`index.html`)
1. **Header:** Brend logotipi (matn ko‘rinishida), Katalog havolasi, `SAVAT (n)` tugmasi.
2. **Hero Vitrina:** Eng sara 3–4 ta drop modelni interaktiv almashtirib ko‘rish va tezkor xaridga o‘tish.
3. **Marquee Ticker:** Minimal harakatlanuvchi axborot chizig‘i (masalan: `YANGI KOLLEKSIYA • O‘ZBEKISTON BO‘YLAB YETKAZIB BERISH • ORIGINAL SIFAT`).
4. **Katalog va Filtr:**
   * Kategoriya filtri: `Barchasi`, `Krossovkalar`, `Kedalar`.
   * O‘lcham (Razmer) filtri: `40`, `41`, `42`, `43`, `44`.
   * Saralash: `Yangi`, `Arzonroq`, `Qimmatroq`.
5. **Footer:** Brend haqida 1 qator, Telegram/Instagram havolalari, telefon raqam va Admin panelga kirish uchun yashirin havola.

### B. Mahsulot Sahifasi (`product.html` yoki URL parametri `?id=...`)
* Oyoq kiyimning bir nechta rakursdagi rasmlari galereyasi.
* Model nomi, narxi, qisqa tavsifi (materiali, taglik turi).
* Interaktiv razmer tanlash tugmalari (mavjud bo‘lmagan razmerlar `disabled` holatda).
* `SAVATCHAGA QO‘SHISH` tugmasi.

### C. Savatcha va Buyurtma Berish (Slide-out Drawer — barcha sahifalarda mavjud)
* Tanlangan oyoq kiyimlar ro‘yxati (rasmi, nomi, tanlangan razmeri, soni, o‘chirish tugmasi).
* Umumiy summa hisob-kitobi.
* **Buyurtma formasi:**
  1. `Ism` (majburiy)
  2. `Telefon raqam` (`+998` formatida, majburiy)
  3. `Manzil / Hudud` (majburiy)
  4. `Telegram username` (ixtiyoriy)
* **Yuborish mantig‘i:** Tugma bosilganda ma’lumot bir vaqtning o‘zida `localStorage` dagi buyurtmalar ro‘yxatiga saqlanadi va Telegram Bot API orqali adminga xabar sifatida jo‘natiladi.

### D. Admin Panel (`admin.html`)
* Oddiy parol bilan himoyalangan kirish oynasi.
* **Mahsulotlar boshqaruvi (CRUD):**
  * Yangi oyoq kiyim qo‘shish (Nomi, kategoriya, narx, rasm manzili, mavjud razmerlar).
  * Mavjud oyoq kiyimning razmerlarini yoqish/o‘chirish yoki mahsulotni o‘chirish.
* **Buyurtmalar ro‘yxati:** Mijozlar qoldirgan buyurtmalarni ko‘rish va statusini o‘zgartirish (`Yangi` -> `Tasdiqlandi` -> `Yetkazildi`).