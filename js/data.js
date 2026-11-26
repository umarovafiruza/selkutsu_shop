/**
 * DATA & STORAGE MANAGEMENT (SEED DATA & LOCALSTORAGE)
 * Streetwear Footwear E-Commerce
 */

// Boshlang'ich mahsulotlar (Seed Data)
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: "AIR TRAINER RETRO '94",
    category: "krossovka",
    price: 1450000,
    watermark: "RETRO",
    description: "Tabiiy charm va nafas oluvchi to'rli materialdan tayyorlangan klassik ko'cha krossovkasi. Amortizatsiyali taglik va maksimal qulaylik.",
    specs: {
      material: "Premium Charm & Mesh",
      sole: "Ko'pikli EVA & Rezina",
      season: "Barcha fasllar"
    },
    images: [
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 43, 44],
    isFeaturedHero: true,
    tag: "BESTSELLER"
  },
  {
    id: 2,
    name: "SHADOW CHUNKY RUNNER V2",
    category: "krossovka",
    price: 1680000,
    watermark: "SHADOW",
    description: "Katta va massiv street-style taglikka ega bo'lgan chunky krossovka. Har kungi dinamik harakatlar va zamonaviy obrazlar uchun.",
    specs: {
      material: "Matte Sintetika & Nubuk",
      sole: "Oversized Chunky Taglik",
      season: "Bahor / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [41, 42, 43],
    isFeaturedHero: true,
    tag: "NEW DROP"
  },
  {
    id: 3,
    name: "RAW CANVAS SKATE LOW",
    category: "keda",
    price: 890000,
    watermark: "CANVAS",
    description: "Mustahkam paxta matosidan tikilgan yengil keda. Vulkanizatsiyalangan elastik taglik va o'zgarmas minimalist siluet.",
    specs: {
      material: "Og'ir Canvas Paxta",
      sole: "Vulkanizatsiyalangan kauchuk",
      season: "Yoz / Bahor"
    },
    images: [
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 43, 44],
    isFeaturedHero: true,
    tag: "ESSENTIAL"
  },
  {
    id: 4,
    name: "OBSIDIAN HIGH TOP V1",
    category: "krossovka",
    price: 1850000,
    watermark: "OBSIDIAN",
    description: "To'q qora mat rangdagi baland krossovka. To'piqni qattiq ushlaydigan fiksator va premium charm qoplamasi.",
    specs: {
      material: "Matte Charm & Qattiq Kauchuk",
      sole: "High-Grip Kauchuk",
      season: "Kuz / Qish"
    },
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 42, 43, 44],
    isFeaturedHero: true,
    tag: "LIMITED"
  },
  {
    id: 5,
    name: "RETRO RUNNER '87 GREY",
    category: "krossovka",
    price: 1320000,
    watermark: "RUNNER",
    description: "80-yillar retro yugurish poyabzali uslubida qayta yaratilgan shahar krossovkasi. Har kuni kiyish uchun qulay va yengil.",
    specs: {
      material: "Zamshe & To'rli Matolar",
      sole: "Ikki qavatli EVA",
      season: "Bahor / Yoz / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 43, 44],
    isFeaturedHero: false,
    tag: "STREET"
  },
  {
    id: 6,
    name: "MONOCHROME SUEDE KEDA",
    category: "keda",
    price: 980000,
    watermark: "SUEDE",
    description: "Tabiiy zamshdan ishlangan bir tekis qora rangdagi keda. Oq chiziqlar va minimalist toza tikuvlar.",
    specs: {
      material: "Tabiiy Zamsh",
      sole: "Kauchuk Vulkanizatsiya",
      season: "Bahor / Kuz"
    },
    images: [
      "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [41, 42, 44],
    isFeaturedHero: false,
    tag: "CLEAN"
  },
  {
    id: 7,
    name: "CYBER TECH TRAINER",
    category: "krossovka",
    price: 1750000,
    watermark: "CYBER",
    description: "Futuristik arxitektura va elastik bog'ich tizimiga ega shahar krossovkasi. Harakat erkinligi uchun maxsus geometriya.",
    specs: {
      material: "Texnik Sintetika & TPU",
      sole: "Segmentli Kauchuk",
      season: "Barcha fasllar"
    },
    images: [
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 41, 42, 43],
    isFeaturedHero: false,
    tag: "TECHWEAR"
  },
  {
    id: 8,
    name: "OFF-WHITE STREET SLIP-ON",
    category: "keda",
    price: 850000,
    watermark: "SLIPON",
    description: "Bog'ichsiz, qulay elastik yon qo'shimchalarga ega yengil keda. Streetwear uslubidagi erkin va kundalik tanlov.",
    specs: {
      material: "Mustahkam Brezent & To'qima",
      sole: "Moslashuvchan Kauchuk",
      season: "Yoz / Bahor"
    },
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80"
    ],
    sizes: [40, 41, 42, 43, 44],
    availableSizes: [40, 42, 43, 44],
    isFeaturedHero: false,
    tag: "COMFORT"
  }
];

// LocalStorage kalitlari
const STORAGE_KEYS = {
  PRODUCTS: "streetwear_products_v1",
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
