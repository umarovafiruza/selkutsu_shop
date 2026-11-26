/**
 * CART & CHECKOUT DRAWER MANAGEMENT
 * Handles Slide-out Cart, LocalStorage persistence, and Telegram Bot notification
 */

const Cart = {
  items: [],
  initialized: false,

  // Dastlabki ishga tushirish
  init() {
    if (this.initialized) return;
    this.initialized = true;
    this.loadCart();
    this.bindEvents();
    this.render();
  },

  // LocalStorage dan yuklash
  loadCart() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CART);
      this.items = stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Savatchani o'qishda xatolik:", e);
      this.items = [];
    }
  },

  // LocalStorage ga saqlash
  saveCart() {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(this.items));
    } catch (e) {
      console.error("Savatchani saqlashda xatolik:", e);
    }
  },

  // Savatchaga mahsulot qo'shish
  addItem(product, size) {
    if (!size) {
      this.showToast("Iltimos, avval o'lchamni (razmer) tanlang!");
      return false;
    }

    const existingIndex = this.items.findIndex(
      item => item.id === product.id && item.size === Number(size)
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += 1;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        size: Number(size),
        image: product.images && product.images[0] ? product.images[0] : "",
        quantity: 1
      });
    }

    this.saveCart();
    this.render();
    this.openDrawer();
    this.showToast(`${product.name} [${size}] savatchaga qo'shildi!`);
    return true;
  },

  // Mahsulot sonini oshirish/kamaytirish
  updateQuantity(index, delta) {
    if (this.items[index]) {
      this.items[index].quantity += delta;
      if (this.items[index].quantity <= 0) {
        this.items.splice(index, 1);
      }
      this.saveCart();
      this.render();
    }
  },

  // Mahsulotni savatdan o'chirish
  removeItem(index) {
    if (this.items[index]) {
      this.items.splice(index, 1);
      this.saveCart();
      this.render();
    }
  },

  // Savatchani tozalash
  clearCart() {
    this.items = [];
    this.saveCart();
    this.render();
  },

  // Umumiy hisob
  getTotalCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getTotalPrice() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  // Savatcha panelini ochish
  openDrawer() {
    const backdrop = document.getElementById("cartDrawerBackdrop");
    if (backdrop) {
      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  },

  // Savatcha panelini yopish
  closeDrawer() {
    const backdrop = document.getElementById("cartDrawerBackdrop");
    if (backdrop) {
      backdrop.classList.remove("open");
      document.body.style.overflow = "";
    }
  },

  // Voqealarni tinglash
  bindEvents() {
    // Savat tugmasi bosilganda ochish
    document.querySelectorAll(".cart-toggle-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        this.openDrawer();
      });
    });

    // Drawer yopish tugmasi
    const closeBtn = document.getElementById("cartCloseBtn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.closeDrawer());
    }

    // Fonni bosganda yopish
    const backdrop = document.getElementById("cartDrawerBackdrop");
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          this.closeDrawer();
        }
      });
    }

    // ESC tugmasi bilan yopish
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeDrawer();
      }
    });

    // Buyurtma formasi
    const orderForm = document.getElementById("checkoutOrderForm");
    if (orderForm) {
      orderForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleCheckoutSubmit(orderForm);
      });
    }
  },

  // Buyurtmani yuborish logikasi
  async handleCheckoutSubmit(form) {
    if (this.items.length === 0) {
      this.showToast("Savatchangiz bo'sh!");
      return;
    }

    const name = form.customerName.value.trim();
    const phone = form.customerPhone.value.trim();
    const address = form.customerAddress.value.trim();
    const username = form.customerTelegram ? form.customerTelegram.value.trim() : "";

    if (!name || !phone || !address) {
      this.showToast("Iltimos, barcha majburiy maydonlarni to'ldiring!");
      return;
    }

    const submitBtn = form.querySelector(".btn-checkout");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "YUBORILMOQDA...";
    }

    // Yangi buyurtma obyekti
    const orderData = {
      customer: {
        name,
        phone,
        address,
        username
      },
      items: [...this.items],
      totalAmount: this.getTotalPrice(),
      totalQuantity: this.getTotalCount()
    };

    // 1. LocalStorage ga saqlaymiz
    const savedOrder = DataStore.addOrder(orderData);

    // 2. Telegram Bot ga xabar jo'natishga urinamiz
    await this.sendToTelegram(savedOrder);

    // 3. Savatni tozalaymiz
    this.clearCart();
    form.reset();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "BUYURTMA BERISH";
    }

    this.closeDrawer();
    this.showToast(`Rahmat! Buyurtmangiz qabul qilindi (#${savedOrder.id})`);
  },

  // Telegram Bot API orqali jo'natish
  async sendToTelegram(order) {
    const config = DataStore.getTelegramConfig();
    if (!config.botToken || !config.chatId) {
      console.log("Telegram bot ma'lumotlari kiritilmagan. Buyurtma faqat LocalStorage ga yozildi.");
      return;
    }

    const escapeHtml = (str) => {
      if (!str) return "";
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    };

    const itemsText = order.items.map(item => 
      `• <b>${escapeHtml(item.name)}</b> (Razmer: ${item.size}) — ${item.quantity} dona × ${DataStore.formatPrice(item.price)}`
    ).join("\n");

    const message = 
`⚡️ <b>SELKUTSU • YANGI BUYURTMA #${order.id}</b>
-----------------------------
👤 <b>Mijoz:</b> ${escapeHtml(order.customer.name)}
📞 <b>Telefon:</b> ${escapeHtml(order.customer.phone)}
📍 <b>Manzil:</b> ${escapeHtml(order.customer.address)}
${order.customer.username ? `💬 <b>Telegram:</b> @${escapeHtml(order.customer.username.replace('@', ''))}\n` : ''}
📦 <b>Buyurtma tarkibi:</b>
${itemsText}

💰 <b>Jami summa:</b> <b>${DataStore.formatPrice(order.totalAmount)}</b>
🕒 <b>Vaqt:</b> ${new Date(order.createdAt).toLocaleString('uz-UZ')}`;

    try {
      const url = `https://api.telegram.org/bot${config.botToken}/sendMessage`;
      await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: config.chatId,
          text: message,
          parse_mode: "HTML"
        })
      });
    } catch (err) {
      console.warn("Telegram botga yuborishda xatolik:", err);
    }
  },

  // Savatcha interfeysini render qilish
  render() {
    // 1. Headerdagi sonni yangilash
    const totalCount = this.getTotalCount();
    document.querySelectorAll(".cart-counter").forEach(el => {
      el.textContent = `(${totalCount})`;
    });

    // 2. Drawer ichidagi konteynerlar
    const itemsContainer = document.getElementById("cartDrawerItems");
    const emptyView = document.getElementById("cartEmptyView");
    const checkoutSection = document.getElementById("cartCheckoutSection");
    const subtotalEl = document.getElementById("cartSubtotalAmount");

    if (!itemsContainer) return;

    if (this.items.length === 0) {
      if (emptyView) emptyView.style.display = "flex";
      if (checkoutSection) checkoutSection.style.display = "none";
      itemsContainer.innerHTML = "";
      if (subtotalEl) subtotalEl.textContent = "0 SO'M";
      return;
    }

    if (emptyView) emptyView.style.display = "none";
    if (checkoutSection) checkoutSection.style.display = "block";

    // Mahsulotlar ro'yxatini chiqarish
    itemsContainer.innerHTML = this.items.map((item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-thumb">
        <div class="cart-item-details">
          <div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-size">RAZMER: <strong>${item.size}</strong></div>
          </div>
          <div class="cart-item-bottom">
            <span class="cart-item-price tabular-nums">${DataStore.formatPrice(item.price)}</span>
            <div style="display:flex; align-items:center;">
              <div class="cart-qty-ctrl">
                <button type="button" class="qty-btn" onclick="Cart.updateQuantity(${index}, -1)">−</button>
                <span class="qty-num">${item.quantity}</span>
                <button type="button" class="qty-btn" onclick="Cart.updateQuantity(${index}, 1)">+</button>
              </div>
              <button type="button" class="cart-item-remove" onclick="Cart.removeItem(${index})">O'CHIRISH [×]</button>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    if (subtotalEl) {
      subtotalEl.textContent = DataStore.formatPrice(this.getTotalPrice());
    }
  },

  // Toast bildirishnoma ko'rsatish
  showToast(message) {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
};

window.Cart = Cart;
