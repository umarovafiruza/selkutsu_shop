/**
 * ADMIN PANEL LOGIC (CRUD, ORDERS & TELEGRAM CONFIG)
 */

const Admin = {
  activeTab: "products", // 'products', 'orders', 'settings'
  authKey: "admin_logged_in_v1",

  init() {
    this.checkAuth();
    this.bindEvents();
    this.renderActiveTab();
  },

  // Kirishni tekshirish
  checkAuth() {
    const isLoggedIn = sessionStorage.getItem(this.authKey);
    const authModal = document.getElementById("adminAuthModal");
    const mainContent = document.getElementById("adminMainContent");

    if (!isLoggedIn) {
      if (authModal) authModal.style.display = "flex";
      if (mainContent) mainContent.style.display = "none";
    } else {
      if (authModal) authModal.style.display = "none";
      if (mainContent) mainContent.style.display = "block";
    }
  },

  // Parol tekshirish
  login(password) {
    // Admin paroli: selkutsu
    if (password && password.trim() === "selkutsu") {
      sessionStorage.setItem(this.authKey, "true");
      this.checkAuth();
      this.renderActiveTab();
      Cart.showToast("Admin panelga muvaffaqiyatli kirdingiz!");
    } else {
      alert("Parol noto'g'ri!");
    }
  },

  // Chiqish
  logout() {
    sessionStorage.removeItem(this.authKey);
    window.location.reload();
  },

  // Voqealar
  bindEvents() {
    // Auth form
    const authForm = document.getElementById("adminAuthForm");
    if (authForm) {
      authForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const pwd = authForm.adminPassword.value;
        this.login(pwd);
      });
    }

    // Tabs
    document.querySelectorAll(".admin-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.activeTab = btn.getAttribute("data-tab");
        this.renderActiveTab();
      });
    });

    // Mahsulot qo'shish formasi
    const addProductForm = document.getElementById("addProductForm");
    if (addProductForm) {
      addProductForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleAddProduct(addProductForm);
      });
    }

    // Telegram sozlamalari formasi
    const telegramForm = document.getElementById("telegramConfigForm");
    if (telegramForm) {
      telegramForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleSaveTelegramConfig(telegramForm);
      });
    }
  },

  // Aktiv tabni render qilish
  renderActiveTab() {
    const productsView = document.getElementById("adminProductsView");
    const ordersView = document.getElementById("adminOrdersView");
    const settingsView = document.getElementById("adminSettingsView");

    if (productsView) productsView.style.display = this.activeTab === "products" ? "block" : "none";
    if (ordersView) ordersView.style.display = this.activeTab === "orders" ? "block" : "none";
    if (settingsView) settingsView.style.display = this.activeTab === "settings" ? "block" : "none";

    if (this.activeTab === "products") this.renderProductsList();
    if (this.activeTab === "orders") this.renderOrdersList();
    if (this.activeTab === "settings") this.renderSettings();
  },

  /* -------------------------------------------
     MAHSULOTLAR (CRUD)
     ------------------------------------------- */
  renderProductsList() {
    const tbody = document.getElementById("adminProductsTableBody");
    if (!tbody) return;

    const products = DataStore.getProducts();

    if (products.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 2rem;">Mahsulotlar mavjud emas</td></tr>`;
      return;
    }

    tbody.innerHTML = products.map(item => {
      const allSizes = [40, 41, 42, 43, 44];
      const sizeCheckboxes = allSizes.map(size => {
        const isChecked = item.availableSizes && item.availableSizes.includes(size);
        return `
          <label style="display:inline-flex; align-items:center; gap: 3px; margin-right: 6px; font-size: 0.75rem; cursor:pointer;">
            <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="Admin.toggleSize(${item.id}, ${size}, this.checked)">
            ${size}
          </label>
        `;
      }).join("");

      return `
        <tr>
          <td>
            <img src="${item.images[0]}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; background: #eee;">
          </td>
          <td>
            <strong>${item.name}</strong>
            <div style="font-size: 0.75rem; color: #71717A;">${item.category.toUpperCase()} • ${item.tag || 'ODDIY'}</div>
          </td>
          <td class="tabular-nums"><strong>${DataStore.formatPrice(item.price)}</strong></td>
          <td>
            <div style="display:flex; flex-wrap:wrap; max-width: 200px;">
              ${sizeCheckboxes}
            </div>
          </td>
          <td>
            <button type="button" class="filter-btn" style="padding: 0.3rem 0.6rem; font-size: 0.7rem;" onclick="Admin.toggleHero(${item.id})">
              ${item.isFeaturedHero ? 'VITRINADA [HA]' : 'VITRINADA [YO\'Q]'}
            </button>
          </td>
          <td>
            <button type="button" style="color: var(--status-danger); font-family: var(--font-display); font-size: 0.75rem; font-weight: 700;" onclick="Admin.deleteProduct(${item.id})">
              O'CHIRISH [×]
            </button>
          </td>
        </tr>
      `;
    }).join("");
  },

  // Razmerni yoqish / o'chirish
  toggleSize(productId, size, isChecked) {
    const product = DataStore.getProductById(productId);
    if (!product) return;

    let available = product.availableSizes ? [...product.availableSizes] : [];
    if (isChecked) {
      if (!available.includes(size)) available.push(size);
    } else {
      available = available.filter(s => s !== size);
    }
    available.sort();

    DataStore.updateProduct(productId, { availableSizes: available });
    Cart.showToast(`${product.name}: ${size}-o'lcham yangilandi`);
  },

  // Hero vitrinaga chiqarish / olib tashlash
  toggleHero(productId) {
    const product = DataStore.getProductById(productId);
    if (!product) return;

    const newState = !product.isFeaturedHero;
    DataStore.updateProduct(productId, { isFeaturedHero: newState });
    this.renderProductsList();
    Cart.showToast(`${product.name}: Vitrina holati yangilandi`);
  },

  // Mahsulotni o'chirish
  deleteProduct(productId) {
    if (confirm("Haqiqatan ham bu mahsulotni o'chirmoqchimisiz?")) {
      DataStore.deleteProduct(productId);
      this.renderProductsList();
      Cart.showToast("Mahsulot o'chirildi!");
    }
  },

  // Yangi mahsulot qo'shish
  handleAddProduct(form) {
    const name = form.prodName.value.trim();
    const category = form.prodCategory.value;
    const price = Number(form.prodPrice.value);
    const image = form.prodImage.value.trim();
    const watermark = form.prodWatermark.value.trim() || "DROP";
    const tag = form.prodTag.value.trim() || "YANGI";
    const description = form.prodDesc.value.trim();

    if (!name || !price || !image) {
      alert("Iltimos, nom, narx va rasm manzilini kiriting!");
      return;
    }

    const availableSizes = [];
    form.querySelectorAll("input[name='prodSizes']:checked").forEach(cb => {
      availableSizes.push(Number(cb.value));
    });

    const newProduct = {
      name,
      category,
      price,
      watermark,
      tag,
      description,
      images: [image],
      availableSizes: availableSizes.length > 0 ? availableSizes : [40, 41, 42, 43, 44],
      isFeaturedHero: false,
      specs: {
        material: "Sifatli Streetwear Material",
        sole: "Kauchuk & EVA",
        season: "Barcha fasllar"
      }
    };

    DataStore.addProduct(newProduct);
    form.reset();
    this.closeModal('addProductModal');
    this.renderProductsList();
    Cart.showToast(`Yangi mahsulot qo'shildi: ${name}`);
  },

  /* -------------------------------------------
     BUYURTMALAR RO'YXATI
     ------------------------------------------- */
  renderOrdersList() {
    const tbody = document.getElementById("adminOrdersTableBody");
    if (!tbody) return;

    const orders = DataStore.getOrders();

    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 2rem;">Hozircha buyurtmalar kelib tushmagan</td></tr>`;
      return;
    }

    tbody.innerHTML = orders.map(order => {
      const statusClass = 
        order.status === "Tasdiqlandi" ? "status-tasdiqlandi" :
        order.status === "Yetkazildi" ? "status-yetkazildi" : "status-yangi";

      const itemsSummary = order.items.map(it => 
        `<div>• ${it.name} (R: <strong>${it.size}</strong>) x ${it.quantity}</div>`
      ).join("");

      return `
        <tr>
          <td>
            <strong>#${order.id}</strong>
            <div style="font-size: 0.7rem; color: #71717A;">${new Date(order.createdAt).toLocaleString('uz-UZ')}</div>
          </td>
          <td>
            <strong>${order.customer.name}</strong>
            <div><a href="tel:${order.customer.phone}" style="color: blue;">${order.customer.phone}</a></div>
            ${order.customer.username ? `<div style="font-size: 0.75rem; color: #71717A;">Telegram: @${order.customer.username.replace('@','')}</div>` : ''}
          </td>
          <td style="max-width: 200px;">
            <div style="font-size: 0.8rem;">${order.customer.address}</div>
          </td>
          <td>
            <div style="font-size: 0.8rem;">${itemsSummary}</div>
          </td>
          <td class="tabular-nums"><strong>${DataStore.formatPrice(order.totalAmount)}</strong></td>
          <td>
            <span class="status-badge ${statusClass}">${order.status}</span>
            <div style="margin-top: 0.5rem;">
              <select onchange="Admin.changeOrderStatus('${order.id}', this.value)" style="font-size: 0.75rem; padding: 0.2rem 0.4rem; border: 1px solid #ccc;">
                <option value="Yangi" ${order.status === 'Yangi' ? 'selected' : ''}>Yangi</option>
                <option value="Tasdiqlandi" ${order.status === 'Tasdiqlandi' ? 'selected' : ''}>Tasdiqlandi</option>
                <option value="Yetkazildi" ${order.status === 'Yetkazildi' ? 'selected' : ''}>Yetkazildi</option>
              </select>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  },

  // Statusni o'zgartirish
  changeOrderStatus(orderId, newStatus) {
    DataStore.updateOrderStatus(orderId, newStatus);
    this.renderOrdersList();
    Cart.showToast(`Buyurtma #${orderId} statusi: ${newStatus}`);
  },

  /* -------------------------------------------
     TELEGRAM SOZLAMALARI
     ------------------------------------------- */
  renderSettings() {
    const config = DataStore.getTelegramConfig();
    const tokenInput = document.getElementById("tgBotToken");
    const chatIdInput = document.getElementById("tgChatId");

    if (tokenInput) tokenInput.value = config.botToken || "";
    if (chatIdInput) chatIdInput.value = config.chatId || "";
  },

  handleSaveTelegramConfig(form) {
    const botToken = form.tgBotToken.value.trim();
    const chatId = form.tgChatId.value.trim();

    DataStore.saveTelegramConfig({ botToken, chatId });
    Cart.showToast("Telegram sozlamalari muvaffaqiyatli saqlandi!");
  },

  // Telegram test xabari yuborish
  async testTelegram() {
    const tokenInput = document.getElementById("tgBotToken");
    const chatIdInput = document.getElementById("tgChatId");
    const botToken = tokenInput ? tokenInput.value.trim() : "";
    const chatId = chatIdInput ? chatIdInput.value.trim() : "";

    if (!botToken || !chatId) {
      alert("Iltimos, avval Bot Token va Chat ID ni kiriting!");
      return;
    }

    Cart.showToast("Test xabari yuborilmoqda...");

    const testMessage = `⚡️ <b>SelKutsu • Telegram Bot Integratsiyasi Muvaffaqiyatli Ulandi!</b>\n\n✅ Bot Token va Chat ID to'g'ri sozlangan.\nEndi yangi buyurtmalar avtomatik ushbu chatga keladi.`;

    try {
      const resp = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: testMessage,
          parse_mode: "HTML"
        })
      });
      const data = await resp.json();
      if (data.ok) {
        Cart.showToast("✅ Test xabari Telegramingizga yuborildi!");
      } else {
        if (data.description && data.description.includes("chat not found")) {
          alert("Diqqat! Telegramda avval @SelKutsuBot ga kirib '/start' tugmasini bosing, so'ng qayta urinib ko'ring (bot sizga xabar yuborishi uchun birinchi bo'lib /start bosishingiz shart).");
        } else {
          alert("Xatolik: " + (data.description || "Telegram API xatolik qaytardi. Token yoki Chat ID ni tekshiring."));
        }
      }
    } catch (e) {
      alert("Aloqa xatosi: Telegram serveriga ulanib bo'lmadi. " + e.message);
    }
  },

  // Modal oynalarni ochish/yopish
  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = "flex";
  },

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = "none";
  }
};

window.Admin = Admin;

document.addEventListener("DOMContentLoaded", () => {
  Admin.init();
});
