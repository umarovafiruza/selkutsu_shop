/**
 * MAIN STORE APPLICATION LOGIC
 * Hero Showcase, Filtering, Sorting & Catalog Grid
 */

document.addEventListener("DOMContentLoaded", () => {
  // Savatchani ishga tushirish
  Cart.init();

  // Bosh sahifa komponentlari
  initHeaderScroll();
  initHeroShowcase();
  initCatalog();
});

/* ----------------------------------------------------
   1. HEADER SCROLL DYNAMICS (Hero Dark -> Catalog Light)
   ---------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  const heroSection = document.querySelector(".hero-section");

  if (!header || !heroSection) return;

  function updateHeaderTheme() {
    const heroHeight = heroSection.offsetHeight;
    if (window.scrollY > heroHeight - 80) {
      header.classList.remove("theme-dark");
      header.classList.add("theme-light");
    } else {
      header.classList.remove("theme-light");
      header.classList.add("theme-dark");
    }
  }

  window.addEventListener("scroll", updateHeaderTheme);
  updateHeaderTheme();
}

/* ----------------------------------------------------
   2. HERO VITRINA (INTERACTIVE SHOWCASE)
   ---------------------------------------------------- */
function initHeroShowcase() {
  const products = DataStore.getProducts();
  const heroDrops = products.filter(p => p.isFeaturedHero).slice(0, 4);

  if (heroDrops.length === 0) return;

  let currentDropIndex = 0;

  const watermarkEl = document.getElementById("heroWatermark");
  const tagEl = document.getElementById("heroTag");
  const titleEl = document.getElementById("heroTitle");
  const priceEl = document.getElementById("heroPrice");
  const shoeImgEl = document.getElementById("heroShoeImg");
  const ctaBtn = document.getElementById("heroCtaBtn");
  const detailBtn = document.getElementById("heroDetailBtn");
  const previewsContainer = document.getElementById("heroPreviews");

  // Dastlabki hero ma'lumotlarini sinxronlash
  const firstDrop = heroDrops[0];
  if (firstDrop) {
    if (watermarkEl) watermarkEl.textContent = firstDrop.watermark || "DROP";
    if (tagEl) tagEl.textContent = firstDrop.tag || "EXCLUSIVE DROP";
    if (titleEl) titleEl.textContent = firstDrop.name;
    if (priceEl) priceEl.textContent = DataStore.formatPrice(firstDrop.price);
    if (detailBtn) detailBtn.href = `product.html?id=${firstDrop.id}`;
    if (shoeImgEl) {
      shoeImgEl.src = firstDrop.images[0];
      shoeImgEl.alt = firstDrop.name;
    }
  }

  // Prevyu kartalarni chiqarish
  if (previewsContainer) {
    previewsContainer.innerHTML = heroDrops.map((drop, idx) => `
      <div class="hero-preview-card ${idx === 0 ? 'active' : ''}" data-index="${idx}">
        <img src="${drop.images[0]}" alt="${drop.name}" class="hero-preview-thumb">
        <div class="hero-preview-info">
          <div class="hero-preview-title">${drop.name}</div>
          <div class="hero-preview-price tabular-nums">${DataStore.formatPrice(drop.price)}</div>
        </div>
      </div>
    `).join("");

    // Kartalarga bosish voqeasi
    previewsContainer.querySelectorAll(".hero-preview-card").forEach(card => {
      card.addEventListener("click", () => {
        const index = Number(card.getAttribute("data-index"));
        switchDrop(index);
      });
    });
  }

  // Modelni silliq almashtirish
  function switchDrop(index) {
    if (index === currentDropIndex) return;
    currentDropIndex = index;
    const drop = heroDrops[currentDropIndex];

    // Animatsiya o'chishi
    if (shoeImgEl) {
      shoeImgEl.style.opacity = "0";
      shoeImgEl.style.transform = "rotate(-16deg) scale(0.92)";
    }
    if (titleEl) titleEl.style.opacity = "0";
    if (watermarkEl) watermarkEl.style.opacity = "0";

    setTimeout(() => {
      // Matn va rasm yangilanishi
      if (watermarkEl) {
        watermarkEl.textContent = drop.watermark || "DROP";
        watermarkEl.style.opacity = "1";
      }
      if (tagEl) tagEl.textContent = drop.tag || "EXCLUSIVE DROP";
      if (titleEl) {
        titleEl.textContent = drop.name;
        titleEl.style.opacity = "1";
      }
      if (priceEl) priceEl.textContent = DataStore.formatPrice(drop.price);
      if (detailBtn) detailBtn.href = `product.html?id=${drop.id}`;

      if (shoeImgEl) {
        shoeImgEl.src = drop.images[0];
        shoeImgEl.alt = drop.name;
        shoeImgEl.style.opacity = "1";
        shoeImgEl.style.transform = "rotate(-12deg) scale(1)";
      }

      // Prevyu aktiv klassi
      if (previewsContainer) {
        previewsContainer.querySelectorAll(".hero-preview-card").forEach((card, idx) => {
          card.classList.toggle("active", idx === currentDropIndex);
        });
      }
    }, 250);
  }

  // Hero CTA bosilganda (Eng keng tarqalgan 42 razmer bilan savatga qo'shish yoki mahsulot sahifasiga o'tish)
  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      const drop = heroDrops[currentDropIndex];
      const defaultSize = drop.availableSizes.includes(42) ? 42 : drop.availableSizes[0];
      if (defaultSize) {
        Cart.addItem(drop, defaultSize);
      } else {
        window.location.href = `product.html?id=${drop.id}`;
      }
    });
  }
}

