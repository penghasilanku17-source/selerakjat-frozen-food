const WHATSAPP_NUMBER = "6281234567890"; // Ganti dengan nomor WhatsApp usaha Anda

const MENU_ITEMS = [
  // Daging Sapi
  {
    id: "dendeng-batokok",
    name: "Dendeng Batokok Lado Merah",
    category: "Daging Sapi",
    price: 50000,
    shortPrice: "50k",
    desc: "Irisan daging sapi empuk dipukul tipis dengan sambal lado merah gurih pedas."
  },
  {
    id: "kalio-daging",
    name: "Kalio Daging",
    category: "Daging Sapi",
    price: 50000,
    shortPrice: "50k",
    desc: "Masakan daging sapi khas Minang berkuah kental kaya rempah sebelum tahap rendang."
  },
  {
    id: "empal-gepuk",
    name: "Empal gepuk + sambal",
    category: "Daging Sapi",
    price: 50000,
    shortPrice: "50k",
    desc: "Daging sapi ungkep manis gurih siap goreng lengkap dengan sambal pelengkap."
  },
  {
    id: "iga-gongso-mercon",
    name: "Iga Gongso Mercon",
    category: "Daging Sapi",
    price: 50000,
    shortPrice: "50k",
    desc: "Iga sapi empuk ditumis bumbu gongso pedas menggigit, cocok untuk pecinta pedas."
  },
  {
    id: "krengsengan-daging",
    name: "Krengsengan Daging Sapi",
    category: "Daging Sapi",
    price: 50000,
    shortPrice: "50k",
    desc: "Tumisan daging sapi berbumbu petis dan kecap manis khas Jawa Timur."
  },
  {
    id: "paru-minang",
    name: "Paru Minang",
    category: "Daging Sapi",
    price: 40000,
    shortPrice: "40k",
    desc: "Paru sapi berbumbu rempah Minang yang gurih, renyah di luar saat digoreng."
  },
  {
    id: "rolade-daging",
    name: "Rolade Daging",
    category: "Daging Sapi",
    price: 40000,
    shortPrice: "40k",
    desc: "Gulungan daging sapi giling lembut dengan balutan telur dadar, praktis digoreng."
  },

  // Ayam
  {
    id: "ayam-laos",
    name: "Ayam Laos",
    category: "Ayam",
    price: 30000,
    shortPrice: "30k",
    desc: "Ayam ungkep rempah lengkuas melimpah dengan serundeng laos wangi dan renyah."
  },
  {
    id: "ayam-gongso",
    name: "Ayam gongso",
    category: "Ayam",
    price: 30000,
    shortPrice: "30k",
    desc: "Potongan ayam tumis bumbu kecap pedas manis yang meresap sempurna."
  },
  {
    id: "chicken-teriyaki",
    name: "Chicken Teriyaki",
    category: "Ayam",
    price: 30000,
    shortPrice: "30k",
    desc: "Fillet ayam lembut dengan saus teriyaki gurih manis favorit anak dan keluarga."
  },
  {
    id: "rolade-ayam",
    name: "Rolade Ayam",
    category: "Ayam",
    price: 30000,
    shortPrice: "30k",
    desc: "Olahan ayam giling berbumbu lembut, cocok untuk bekal maupun lauk harian."
  },
  {
    id: "nugget-ayam-sayur-keju",
    name: "Nugget Ayam sayur keju",
    category: "Ayam",
    price: 25000,
    shortPrice: "25k",
    desc: "Nugget homemade dari daging ayam segar, sayuran, dan keju tanpa pengawet."
  },
  {
    id: "chicken-katsu",
    name: "Chicken Katsu",
    category: "Ayam",
    price: 30000,
    shortPrice: "30k",
    desc: "Dada ayam fillet berlapis tepung roti renyah, siap goreng kapan saja."
  },

  // Ikan
  {
    id: "tuna-rica-kemangi",
    name: "Tuna Rica Kemangi",
    category: "Ikan",
    price: 25000,
    shortPrice: "25k",
    desc: "Suwiran ikan tuna berbumbu rica pedas segar dengan aroma daun kemangi."
  },
  {
    id: "sambel-cumi-asin",
    name: "Sambel Cumi Asin",
    category: "Ikan",
    price: 30000,
    shortPrice: "30k",
    desc: "Baby cumi asin dimasak sambal merah pedas gurih, bikin nambah nasi hangat."
  },
  {
    id: "oseng-jambal",
    name: "Oseng Jambal",
    category: "Ikan",
    price: 25000,
    shortPrice: "25k",
    desc: "Tumisan ikan asin jambal roti berbumbu bawang, cabai, dan tomat segar."
  },

  // Special Menu
  {
    id: "oseng-cabe-gendot",
    name: "Oseng Cabe Gendot",
    category: "Special Menu",
    price: 20000,
    shortPrice: "20k",
    desc: "Menu spesial cabai gendot tumis gurih pedas aromatik khas rumahan."
  }
];

