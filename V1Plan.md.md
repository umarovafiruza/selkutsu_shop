# V1 YARATISH REJASI (DEVELOPMENT ROADMAP)

Loyiha noldan, bosqichma-bosqich, har bir qadamni brauzerda tekshirib borish tamoyili asosida quriladi.

---

## 1-Bosqich: Loyiha Skeleti va Dizayn Tizimi (Foundation)
* **Maqsad:** Papka tuzilmasini yaratish va CSS o‘zgaruvchilarni (ranglar, shriftlar) sozlash.
* **Vazifalar:**
  * Papka strukturasini ochish:
    * `index.html`
    * `product.html`
    * `admin.html`
    * `css/style.css`
    * `js/data.js`, `js/app.js`, `js/cart.js`, `js/admin.js`
  * Google Fonts (`Space Grotesk` va `Inter`) ni ulash.
  * `dizayn-context.md` asosida barcha CSS rang tokenlari va asosiy reset stillarini yozish.
* **Natija:** Toza sozlangan loyiha muhiti va tayyor tipografiya.

---

## 2-Bosqich: Hero Vitrina va Navigatsiya (First Impression)
* **Maqsad:** Nike uslubidagi to‘q fonda (Dark Matte) interaktiv bosh ekranni yasash.
* **Vazifalar:**
  * Sticky Header (`LOGO`, `KATALOG`, `SAVAT (0)`).
  * Markaziy Hero seksiyasi: orqa fondagi katta watermark yozuv, o‘rtada krossovka tasviri, sarlavha, narx va CTA tugma.
  * Pastki 3–4 ta prevyu karta va ularni bosganda markazdagi modelni silliq almashtiruvchi JavaScript funksiyasi.
  * Minimal yuguruvchi satr (Marquee ticker).
* **Natija:** Saytga kirganda yuqori taassurot qoldiradigan, ishlaydigan bosh ekran.

---

## 3-Bosqich: Ma’lumotlar Strukturasi va Katalog (Catalog & Filters)
* **Maqsad:** Oyoq kiyimlar ro‘yxatini JS orqali dinamik chiqarish va filtrlash.
* **Vazifalar:**
  * `js/data.js` faylida 6–8 ta street style oyoq kiyim namunasini (rasm, nom, narx, kategoriya, razmerlar massivi) yaratish va `localStorage` bilan sinxronlash.
  * Katalog Grid (3 yoki 4 ustunli) va hover effektlarini (razmerlar chiqishi) yasash.
  * Kategoriya (`Krossovka` / `Keda`) va Razmer (`40–44`) bo‘yicha real vaqtda filtrlaydigan JS mantiqni yozish.
* **Natija:** To‘liq ishlaydigan va filtrlanadigan mahsulotlar katalogi.

---

## 4-Bosqich: Mahsulot Sahifasi (`product.html`)
* **Maqsad:** Har bir oyoq kiyimning ichki sahifasini yaratish.
* **Vazifalar:**
  * URL dan mahsulot ID sini o‘qish (`product.html?id=1`).
  * Rasmlar galereyasi (asosiy rasm va kichik rakurslarni almashtirish).
  * O‘lcham tanlash tugmalari (faqat mavjud razmerlarni tanlash imkoniyati).
  * Tanlangan mahsulot va razmerni savatchaga yuborish.
* **Natija:** Mijoz mahsulotni batafsil ko‘rib, kerakli razmerni savatchaga qo‘sha oladi.

---

## 5-Bosqich: Slide-out Savatcha va Telegram Integratsiyasi (Checkout)
* **Maqsad:** Buyurtma qabul qilish va Telegram adminga xabar yuborish tizimini qurish.
* **Vazifalar:**
  * O‘ng tomondan ochiluvchi Savatcha paneli (Drawer) dizayni va animatsiyasi.
  * Savatchadagi mahsulotlar sonini o‘zgartirish, o‘chirish va umumiy summani hisoblash (`localStorage` da saqlash).
  * Buyurtma formasi (Ism, Telefon, Manzil) validatsiyasi.
  * Telegram Bot API (`sendMessage`) orqali buyurtma tafsilotlarini adminga jo‘natish va buyurtmani `localStorage` dagi buyurtmalar bazasiga yozish.
* **Natija:** To‘liq ishlaydigan buyurtma zanjiri.

---

## 6-Bosqich: Admin Panel (`admin.html`)
* **Maqsad:** Do‘kon egasi uchun mahsulot va buyurtmalarni boshqarish panelini yasash.
* **Vazifalar:**
  * Oddiy parol himoyasi.
  * Yangi mahsulot qo‘shish formasi (qo‘shilgan mahsulot darhol asosiy sayt katalogida ko‘rinishi kerak).
  * Mavjud mahsulotlar razmerini tahrirlash va o‘chirish.
  * Kelib tushgan buyurtmalar jadvali va statusni o‘zgartirish (`Yangi` / `Yetkazildi`).
* **Natija:** Kodga tegmasdan turib do‘konni boshqarish imkoniyati.

---

## 7-Bosqich: Responsivlik va Yakuniy Sayqal (Polish & QA)
* **Maqsad:** Saytni telefon va planshet ekranlariga moslash va xatolarni tekshirish.
* **Vazifalar:**
  * Mobil ekranlarda Hero shriftlari, Katalog ustunlari (2 ustunli grid) va Savatcha panelini moslashtirish.
  * Barcha tugmalar, bo‘sh savatcha holati va xatolik xabarlarini tekshirish.
* **Natija:** Tayyor V1 versiya.