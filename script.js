/**
 * ROUTINE Studio — Storefront Application (LITE Tier — Pure Vanilla JS)
 * Strict Google Sheets Schema: id, tenMon, giaBan, phanLoai, moTa, trangThai, linkAnh
 */

const GOOGLE_SHEETS_API_URL = "https://script.google.com/macros/s/AKfycbxORbaa6MXSo6UsWYd-OJWq1u0d1dfEY9oJn2IOuDh3ECJwXe5mfsf0MAYs2fu8whiM/exec"; // TODO: DÁN LINK API THẬT VÀO ĐÂY
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjrjkpd"; // TODO: DÁN LINK FORMSPREE THẬT VÀO ĐÂY

const STORE_CONFIG = {
  name: "ROUTINE Studio",
  phone: "0838939524",
  phoneDisplay: "0838 939 524",
  zaloUrl: "https://zalo.me/0838939524",
  freeshipThreshold: 499000,
  shippingFee: 30000
};

const STORAGE_KEYS = {
  cart: "routine_cart_v1",
  wishlist: "routine_wishlist_v1",
  orders: "routine_orders_v1"
};

const VALID_STATUSES = ["Có sẵn", "Bán chạy", "Món mới", "Hết hàng"];

const FALLBACK_MENU = [
  {
    id: "RTN-01",
    tenMon: "Áo Thun Heavyweight Boxy Cotton 260gsm",
    giaBan: 289000,
    giaGoc: 349000,
    phanLoai: "Áo thun",
    moTa: "Dáng boxy rộng vai hiện đại, cổ bo dày 2.5cm không bai giãn. Chất cotton 100% định lượng 260gsm đứng phom tự nhiên nhưng vẫn thoáng khí suốt ngày dài.",
    trangThai: "Bán chạy",
    linkAnh: "assets/prod-01.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Trắng Ngà", hex: "#F2EFE9" },
      { name: "Đen Than", hex: "#1E1E1D" },
      { name: "Xám Đá", hex: "#9A968E" }
    ],
    chatLieu: "100% Combed Cotton Heavyweight 260gsm",
    rating: 4.9,
    sold: 418
  },
  {
    id: "RTN-02",
    tenMon: "Áo Thun Relaxed Supima Cổ Tròn",
    giaBan: 259000,
    phanLoai: "Áo thun",
    moTa: "Thiết kế tối giản cho mặc hằng ngày với bề mặt sợi Supima siêu mịn, ít xù lông và thấm hút nhanh. Dáng relaxed unisex dễ phối mọi kiểu quần.",
    trangThai: "Có sẵn",
    linkAnh: "assets/prod-02.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Đen Than", hex: "#1C1C1B" },
      { name: "Trắng Sữa", hex: "#F6F4EF" },
      { name: "Xanh Rêu", hex: "#555D4B" }
    ],
    chatLieu: "95% Supima Cotton, 5% Spandex 210gsm",
    rating: 4.8,
    sold: 265
  },
  {
    id: "RTN-03",
    tenMon: "Áo Polo Dệt Kim Minimalist",
    giaBan: 389000,
    giaGoc: 449000,
    phanLoai: "Áo thun",
    moTa: "Áo polo dệt kim phẳng tinh tế, hàng nẹp cổ không khuy gọn gàng chuẩn tinh thần Quiet Luxury. Co giãn nhẹ, mặc mát từ văn phòng tới cuối tuần.",
    trangThai: "Món mới",
    linkAnh: "assets/prod-03.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Nâu Đất", hex: "#9E553D" },
      { name: "Kem Cát", hex: "#DFD5C5" },
      { name: "Đen Than", hex: "#1F1F1E" }
    ],
    chatLieu: "Sợi dệt kim Cotton-Viscose thoáng mát",
    rating: 4.9,
    sold: 142
  },
  {
    id: "RTN-04",
    tenMon: "Áo Sơ Mi Linen Tay Dài Form Rộng",
    giaBan: 459000,
    giaGoc: 529000,
    phanLoai: "Sơ mi",
    moTa: "Sơ mi linen tự nhiên đã qua xử lý wash mềm, hạn chế nhăn cứng và giữ độ rũ phóng khoáng. Có thể mặc đơn hoặc khoác ngoài áo thun boxy.",
    trangThai: "Bán chạy",
    linkAnh: "assets/prod-04.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Be Cát", hex: "#D6C7B2" },
      { name: "Trắng Ngà", hex: "#F4F1EA" },
      { name: "Xanh Olive", hex: "#636B56" }
    ],
    chatLieu: "55% Linen Pháp, 45% Cotton tự nhiên",
    rating: 4.9,
    sold: 389
  },
  {
    id: "RTN-05",
    tenMon: "Áo Sơ Mi Oxford Trắng Cổ Đức",
    giaBan: 429000,
    phanLoai: "Sơ mi",
    moTa: "Chiếc sơ mi nền tảng trong mọi tủ đồ tối giản. Sợi dệt Oxford dày dặn vừa phải, đường may 2 kim chắc chắn, phom suông nhẹ tôn dáng unisex.",
    trangThai: "Có sẵn",
    linkAnh: "assets/prod-05.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Trắng Ngà", hex: "#F5F3EE" },
      { name: "Xanh Nhạt", hex: "#C9D6DF" },
      { name: "Xám Khói", hex: "#A5A5A2" }
    ],
    chatLieu: "100% Cotton Oxford dệt chéo 185gsm",
    rating: 4.8,
    sold: 231
  },
  {
    id: "RTN-06",
    tenMon: "Áo Sơ Mi Poplin Kẻ Sọc Mảnh",
    giaBan: 449000,
    phanLoai: "Sơ mi",
    moTa: "Họa tiết sọc đứng mảnh sắc nét tạo hiệu ứng thanh thoát. Vải poplin mật độ sợi cao, bề mặt mịn mượt, ít nhăn và giữ nếp cổ gọn gàng cả ngày.",
    trangThai: "Món mới",
    linkAnh: "assets/prod-06.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sọc Xanh Đá", hex: "#7B8FA1" },
      { name: "Sọc Nâu Nhạt", hex: "#B29E8A" }
    ],
    chatLieu: "100% High-Density Cotton Poplin",
    rating: 4.9,
    sold: 98
  },
  {
    id: "RTN-07",
    tenMon: "Quần Âu Ống Suông Xếp Ly Đôi",
    giaBan: 549000,
    giaGoc: 629000,
    phanLoai: "Quần âu",
    moTa: "Hai nếp ly sâu phía trước tạo độ phồng tinh tế và ống suông thẳng che khuyết điểm chân. Cạp ẩn co giãn nhẹ sau lưng cho cảm giác mặc thoải mái cả ngày.",
    trangThai: "Bán chạy",
    linkAnh: "assets/prod-07.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Xám Than", hex: "#3F403F" },
      { name: "Đen Tuyền", hex: "#181817" },
      { name: "Nâu Taupe", hex: "#8E8377" }
    ],
    chatLieu: "Twill Rayon-Polyester ít nhăn, giữ ly tốt",
    rating: 5.0,
    sold: 512
  },
  {
    id: "RTN-08",
    tenMon: "Quần Chino Relaxed Dáng Đứng",
    giaBan: 499000,
    phanLoai: "Quần âu",
    moTa: "Quần chino cotton twill mềm mịn, dáng ống đứng relaxed cân bằng giữa nét lịch sự và sự năng động. Phối đẹp cùng áo thun boxy, sơ mi hoặc polo.",
    trangThai: "Có sẵn",
    linkAnh: "assets/prod-08.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Xanh Olive", hex: "#5E644F" },
      { name: "Be Kaki", hex: "#C9B99B" },
      { name: "Đen Than", hex: "#242423" }
    ],
    chatLieu: "98% Cotton Twill Compact, 2% Elastane",
    rating: 4.8,
    sold: 274
  },
  {
    id: "RTN-09",
    tenMon: "Quần Jeans Selvedge Ống Rộng Raw",
    giaBan: 599000,
    phanLoai: "Quần âu",
    moTa: "Denim biên vải selvedge 13.5oz nhuộm chàm sâu tự nhiên, càng mặc càng lên vân đẹp theo dáng người. Dáng ống rộng cổ điển, đường chỉ nổi màu đồng.",
    trangThai: "Hết hàng",
    linkAnh: "assets/prod-09.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Indigo Raw", hex: "#283447" },
      { name: "Đen Wash", hex: "#2E3033" }
    ],
    chatLieu: "100% Selvedge Denim Cotton 13.5oz",
    rating: 4.9,
    sold: 316
  },
  {
    id: "RTN-10",
    tenMon: "Áo Khoác Overshirt Kaki Boxy",
    giaBan: 689000,
    giaGoc: 780000,
    phanLoai: "Áo khoác",
    moTa: "Lớp khoác layering chủ đạo mùa Thu Đông với 2 túi ngực vuông cân đối và hàng khuy sừng mờ. Dáng boxy vừa hông giúp tổng thể gọn gàng và có chiều sâu.",
    trangThai: "Món mới",
    linkAnh: "assets/prod-10.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Nâu Espresso", hex: "#47382F" },
      { name: "Xanh Rêu", hex: "#4F5848" },
      { name: "Be Đá", hex: "#C8BCA8" }
    ],
    chatLieu: "100% Cotton Kaki Twill 320gsm",
    rating: 4.9,
    sold: 164
  },
  {
    id: "RTN-11",
    tenMon: "Áo Khoác Blazer Unstructured 1 Hàng Khuy",
    giaBan: 890000,
    giaGoc: 1050000,
    phanLoai: "Áo khoác",
    moTa: "Blazer tối giản lược bỏ đệm vai cứng để tạo độ rũ tự nhiên như áo khoác thường ngày. Dễ dàng kết hợp cùng quần âu xếp ly hoặc áo thun cổ tròn.",
    trangThai: "Bán chạy",
    linkAnh: "assets/prod-11.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Xám Đá Ấm", hex: "#8E8A82" },
      { name: "Đen Than", hex: "#1E1E1D" }
    ],
    chatLieu: "Wool-Blend Suiting lót lụa bán phần",
    rating: 5.0,
    sold: 207
  },
  {
    id: "RTN-12",
    tenMon: "Túi Tote Canvas 16oz Routine Daily",
    giaBan: 219000,
    phanLoai: "Phụ kiện",
    moTa: "Túi tote vải bố mộc dày 16oz đứng dáng, đựng vừa laptop 15 inch kèm ngăn phụ khóa kéo bên trong cho ví và chìa khóa. Quai đeo bản rộng êm vai.",
    trangThai: "Có sẵn",
    linkAnh: "assets/prod-12.jpg",
    sizes: ["Free Size"],
    colors: [
      { name: "Ecru Mộc", hex: "#E5DEC9" },
      { name: "Đen Canvas", hex: "#232322" }
    ],
    chatLieu: "100% Unbleached Heavy Canvas 16oz",
    rating: 4.9,
    sold: 458
  }
];