/* ----------------------------------------------------
   3. CATALOG & FILTERING & SORTING
   ---------------------------------------------------- */
function initCatalog() {
  const gridContainer = document.getElementById("productsGrid");
  if (!gridContainer) return;

  const categoryBtns = document.querySelectorAll("[data-filter-category]");
  const sizeBtns = document.querySelectorAll("[data-filter-size]");
  const sortSelect = document.getElementById("catalogSortSelect");

  let activeCategory = "all";
  let activeSize = "all";
  let activeSort = "new";

  // Kategoriya tugmalari
  categoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      categoryBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-filter-category");
      renderFilteredProducts();
    });
  });

  // Razmer tugmalari
  sizeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      sizeBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeSize = btn.getAttribute("data-filter-size");
      renderFilteredProducts();
    });
  });

  // Saralash
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      activeSort = sortSelect.value;
      renderFilteredProducts();
    });
  }

  function renderFilteredProducts() {
    let list = [...DataStore.getProducts()];

    // 1. Kategoriya filtri
    if (activeCategory !== "all") {
      list = list.filter(item => item.category === activeCategory);
    }

    // 2. Razmer filtri
    if (activeSize !== "all") {
      const sizeNum = Number(activeSize);
      list = list.filter(item => item.availableSizes && item.availableSizes.includes(sizeNum));
    }

    // 3. Saralash
    if (activeSort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (activeSort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else {
      // 'new' — ID si bo'yicha teskari
      list.sort((a, b) => b.id - a.id);
    }

    // Natijani chiqarish
    if (list.length === 0) {
      gridContainer.innerHTML = `
        <div class="catalog-empty" style="grid-column: 1 / -1;">
          <h3>MAHSULOT TOPILMADI</h3>
          <p>Tanlangan mezonlar bo'yicha hozircha oyoq kiyim mavjud emas. Filtrlarni tozalab ko'ring.</p>
        </div>
      `;
      return;
    }

    gridContainer.innerHTML = list.map(item => {
      const allSizes = [40, 41, 42, 43, 44];
      const sizesHtml = allSizes.map(size => {
        const isAvail = item.availableSizes && item.availableSizes.includes(size);
        return `<span class="size-pill ${isAvail ? '' : 'disabled'}">${size}</span>`;
      }).join("");

      return `
        <div class="product-card" onclick="window.location.href='product.html?id=${item.id}'">
          <div class="product-thumb-container">
            ${item.tag ? `<span class="product-card-tag">${item.tag}</span>` : ''}
            <img src="${item.images[0]}" alt="${item.name}" class="product-card-img" loading="lazy">
            <div class="product-sizes-overlay">
              <span class="sizes-label">O'LCHAMLAR:</span>
              <div class="sizes-list">
                ${sizesHtml}
              </div>
            </div>
          </div>
          <div class="product-meta">
            <div class="product-title">${item.name}</div>
            <div class="product-price tabular-nums">${DataStore.formatPrice(item.price)}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  // Dastlabki render
  renderFilteredProducts();
}