const CATEGORY_ORDER = ["Daging Sapi", "Ayam", "Ikan", "Special Menu"];

let activeCategory = "Semua";
let searchQuery = "";
const cart = new Map();

const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);

// Toast helper
const toastEl = document.createElement("div");
toastEl.className = "toast-notice";
document.body.appendChild(toastEl);
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

// ==================== MENU RENDERING ====================
const menuGrid = document.getElementById("menuGrid");
const filterTabs = document.querySelectorAll(".filter-tab");
const menuSearch = document.getElementById("menuSearch");

function renderMenu() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div class="empty-state">
        <strong>Menu tidak ditemukan.</strong>
        <p style="margin: 0.35rem 0 0;">Coba kata kunci lain atau pilih kategori "Semua".</p>
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card">
        <div>
          <div class="menu-card-top">
            <span class="menu-category-tag ${item.category === "Special Menu" ? "special" : ""}">
              ${item.category}
            </span>
            <span class="menu-price-tag">${formatRupiah(item.price)}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="menu-card-footer">
          <span class="menu-pack-info">Kemasan Frozen • ${item.shortPrice}</span>
          <button type="button" class="btn-add-cart" data-add-id="${item.id}">
            + Tambah
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activeCategory = tab.dataset.category;
    filterTabs.forEach((t) => t.classList.toggle("active", t === tab));
    renderMenu();
  });
});

menuSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