/* ============================================================================
 * APPLICATION STATE
 * ========================================================================== */

const state = {
  products: [],
  searchQuery: "",
  activeCategory: "Tất cả",
  activeStatus: "all",
  sortBy: "featured",
  cart: [],
  wishlist: [],
  orders: [],
  voucherCode: "",
  modal: {
    productId: null,
    selectedColor: "",
    selectedSize: "",
    qty: 1
  },
  lastReceiptText: ""
};

/* ============================================================================
 * PURE UTILITIES
 * ========================================================================== */

function $(selector, scope = document) {
  return scope.querySelector(selector);
}

function $$(selector, scope = document) {
  return Array.from(scope.querySelectorAll(selector));
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatVND(amount) {
  const numeric = Number(amount) || 0;
  return new Intl.NumberFormat("vi-VN").format(Math.round(numeric)) + "₫";
}

function normalizeVN(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePrice(value) {
  if (typeof value === "number" && Number.isFinite(value)) return Math.round(value);
  const digits = String(value || "").replace(/[^\d]/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function isValidVNPhone(phone) {
  const cleaned = String(phone || "").replace(/[\s.-]/g, "");
  return /^0\d{9}$/.test(cleaned);
}

function cleanPhone(phone) {
  return String(phone || "").replace(/[\s.-]/g, "");
}

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed != null ? parsed : fallback;
  } catch (_) {
    return fallback;
  }
}

function safeWriteStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    // Ignore storage quota or private-mode errors
  }
}

async function copyToClipboard(text) {
  const content = String(text || "");
  if (!content) return false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(content);
      return true;
    } catch (_) {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = content;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch (_) {
    return false;
  }
}

function formatDateTimeVN(isoString) {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(date);
  } catch (_) {
    return isoString || "";
  }
}

function generateOrderCode() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `#RTN-${yy}${mm}-${rand}`;
}

function getDefaultSize(product) {
  const sizes = Array.isArray(product.sizes) && product.sizes.length
    ? product.sizes
    : product.phanLoai === "Phụ kiện"
      ? ["Free Size"]
      : ["S", "M", "L", "XL"];
  if (sizes.includes("M")) return "M";
  return sizes[0];
}

function getDefaultColor(product) {
  if (Array.isArray(product.colors) && product.colors.length) {
    return product.colors[0].name;
  }
  return "Tiêu chuẩn";
}

function getStatusBadgeMeta(trangThai) {
  if (trangThai === "Bán chạy") {
    return { label: "Bán chạy", className: "badge-hot" };
  }
  if (trangThai === "Món mới") {
    return { label: "Món mới", className: "badge-new" };
  }
  if (trangThai === "Hết hàng") {
    return { label: "Hết hàng", className: "badge-soldout" };
  }
  return null;
}

function getProductById(id) {
  return state.products.find((item) => item.id === id) || null;
}

/* ============================================================================
 * DATA NORMALIZATION & GOOGLE SHEETS FETCH
 * ========================================================================== */

function normalizeStatusValue(raw) {
  const val = String(raw || "").trim();
  if (VALID_STATUSES.includes(val)) return val;
  const lower = normalizeVN(val);
  if (lower === "ban chay" || lower === "hot") return "Bán chạy";
  if (lower === "mon moi" || lower === "moi" || lower === "new") return "Món mới";
  if (lower === "het hang" || lower === "sold out") return "Hết hàng";
  return "Có sẵn";
}

function normalizeColors(rawColors) {
  if (Array.isArray(rawColors) && rawColors.length) {
    const valid = rawColors
      .filter((c) => c && c.name)
      .map((c) => ({
        name: String(c.name).trim(),
        hex: /^#[0-9a-fA-F]{3,8}$/.test(String(c.hex || "").trim())
          ? String(c.hex).trim()
          : "#D8D3C8"
      }));
    if (valid.length) return valid;
  }

  if (typeof rawColors === "string" && rawColors.trim()) {
    const str = rawColors.trim();
    if (str.startsWith("[")) {
      try {
        return normalizeColors(JSON.parse(str));
      } catch (_) {
        // Fallback to pipe format
      }
    }
    const parsed = str
      .split("|")
      .map((part) => {
        const [name, hex] = part.split(":").map((s) => (s || "").trim());
        if (!name) return null;
        return {
          name,
          hex: /^#[0-9a-fA-F]{3,8}$/.test(hex || "") ? hex : "#D8D3C8"
        };
      })
      .filter(Boolean);
    if (parsed.length) return parsed;
  }

  return [
    { name: "Trắng Ngà", hex: "#F2EFE9" },
    { name: "Đen Than", hex: "#1E1E1D" }
  ];
}

