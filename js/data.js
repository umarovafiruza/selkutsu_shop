/**
 * DATA & STORAGE MANAGEMENT (SEED DATA & LOCALSTORAGE)
 * Streetwear Footwear E-Commerce
 */

// Boshlang'ich haqiqiy mahsulotlar (Real Footwear Catalog)
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "ASICS GEL-1130 BLACK / PURE SILVER",
    category: "krossovka",
    price: 1650000,
    watermark: "GEL-1130",
    description: "2008-yilgi yugurish merosidan ilhomlangan zamonaviy street-style krossovka. Nafas oluvchi qora mesh, kumushrang sintetik qoplamalar va tovon qismidagi GEL amortizatsiyasi kun bo'yi maksimal qulaylik beradi.",
    specs: {
      material: "Nafas oluvchi Mesh & Metallik Sintetika",
      sole: "GEL™ Texnologiyasi & TRUSSTIC™",
      season: "Bahor / Yoz / Kuz"
    },
    images: [
      "assets/hero-sneaker.png",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 43, 44],
    isFeaturedHero: true,
    tag: "BESTSELLER"
  },
  {
    id: 2,
    name: "NIKE AIR JORDAN 1 RETRO HIGH OG",
    category: "krossovka",
    price: 2450000,
    watermark: "JORDAN 1",
    description: "Afsonaviy Bred/Chicago ranglar uyg'unligidagi baland siluetli klassik krossovka. Tabiiy charm ustki qism va Nike Air yostiqchali taglik.",
    specs: {
      material: "100% Tabiiy Charm",
      sole: "Air-Sole Amortizatsiya & Kauchuk",
      season: "Barcha fasllar"
    },
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [41, 42, 43, 44],
    isFeaturedHero: true,
    tag: "NEW DROP"
  },
  {
    id: 3,
    name: "NEW BALANCE 9060 TRIPLE BLACK",
    category: "krossovka",
    price: 2150000,
    watermark: "NB 9060",
    description: "99X seriyasining futuristik talqini. To'lqinsimon massiv taglik, ABZORB va SBS qo'sh amortizatsiyasi hamda premium zamsh detallar.",
    specs: {
      material: "Premium Zamsh & Mesh",
      sole: "ABZORB & SBS Chunky Taglik",
      season: "Bahor / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 43],
    isFeaturedHero: true,
    tag: "TRENDING"
  },
  {
    id: 4,
    name: "VANS OLD SKOOL CLASSIC",
    category: "keda",
    price: 980000,
    watermark: "VANS",
    description: "O'zgarmas yon chiziqli (Jazz Stripe) skeyt klassikasi. Mustahkam zamsh va og'ir kanvas matosi hamda waffle naqshli vulkanizatsiyalangan taglik.",
    specs: {
      material: "Zamsh & Og'ir Kanvas Paxta",
      sole: "Waffle Kauchuk Vulkanizatsiya",
      season: "Bahor / Yoz / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 43, 44],
    isFeaturedHero: true,
    tag: "ESSENTIAL"
  },
  {
    id: 5,
    name: "NIKE AIR FORCE 1 '07 WHITE",
    category: "keda",
    price: 1550000,
    watermark: "AF1",
    description: "1982-yildan beri urfdan tushmaydigan toza oq rangli klassik keda. Qattiq tikilgan charm ustki qism va yashirin Air amortizatsiyasi.",
    specs: {
      material: "Premium Silliq Charm",
      sole: "Nike Air & Qattiq Kauchuk",
      season: "Barcha fasllar"
    },
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 43, 44],
    isFeaturedHero: false,
    tag: "CLASSIC"
  },
  {
    id: 6,
    name: "ADIDAS SAMBA OG CORE BLACK",
    category: "keda",
    price: 1480000,
    watermark: "SAMBA",
    description: "Minimalist shahar uslubining timsoli. Yumshoq charm, tumshuq qismidagi T-shaklli zamsh qoplama va tabiiy gum kauchuk taglik.",
    specs: {
      material: "Tabiiy Charm & Zamsh",
      sole: "Tabiiy Gum Kauchuk",
      season: "Bahor / Yoz / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [41, 42, 43, 44],
    isFeaturedHero: false,
    tag: "STREET"
  },
  {
    id: 7,
    name: "NEW BALANCE 530 SILVER",
    category: "krossovka",
    price: 1690000,
    watermark: "NB 530",
    description: "2000-yillar yugurish estetikasi va kundalik qulaylik uyg'unligi. Yengil to'rli material va ABZORB taglik texnologiyasi.",
    specs: {
      material: "Mesh & Metallik Sintetik Charm",
      sole: "ABZORB Ko'pikli Taglik",
      season: "Yoz / Bahor"
    },
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 43, 44],
    isFeaturedHero: false,
    tag: "RETRO"
  },
  {
    id: 8,
    name: "NIKE DUNK LOW RETRO PANDA",
    category: "krossovka",
    price: 1790000,
    watermark: "DUNK",
    description: "Oq va qora kontrastli eng mashhur street-style siluet. Yumshoq yoqa qismi va kundalik kiyish uchun chidamli charm qoplama.",
    specs: {
      material: "Matte Tabiiy Charm",
      sole: "Ikki rangli Kauchuk",
      season: "Bahor / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 42, 43, 44],
    isFeaturedHero: false,
    tag: "POPULAR"
  },
  {
    id: 9,
    name: "CONVERSE CHUCK 70 HI BLACK",
    category: "keda",
    price: 1120000,
    watermark: "CHUCK 70",
    description: "1970-yillar arxiv modelining yaxshilangan versiyasi. Qalin 12oz organik paxta, OrthoLite yumshoq ichki patak va laklangan taglik.",
    specs: {
      material: "12oz Organik Kanvas",
      sole: "OrthoLite & Vulkanizatsiyalangan Kauchuk",
      season: "Bahor / Yoz / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 44],
    isFeaturedHero: false,
    tag: "ICONIC"
  },
  {
    id: 10,
    name: "SALOMON XT-6 GTX BLACK",
    category: "krossovka",
    price: 2650000,
    watermark: "XT-6",
    description: "Gorpcore va techwear uslubining yetakchisi. Suv o'tkazmaydigan GORE-TEX membrana, Quicklace tez bog'lash tizimi va Contagrip taglik.",
    specs: {
      material: "GORE-TEX Membrana & TPU",
      sole: "Mud Contagrip® & Agile Chassis",
      season: "Kuz / Qish / Bahor"
    },
    images: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [41, 42, 43],
    isFeaturedHero: false,
    tag: "GORPCORE"
  },
  {
    id: 11,
    name: "ADIDAS CAMPUS 00S CARBON",
    category: "keda",
    price: 1420000,
    watermark: "CAMPUS",
    description: "2000-yillar skeyt madaniyatidan ilhomlangan keng tilchali va qalin bog'ichli zamsh keda. Qora-kulrang matte palitra.",
    specs: {
      material: "Qalin Tabiiy Zamsh",
      sole: "Kauchuk Cupsole",
      season: "Bahor / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 43],
    isFeaturedHero: false,
    tag: "SKATE"
  },
  {
    id: 12,
    name: "NIKE AIR MAX 97 SILVER BULLET",
    category: "krossovka",
    price: 2280000,
    watermark: "AIR MAX",
    description: "Tezyurar poyezdlar dizaynidan ilhomlangan to'liq uzunlikdagi Max Air havo yostiqchali va nur qaytaruvchi 3M chiziqli krossovka.",
    specs: {
      material: "3M Reflektor & Mesh",
      sole: "Full-Length Max Air",
      season: "Barcha fasllar"
    },
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [41, 42, 43, 44],
    isFeaturedHero: false,
    tag: "LIMITED"
  }
];

// LocalStorage kalitlari
const STORAGE_KEYS = {
  PRODUCTS: "streetwear_products_v2",
  CART: "streetwear_cart_v1",
  ORDERS: "streetwear_orders_v1",
  ADMIN_AUTH: "streetwear_admin_auth_v1",
  TELEGRAM_CONFIG: "streetwear_telegram_config_v1"
};

// Standart Telegram Bot konfiguratsiyasi (Admin panelda tahrirlash mumkin)
const DEFAULT_TELEGRAM_CONFIG = {
  botToken: "8698220362:AAE3500R5kFFoQDMgzKeKETDKjYVdMeaIKA",
  chatId: "6394804477",
  botUsername: "SelKutsuBot"
};

// Ma'lumotlarni boshqarish obyekti
const DataStore = {
  // Mahsulotlarni olish
  getProducts() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Mahsulotlarni o'qishda xatolik:", e);
    }
    // Agar xotirada bo'lmasa, dastlabki ma'lumotlarni saqlaymiz
    this.saveProducts(INITIAL_PRODUCTS);
    return INITIAL_PRODUCTS;
  },

  // Mahsulotlarni saqlash
  saveProducts(products) {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error("Mahsulotlarni yozishda xatolik:", e);
    }
  },

  // ID bo'yicha mahsulot topish
  getProductById(id) {
    const products = this.getProducts();
    return products.find(p => p.id === Number(id)) || null;
  },

  // Yangi mahsulot qo'shish
  addProduct(productData) {
    const products = this.getProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = {
      id: newId,
      ...productData,
      sizes: [40, 41, 42, 43, 44],
      availableSizes: productData.availableSizes || [40, 41, 42, 43, 44]
    };
    products.unshift(newProduct);
    this.saveProducts(products);
    return newProduct;
  },

  // Mahsulotni yangilash
  updateProduct(id, updatedFields) {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === Number(id));
    if (index !== -1) {
      products[index] = { ...products[index], ...updatedFields };
      this.saveProducts(products);
      return products[index];
    }
    return null;
  },

  // Mahsulotni o'chirish
  deleteProduct(id) {
    let products = this.getProducts();
    products = products.filter(p => p.id !== Number(id));
    this.saveProducts(products);
    return true;
  },

  // Buyurtmalarni olish
  getOrders() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Buyurtmalarni o'qishda xatolik:", e);
      return [];
    }
  },

  // Yangi buyurtma qo'shish
  addOrder(orderData) {
    const orders = this.getOrders();
    const newOrder = {
      id: "ORD-" + Date.now().toString().slice(-6),
      createdAt: new Date().toISOString(),
      status: "Yangi", // 'Yangi', 'Tasdiqlandi', 'Yetkazildi'
      ...orderData
    };
    orders.unshift(newOrder);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    return newOrder;
  },

  // Buyurtma statusini o'zgartirish
  updateOrderStatus(orderId, status) {
    const orders = this.getOrders();
    const index = orders.findIndex(o => o.id === orderId);
    if (index !== -1) {
      orders[index].status = status;
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      return orders[index];
    }
    return null;
  },

  // Telegram sozlamalarini olish
  getTelegramConfig() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.TELEGRAM_CONFIG);
      return stored ? JSON.parse(stored) : DEFAULT_TELEGRAM_CONFIG;
    } catch (e) {
      return DEFAULT_TELEGRAM_CONFIG;
    }
  },

  // Telegram sozlamalarini saqlash
  saveTelegramConfig(config) {
    localStorage.setItem(STORAGE_KEYS.TELEGRAM_CONFIG, JSON.stringify(config));
  },

  // Valyutani formatlash (masalan: 1 450 000 SO'M)
  formatPrice(price) {
    return new Intl.NumberFormat('uz-UZ').format(price) + " SO'M";
  }
};

// Global doirada mavjud qilish
window.DataStore = DataStore;