document.querySelectorAll("[data-jump-category]").forEach((card) => {
  card.addEventListener("click", () => {
    const targetCategory = card.dataset.jumpCategory;
    activeCategory = targetCategory;
    filterTabs.forEach((t) => t.classList.toggle("active", t.dataset.category === targetCategory));
    renderMenu();
    document.getElementById("menuSearch").scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

// ==================== PRICE BOARD RENDERING ====================
const priceBoard = document.getElementById("priceBoard");

function renderPriceBoard() {
  priceBoard.innerHTML = CATEGORY_ORDER.map((category) => {
    const items = MENU_ITEMS.filter((item) => item.category === category);
    return `
      <div class="price-group-card">
        <div class="price-group-header">
          <h3>${category}</h3>
          <span class="price-group-count">${items.length} Menu</span>
        </div>
        <ul class="price-list">
          ${items
            .map(
              (item) => `
            <li>
              <span class="price-item-name">${item.name}</span>
              <span class="price-item-right">
                <span class="price-badge">${formatRupiah(item.price)} (${item.shortPrice})</span>
                <button
                  type="button"
                  class="mini-add-btn"
                  data-add-id="${item.id}"
                  title="Tambah ${item.name} ke pesanan"
                  aria-label="Tambah ${item.name} ke pesanan"
                >+</button>
              </span>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
    `;
  }).join("");
}

// ==================== CART LOGIC ====================
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartBody = document.getElementById("cartBody");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;
  const current = cart.get(itemId) || 0;
  cart.set(itemId, current + 1);
  renderCart();
  showToast(`"${item.name}" ditambahkan ke pesanan`);
}

function updateQty(itemId, delta) {
  const current = cart.get(itemId) || 0;
  const next = current + delta;
  if (next <= 0) {
    cart.delete(itemId);
  } else {
    cart.set(itemId, next);
  }
  renderCart();
}

function renderCart() {
  let totalItems = 0;
  let totalPrice = 0;
  const rows = [];

  cart.forEach((qty, id) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    totalItems += qty;
    totalPrice += item.price * qty;
    rows.push(`
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <span>${formatRupiah(item.price)} × ${qty} = ${formatRupiah(item.price * qty)}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Kurangi jumlah">−</button>
          <strong>${qty}</strong>
          <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Tambah jumlah">+</button>
        </div>
      </div>
    `);
  });

  cartCountEl.textContent = totalItems;
  cartTotalEl.textContent = formatRupiah(totalPrice);

  if (rows.length === 0) {
    cartBody.innerHTML = `
      <div style="text-align:center; padding: 2.5rem 1rem; color: var(--ink-500);">
        <strong style="display:block; color: var(--ink-900); margin-bottom: 0.35rem;">Keranjang masih kosong</strong>
        Pilih menu lauk frozen favorit Anda di bagian Menu atau Harga Makanan.
      </div>
    `;
  } else {
    cartBody.innerHTML = rows.join("");
  }
}

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add-id]");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
    return;
  }

  const qtyBtn = e.target.closest("[data-qty-id]");
  if (qtyBtn) {
    updateQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
  }
});

document.getElementById("cartTrigger").addEventListener("click", openCart);
document.getElementById("openCartFromPrice").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("checkoutWaBtn").addEventListener("click", () => {
  if (cart.size === 0) {
    showToast("Silakan pilih minimal 1 menu terlebih dahulu.");
    return;
  }

  let total = 0;
  const lines = ["Halo Selerakjat Daily Catering, saya ingin pesan Lauk Frozen:"];
  cart.forEach((qty, id) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return;
    const sub = item.price * qty;
    total += sub;
    lines.push(`- ${item.name} (${qty}x) = ${formatRupiah(sub)}`);
  });
  lines.push(`\nTotal Estimasi: ${formatRupiah(total)}`);
  lines.push("Mohon info ketersediaan dan ongkirnya. Terima kasih!");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

// ==================== NAVBAR REFERENCES ====================
const navMenu = document.getElementById("navMenu");
const navBoxes = Array.from(document.querySelectorAll(".nav-box-btn"));

// ==================== MOBILE MENU ====================
const mobileToggle = document.getElementById("mobileToggle");
mobileToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  mobileToggle.setAttribute("aria-expanded", String(isOpen));
});

navBoxes.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
  });
});

// ==================== SCROLL BEHAVIOR, ACTIVE LINK & BACK TO TOP ====================
const siteHeader = document.getElementById("siteHeader");
const backToTopBtn = document.getElementById("backToTop");
const sections = Array.from(document.querySelectorAll("main section[id]"));

function handleScroll() {
  const scrollY = window.scrollY;
  siteHeader.classList.toggle("scrolled", scrollY > 30);
  backToTopBtn.classList.toggle("visible", scrollY > 320);

  let currentSectionId = "home";
  for (const sec of sections) {
    const top = sec.offsetTop - 135;
    if (scrollY >= top) {
      currentSectionId = sec.id;
    }
  }

  navBoxes.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === currentSectionId);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const type = document.getElementById("orderType").value;
  const msg = document.getElementById("customerMessage").value.trim();

  const text = [
    `Halo Selerakjat Daily Catering!`,
    `Nama: ${name}`,
    `No. WA: ${phone}`,
    `Jenis: ${type}`,
    `Catatan: ${msg}`
  ].join("\n");

  formStatus.textContent = "Membuka WhatsApp dengan detail pesanan Anda...";
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  contactForm.reset();
});

// ==================== POSTER MODAL ====================
const posterModal = document.getElementById("posterModal");
document.getElementById("openPosterBtn").addEventListener("click", () => {
  posterModal.classList.add("open");
  posterModal.setAttribute("aria-hidden", "false");
});
document.getElementById("posterClose").addEventListener("click", () => {
  posterModal.classList.remove("open");
  posterModal.setAttribute("aria-hidden", "true");
});
posterModal.addEventListener("click", (e) => {
  if (e.target === posterModal) {
    posterModal.classList.remove("open");
    posterModal.setAttribute("aria-hidden", "true");
  }
});

// ==================== SCROLL REVEAL ====================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ==================== INIT ====================
document.getElementById("yearNow").textContent = new Date().getFullYear();
renderMenu();
renderPriceBoard();
renderCart();
handleScroll();