function normalizeSizes(rawSizes, phanLoai) {
  if (Array.isArray(rawSizes) && rawSizes.length) {
    return rawSizes.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof rawSizes === "string" && rawSizes.trim()) {
    const list = rawSizes
      .split(/[;,|]/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (list.length) return list;
  }
  return phanLoai === "Phụ kiện" ? ["Free Size"] : ["S", "M", "L", "XL"];
}

function normalizeProductItem(raw, index) {
  const fallbackMatch = FALLBACK_MENU.find((f) => f.id === String(raw.id || "").trim());
  const phanLoai = String(raw.phanLoai || (fallbackMatch && fallbackMatch.phanLoai) || "Áo thun").trim();
  const giaBan = parsePrice(raw.giaBan);
  const giaGocParsed = raw.giaGoc != null ? parsePrice(raw.giaGoc) : 0;

  return {
    // 7 locked schema fields
    id: String(raw.id || `RTN-${String(index + 1).padStart(2, "0")}`).trim(),
    tenMon: String(raw.tenMon || "").trim(),
    giaBan,
    phanLoai,
    moTa: String(
      raw.moTa ||
        (fallbackMatch && fallbackMatch.moTa) ||
        "Thiết kế tối giản chuẩn phom unisex, hoàn thiện tỉ mỉ cho trang phục hằng ngày."
    ).trim(),
    trangThai: normalizeStatusValue(raw.trangThai),
    linkAnh: String(
      raw.linkAnh ||
        (fallbackMatch && fallbackMatch.linkAnh) ||
        `assets/prod-${String((index % 12) + 1).padStart(2, "0")}.jpg`
    ).trim(),

    // Optional enrichment fields with graceful defaults
    giaGoc: giaGocParsed > giaBan ? giaGocParsed : null,
    sizes: normalizeSizes(raw.sizes || (fallbackMatch && fallbackMatch.sizes), phanLoai),
    colors: normalizeColors(raw.colors || (fallbackMatch && fallbackMatch.colors)),
    chatLieu: String(
      raw.chatLieu ||
        (fallbackMatch && fallbackMatch.chatLieu) ||
        "Chất liệu tuyển chọn, thoáng khí & bền phom"
    ).trim(),
    rating: Number(raw.rating) > 0 ? Number(raw.rating) : (fallbackMatch && fallbackMatch.rating) || 4.9,
    sold: Number.isFinite(Number(raw.sold)) && Number(raw.sold) >= 0
      ? Number(raw.sold)
      : (fallbackMatch && fallbackMatch.sold) || 120
  };
}

async function loadProducts() {
  // Always hydrate instantly with fallback catalog so first paint has zero delay
  state.products = FALLBACK_MENU.map((item, idx) => normalizeProductItem(item, idx));
  renderCatalog();
  renderWishlist();

  if (!GOOGLE_SHEETS_API_URL || !GOOGLE_SHEETS_API_URL.trim()) {
    return;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6500);

  try {
    const res = await fetch(GOOGLE_SHEETS_API_URL.trim(), {
      method: "GET",
      signal: controller.signal,
      headers: { Accept: "application/json" }
    });
    clearTimeout(timeoutId);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const payload = await res.json();
    const rawList = Array.isArray(payload)
      ? payload
      : Array.isArray(payload.items)
        ? payload.items
        : Array.isArray(payload.data)
          ? payload.data
          : [];

    const normalized = rawList
      .map((item, idx) => normalizeProductItem(item, idx))
      .filter((item) => item.tenMon && item.giaBan > 0);

    if (normalized.length > 0) {
      state.products = normalized;
      renderCatalog();
      renderWishlist();
    }
  } catch (_) {
    clearTimeout(timeoutId);
    // Keep FALLBACK_MENU silently with zero user-facing errors
  }
}

/* ============================================================================
 * TOAST NOTIFICATIONS
 * ========================================================================== */

function showToast(message, type = "info") {
  const container = $("#toast-container");
  if (!container) return;

  // Keep at most 3 stacked toasts
  while (container.children.length >= 3) {
    container.firstElementChild.remove();
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-${type} is-visible`;
  toast.dataset.type = type;
  toast.setAttribute("role", "status");
  toast.innerHTML = `<span class="toast-message">${escapeHtml(message)}</span>`;

  container.appendChild(toast);

  const dismiss = () => {
    if (!toast.isConnected) return;
    toast.classList.remove("is-visible");
    toast.classList.add("is-leaving");
    setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, 200);
  };

  toast.addEventListener("click", dismiss);
  setTimeout(dismiss, 2800);
}

/* ============================================================================
 * LAYER MANAGEMENT (MODALS & DRAWERS + BODY SCROLL LOCK)
 * ========================================================================== */

const LAYER_IDS = ["product-modal", "cart-drawer", "wishlist-drawer", "orders-drawer"];
let lastFocusedBeforeLayer = null;

function restoreDefaultMobileNav() {
  const activeDrawerBtn = $("#mobile-bottom-nav .mobile-nav-item.is-active");
  if (!activeDrawerBtn) return;
  const activeNav = activeDrawerBtn.dataset.nav;
  if (activeNav === "cart" || activeNav === "wishlist") {
    const catalog = $("#catalog");
    const inCatalog = catalog && catalog.getBoundingClientRect().top <= 120;
    setActiveMobileNav(inCatalog ? "catalog" : "home");
  }
}

function syncBodyScrollLock() {
  const anyOpen = LAYER_IDS.some((id) => {
    const el = document.getElementById(id);
    return el && !el.hidden;
  });
  document.body.classList.toggle("is-locked", anyOpen);
  document.body.style.overflow = anyOpen ? "hidden" : "";
}

function openLayer(el) {
  if (!el) return;
  const hadOpenLayer = LAYER_IDS.some((id) => {
    const layer = document.getElementById(id);
    return layer && !layer.hidden;
  });

  if (!hadOpenLayer && document.activeElement instanceof HTMLElement) {
    lastFocusedBeforeLayer = document.activeElement;
  }

  // Close other open layers first so drawers/modals never overlap awkwardly
  LAYER_IDS.forEach((id) => {
    const other = document.getElementById(id);
    if (other && other !== el && !other.hidden) {
      closeLayer(other, false, false);
    }
  });

  el.hidden = false;
  el.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => {
    el.classList.add("is-open");
    const focusTarget =
      el.querySelector(".modal-close, .drawer-header .icon-btn, button:not([disabled]), input:not([disabled])");
    if (focusTarget instanceof HTMLElement) {
      focusTarget.focus({ preventScroll: true });
    }
  });
  syncBodyScrollLock();
}

function closeLayer(el, updateLock = true, restoreFocus = true) {
  if (!el) return;
  const wasOpen = !el.hidden;
  el.classList.remove("is-open");
  el.setAttribute("aria-hidden", "true");
  el.hidden = true;
  if (updateLock) {
    syncBodyScrollLock();
    if (el.id === "cart-drawer" || el.id === "wishlist-drawer") {
      restoreDefaultMobileNav();
    }
  }
  if (restoreFocus && wasOpen && lastFocusedBeforeLayer && lastFocusedBeforeLayer.isConnected) {
    const target = lastFocusedBeforeLayer;
    lastFocusedBeforeLayer = null;
    target.focus({ preventScroll: true });
  }
}

function closeAllLayers() {
  let closedAny = false;
  LAYER_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el && !el.hidden) {
      closedAny = true;
      closeLayer(el, false, false);
    }
  });
  syncBodyScrollLock();
  if (closedAny) {
    restoreDefaultMobileNav();
    if (lastFocusedBeforeLayer && lastFocusedBeforeLayer.isConnected) {
      const target = lastFocusedBeforeLayer;
      lastFocusedBeforeLayer = null;
      target.focus({ preventScroll: true });
    }
  }
}

/* ============================================================================
 * CATALOG FILTERING, SORTING & RENDERING
 * ========================================================================== */

function getFilteredProducts() {
  const q = normalizeVN(state.searchQuery);

  const filtered = state.products.filter((item) => {
    if (state.activeCategory !== "Tất cả" && item.phanLoai !== state.activeCategory) {
      return false;
    }

    if (state.activeStatus === "Bán chạy" && item.trangThai !== "Bán chạy") return false;
    if (state.activeStatus === "Món mới" && item.trangThai !== "Món mới") return false;
    if (state.activeStatus === "in-stock" && item.trangThai === "Hết hàng") return false;

    if (q) {
      const colorText = (item.colors || []).map((c) => c.name).join(" ");
      const haystack = normalizeVN(
        `${item.id} ${item.tenMon} ${item.phanLoai} ${item.moTa} ${item.chatLieu} ${colorText}`
      );
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  if (state.sortBy === "price-asc") {
    sorted.sort((a, b) => a.giaBan - b.giaBan);
  } else if (state.sortBy === "price-desc") {
    sorted.sort((a, b) => b.giaBan - a.giaBan);
  } else if (state.sortBy === "newest") {
    sorted.sort((a, b) => {
      const aNew = a.trangThai === "Món mới" ? 1 : 0;
      const bNew = b.trangThai === "Món mới" ? 1 : 0;
      if (bNew !== aNew) return bNew - aNew;
      return b.id.localeCompare(a.id);
    });
  } else {
    // featured: prioritize Bán chạy -> Món mới -> Có sẵn -> Hết hàng
    const weight = { "Bán chạy": 0, "Món mới": 1, "Có sẵn": 2, "Hết hàng": 3 };
    sorted.sort((a, b) => {
      const wa = weight[a.trangThai] ?? 2;
      const wb = weight[b.trangThai] ?? 2;
      if (wa !== wb) return wa - wb;
      return (b.sold || 0) - (a.sold || 0);
    });
  }

  return sorted;
}

function renderHeartIcon(filled) {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
}

function renderCatalog() {
  const grid = $("#product-grid");
  const emptyEl = $("#catalog-empty");
  const countEl = $("#catalog-count");
  if (!grid) return;

  const items = getFilteredProducts();
  const total = state.products.length;

  if (countEl) {
    countEl.textContent =
      items.length === total ? `${total} sản phẩm` : `${items.length} / ${total} sản phẩm`;
  }

  if (items.length === 0) {
    grid.innerHTML = "";
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;

  const html = items
    .map((item) => {
      const isSoldOut = item.trangThai === "Hết hàng";
      const isWishlisted = state.wishlist.includes(item.id);
      const badge = getStatusBadgeMeta(item.trangThai);
      const swatchesHtml = (item.colors || [])
        .slice(0, 4)
        .map(
          (color) =>
            `<span class="swatch-dot" style="background-color: ${escapeHtml(color.hex)}" title="${escapeHtml(color.name)}" aria-label="${escapeHtml(color.name)}"></span>`
        )
        .join("");

      const origPriceHtml =
        item.giaGoc && item.giaGoc > item.giaBan
          ? `<span class="product-orig-price">${formatVND(item.giaGoc)}</span>`
          : "";

      const metaText = isSoldOut
        ? `${escapeHtml(item.phanLoai)} • Tạm hết hàng`
        : `${escapeHtml(item.phanLoai)} • ★ ${Number(item.rating || 4.9).toFixed(1)} (${item.sold || 0})`;

      return `
        <article class="product-card${isSoldOut ? " is-soldout" : ""}" data-product-id="${escapeHtml(item.id)}">
          <div class="product-media" data-open-modal="${escapeHtml(item.id)}">
            <img src="${escapeHtml(item.linkAnh)}" alt="${escapeHtml(item.tenMon)}" loading="lazy">
            ${badge ? `<span class="product-badge ${badge.className}">${escapeHtml(badge.label)}</span>` : ""}
            <button
              type="button"
              class="product-wishlist-btn${isWishlisted ? " is-active" : ""}"
              data-toggle-wishlist="${escapeHtml(item.id)}"
              aria-label="${isWishlisted ? "Bỏ khỏi yêu thích" : "Thêm vào yêu thích"}"
              aria-pressed="${isWishlisted ? "true" : "false"}"
            >
              ${renderHeartIcon(isWishlisted)}
            </button>
            <button
              type="button"
              class="product-quick-add"
              data-quick-add="${escapeHtml(item.id)}"
              ${isSoldOut ? "disabled" : ""}
            >
              ${isSoldOut ? "Tạm hết hàng" : "+ Thêm nhanh"}
            </button>
          </div>
          <div class="product-info">
            <div class="product-swatches" aria-label="Màu sắc có sẵn">${swatchesHtml}</div>
            <h3 class="product-title" data-open-modal="${escapeHtml(item.id)}" tabindex="0" role="button">${escapeHtml(item.tenMon)}</h3>
            <div class="product-price-row">
              <span class="product-price">${formatVND(item.giaBan)}</span>
              ${origPriceHtml}
            </div>
            <p class="product-meta">${metaText}</p>
          </div>
        </article>
      `;
    })
    .join("");

  grid.innerHTML = html;
}

function resetCatalogFilters() {
  state.searchQuery = "";
  state.activeCategory = "Tất cả";
  state.activeStatus = "all";
  state.sortBy = "featured";

  const searchInput = $("#search-input");
  const clearBtn = $("#clear-search-btn");
  const sortSelect = $("#sort-select");

  if (searchInput) searchInput.value = "";
  if (clearBtn) clearBtn.hidden = true;
  if (sortSelect) sortSelect.value = "featured";

  $$("#category-filters [data-category]").forEach((btn) => {
    const active = btn.dataset.category === "Tất cả";
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  $$("#status-filters [data-status]").forEach((btn) => {
    const active = btn.dataset.status === "all";
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  renderCatalog();
}

/* ============================================================================
 * PRODUCT QUICK-VIEW MODAL
 * ========================================================================== */

function openProductModal(productId) {
  const product = getProductById(productId);
  const modal = $("#product-modal");
  if (!product || !modal) return;

  const isSoldOut = product.trangThai === "Hết hàng";
  const isWishlisted = state.wishlist.includes(product.id);
  const defaultColor = getDefaultColor(product);
  const defaultSize = getDefaultSize(product);

  state.modal = {
    productId: product.id,
    selectedColor: defaultColor,
    selectedSize: defaultSize,
    qty: 1
  };

  const img = $("#modal-img");
  if (img) {
    img.src = product.linkAnh;
    img.alt = product.tenMon;
    img.loading = "lazy";
  }

  const statusEl = $("#modal-status");
  if (statusEl) {
    const badge = getStatusBadgeMeta(product.trangThai);
    statusEl.textContent = product.trangThai;
    statusEl.className = "modal-status product-badge";
    if (badge) {
      statusEl.classList.add(badge.className);
    } else {
      statusEl.classList.add("badge-available");
    }
  }

  const setText = (sel, text) => {
    const el = $(sel);
    if (el) el.textContent = text;
  };

  setText("#modal-category", product.phanLoai);
  setText("#modal-title", product.tenMon);
  setText("#modal-sku", `Mã: ${product.id}`);
  setText("#modal-rating", `★ ${Number(product.rating || 4.9).toFixed(1)} • Đã bán ${product.sold || 0}`);
  setText("#modal-price", formatVND(product.giaBan));
  setText("#modal-desc", product.moTa);
  setText("#modal-material", product.chatLieu || "Chất liệu tuyển chọn cao cấp");
  setText("#modal-qty-value", "1");

  const origPriceEl = $("#modal-orig-price");
  if (origPriceEl) {
    if (product.giaGoc && product.giaGoc > product.giaBan) {
      origPriceEl.textContent = formatVND(product.giaGoc);
      origPriceEl.hidden = false;
    } else {
      origPriceEl.textContent = "";
      origPriceEl.hidden = true;
    }
  }

  // Render color pills
  const colorsEl = $("#modal-colors");
  if (colorsEl) {
    colorsEl.innerHTML = (product.colors || [])
      .map((color) => {
        const selected = color.name === defaultColor;
        return `
          <button
            type="button"
            role="radio"
            class="color-pill${selected ? " is-selected" : ""}"
            data-select-color="${escapeHtml(color.name)}"
            aria-checked="${selected ? "true" : "false"}"
          >
            <span class="swatch-dot" style="background-color: ${escapeHtml(color.hex)}"></span>
            <span>${escapeHtml(color.name)}</span>
          </button>
        `;
      })
      .join("");
  }

  // Render size pills
  const sizesEl = $("#modal-sizes");
  if (sizesEl) {
    sizesEl.innerHTML = (product.sizes || ["S", "M", "L", "XL"])
      .map((size) => {
        const selected = size === defaultSize;
        return `
          <button
            type="button"
            role="radio"
            class="size-pill${selected ? " is-selected" : ""}"
            data-select-size="${escapeHtml(size)}"
            aria-checked="${selected ? "true" : "false"}"
          >
            ${escapeHtml(size)}
          </button>
        `;
      })
      .join("");
  }

  // Collapse size guide panel cleanly on open
  const sizeGuidePanel = $("#size-guide-panel");
  const sizeGuideBtn = $("#open-size-guide-btn");
  if (sizeGuidePanel) sizeGuidePanel.hidden = true;
  if (sizeGuideBtn) sizeGuideBtn.setAttribute("aria-expanded", "false");

  // Add to cart button state
  const addBtn = $("#modal-add-cart-btn");
  if (addBtn) {
    addBtn.disabled = isSoldOut;
    addBtn.textContent = isSoldOut ? "Tạm hết hàng" : "Thêm vào giỏ hàng";
  }

  updateModalWishlistButton(isWishlisted);
  openLayer(modal);
}

function updateModalWishlistButton(isWishlisted) {
  const btn = $("#modal-wishlist-btn");
  if (!btn) return;
  btn.classList.toggle("is-active", isWishlisted);
  btn.setAttribute("aria-pressed", isWishlisted ? "true" : "false");
  btn.setAttribute("aria-label", isWishlisted ? "Đã lưu yêu thích" : "Lưu vào yêu thích");
  const labelSpan = btn.querySelector("span");
  if (labelSpan) {
    labelSpan.textContent = isWishlisted ? "Đã lưu" : "Yêu thích";
  }
}

/* ============================================================================
 * CART, VOUCHERS & CHECKOUT LOGIC
 * ========================================================================== */

function persistCart() {
  safeWriteStorage(STORAGE_KEYS.cart, state.cart);
}

function addToCart(productId, options = {}) {
  const product = getProductById(productId);
  if (!product) return false;
  if (product.trangThai === "Hết hàng") {
    showToast(`${product.tenMon} hiện đang tạm hết hàng.`, "error");
    return false;
  }

  const color = options.color || getDefaultColor(product);
  const size = options.size || getDefaultSize(product);
  const qty = Math.max(1, Math.min(20, Number(options.qty) || 1));
  const key = `${product.id}__${color}__${size}`;

  const existing = state.cart.find((entry) => entry.key === key);
  if (existing) {
    existing.qty = Math.min(20, existing.qty + qty);
  } else {
    state.cart.push({
      key,
      id: product.id,
      tenMon: product.tenMon,
      giaBan: product.giaBan,
      linkAnh: product.linkAnh,
      color,
      size,
      qty
    });
  }

  persistCart();
  renderCart();

  if (!options.silent) {
    showToast(`Đã thêm ${product.tenMon} (${size}) vào giỏ hàng`, "success");
  }
  return true;
}

function updateCartItemQty(key, delta) {
  const idx = state.cart.findIndex((item) => item.key === key);
  if (idx === -1) return;

  const nextQty = state.cart[idx].qty + delta;
  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else {
    state.cart[idx].qty = Math.min(20, nextQty);
  }

  persistCart();
  renderCart();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((item) => item.key !== key);
  persistCart();
  renderCart();
}

function calculateCartTotals() {
  const totalQty = state.cart.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
  const subtotal = state.cart.reduce(
    (sum, item) => sum + (Number(item.giaBan) || 0) * (Number(item.qty) || 1),
    0
  );

  let discount = 0;
  let voucherValid = false;
  let voucherMessage = "";
  let voucherIsError = false;
  const code = state.voucherCode;

  if (code) {
    if (subtotal === 0) {
      voucherMessage = "";
    } else if (code === "ROUTINE10") {
      discount = Math.round(subtotal * 0.1);
      voucherValid = true;
      voucherMessage = "Đã áp dụng ROUTINE10: Giảm 10% giá trị đơn hàng.";
    } else if (code === "FREESHIP") {
      voucherValid = true;
      voucherMessage = "Đã áp dụng FREESHIP: Miễn phí giao hàng toàn quốc.";
    } else if (code === "COMBO15") {
      if (totalQty >= 2) {
        discount = Math.round(subtotal * 0.15);
        voucherValid = true;
        voucherMessage = "Đã áp dụng COMBO15: Giảm 15% cho đơn từ 2 sản phẩm.";
      } else {
        voucherIsError = true;
        voucherMessage = "Cần từ 2 sản phẩm để áp dụng COMBO15";
      }
    } else {
      voucherIsError = true;
      voucherMessage = "Mã giảm giá không hợp lệ. Thử: ROUTINE10, FREESHIP hoặc COMBO15.";
    }
  }

  const baseShipping = subtotal === 0 || subtotal >= STORE_CONFIG.freeshipThreshold ? 0 : STORE_CONFIG.shippingFee;
  const shipping = code === "FREESHIP" && voucherValid ? 0 : baseShipping;
  const total = Math.max(0, subtotal - discount + shipping);

  return {
    totalQty,
    subtotal,
    discount,
    shipping,
    total,
    voucherCode: voucherValid ? code : "",
    voucherMessage,
    voucherIsError
  };
}

function updateBadge(selector, count) {
  const el = $(selector);
  if (!el) return;
  el.textContent = count > 99 ? "99+" : String(count);
  el.hidden = count <= 0;
}

function renderCart() {
  const totals = calculateCartTotals();

  updateBadge("#cart-badge", totals.totalQty);
  updateBadge("#mobile-cart-badge", totals.totalQty);

  // Free shipping progress bar
  const freeshipText = $("#freeship-text");
  const freeshipFill = $("#freeship-fill");
  const threshold = STORE_CONFIG.freeshipThreshold;

  if (freeshipText && freeshipFill) {
    if (totals.subtotal === 0) {
      freeshipText.textContent = `Miễn phí vận chuyển cho đơn từ ${formatVND(threshold)}`;
      freeshipFill.style.width = "0%";
    } else if (totals.shipping === 0) {
      freeshipText.textContent = "Bạn đã được Miễn phí vận chuyển cho đơn hàng này!";
      freeshipFill.style.width = "100%";
    } else {
      const remaining = Math.max(0, threshold - totals.subtotal);
      const pct = Math.min(100, Math.round((totals.subtotal / threshold) * 100));
      freeshipText.textContent = `Mua thêm ${formatVND(remaining)} để được Miễn phí vận chuyển`;
      freeshipFill.style.width = `${pct}%`;
    }
  }

  // Cart items list
  const listEl = $("#cart-items");
  const emptyEl = $("#cart-empty");
  const proceedBtn = $("#proceed-checkout-btn");

  if (listEl) {
    if (state.cart.length === 0) {
      listEl.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      if (proceedBtn) proceedBtn.disabled = true;
    } else {
      if (emptyEl) emptyEl.hidden = true;
      if (proceedBtn) proceedBtn.disabled = false;

      listEl.innerHTML = state.cart
        .map((item) => {
          const safeQty = Math.max(1, Number(item.qty) || 1);
          const safePrice = Number(item.giaBan) || 0;
          return `
          <div class="cart-item" data-cart-key="${escapeHtml(item.key)}">
            <img src="${escapeHtml(item.linkAnh)}" alt="${escapeHtml(item.tenMon)}" loading="lazy">
            <div class="cart-item-info">
              <h4 class="cart-item-title">${escapeHtml(item.tenMon)}</h4>
              <p class="cart-item-variant">${escapeHtml(item.color)} • Size ${escapeHtml(item.size)}</p>
              <span class="cart-item-price">${formatVND(safePrice * safeQty)}</span>
              <div class="cart-item-controls">
                <div class="cart-qty">
                  <button type="button" data-cart-dec="${escapeHtml(item.key)}" aria-label="Giảm số lượng">−</button>
                  <span>${safeQty}</span>
                  <button type="button" data-cart-inc="${escapeHtml(item.key)}" aria-label="Tăng số lượng">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-remove-cart="${escapeHtml(item.key)}" aria-label="Xóa sản phẩm">Xóa</button>
              </div>
            </div>
          </div>
        `;
        })
        .join("");
    }
  }

  // Voucher feedback
  const feedbackEl = $("#voucher-feedback");
  if (feedbackEl) {
    feedbackEl.textContent = totals.voucherMessage;
    feedbackEl.classList.toggle("is-error", totals.voucherIsError);
    feedbackEl.classList.toggle("is-success", Boolean(totals.voucherCode));
    feedbackEl.hidden = !totals.voucherMessage;
  }

  // Summary numbers
  const subtotalEl = $("#cart-subtotal");
  const discountRow = $("#cart-discount-row");
  const discountEl = $("#cart-discount");
  const shippingEl = $("#cart-shipping");
  const totalEl = $("#cart-total");

  if (subtotalEl) subtotalEl.textContent = formatVND(totals.subtotal);
  if (discountRow) discountRow.hidden = totals.discount <= 0;
  if (discountEl) discountEl.textContent = `−${formatVND(totals.discount)}`;
  if (shippingEl) {
    shippingEl.textContent = totals.subtotal === 0 ? "0₫" : totals.shipping === 0 ? "Miễn phí" : formatVND(totals.shipping);
  }
  if (totalEl) totalEl.textContent = formatVND(totals.total);

  renderCheckoutSummary(totals);
}

function setCartDrawerView(viewName) {
  const cartView = $("#cart-view");
  const checkoutView = $("#checkout-view");
  const successView = $("#order-success-view");
  const freeshipBar = $("#cart-drawer .freeship-bar");

  if (cartView) cartView.hidden = viewName !== "cart";
  if (checkoutView) checkoutView.hidden = viewName !== "checkout";
  if (successView) successView.hidden = viewName !== "success";
  if (freeshipBar) freeshipBar.hidden = viewName === "success";
}

function openCartDrawer(view = "cart") {
  renderCart();
  setCartDrawerView(view);
  openLayer($("#cart-drawer"));
}

function applyVoucherCode(rawCode, fromCopy = false) {
  const code = String(rawCode || "").trim().toUpperCase();
  const input = $("#voucher-input");
  if (input) input.value = code;

  if (!code) {
    state.voucherCode = "";
    renderCart();
    return;
  }

  state.voucherCode = code;
  const totals = calculateCartTotals();
  renderCart();

  if (state.cart.length === 0) {
    if (fromCopy) {
      showToast(`Đã sao chép mã ${code} — thêm sản phẩm vào giỏ để dùng ngay!`, "success");
    } else {
      showToast(`Đã lưu mã ${code}, sẽ tự áp dụng khi bạn thêm sản phẩm.`, "info");
    }
    return;
  }

  if (totals.voucherCode) {
    showToast(fromCopy ? `Đã sao chép & áp dụng mã ${code}!` : totals.voucherMessage, "success");
  } else if (totals.voucherMessage) {
    showToast(fromCopy ? `Đã sao chép mã ${code}. ${totals.voucherMessage}` : totals.voucherMessage, "error");
  }
}

function renderCheckoutSummary(totals = calculateCartTotals()) {
  const summaryEl = $("#checkout-summary");
  if (!summaryEl) return;

  if (state.cart.length === 0) {
    summaryEl.innerHTML = "";
    return;
  }

  const linesHtml = state.cart
    .map((item) => {
      const safeQty = Math.max(1, Number(item.qty) || 1);
      const safePrice = Number(item.giaBan) || 0;
      return `
      <div class="summary-row">
        <span>${escapeHtml(item.tenMon)} (${escapeHtml(item.color)}, ${escapeHtml(item.size)}) × ${safeQty}</span>
        <strong>${formatVND(safePrice * safeQty)}</strong>
      </div>
    `;
    })
    .join("");

  summaryEl.innerHTML = `
    <div class="summary-rows" style="border-top:0;padding:0;">
      ${linesHtml}
      ${totals.discount > 0 ? `<div class="summary-row summary-discount"><span>Giảm giá (${escapeHtml(totals.voucherCode)})</span><strong>−${formatVND(totals.discount)}</strong></div>` : ""}
      <div class="summary-row"><span>Vận chuyển</span><strong>${totals.shipping === 0 ? "Miễn phí" : formatVND(totals.shipping)}</strong></div>
      <div class="summary-row summary-total"><span>Tổng thanh toán</span><strong>${formatVND(totals.total)}</strong></div>
    </div>
  `;
}

function readAndValidateCheckoutForm() {
  const nameInput = $("#co-name");
  const phoneInput = $("#co-phone");
  const addressInput = $("#co-address");
  const noteInput = $("#co-note");
  const paymentChecked = $('input[name="payment"]:checked');

  const name = (nameInput ? nameInput.value : "").trim();
  const phone = cleanPhone(phoneInput ? phoneInput.value : "");
  const address = (addressInput ? addressInput.value : "").trim();
  const note = (noteInput ? noteInput.value : "").trim();
  const payment = paymentChecked ? paymentChecked.value : "COD";

  if (state.cart.length === 0) {
    showToast("Giỏ hàng của bạn đang trống.", "error");
    return null;
  }

  if (name.length < 2) {
    showToast("Vui lòng nhập họ tên người nhận (tối thiểu 2 ký tự).", "error");
    if (nameInput) nameInput.focus();
    return null;
  }

  if (!isValidVNPhone(phone)) {
    showToast("Số điện thoại không hợp lệ (cần 10 số, bắt đầu bằng 0).", "error");
    if (phoneInput) phoneInput.focus();
    return null;
  }

  if (address.length < 6) {
    showToast("Vui lòng nhập địa chỉ giao hàng chi tiết.", "error");
    if (addressInput) addressInput.focus();
    return null;
  }

  return { name, phone, address, note, payment };
}

function buildOrderSummaryText(order) {
  const itemLines = order.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.tenMon} (${item.color} - Size ${item.size}) x${item.qty}: ${formatVND(item.giaBan * item.qty)}`
    )
    .join("\n");

  const lines = [
    `ĐƠN HÀNG MỚI — ${STORE_CONFIG.name}`,
    `Mã đơn: ${order.code}`,
    `Thời gian: ${formatDateTimeVN(order.createdAt)}`,
    `--------------------------------`,
    `Khách hàng: ${order.customerName}`,
    `SĐT: ${order.customerPhone}`,
    `Địa chỉ: ${order.address}`,
    `Thanh toán: ${order.payment === "VietQR" ? "Chuyển khoản VietQR" : "Thanh toán khi nhận hàng (COD)"}`
  ];

  if (order.note) {
    lines.push(`Ghi chú: ${order.note}`);
  }

  lines.push(`--------------------------------`, itemLines, `--------------------------------`);
  lines.push(`Tạm tính: ${formatVND(order.subtotal)}`);
  if (order.discount > 0) {
    lines.push(`Mã giảm giá (${order.voucherCode}): -${formatVND(order.discount)}`);
  }
  lines.push(`Phí giao hàng: ${order.shipping === 0 ? "Miễn phí" : formatVND(order.shipping)}`);
  lines.push(`TỔNG CỘNG: ${formatVND(order.total)}`);

  return lines.join("\n");
}

async function submitToFormspree(payload) {
  if (!FORMSPREE_ENDPOINT || !FORMSPREE_ENDPOINT.trim()) return { skipped: true };
  try {
    const res = await fetch(FORMSPREE_ENDPOINT.trim(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    });
    return { ok: res.ok };
  } catch (_) {
    return { ok: false };
  }
}

function finalizeOrder(viaZalo = false) {
  const formData = readAndValidateCheckoutForm();
  if (!formData) return;

  const totals = calculateCartTotals();
  const order = {
    code: generateOrderCode(),
    createdAt: new Date().toISOString(),
    status: "Đã tiếp nhận",
    customerName: formData.name,
    customerPhone: formData.phone,
    address: formData.address,
    note: formData.note,
    payment: formData.payment,
    channel: viaZalo ? "Zalo" : "Website",
    items: state.cart.map((item) => ({
      ...item,
      giaBan: Number(item.giaBan) || 0,
      qty: Math.max(1, Number(item.qty) || 1)
    })),
    subtotal: totals.subtotal,
    discount: totals.discount,
    voucherCode: totals.voucherCode,
    shipping: totals.shipping,
    total: totals.total
  };

  // Save order locally
  state.orders.unshift(order);
  state.orders = state.orders.slice(0, 30);
  safeWriteStorage(STORAGE_KEYS.orders, state.orders);

  const summaryText = buildOrderSummaryText(order);
  state.lastReceiptText = summaryText;

  // Send asynchronously to Formspree if configured
  submitToFormspree({
    _subject: `[${STORE_CONFIG.name}] Đơn hàng ${order.code} - ${order.customerName}`,
    orderCode: order.code,
    customerName: order.customerName,
    customerPhone: order.customerPhone,
    address: order.address,
    payment: order.payment,
    note: order.note,
    total: order.total,
    summary: summaryText
  });

  // Render receipt screen
  const receiptCodeEl = $("#receipt-code");
  const receiptDetailsEl = $("#receipt-details");

  if (receiptCodeEl) receiptCodeEl.textContent = order.code;
  if (receiptDetailsEl) {
    const itemsList = order.items
      .map((item) => {
        const safeQty = Math.max(1, Number(item.qty) || 1);
        const safePrice = Number(item.giaBan) || 0;
        return `<div class="summary-row"><span>${escapeHtml(item.tenMon)} (${escapeHtml(item.color)}, ${escapeHtml(item.size)}) × ${safeQty}</span><strong>${formatVND(safePrice * safeQty)}</strong></div>`;
      })
      .join("");

    const vietQrNote =
      order.payment === "VietQR"
        ? `<p class="receipt-qr-note"><strong>Gợi ý chuyển khoản:</strong> ${escapeHtml(order.code.replace("#", ""))} ${escapeHtml(order.customerPhone)} — Nhân viên sẽ gửi mã VietQR qua Zalo ngay.</p>`
        : "";

    receiptDetailsEl.innerHTML = `
      <p><strong>Người nhận:</strong> ${escapeHtml(order.customerName)} — ${escapeHtml(order.customerPhone)}</p>
      <p><strong>Địa chỉ:</strong> ${escapeHtml(order.address)}</p>
      <p><strong>Thanh toán:</strong> ${order.payment === "VietQR" ? "Chuyển khoản VietQR" : "Thanh toán khi nhận hàng (COD)"}</p>
      ${order.note ? `<p><strong>Ghi chú:</strong> ${escapeHtml(order.note)}</p>` : ""}
      <div class="summary-rows" style="margin-top:10px;padding-bottom:6px;">
        ${itemsList}
        ${order.discount > 0 ? `<div class="summary-row summary-discount"><span>Mã giảm giá (${escapeHtml(order.voucherCode)})</span><strong>−${formatVND(order.discount)}</strong></div>` : ""}
        <div class="summary-row"><span>Vận chuyển</span><strong>${order.shipping === 0 ? "Miễn phí" : formatVND(order.shipping)}</strong></div>
        <div class="summary-row summary-total"><span>Tổng thanh toán</span><strong>${formatVND(order.total)}</strong></div>
      </div>
      ${vietQrNote}
    `;
  }

  // Clear cart & form
  state.cart = [];
  state.voucherCode = "";
  const voucherInput = $("#voucher-input");
  if (voucherInput) voucherInput.value = "";
  const checkoutForm = $("#checkout-form");
  if (checkoutForm) checkoutForm.reset();

  persistCart();
  renderCart();
  renderOrders();
  setCartDrawerView("success");

  if (viaZalo) {
    copyToClipboard(summaryText);
    showToast("Đã tạo đơn & sao chép nội dung — dán vào Zalo để chốt đơn nhanh!", "success");
    window.open(STORE_CONFIG.zaloUrl, "_blank", "noopener,noreferrer");
  } else {
    showToast(`Đặt hàng thành công! Mã đơn ${order.code}`, "success");
  }
}

/* ============================================================================
 * WISHLIST DRAWER
 * ========================================================================== */

function persistWishlist() {
  safeWriteStorage(STORAGE_KEYS.wishlist, state.wishlist);
}

function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(productId);
  if (idx > -1) {
    state.wishlist.splice(idx, 1);
    showToast(`Đã bỏ ${product.tenMon} khỏi yêu thích`, "info");
  } else {
    state.wishlist.unshift(productId);
    showToast(`Đã lưu ${product.tenMon} vào yêu thích`, "success");
  }

  persistWishlist();
  renderCatalog();
  renderWishlist();

  if (state.modal.productId === productId) {
    updateModalWishlistButton(state.wishlist.includes(productId));
  }
}

function renderWishlist() {
  const validIds = state.wishlist.filter((id) => Boolean(getProductById(id)));
  updateBadge("#wishlist-badge", validIds.length);
  updateBadge("#mobile-wishlist-badge", validIds.length);

  const container = $("#wishlist-items");
  const emptyEl = $("#wishlist-empty");
  if (!container) return;

  if (validIds.length === 0) {
    container.innerHTML = "";
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;

  container.innerHTML = validIds
    .map((id) => {
      const item = getProductById(id);
      const isSoldOut = item.trangThai === "Hết hàng";
      return `
        <div class="wishlist-item" data-wishlist-id="${escapeHtml(item.id)}">
          <img src="${escapeHtml(item.linkAnh)}" alt="${escapeHtml(item.tenMon)}" loading="lazy">
          <div class="wishlist-item-info">
            <h4 class="wishlist-item-title">${escapeHtml(item.tenMon)}</h4>
            <p class="wishlist-item-meta">${escapeHtml(item.phanLoai)}${isSoldOut ? " • Tạm hết hàng" : ""}</p>
            <span class="wishlist-item-price">${formatVND(item.giaBan)}</span>
            <div class="wishlist-item-actions">
              <button type="button" class="wishlist-add-btn" data-wishlist-quickview="${escapeHtml(item.id)}" ${isSoldOut ? "disabled" : ""}>
                ${isSoldOut ? "Tạm hết hàng" : "Chọn size"}
              </button>
              <button type="button" class="wishlist-remove-btn" data-wishlist-remove="${escapeHtml(item.id)}">Xóa</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

/* ============================================================================
 * ORDERS HISTORY DRAWER
 * ========================================================================== */

function renderOrders() {
  updateBadge("#orders-badge", state.orders.length);

  const listEl = $("#orders-list");
  const emptyEl = $("#orders-empty");
  if (!listEl) return;

  if (state.orders.length === 0) {
    listEl.innerHTML = "";
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;

  listEl.innerHTML = state.orders
    .map((order) => {
      const itemsListHtml = (order.items || [])
        .map((i) => {
          const safeQty = Math.max(1, Number(i.qty) || 1);
          return `<li>${escapeHtml(i.tenMon)} (${escapeHtml(i.color)}, ${escapeHtml(i.size)}) × ${safeQty}</li>`;
        })
        .join("");

      return `
        <article class="order-card">
          <div class="order-card-head">
            <strong class="order-card-code">${escapeHtml(order.code)}</strong>
            <span class="order-status-pill">${escapeHtml(order.status || "Đã tiếp nhận")}</span>
          </div>
          <div class="order-card-meta">
            ${escapeHtml(formatDateTimeVN(order.createdAt))} • ${order.payment === "VietQR" ? "Chuyển khoản VietQR" : "Thanh toán COD"}
          </div>
          <ul class="order-card-items">${itemsListHtml}</ul>
          <div class="order-card-foot">
            <strong class="order-card-total">${formatVND(order.total)}</strong>
            <button type="button" class="order-card-zalo" data-order-zalo="${escapeHtml(order.code)}">
              Nhắn Zalo kiểm tra đơn
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ============================================================================
 * LOOKBOOK ADD-ALL-IN-LOOK
 * ========================================================================== */

function addLookToCart(idsCsv) {
  const ids = String(idsCsv || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  let addedCount = 0;
  let skippedCount = 0;

  ids.forEach((id) => {
    const product = getProductById(id);
    if (!product) return;
    if (product.trangThai === "Hết hàng") {
      skippedCount += 1;
      return;
    }
    const ok = addToCart(id, { silent: true });
    if (ok) addedCount += 1;
  });

  if (addedCount > 0) {
    const note = skippedCount > 0 ? ` (${skippedCount} món tạm hết hàng)` : "";
    showToast(`Đã thêm trọn set (${addedCount} sản phẩm) vào giỏ hàng${note}`, "success");
    openCartDrawer("cart");
  } else {
    showToast("Các sản phẩm trong set này hiện đang tạm hết hàng.", "error");
  }
}

/* ============================================================================
 * CONTACT FORM
 * ========================================================================== */

async function handleContactSubmit(event) {
  event.preventDefault();

  const nameInput = $("#ct-name");
  const phoneInput = $("#ct-phone");
  const topicInput = $("#ct-topic");
  const messageInput = $("#ct-message");
  const submitBtn = $("#ct-submit-btn");
  const statusEl = $("#ct-status");

  const name = (nameInput ? nameInput.value : "").trim();
  const phone = cleanPhone(phoneInput ? phoneInput.value : "");
  const topic = (topicInput ? topicInput.value : "Tư vấn sản phẩm").trim();
  const message = (messageInput ? messageInput.value : "").trim();

  if (name.length < 2) {
    showToast("Vui lòng nhập tên của bạn.", "error");
    if (nameInput) nameInput.focus();
    return;
  }

  if (!isValidVNPhone(phone)) {
    showToast("Vui lòng nhập số điện thoại 10 số hợp lệ.", "error");
    if (phoneInput) phoneInput.focus();
    return;
  }

  const originalBtnText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi...";
  }

  const result = await submitToFormspree({
    _subject: `[${STORE_CONFIG.name}] Liên hệ: ${topic} - ${name}`,
    name,
    phone,
    topic,
    message
  });

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText || "Gửi yêu cầu tư vấn";
  }

  if (!result.skipped && !result.ok) {
    if (statusEl) {
      statusEl.textContent = `Gửi yêu cầu chưa thành công. Vui lòng thử lại hoặc nhắn trực tiếp Zalo ${STORE_CONFIG.phoneDisplay}.`;
      statusEl.hidden = false;
      statusEl.classList.remove("is-success");
      statusEl.classList.add("is-error");
    }
    showToast("Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc nhắn Zalo.", "error");
    return;
  }

  if (statusEl) {
    statusEl.textContent = `Cảm ơn ${name}! ROUTINE Studio đã nhận thông tin và sẽ liên hệ số ${phone} trong ít phút.`;
    statusEl.hidden = false;
    statusEl.classList.remove("is-error");
    statusEl.classList.add("is-success");
  }

  showToast("Đã gửi yêu cầu tư vấn thành công!", "success");
  event.target.reset();
}

/* ============================================================================
 * MOBILE BOTTOM NAV & HEADER NAVIGATION
 * ========================================================================== */

function setActiveMobileNav(navName) {
  $$("#mobile-bottom-nav [data-nav]").forEach((btn) => {
    const active = btn.dataset.nav === navName;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-current", active ? "page" : "false");
  });
}

function focusCatalogSearch() {
  closeAllLayers();
  const catalog = $("#catalog");
  const searchInput = $("#search-input");
  if (catalog) {
    catalog.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (searchInput) {
    setTimeout(() => {
      searchInput.focus({ preventScroll: true });
    }, 300);
  }
}

/* ============================================================================
 * EVENT BINDINGS
 * ========================================================================== */

function bindEvents() {
  // Search input
  const searchInput = $("#search-input");
  const clearSearchBtn = $("#clear-search-btn");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      if (clearSearchBtn) clearSearchBtn.hidden = !searchInput.value.trim();
      renderCatalog();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      state.searchQuery = "";
      clearSearchBtn.hidden = true;
      renderCatalog();
      searchInput.focus();
    });
  }

  // Category filters
  const catFilters = $("#category-filters");
  if (catFilters) {
    catFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.activeCategory = btn.dataset.category || "Tất cả";
      $$("[data-category]", catFilters).forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderCatalog();
    });
  }

  // Status filters
  const statusFilters = $("#status-filters");
  if (statusFilters) {
    statusFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-status]");
      if (!btn) return;
      state.activeStatus = btn.dataset.status || "all";
      $$("[data-status]", statusFilters).forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderCatalog();
    });
  }

  // Sort select
  const sortSelect = $("#sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sortBy = sortSelect.value || "featured";
      renderCatalog();
    });
  }

  // Reset filters
  const resetBtn = $("#reset-filters-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetCatalogFilters);
  }

  // Product grid delegated clicks & keyboard activation
  const productGrid = $("#product-grid");
  if (productGrid) {
    productGrid.addEventListener("click", (e) => {
      const wishlistBtn = e.target.closest("[data-toggle-wishlist]");
      if (wishlistBtn) {
        e.stopPropagation();
        toggleWishlist(wishlistBtn.dataset.toggleWishlist);
        return;
      }

      const quickAddBtn = e.target.closest("[data-quick-add]");
      if (quickAddBtn) {
        e.stopPropagation();
        if (!quickAddBtn.disabled) {
          addToCart(quickAddBtn.dataset.quickAdd);
        }
        return;
      }

      const openTarget = e.target.closest("[data-open-modal]");
      if (openTarget) {
        openProductModal(openTarget.dataset.openModal);
      }
    });

    productGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const titleTrigger = e.target.closest("[data-open-modal]");
      if (titleTrigger && !e.target.closest("button")) {
        e.preventDefault();
        openProductModal(titleTrigger.dataset.openModal);
      }
    });
  }

  // Global delegated clicks: voucher copy, lookbook quickview, lookbook add-set, overlays
  document.addEventListener("click", (e) => {
    const voucherBtn = e.target.closest("[data-copy-voucher]");
    if (voucherBtn) {
      const code = String(voucherBtn.dataset.copyVoucher || "").trim().toUpperCase();
      if (code) {
        copyToClipboard(code);
        applyVoucherCode(code, true);
      }
      return;
    }

    const lookQuickview = e.target.closest("[data-quickview]");
    if (lookQuickview) {
      openProductModal(lookQuickview.dataset.quickview);
      return;
    }

    const addLookBtn = e.target.closest("[data-add-look]");
    if (addLookBtn) {
      addLookToCart(addLookBtn.dataset.addLook);
      return;
    }

    const closeModalTarget = e.target.closest("[data-close-modal]");
    if (closeModalTarget) {
      const modalId = closeModalTarget.dataset.closeModal;
      closeLayer(document.getElementById(modalId));
      return;
    }

    const closeDrawerTarget = e.target.closest("[data-close-drawer]");
    if (closeDrawerTarget) {
      const drawerId = closeDrawerTarget.dataset.closeDrawer;
      closeLayer(document.getElementById(drawerId));
      if (drawerId === "cart-drawer") {
        setCartDrawerView("cart");
      }
    }
  });

  // Escape key closes any open modal/drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllLayers();
      setCartDrawerView("cart");
    }
  });

  // Quick-view modal controls
  const closeModalBtn = $("#close-product-modal");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => closeLayer($("#product-modal")));
  }

  const modalColors = $("#modal-colors");
  if (modalColors) {
    modalColors.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-select-color]");
      if (!btn) return;
      state.modal.selectedColor = btn.dataset.selectColor;
      $$(".color-pill", modalColors).forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-selected", active);
        el.setAttribute("aria-checked", active ? "true" : "false");
      });
    });
  }

  const modalSizes = $("#modal-sizes");
  if (modalSizes) {
    modalSizes.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-select-size]");
      if (!btn) return;
      state.modal.selectedSize = btn.dataset.selectSize;
      $$(".size-pill", modalSizes).forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-selected", active);
        el.setAttribute("aria-checked", active ? "true" : "false");
      });
    });
  }

  const sizeGuideBtn = $("#open-size-guide-btn");
  const sizeGuidePanel = $("#size-guide-panel");
  if (sizeGuideBtn && sizeGuidePanel) {
    sizeGuideBtn.addEventListener("click", () => {
      const nextHidden = !sizeGuidePanel.hidden;
      sizeGuidePanel.hidden = nextHidden;
      sizeGuideBtn.setAttribute("aria-expanded", nextHidden ? "false" : "true");
    });
  }

  const qtyMinus = $("#modal-qty-minus");
  const qtyPlus = $("#modal-qty-plus");
  const qtyValue = $("#modal-qty-value");

  if (qtyMinus && qtyValue) {
    qtyMinus.addEventListener("click", () => {
      state.modal.qty = Math.max(1, state.modal.qty - 1);
      qtyValue.textContent = String(state.modal.qty);
    });
  }

  if (qtyPlus && qtyValue) {
    qtyPlus.addEventListener("click", () => {
      state.modal.qty = Math.min(20, state.modal.qty + 1);
      qtyValue.textContent = String(state.modal.qty);
    });
  }

  const modalAddCartBtn = $("#modal-add-cart-btn");
  if (modalAddCartBtn) {
    modalAddCartBtn.addEventListener("click", () => {
      if (!state.modal.productId) return;
      const ok = addToCart(state.modal.productId, {
        color: state.modal.selectedColor,
        size: state.modal.selectedSize,
        qty: state.modal.qty
      });
      if (ok) {
        closeLayer($("#product-modal"));
        openCartDrawer("cart");
      }
    });
  }

  const modalZaloBtn = $("#modal-zalo-btn");
  if (modalZaloBtn) {
    modalZaloBtn.addEventListener("click", () => {
      const product = getProductById(state.modal.productId);
      if (!product) return;
      const inquiry = `Xin chào ${STORE_CONFIG.name}, mình muốn tư vấn & đặt sản phẩm: ${product.tenMon} (Mã ${product.id}) — Màu: ${state.modal.selectedColor}, Size: ${state.modal.selectedSize}, SL: ${state.modal.qty}, Giá: ${formatVND(product.giaBan)}.`;
      copyToClipboard(inquiry);
      showToast("Đã sao chép thông tin sản phẩm — dán vào Zalo để được tư vấn ngay!", "success");
      window.open(STORE_CONFIG.zaloUrl, "_blank", "noopener,noreferrer");
    });
  }

  const modalWishlistBtn = $("#modal-wishlist-btn");
  if (modalWishlistBtn) {
    modalWishlistBtn.addEventListener("click", () => {
      if (state.modal.productId) {
        toggleWishlist(state.modal.productId);
      }
    });
  }

  // Header action buttons
  const openSearchBtn = $("#open-search-btn");
  if (openSearchBtn) {
    openSearchBtn.addEventListener("click", focusCatalogSearch);
  }

  const openCartBtn = $("#open-cart-btn");
  if (openCartBtn) {
    openCartBtn.addEventListener("click", () => openCartDrawer("cart"));
  }

  const openWishlistBtn = $("#open-wishlist-btn");
  if (openWishlistBtn) {
    openWishlistBtn.addEventListener("click", () => {
      renderWishlist();
      openLayer($("#wishlist-drawer"));
    });
  }

  const openOrdersBtn = $("#open-orders-btn");
  if (openOrdersBtn) {
    openOrdersBtn.addEventListener("click", () => {
      renderOrders();
      openLayer($("#orders-drawer"));
    });
  }

  // Cart drawer controls
  const closeCartBtn = $("#close-cart-btn");
  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", () => {
      closeLayer($("#cart-drawer"));
      setCartDrawerView("cart");
    });
  }

  const cartItemsEl = $("#cart-items");
  if (cartItemsEl) {
    cartItemsEl.addEventListener("click", (e) => {
      const incBtn = e.target.closest("[data-cart-inc]");
      if (incBtn) {
        updateCartItemQty(incBtn.dataset.cartInc, 1);
        return;
      }
      const decBtn = e.target.closest("[data-cart-dec]");
      if (decBtn) {
        updateCartItemQty(decBtn.dataset.cartDec, -1);
        return;
      }
      const removeBtn = e.target.closest("[data-remove-cart]");
      if (removeBtn) {
        removeCartItem(removeBtn.dataset.removeCart);
      }
    });
  }

  const applyVoucherBtn = $("#apply-voucher-btn");
  const voucherInput = $("#voucher-input");
  if (applyVoucherBtn && voucherInput) {
    applyVoucherBtn.addEventListener("click", () => {
      applyVoucherCode(voucherInput.value);
    });
    voucherInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyVoucherCode(voucherInput.value);
      }
    });
  }

  const proceedCheckoutBtn = $("#proceed-checkout-btn");
  if (proceedCheckoutBtn) {
    proceedCheckoutBtn.addEventListener("click", () => {
      if (state.cart.length === 0) {
        showToast("Hãy thêm sản phẩm vào giỏ hàng trước khi thanh toán.", "info");
        return;
      }
      renderCheckoutSummary();
      setCartDrawerView("checkout");
      const nameInput = $("#co-name");
      if (nameInput) nameInput.focus();
    });
  }

  const backToCartBtn = $("#back-to-cart-btn");
  if (backToCartBtn) {
    backToCartBtn.addEventListener("click", () => setCartDrawerView("cart"));
  }

  const checkoutForm = $("#checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      finalizeOrder(false);
    });
  }

  const submitOrderBtn = $("#submit-order-btn");
  if (submitOrderBtn && !checkoutForm) {
    submitOrderBtn.addEventListener("click", () => finalizeOrder(false));
  }

  const submitZaloBtn = $("#submit-zalo-btn");
  if (submitZaloBtn) {
    submitZaloBtn.addEventListener("click", (e) => {
      e.preventDefault();
      finalizeOrder(true);
    });
  }

  const copyReceiptBtn = $("#copy-receipt-btn");
  if (copyReceiptBtn) {
    copyReceiptBtn.addEventListener("click", async () => {
      if (!state.lastReceiptText) return;
      await copyToClipboard(state.lastReceiptText);
      showToast("Đã sao chép thông tin đơn hàng!", "success");
    });
  }

  const openZaloReceiptBtn = $("#open-zalo-receipt-btn");
  if (openZaloReceiptBtn) {
    openZaloReceiptBtn.addEventListener("click", () => {
      if (state.lastReceiptText) {
        copyToClipboard(state.lastReceiptText);
      }
      showToast("Đã sao chép mã đơn — gửi qua Zalo để xác nhận nhanh!", "success");
    });
  }

  const continueShoppingBtn = $("#continue-shopping-btn");
  if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener("click", () => {
      closeLayer($("#cart-drawer"));
      setCartDrawerView("cart");
    });
  }

  // Wishlist drawer controls
  const closeWishlistBtn = $("#close-wishlist-btn");
  if (closeWishlistBtn) {
    closeWishlistBtn.addEventListener("click", () => closeLayer($("#wishlist-drawer")));
  }

  const wishlistItemsEl = $("#wishlist-items");
  if (wishlistItemsEl) {
    wishlistItemsEl.addEventListener("click", (e) => {
      const quickBtn = e.target.closest("[data-wishlist-quickview]");
      if (quickBtn) {
        const id = quickBtn.dataset.wishlistQuickview;
        closeLayer($("#wishlist-drawer"));
        openProductModal(id);
        return;
      }
      const removeBtn = e.target.closest("[data-wishlist-remove]");
      if (removeBtn) {
        toggleWishlist(removeBtn.dataset.wishlistRemove);
      }
    });
  }

  // Orders drawer controls
  const closeOrdersBtn = $("#close-orders-btn");
  if (closeOrdersBtn) {
    closeOrdersBtn.addEventListener("click", () => closeLayer($("#orders-drawer")));
  }

  const ordersListEl = $("#orders-list");
  if (ordersListEl) {
    ordersListEl.addEventListener("click", (e) => {
      const zaloOrderBtn = e.target.closest("[data-order-zalo]");
      if (!zaloOrderBtn) return;
      const code = zaloOrderBtn.dataset.orderZalo;
      const order = state.orders.find((o) => o.code === code);
      const msg = order
        ? `Xin chào ${STORE_CONFIG.name}, mình muốn kiểm tra trạng thái đơn hàng ${order.code} (SĐT ${order.customerPhone}, tổng ${formatVND(order.total)}).`
        : `Xin chào ${STORE_CONFIG.name}, mình muốn kiểm tra đơn hàng ${code}.`;
      copyToClipboard(msg);
      showToast(`Đã sao chép mã đơn ${code} — dán vào Zalo để kiểm tra!`, "success");
      window.open(STORE_CONFIG.zaloUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Contact form
  const contactForm = $("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactSubmit);
  }

  // Mobile Bottom Nav
  const mobileNav = $("#mobile-bottom-nav");
  if (mobileNav) {
    mobileNav.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-nav]");
      if (!btn) return;
      const target = btn.dataset.nav;

      if (target === "home") {
        closeAllLayers();
        setActiveMobileNav("home");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (target === "catalog") {
        closeAllLayers();
        setActiveMobileNav("catalog");
        const catalog = $("#catalog");
        if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (target === "search") {
        setActiveMobileNav("search");
        focusCatalogSearch();
      } else if (target === "wishlist") {
        setActiveMobileNav("wishlist");
        renderWishlist();
        openLayer($("#wishlist-drawer"));
      } else if (target === "cart") {
        setActiveMobileNav("cart");
        openCartDrawer("cart");
      }
    });
  }
}

/* ============================================================================
 * INITIALIZATION
 * ========================================================================== */

function init() {
  const storedCart = safeReadStorage(STORAGE_KEYS.cart, []);
  state.cart = Array.isArray(storedCart)
    ? storedCart
        .filter((item) => item && item.id && item.key)
        .map((item) => ({
          ...item,
          giaBan: Number(item.giaBan) || 0,
          qty: Math.max(1, Math.min(20, Number(item.qty) || 1)),
          linkAnh: /^assets\/prod-\d+\.png$/i.test(String(item.linkAnh || ""))
            ? String(item.linkAnh).replace(/\.png$/i, ".jpg")
            : String(item.linkAnh || "")
        }))
    : [];

  const storedWishlist = safeReadStorage(STORAGE_KEYS.wishlist, []);
  state.wishlist = Array.isArray(storedWishlist) ? storedWishlist : [];

  const storedOrders = safeReadStorage(STORAGE_KEYS.orders, []);
  state.orders = Array.isArray(storedOrders) ? storedOrders : [];

  bindEvents();
  renderCart();
  renderOrders();
  loadProducts();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
