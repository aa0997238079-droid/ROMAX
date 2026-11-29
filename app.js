const categories = [
  { id: "apps", name: "شحن التطبيقات", subtitle: "APP RECHARGING", symbol: "↗", accent: "#48c8ff" },
  { id: "games", name: "الألعاب", subtitle: "GAMES", symbol: "✦", accent: "#a683ff" },
  { id: "cards", name: "بطاقات رقمية", subtitle: "DIGITAL CARDS", symbol: "◈", accent: "#63aaff" },
  { id: "connectivity", name: "البيانات والاتصال", subtitle: "DATA & CONNECTIVITY", symbol: "⌁", accent: "#55d8dc" },
  { id: "digital-banks", name: "البنوك الرقمية", subtitle: "DIGITAL BANKS", symbol: "▣", accent: "#b69aff" },
  { id: "software-activation", name: "تفعيل البرامج", subtitle: "SOFTWARE", symbol: "</>", accent: "#68d6bc" },
  { id: "social", name: "سوشيال ميديا", subtitle: "SOCIAL MEDIA", symbol: "◎", accent: "#63bdff" },
  { id: "vip-frames", name: "إطارات VIP", subtitle: "VIP FRAMES", symbol: "◇", accent: "#f0b5ff" },
  { id: "programming", name: "برمجة وتصميم", subtitle: "PROGRAMMING", symbol: "{ }", accent: "#80c6ff" }
];

const defaultProducts = [
  { id: "google-play", name: "رصيد Google Play", description: "شحن رصيد للتطبيقات والألعاب", category: "apps", price: 5, unit: "كوينز", minQuantity: 10, maxQuantity: 10000, quantityStep: 10, unitPrices: { regular: 0.42, vip: 0.40, agent: 0.38 }, tag: "شحن تطبيقات", symbol: "GP", artGlow: "rgba(197, 154, 84, .28)", symbolColor: "#e0bd7d" },
  { id: "pubg-uc", name: "شحن PUBG Mobile", description: "شدات PUBG Mobile لحسابك", category: "games", price: 9, unit: "شدة", minQuantity: 30, maxQuantity: 3600, quantityStep: 30, unitPrices: { regular: 0.012, vip: 0.0114, agent: 0.0108 }, tag: "الأكثر طلبًا", symbol: "PUBG", artGlow: "rgba(204, 139, 56, .30)", symbolColor: "#e5bd75" },
  { id: "free-fire", name: "جواهر Free Fire", description: "اشحن جواهر فري فاير", category: "games", price: 5, unit: "ألماسة", minQuantity: 100, maxQuantity: 10000, quantityStep: 100, unitPrices: { regular: 0.009, vip: 0.0085, agent: 0.0081 }, tag: "شحن ألعاب", symbol: "✦", artGlow: "rgba(181, 78, 56, .24)", symbolColor: "#e59a74" },
  { id: "playstation", name: "بطاقة PlayStation", description: "رصيد رقمي لمتجر PlayStation", category: "cards", price: 10, tag: "بطاقة رقمية", symbol: "PS", artGlow: "rgba(197, 154, 84, .30)", symbolColor: "#dbc17d" },
  { id: "data-bundle", name: "باقات بيانات واتصال", description: "اختر الباقة المناسبة لرقمك", category: "connectivity", price: 5, tag: "بيانات واتصال", symbol: "5G", artGlow: "rgba(170, 136, 74, .25)", symbolColor: "#d8c28d" },
  { id: "digital-wallet", name: "خدمات البنوك الرقمية", description: "خدمات رقمية حسب توفر المزوّد", category: "digital-banks", price: 10, tag: "خدمة رقمية", symbol: "▣", artGlow: "rgba(197, 154, 84, .28)", symbolColor: "#e0bd7d" },
  { id: "software-license", name: "ترخيص برنامج أصلي", description: "تفعيل رسمي حسب المنتج والجهاز", category: "software-activation", price: 25, tag: "ترخيص رسمي", symbol: "</>", artGlow: "rgba(170, 136, 74, .26)", symbolColor: "#dbc17d" },
  { id: "social-design", name: "تصميم محتوى سوشيال ميديا", description: "تصاميم لمنشورات حسابك", category: "social", price: 12, tag: "خدمة تصميم", symbol: "◎", artGlow: "rgba(197, 154, 84, .25)", symbolColor: "#e0bd7d" },
  { id: "vip-frame", name: "إطار حساب VIP", description: "إطارات رقمية حسب اللعبة المتاحة", category: "vip-frames", price: 3, tag: "VIP", symbol: "◇", artGlow: "rgba(181, 78, 56, .22)", symbolColor: "#e59a74" },
  { id: "web-development", name: "برمجة موقع إلكتروني", description: "تطوير موقع يناسب احتياجك", category: "programming", price: 120, tag: "حسب الطلب", symbol: "{ }", artGlow: "rgba(197, 154, 84, .30)", symbolColor: "#e0bd7d" }
].map((product, index) => ({
  ...product,
  categoryLabel: categories.find((category) => category.id === product.category).name,
  artBg: index % 2 === 0 ? "#211a14" : "#1d1b17"
}));

let products = loadProducts();
let orders = loadOrders();
let selectedProductId = null;
const categoryTabs = document.querySelector("#category-tabs");
const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const emptyState = document.querySelector("#empty-state");
const resultsLabel = document.querySelector("#results-label");
const siteMenu = document.querySelector("#site-menu");
const menuBackdrop = document.querySelector("#menu-backdrop");
const toast = document.querySelector("#toast");
const ordersTable = document.querySelector("#orders-table");
const orderCount = document.querySelector("#orderCount");
const adminCategory = document.querySelector("#admin-category");
const adminProductsTable = document.querySelector("#admin-products-table");
const buyDialog = document.querySelector("#buy-dialog");
const buyForm = document.querySelector("#buy-form");
let activeCategory = "all";
let activeTab = "store";
let toastTimeout;
let currency = localStorage.getItem("roma-store-currency") || "USD";
let exchangeRates = loadExchangeRates();
let walletBalance = loadWalletBalance();
let deposits = loadDeposits();
let withdrawals = loadWithdrawals();
let paymentAccounts = loadPaymentAccounts();
let adminUnlocked = false;
const adminLockDialog = document.querySelector("#admin-lock-dialog");
let broadcastMessage = localStorage.getItem("roma-broadcast-message") || "";
const apiConfig = {
  enabled: false,
  baseUrl: "",
  submitOrderEndpoint: "/provider/orders",
  statusEndpoint: "/provider/orders"
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function demoHash(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function getAdminLockHash() {
  const saved = localStorage.getItem("roma-admin-lock-hash");
  if (saved) return saved;
  const defaultHash = demoHash("0900000000");
  localStorage.setItem("roma-admin-lock-hash", defaultHash);
  return defaultHash;
}

function requestAdminAccess() {
  if (adminUnlocked) {
    switchTab("admin");
    return;
  }
  document.querySelector("#admin-phone-input").value = "";
  adminLockDialog.showModal();
  document.querySelector("#admin-phone-input").focus();
}

function lockAdmin() {
  adminUnlocked = false;
  switchTab("store");
  showToast("تم قفل لوحة الإدارة.");
}

function loadExchangeRates() {
  try {
    const saved = JSON.parse(localStorage.getItem("roma-store-rates") || "null");
    if (saved && Number.isFinite(Number(saved.SYP)) && Number.isFinite(Number(saved.EGP))) {
      return { USD: 1, SYP: Number(saved.SYP), EGP: Number(saved.EGP) };
    }
  } catch (error) {
    console.error("تعذر تحميل أسعار الصرف.", error);
  }
  return { USD: 1, SYP: 13500, EGP: 50 };
}

function loadWalletBalance() {
  const value = Number(localStorage.getItem("roma-store-wallet") || "0");
  return Number.isFinite(value) && value >= 0 ? value : 0;
}

function loadDeposits() {
  try {
    const saved = JSON.parse(localStorage.getItem("roma-store-deposits") || "[]");
    return Array.isArray(saved) ? saved.filter((item) =>
      item && typeof item.id === "string" && typeof item.transactionId === "string" &&
      Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 &&
      typeof item.status === "string"
    ) : [];
  } catch (error) {
    console.error("تعذر تحميل طلبات الإيداع.", error);
    return [];
  }
}

function loadWithdrawals() {
  try {
    const saved = JSON.parse(localStorage.getItem("roma-store-withdrawals") || "[]");
    return Array.isArray(saved) ? saved.filter((item) =>
      item && typeof item.id === "string" &&
      typeof item.account === "string" &&
      typeof item.methodLabel === "string" &&
      typeof item.status === "string" &&
      Number.isFinite(Number(item.amount)) &&
      Number(item.amount) > 0
    ) : [];
  } catch (error) {
    console.error("تعذر تحميل طلبات السحب.", error);
    return [];
  }
}

function persistWithdrawals(nextWithdrawals) {
  try {
    localStorage.setItem("roma-store-withdrawals", JSON.stringify(nextWithdrawals));
    withdrawals = nextWithdrawals;
    return true;
  } catch (error) {
    console.error("تعذر حفظ طلبات السحب.", error);
    showToast("تعذر حفظ طلب السحب.");
    return false;
  }
}

function loadPaymentAccounts() {
  try {
    const saved = JSON.parse(localStorage.getItem("roma-payment-accounts") || "null");
    if (saved && typeof saved.sham === "string" && typeof saved.cash === "string" && typeof saved.usdt === "string") {
      return { ...saved, pyramid: typeof saved.pyramid === "string" ? saved.pyramid : "0900000000" };
    }
  } catch (error) {
    console.error("تعذر تحميل حسابات الدفع.", error);
  }
  return {
    sham: "0dd9dd6047d2eecb9bd71658ad4dc53d",
    cash: "0900000000",
    pyramid: "0900000000",
    usdt: "عنوان USDT لم يضاف بعد"
  };
}

function persistPaymentAccounts() {
  try {
    localStorage.setItem("roma-payment-accounts", JSON.stringify(paymentAccounts));
    return true;
  } catch (error) {
    console.error("تعذر حفظ حسابات الدفع.", error);
    showToast("تعذر حفظ حسابات الاستلام.");
    return false;
  }
}

function persistExchangeRates() {
  localStorage.setItem("roma-store-rates", JSON.stringify(exchangeRates));
}

function persistWalletBalance() {
  localStorage.setItem("roma-store-wallet", String(walletBalance));
}

function persistDeposits(nextDeposits) {
  try {
    localStorage.setItem("roma-store-deposits", JSON.stringify(nextDeposits));
    deposits = nextDeposits;
    return true;
  } catch (error) {
    console.error("تعذر حفظ طلبات الإيداع.", error);
    showToast("تعذر حفظ الطلب محليًا.");
    return false;
  }
}

function readReceiptPreview(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }
    if (!file.type.startsWith("image/")) {
      reject(new Error("يجب اختيار ملف صورة."));
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      reject(new Error("حجم الصورة كبير. استخدم صورة أصغر من 8 ميجابايت."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const scale = Math.min(1, 720 / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.onerror = () => reject(new Error("تعذر قراءة صورة الإيصال."));
      image.src = reader.result;
    };
    reader.onerror = () => reject(new Error("تعذر قراءة ملف الإيصال."));
    reader.readAsDataURL(file);
  });
}

function updateMethodInfo() {
  const methodSelect = document.querySelector("#deposit-method");
  if (!methodSelect) return;
  const method = methodSelect.value;
  const methodAccount = document.querySelector("#method-account");
  const methodNote = document.querySelector("#method-note");
  const methodLabels = {
    sham: "شام كاش (Sham Cash)",
    syriatel: "سيريتل كاش (Syriatel Cash)",
    pyramid: "الهرم (Pyramid)",
    vodafone: "فودافون كاش (Vodafone Cash)",
    usdt: "USDT (TRC20)"
  };
  if (method === "sham") {
    methodAccount.textContent = paymentAccounts.sham;
    methodNote.textContent = "حوّل المبلغ بالدولار إلى حساب شام كاش ثم أدخل رقم الإشعار.";
  } else if (method === "pyramid") {
    methodAccount.textContent = paymentAccounts.pyramid;
    methodNote.textContent = "حوّل المبلغ إلى حساب الهرم ثم أدخل رقم الإشعار.";
  } else if (method === "usdt") {
    methodAccount.textContent = paymentAccounts.usdt;
    methodNote.textContent = "حوّل USDT عبر شبكة TRC20 ثم أدخل رقم مرجع العملية.";
  } else {
    methodAccount.textContent = paymentAccounts.cash;
    methodNote.textContent = `حوّل المبلغ إلى حساب ${methodLabels[method]} ثم أدخل رقم الإشعار.`;
  }
}

function loadProducts() {
  try {
    const saved = localStorage.getItem("roma-store-products");
    if (!saved) return defaultProducts;
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new TypeError("قائمة المنتجات المحفوظة ليست مصفوفة.");
    return parsed.filter((product) =>
      product &&
      typeof product.id === "string" &&
      typeof product.name === "string" &&
      product.name.trim().length > 0 &&
      product.name.length <= 90 &&
      categories.some((category) => category.id === product.category) &&
      Number.isFinite(Number(product.price)) &&
      Number(product.price) > 0
    ).map((product) => {
      const category = categories.find((entry) => entry.id === product.category);
      const defaults = defaultProducts.find((entry) => entry.id === product.id);
      return {
        id: product.id,
        name: product.name.trim(),
        description: typeof product.description === "string" ? product.description.slice(0, 160) : "باقة رقمية حسب الطلب",
        category: product.category,
        categoryLabel: category.name,
        price: Number(product.price),
        unit: typeof product.unit === "string" && product.unit ? product.unit : (defaults?.unit || ""),
        minQuantity: Number.isFinite(Number(product.minQuantity)) ? Number(product.minQuantity) : (defaults?.minQuantity || null),
        maxQuantity: Number.isFinite(Number(product.maxQuantity)) ? Number(product.maxQuantity) : (defaults?.maxQuantity || null),
        quantityStep: Number.isFinite(Number(product.quantityStep)) ? Number(product.quantityStep) : (defaults?.quantityStep || null),
        unitPrices: product.unitPrices && typeof product.unitPrices === "object"
          ? {
              regular: Number(product.unitPrices.regular) || Number(product.price),
              vip: Number(product.unitPrices.vip) || Number(product.price),
              agent: Number(product.unitPrices.agent) || Number(product.price)
            }
          : (defaults?.unitPrices || null),
        tag: typeof product.tag === "string" ? product.tag.slice(0, 40) : "باقة رقمية",
        symbol: category.symbol,
        artBg: "#211a14",
        artGlow: "rgba(197, 154, 84, .28)",
        symbolColor: category.accent
      };
    });
  } catch (error) {
    console.error("تعذر تحميل قائمة المنتجات المحلية.", error);
    return defaultProducts;
  }
}

function loadOrders() {
  try {
    const saved = localStorage.getItem("roma-store-orders");
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new TypeError("قائمة الطلبات المحفوظة ليست مصفوفة.");
    return parsed.filter((order) =>
      order &&
      typeof order.id === "string" &&
      typeof order.productName === "string" &&
      typeof order.playerId === "string" &&
      typeof order.transactionId === "string" &&
      typeof order.status === "string" &&
      Number.isFinite(Number(order.price))
    );
  } catch (error) {
    console.error("تعذر تحميل سجل الطلبات المحلي.", error);
    return [];
  }
}

function persistProducts(nextProducts) {
  try {
    localStorage.setItem("roma-store-products", JSON.stringify(nextProducts));
    products = nextProducts;
    return true;
  } catch (error) {
    console.error("تعذر حفظ المنتجات المحلية.", error);
    showToast("تعذر حفظ التغييرات على هذا الجهاز.");
    return false;
  }
}

function persistOrders(nextOrders) {
  try {
    localStorage.setItem("roma-store-orders", JSON.stringify(nextOrders));
    orders = nextOrders;
    return true;
  } catch (error) {
    console.error("تعذر حفظ الطلب محليًا.", error);
    showToast("لم يُحفظ الطلب. تحقق من مساحة التخزين وحاول مجددًا.");
    return false;
  }
}

function getAccountRank() {
  if (walletBalance >= 100) return "agent";
  if (walletBalance >= 25) return "vip";
  return "regular";
}

function getAccountRankLabel(rank = getAccountRank()) {
  return rank === "agent" ? "وكيل" : rank === "vip" ? "VIP" : "عادي";
}

function isFreeQuantityProduct(product) {
  return Boolean(product.unit && product.minQuantity && product.maxQuantity && product.quantityStep);
}

function getUnitPrice(product) {
  if (!isFreeQuantityProduct(product)) return Number(product.price);
  const rank = getAccountRank();
  return Number(product.unitPrices?.[rank] ?? product.price);
}

function formatPrice(price) {
  if (currency === "SYP") {
    return `${(price * exchangeRates.SYP).toLocaleString("ar-SY", { maximumFractionDigits: 0 })} ل.س`;
  }
  if (currency === "EGP") {
    return `${(price * exchangeRates.EGP).toLocaleString("ar-EG", { maximumFractionDigits: 2 })} ج.م`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
  }).format(price);
}

async function submitOrderToProvider(order) {
  if (!apiConfig.enabled || !apiConfig.baseUrl) return null;
  try {
    const response = await fetch(`${apiConfig.baseUrl}${apiConfig.submitOrderEndpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        packageId: order.packageId,
        playerId: order.playerId,
        amountUsd: order.price,
        quantity: order.quantity,
        unit: order.unit,
        transactionId: order.transactionId || ""
      })
    });
    if (!response.ok) throw new Error(`Provider returned ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("تعذر إرسال الطلب إلى مزود الشحن.", error);
    return { status: "مرفوض", error: "provider_unavailable" };
  }
}

function applyProviderOrderResult(orderId, result) {
  if (!result) return;
  const normalizedStatus = result.status === "completed" ? "تم التنفيذ"
    : result.status === "rejected" ? "مرفوض"
    : "قيد التنفيذ";

  const order = orders.find((item) => item.id === orderId);
  if (!order) return;
  let nextOrders = orders.map((item) =>
    item.id === orderId ? { ...item, status: normalizedStatus, providerReference: result.providerReference || item.providerReference } : item
  );

  if (normalizedStatus === "مرفوض" && !order.refunded) {
    walletBalance += Number(order.price);
    persistWalletBalance();
    nextOrders = nextOrders.map((item) =>
      item.id === orderId ? { ...item, refunded: true } : item
    );
  }

  persistOrders(nextOrders);
  renderOrders();
  renderWalletAndDeposits();
}

function renderBroadcast() {
  const banner = document.querySelector("#broadcast-banner");
  const input = document.querySelector("#broadcast-text");
  banner.textContent = broadcastMessage;
  banner.hidden = !broadcastMessage.trim();
  if (input && document.activeElement !== input) input.value = broadcastMessage;
}

function calculateDepositPreview() {
  const input = document.querySelector("#deposit-amount");
  const preview = document.querySelector("#deposit-calculator");
  if (!input || !preview) return;
  const amount = Number(input.value);
  if (!Number.isFinite(amount) || amount <= 0) {
    preview.hidden = true;
    preview.textContent = "";
    return;
  }
  const syp = amount * exchangeRates.SYP;
  const egp = amount * exchangeRates.EGP;
  preview.hidden = false;
  preview.textContent = `${formatPrice(amount)} = ${syp.toLocaleString("ar-SY", { maximumFractionDigits: 0 })} ل.س / ${egp.toLocaleString("ar-EG", { maximumFractionDigits: 2 })} ج.م`;
}

function renderCategories() {
  categoryTabs.innerHTML = [
    `<button class="category-tab active" data-category="all" type="button">الكل <span>${String(products.length).padStart(2, "0")}</span></button>`,
    ...categories.map((category) => `<button class="category-tab" data-category="${category.id}" type="button">${category.name}</button>`)
  ].join("");
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("ar");
  const visible = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = `${product.name} ${product.description} ${product.categoryLabel}`
      .toLocaleLowerCase("ar")
      .includes(query);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-art" style="--art-bg:${product.artBg};--art-glow:${product.artGlow};--symbol-color:${product.symbolColor}">
        <span class="product-tag">${escapeHtml(product.tag)}</span>
        <span class="product-symbol">${escapeHtml(product.symbol)}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${escapeHtml(product.categoryLabel)}</span>
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.description)}</p>
        <div class="product-bottom">
          <span class="product-price">${isFreeQuantityProduct(product)
            ? `${formatPrice(getUnitPrice(product))} / ${escapeHtml(product.unit)}`
            : formatPrice(product.price)}</span>
          <div class="product-actions">
            <button class="buy-now-button" type="button" data-buy="${escapeHtml(product.id)}">شحن الآن</button>
          </div>
        </div>
      </div>
    </article>
  `).join("");
  emptyState.hidden = visible.length > 0;
  resultsLabel.textContent = query
    ? `نتائج البحث: ${visible.length}`
    : activeCategory === "all" ? "عرض جميع المنتجات" : `عرض ${visible.length} منتجات`;
}

function renderOrders() {
  orderCount.textContent = orders.length.toLocaleString("ar-SA");
  ordersTable.innerHTML = orders.length
    ? orders.map((order) => `
      <tr>
        <td>${escapeHtml(order.id)}</td>
        <td>${escapeHtml(order.productName)}${order.quantity ? ` — ${order.quantity} ${escapeHtml(order.unit || "")}` : ""}</td>
        <td>${escapeHtml(order.playerId)}</td>
        <td>${escapeHtml(order.transactionId)}</td>
        <td><span class="order-status">${escapeHtml(order.status)}</span></td>
        <td>
          ${["قيد المراجعة والتنفيذ", "تم خصم الرصيد - قيد التنفيذ"].includes(order.status)
            ? `<button type="button" class="small-action danger-action" data-cancel-order="${escapeHtml(order.id)}">إلغاء</button>`
            : '<span class="muted-inline">—</span>'}
        </td>
      </tr>
    `).join("")
    : '<tr><td colspan="6" class="table-empty">لا توجد طلبات بعد.</td></tr>';
}

function renderAdminProducts() {
  adminCategory.innerHTML = categories.map((category) =>
    `<option value="${category.id}">${escapeHtml(category.name)}</option>`
  ).join("");

  adminProductsTable.innerHTML = products.length
    ? products.map((product) => `
      <tr>
        <td>${escapeHtml(product.name)}</td>
        <td>${escapeHtml(product.categoryLabel)}</td>
        <td>${formatPrice(product.price)}</td>
        <td>
          <div class="price-editor">
            <input type="number" min="0.01" step="0.01" value="${product.price}" aria-label="السعر الجديد لـ ${escapeHtml(product.name)}">
            <button type="button" class="small-action" data-save-price="${escapeHtml(product.id)}">حفظ</button>
          </div>
        </td>
      </tr>
    `).join("")
    : '<tr><td colspan="4" class="table-empty">لا توجد منتجات.</td></tr>';
}

function renderWalletAndDeposits() {
  const badge = document.querySelector("#wallet-badge");
  badge.hidden = false;
  document.querySelector("#wallet-balance").textContent = formatPrice(walletBalance);
  document.querySelector("#wallet-page-balance").textContent = formatPrice(walletBalance);
  document.querySelector("#home-wallet-balance").textContent = formatPrice(walletBalance);
  const accountLevel = document.querySelector("#account-level");
  accountLevel.innerHTML = walletBalance >= 100
    ? "<i></i> حساب وكيل"
    : walletBalance >= 25
      ? "<i></i> حساب VIP"
      : "<i></i> حساب عادي";
  document.querySelector("#currency-select").value = currency;
  document.querySelector("#rate-syp").value = String(exchangeRates.SYP);
  document.querySelector("#rate-egp").value = String(exchangeRates.EGP);
  document.querySelector("#account-sham").value = paymentAccounts.sham;
  document.querySelector("#account-cash").value = paymentAccounts.cash;
  document.querySelector("#account-pyramid").value = paymentAccounts.pyramid;
  document.querySelector("#account-usdt").value = paymentAccounts.usdt;
  updateMethodInfo();

  const pendingCount = deposits.filter((deposit) => deposit.status === "قيد المراجعة").length;
  const pendingWithdrawalCount = withdrawals.filter((withdrawal) => withdrawal.status === "قيد المراجعة").length;
  const adminBadge = document.querySelector("#admin-deposit-badge");
  adminBadge.hidden = pendingCount === 0;
  adminBadge.textContent = pendingCount.toLocaleString("ar-SA");
  const tabBadge = document.querySelector("#admin-badge-count");
  tabBadge.hidden = pendingCount === 0;
  tabBadge.textContent = pendingCount.toLocaleString("ar-SA");
  tabBadge.hidden = pendingCount === 0 && pendingWithdrawalCount === 0;
  tabBadge.textContent = (pendingCount + pendingWithdrawalCount).toLocaleString("ar-SA");
  const withdrawBadge = document.querySelector("#admin-withdraw-badge");
  withdrawBadge.hidden = pendingWithdrawalCount === 0;
  withdrawBadge.textContent = pendingWithdrawalCount.toLocaleString("ar-SA");

  const depositsTable = document.querySelector("#admin-deposits-table");
  depositsTable.innerHTML = deposits.length
    ? deposits.map((deposit) => `
      <tr>
        <td>${escapeHtml(deposit.owner || "عميل محلي")}</td>
        <td>${escapeHtml(deposit.methodLabel || "شام كاش")}</td>
        <td>${formatPrice(deposit.amount)}</td>
        <td>${escapeHtml(deposit.transactionId)}</td>
        <td>
          ${deposit.receipt
            ? `<button type="button" class="receipt-thumb-button" data-view-receipt="${escapeHtml(deposit.id)}" aria-label="عرض إيصال التحويل"><img class="receipt-thumb" src="${deposit.receipt}" alt="إيصال التحويل"></button>`
            : '<span class="muted-inline">لا يوجد</span>'}
        </td>
        <td>
          ${deposit.status === "قيد المراجعة"
            ? `<button type="button" class="small-action" data-approve-deposit="${escapeHtml(deposit.id)}">اعتماد</button>
               <button type="button" class="small-action danger-action" data-reject-deposit="${escapeHtml(deposit.id)}">رفض</button>`
            : `<span class="order-status">${escapeHtml(deposit.status)}</span>`}
        </td>
      </tr>
    `).join("")
    : '<tr><td colspan="6" class="table-empty">لا توجد طلبات إيداع.</td></tr>';

  const userDepositsTable = document.querySelector("#user-deposits-table");
  userDepositsTable.innerHTML = deposits.length
    ? deposits.map((deposit) => `
      <tr>
        <td>${escapeHtml(deposit.dateLabel || "-")}</td>
        <td>${escapeHtml(deposit.methodLabel || "شام كاش")}</td>
        <td>${formatPrice(deposit.amount)}</td>
        <td>${escapeHtml(deposit.transactionId)}</td>
        <td><span class="order-status">${escapeHtml(deposit.status)}</span></td>
        <td>
          ${deposit.status === "قيد المراجعة"
            ? `<button type="button" class="small-action danger-action" data-cancel-deposit="${escapeHtml(deposit.id)}">إلغاء</button>`
            : '<span class="muted-inline">—</span>'}
        </td>
      </tr>
    `).join("")
    : '<tr><td colspan="6" class="table-empty">لا توجد إيداعات سابقة.</td></tr>';

  const withdrawalsTable = document.querySelector("#withdrawals-table");
  withdrawalsTable.innerHTML = withdrawals.length
    ? withdrawals.map((withdrawal) => `
      <tr>
        <td>${escapeHtml(withdrawal.dateLabel || "-")}</td>
        <td>${escapeHtml(withdrawal.methodLabel)}</td>
        <td>${formatPrice(withdrawal.amount)}</td>
        <td>${escapeHtml(withdrawal.account)}</td>
        <td><span class="order-status">${escapeHtml(withdrawal.status)}</span></td>
        <td>${withdrawal.status === "قيد المراجعة"
          ? `<button type="button" class="small-action danger-action" data-cancel-withdrawal="${escapeHtml(withdrawal.id)}">إلغاء</button>`
          : '<span class="muted-inline">—</span>'}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="6" class="table-empty">لا توجد طلبات سحب.</td></tr>';

  const adminWithdrawalsTable = document.querySelector("#admin-withdrawals-table");
  adminWithdrawalsTable.innerHTML = withdrawals.length
    ? withdrawals.map((withdrawal) => `
      <tr>
        <td>${escapeHtml(withdrawal.owner || "عميل محلي")}</td>
        <td>${escapeHtml(withdrawal.methodLabel)}</td>
        <td>${formatPrice(withdrawal.amount)}</td>
        <td>${escapeHtml(withdrawal.account)}</td>
        <td><span class="order-status">${escapeHtml(withdrawal.status)}</span></td>
        <td>${withdrawal.status === "قيد المراجعة"
          ? `<button type="button" class="small-action" data-approve-withdrawal="${escapeHtml(withdrawal.id)}">اعتماد</button>
             <button type="button" class="small-action danger-action" data-reject-withdrawal="${escapeHtml(withdrawal.id)}">رفض</button>`
          : '<span class="muted-inline">—</span>'}</td>
      </tr>
    `).join("")
    : '<tr><td colspan="6" class="table-empty">لا توجد طلبات سحب.</td></tr>';

  const adminOrdersTable = document.querySelector("#admin-orders-table");
  adminOrdersTable.innerHTML = orders.length
    ? orders.map((order) => `
      <tr>
        <td>${escapeHtml(order.id)}</td>
      <td>${escapeHtml(order.productName)}${order.quantity ? ` — ${order.quantity} ${escapeHtml(order.unit || "")}` : ""}</td>
        <td>${escapeHtml(order.playerId)}</td>
        <td>${escapeHtml(order.transactionId)}</td>
        <td>
          <span class="order-status">${escapeHtml(order.status)}</span>
          <div class="order-actions">
            ${["قيد المراجعة والتنفيذ", "تم خصم الرصيد - قيد التنفيذ"].includes(order.status)
              ? `<button type="button" class="small-action" data-complete-order="${escapeHtml(order.id)}">تم التنفيذ</button>
                 <button type="button" class="small-action" data-reject-order="${escapeHtml(order.id)}">رفض</button>
                 <button type="button" class="small-action danger-action" data-cancel-order="${escapeHtml(order.id)}">إلغاء</button>`
              : ""}
          </div>
        </td>
      </tr>
    `).join("")
    : '<tr><td colspan="5" class="table-empty">لا توجد طلبات شحن واردة.</td></tr>';
}

function openBuyDialog(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) {
    showToast("تعذر العثور على المنتج. حدّث الصفحة وحاول مجددًا.");
    return;
  }
  selectedProductId = product.id;
  buyForm.reset();
  document.querySelector("#buy-product-name").textContent = product.name;
  const quantityBox = document.querySelector("#quantity-purchase");
  const quantityInput = document.querySelector("#purchase-quantity");
  if (isFreeQuantityProduct(product)) {
    quantityBox.hidden = false;
    quantityInput.min = String(product.minQuantity);
    quantityInput.max = String(product.maxQuantity);
    quantityInput.step = String(product.quantityStep);
    quantityInput.value = String(product.minQuantity);
    document.querySelector("#purchase-unit-label").textContent =
      `${product.unit} • حساب ${getAccountRankLabel()}`;
    document.querySelector("#quantity-limits").textContent =
      `الحد الأدنى ${product.minQuantity} — الحد الأقصى ${product.maxQuantity} ${product.unit} • الزيادة ${product.quantityStep}`;
    updatePurchaseTotal();
  } else {
    quantityBox.hidden = true;
    document.querySelector("#buy-product-price").textContent =
      `المبلغ المطلوب: ${formatPrice(product.price)}`;
  }
  buyDialog.showModal();
  document.querySelector("#player-id").focus();
}

function updatePurchaseTotal() {
  const product = products.find((entry) => entry.id === selectedProductId);
  if (!product) return;
  const quantityInput = document.querySelector("#purchase-quantity");
  let quantity = Number(quantityInput.value);
  if (!Number.isFinite(quantity)) quantity = product.minQuantity;
  quantity = Math.round(quantity);
  quantityInput.value = String(quantity);
  const total = quantity * getUnitPrice(product);
  document.querySelector("#buy-product-price").textContent =
    `سعر الوحدة: ${formatPrice(getUnitPrice(product))} لكل ${product.unit}`;
  document.querySelector("#purchase-total").textContent = formatPrice(total);
  quantityInput.setAttribute("aria-invalid", String(
    quantity < product.minQuantity || quantity > product.maxQuantity
  ));
}

document.querySelector("#quantity-minus").addEventListener("click", () => {
  const product = products.find((entry) => entry.id === selectedProductId);
  if (!product) return;
  const input = document.querySelector("#purchase-quantity");
  const next = Math.max(product.minQuantity, Number(input.value) - product.quantityStep);
  input.value = String(next);
  updatePurchaseTotal();
});

document.querySelector("#quantity-plus").addEventListener("click", () => {
  const product = products.find((entry) => entry.id === selectedProductId);
  if (!product) return;
  const input = document.querySelector("#purchase-quantity");
  const next = Math.min(product.maxQuantity, Number(input.value) + product.quantityStep);
  input.value = String(next);
  updatePurchaseTotal();
});

document.querySelector("#purchase-quantity").addEventListener("input", updatePurchaseTotal);

function switchTab(tab) {
  const validTabs = ["store", "wallet", "orders", "admin"];
  if (!validTabs.includes(tab)) return;
  if (tab === "admin" && !adminUnlocked) {
    requestAdminAccess();
    return;
  }
  if (tab !== "admin" && activeTab === "admin") {
    adminUnlocked = false;
  }
  activeTab = tab;
  document.querySelector("#tabStore").hidden = tab !== "store";
  document.querySelector("#tabWallet").hidden = tab !== "wallet";
  document.querySelector("#tabOrders").hidden = tab !== "orders";
  document.querySelector("#tabAdmin").hidden = tab !== "admin";
  document.querySelectorAll(".workspace-tab").forEach((button) => {
    const active = button.dataset.tab === tab;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  });
  if (tab === "orders") renderOrders();
  if (tab === "admin") {
    renderAdminProducts();
    renderWalletAndDeposits();
  }
  if (tab === "wallet") renderWalletAndDeposits();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function setMenuOpen(open) {
  siteMenu.classList.toggle("open", open);
  siteMenu.setAttribute("aria-hidden", String(!open));
  menuBackdrop.hidden = !open;
  document.body.style.overflow = open ? "hidden" : "";
  if (open) document.querySelector("#menu-close").focus();
}

function selectCategory(categoryId) {
  activeCategory = categoryId;
  document.querySelectorAll(".category-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.category === categoryId));
  renderProducts();
}

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectCategory(button.dataset.category);
});

searchInput.addEventListener("input", renderProducts);

document.querySelectorAll("[data-wallet-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-wallet-tab]").forEach((tab) => tab.classList.toggle("active", tab === button));
    document.querySelectorAll("[data-wallet-view]").forEach((view) => {
      view.hidden = view.dataset.walletView !== button.dataset.walletTab;
    });
  });
});

document.querySelector("#deposit-amount").addEventListener("input", calculateDepositPreview);

document.querySelectorAll("[data-admin-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-admin-tab]").forEach((tab) => tab.classList.toggle("active", tab === button));
    const target = button.dataset.adminTab === "broadcast" ? "overview" : button.dataset.adminTab;
    document.querySelectorAll("[data-admin-view]").forEach((view) => {
      view.hidden = view.dataset.adminView !== target;
    });
  });
});

productGrid.addEventListener("click", (event) => {
  const buyButton = event.target.closest("[data-buy]");
  if (buyButton) {
    openBuyDialog(buyButton.dataset.buy);
    return;
  }
  const card = event.target.closest(".product-card");
  if (card) {
    const buy = card.querySelector("[data-buy]");
    if (buy) openBuyDialog(buy.dataset.buy);
    return;
  }
});

document.querySelectorAll(".workspace-tab").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.tab === "admin") requestAdminAccess();
    else switchTab(button.dataset.tab);
  });
});

document.querySelectorAll("[data-bottom-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    const tab = button.dataset.bottomTab;
    document.querySelectorAll("[data-bottom-tab]").forEach((item) => item.classList.toggle("active", item === button));
    if (tab === "store") {
      switchTab("store");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (tab === "transfers") {
      switchTab("wallet");
      document.querySelectorAll("[data-wallet-tab]").forEach((walletTab) => {
        walletTab.classList.toggle("active", walletTab.dataset.walletTab === "withdraw");
      });
      document.querySelectorAll("[data-wallet-view]").forEach((view) => {
        view.hidden = view.dataset.walletView !== "withdraw";
      });
    } else {
      switchTab(tab);
    }
  });
});

document.querySelector("#bottom-support").addEventListener("click", () => {
  window.open("https://wa.me/963959847113", "_blank", "noopener,noreferrer");
});

buyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const product = products.find((entry) => entry.id === selectedProductId);
  const playerId = document.querySelector("#player-id").value.trim();
  const transactionId = document.querySelector("#transaction-id").value.trim();
  if (!product || !playerId) {
    showToast("أدخل معرّف الحساب.");
    return;
  }
  let quantity = 1;
  let totalPrice = Number(product.price);
  if (isFreeQuantityProduct(product)) {
    quantity = Number(document.querySelector("#purchase-quantity").value);
    if (!Number.isInteger(quantity) ||
        quantity < product.minQuantity ||
        quantity > product.maxQuantity ||
        (quantity - product.minQuantity) % product.quantityStep !== 0) {
      showToast(`أدخل كمية من ${product.minQuantity} إلى ${product.maxQuantity} وبزيادات ${product.quantityStep}.`);
      return;
    }
    totalPrice = quantity * getUnitPrice(product);
  }
  if (walletBalance < totalPrice) {
    showToast(`رصيد المحفظة غير كافٍ. المطلوب ${formatPrice(totalPrice)}.`);
    return;
  }

  const order = {
    id: `#${Date.now()}`,
    productName: product.name,
    packageId: product.id,
    playerId,
    transactionId,
    quantity: isFreeQuantityProduct(product) ? quantity : undefined,
    unit: isFreeQuantityProduct(product) ? product.unit : undefined,
    price: totalPrice,
    status: "تم خصم الرصيد - قيد التنفيذ"
  };
  if (!persistOrders([order, ...orders])) return;
  walletBalance = Math.max(0, walletBalance - totalPrice);
  persistWalletBalance();

  buyDialog.close();
  buyForm.reset();
  selectedProductId = null;
  renderOrders();
  switchTab("orders");
  showToast(`حُفظ الطلب ${order.id} محليًا. أرسل الإيصال عبر واتساب لتأكيده.`);

  const providerResult = await submitOrderToProvider(order);
  if (providerResult) applyProviderOrderResult(order.id, providerResult);
});

document.querySelector("#lock-admin-button").addEventListener("click", lockAdmin);

document.querySelector("#broadcast-form").addEventListener("submit", (event) => {
  event.preventDefault();
  broadcastMessage = document.querySelector("#broadcast-text").value.trim();
  if (broadcastMessage) localStorage.setItem("roma-broadcast-message", broadcastMessage);
  else localStorage.removeItem("roma-broadcast-message");
  renderBroadcast();
  showToast(broadcastMessage ? "تم تحديث شريط الإذاعة." : "الإعلان فارغ.");
});

document.querySelector("#broadcast-clear").addEventListener("click", () => {
  broadcastMessage = "";
  localStorage.removeItem("roma-broadcast-message");
  document.querySelector("#broadcast-text").value = "";
  renderBroadcast();
  showToast("تم إخفاء الإعلان.");
});

let balanceVisible = true;
document.querySelector("#balance-toggle").addEventListener("click", (event) => {
  balanceVisible = !balanceVisible;
  const balanceValue = document.querySelector("#home-wallet-balance");
  balanceValue.textContent = balanceVisible ? formatPrice(walletBalance) : "••••••";
  event.currentTarget.setAttribute("aria-pressed", String(balanceVisible));
  event.currentTarget.setAttribute("aria-label", balanceVisible ? "إخفاء الرصيد" : "إظهار الرصيد");
});

document.querySelector("#home-charge-wallet").addEventListener("click", () => switchTab("wallet"));
document.querySelector("#home-open-wallet").addEventListener("click", () => switchTab("wallet"));

const homeSearch = document.querySelector("#home-service-search");
const homeSearchClear = document.querySelector("#home-search-clear");
const homeSearchResults = document.querySelector("#home-search-results");

function renderHomeSearch(query) {
  const normalized = query.trim().toLocaleLowerCase("ar");
  if (!normalized) {
    homeSearchResults.hidden = true;
    homeSearchClear.hidden = true;
    homeSearchResults.innerHTML = "";
    return;
  }
  const results = [
    ...categories.map((category) => ({ title: category.name, subtitle: "قسم", type: "category", value: category.id })),
    ...products.map((product) => ({ title: product.name, subtitle: product.categoryLabel, type: "product", value: product.id }))
  ].filter((item) => `${item.title} ${item.subtitle}`.toLocaleLowerCase("ar").includes(normalized)).slice(0, 8);

  homeSearchClear.hidden = false;
  homeSearchResults.hidden = results.length === 0;
  homeSearchResults.innerHTML = results.map((item) => `
    <button type="button" class="home-search-result" data-home-result-type="${item.type}" data-home-result-value="${escapeHtml(item.value)}">
      <span>${escapeHtml(item.title)}</span><small>${escapeHtml(item.subtitle)}</small>
    </button>
  `).join("");
}

homeSearch.addEventListener("input", () => renderHomeSearch(homeSearch.value));
homeSearchClear.addEventListener("click", () => {
  homeSearch.value = "";
  renderHomeSearch("");
  homeSearch.focus();
});
homeSearchResults.addEventListener("click", (event) => {
  const button = event.target.closest("[data-home-result-type]");
  if (!button) return;
  if (button.dataset.homeResultType === "category") selectCategory(button.dataset.homeResultValue);
  else {
    const product = products.find((item) => item.id === button.dataset.homeResultValue);
    if (product) openBuyDialog(product.id);
  }
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
  homeSearchResults.hidden = true;
});

document.querySelectorAll("[data-jump-category]").forEach((button) => {
  button.addEventListener("click", () => {
    selectCategory(button.dataset.jumpCategory);
    document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
  });
});

let promoIndex = 0;
const promoTrack = document.querySelector("#promo-track");
const promoDots = document.querySelectorAll("[data-promo-slide]");

function showPromo(index) {
  promoIndex = (index + promoDots.length) % promoDots.length;
  promoTrack.style.transform = `translateX(${promoIndex * 100}%)`;
  promoDots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === promoIndex));
}

promoDots.forEach((dot) => {
  dot.addEventListener("click", () => showPromo(Number(dot.dataset.promoSlide)));
});
window.setInterval(() => showPromo(promoIndex + 1), 5000);

document.querySelector("#admin-lock-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const phone = document.querySelector("#admin-phone-input").value.trim();
  if (!phone) {
    showToast("أدخل رقم القفل.");
    return;
  }
  if (demoHash(phone) !== getAdminLockHash()) {
    showToast("رقم القفل غير صحيح.");
    document.querySelector("#admin-phone-input").select();
    return;
  }
  adminUnlocked = true;
  adminLockDialog.close();
  switchTab("admin");
  showToast("تم فتح لوحة الإدارة.");
});

document.querySelector("#admin-phone-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const phone = document.querySelector("#new-admin-phone").value.trim();
  if (!phone) {
    showToast("أدخل رقمًا للقفل.");
    return;
  }
  localStorage.setItem("roma-admin-lock-hash", demoHash(phone));
  event.currentTarget.reset();
  adminUnlocked = false;
  showToast("تم تحديث رقم القفل. ستحتاج إدخال الرقم الجديد عند الفتح.");
  switchTab("store");
});

document.querySelector("#admin-product-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const categoryId = adminCategory.value;
  const nameInput = document.querySelector("#admin-product-name");
  const priceInput = document.querySelector("#admin-product-price");
  const name = nameInput.value.trim();
  const price = Number(priceInput.value);
  const category = categories.find((entry) => entry.id === categoryId);
  if (!category || !name || name.length > 90 || !Number.isFinite(price) || price <= 0) {
    showToast("أدخل اسم المنتج واختر قسمًا وسعرًا صحيحًا.");
    return;
  }

  const product = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    description: "باقة رقمية حسب الطلب",
    category: category.id,
    categoryLabel: category.name,
    price,
    tag: "باقة جديدة",
    symbol: category.symbol,
    artBg: "#211a14",
    artGlow: "rgba(197, 154, 84, .28)",
    symbolColor: category.accent
  };
  if (!persistProducts([product, ...products])) return;

  event.currentTarget.reset();
  renderCategories();
  renderProducts();
  renderAdminProducts();
  showToast("أُضيف المنتج إلى قائمة هذا المتصفح.");
});

adminProductsTable.addEventListener("click", (event) => {
  const button = event.target.closest("[data-save-price]");
  if (!button) return;
  const row = button.closest("tr");
  const nextPrice = Number(row.querySelector("input").value);
  if (!Number.isFinite(nextPrice) || nextPrice <= 0) {
    showToast("أدخل سعرًا صحيحًا أكبر من صفر.");
    return;
  }
  const productId = button.dataset.savePrice;
  const nextProducts = products.map((product) =>
    product.id === productId ? { ...product, price: nextPrice } : product
  );
  if (!persistProducts(nextProducts)) return;
  renderCategories();
  renderProducts();
  renderAdminProducts();
  showToast("تم تحديث السعر محليًا.");
});

document.querySelector("#currency-select").addEventListener("change", (event) => {
  currency = event.target.value;
  localStorage.setItem("roma-store-currency", currency);
  renderProducts();
  renderOrders();
  renderWalletAndDeposits();
  showToast(`تم تغيير عرض الأسعار إلى ${currency}.`);
});

document.querySelector("#deposit-method").addEventListener("change", updateMethodInfo);
document.querySelector("#deposit-receipt").addEventListener("change", (event) => {
  const file = event.target.files[0];
  document.querySelector("#receipt-file-status").textContent = file
    ? `تم اختيار: ${file.name} — ستُصغّر للمعاينة المحلية.`
    : "ستُصغّر الصورة للمعاينة ولا تُرفع إلى خادم.";
});
document.querySelector("#copy-method-account").addEventListener("click", async () => {
  const account = document.querySelector("#method-account").textContent;
  try {
    await navigator.clipboard.writeText(account);
    showToast("تم نسخ حساب الاستلام.");
  } catch (error) {
    console.error("تعذر نسخ حساب الاستلام.", error);
    showToast("تعذر النسخ تلقائيًا.");
  }
});

document.querySelector("#payment-accounts-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const sham = document.querySelector("#account-sham").value.trim();
  const cash = document.querySelector("#account-cash").value.trim();
  const pyramid = document.querySelector("#account-pyramid").value.trim();
  const usdt = document.querySelector("#account-usdt").value.trim();
  if (!sham || !cash || !pyramid || !usdt) {
    showToast("أكمل أرقام حسابات الاستلام.");
    return;
  }
  paymentAccounts = { sham, cash, pyramid, usdt };
  if (!persistPaymentAccounts()) return;
  document.querySelector("#sham-wallet-id").textContent = sham;
  updateMethodInfo();
  showToast("تم حفظ أرقام الاستلام محليًا.");
});

document.querySelector("#rates-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const syp = Number(document.querySelector("#rate-syp").value);
  const egp = Number(document.querySelector("#rate-egp").value);
  if (!Number.isFinite(syp) || syp <= 0 || !Number.isFinite(egp) || egp <= 0) {
    showToast("أدخل أسعار صرف صحيحة أكبر من صفر.");
    return;
  }
  exchangeRates = { USD: 1, SYP: syp, EGP: egp };
  persistExchangeRates();
  renderProducts();
  renderWalletAndDeposits();
  showToast("تم تحديث أسعار الصرف محليًا.");
});

document.querySelector("#withdraw-amount").addEventListener("input", () => {
  const amount = Number(document.querySelector("#withdraw-amount").value);
  const preview = document.querySelector("#withdraw-calculator");
  if (!Number.isFinite(amount) || amount <= 0) {
    preview.hidden = true;
    preview.textContent = "";
    return;
  }
  preview.hidden = false;
  preview.textContent = `${formatPrice(amount)} = ${(amount * exchangeRates.SYP).toLocaleString("ar-SY", { maximumFractionDigits: 0 })} ل.س / ${(amount * exchangeRates.EGP).toLocaleString("ar-EG", { maximumFractionDigits: 2 })} ج.م`;
});

document.querySelector("#withdraw-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number(document.querySelector("#withdraw-amount").value);
  const account = document.querySelector("#withdraw-account").value.trim();
  const methodSelect = document.querySelector("#withdraw-method");
  if (!Number.isFinite(amount) || amount <= 0 || !account) {
    showToast("أدخل حساب الاستلام ومبلغ السحب.");
    return;
  }
  if (amount > walletBalance) {
    showToast("الرصيد غير كافٍ لطلب هذا السحب.");
    return;
  }
  const withdrawal = {
    id: `WD-${Date.now()}`,
    amount,
    account,
    method: methodSelect.value,
    methodLabel: methodSelect.selectedOptions[0].textContent,
    owner: localStorage.getItem("roma-account-name") || "عميل محلي",
    dateLabel: new Intl.DateTimeFormat("ar-SY", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date()),
    status: "قيد المراجعة"
  };
  if (!persistWithdrawals([withdrawal, ...withdrawals])) return;
  event.currentTarget.reset();
  document.querySelector("#withdraw-calculator").hidden = true;
  renderWalletAndDeposits();
  showToast("أُرسل طلب السحب للمراجعة.");
});

document.querySelector("#deposit-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const amount = Number(document.querySelector("#deposit-amount").value);
  const transactionId = document.querySelector("#deposit-transaction").value.trim();
  const methodSelect = document.querySelector("#deposit-method");
  const method = methodSelect.value;
  const methodLabel = methodSelect.selectedOptions[0].textContent;
  const receiptInput = document.querySelector("#deposit-receipt");
  if (!Number.isFinite(amount) || amount <= 0 || !transactionId) {
    showToast("أدخل المبلغ ورقم الإشعار بشكل صحيح.");
    return;
  }
  let receipt = "";
  try {
    receipt = await readReceiptPreview(receiptInput.files[0]);
  } catch (error) {
    showToast(error.message);
    return;
  }
  const deposit = {
    id: `DEP-${Date.now()}`,
    amount,
    transactionId,
    method,
    methodLabel,
    receipt,
    owner: localStorage.getItem("roma-account-name") || "عميل محلي",
    dateLabel: new Intl.DateTimeFormat("ar-SY", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date()),
    status: "قيد المراجعة"
  };
  if (!persistDeposits([deposit, ...deposits])) return;
  event.currentTarget.reset();
  renderWalletAndDeposits();
  switchTab("wallet");
  showToast("أُرسل طلب الإيداع للمراجعة المحلية.");
});

document.querySelector("#tabAdmin").addEventListener("click", (event) => {
  const approveButton = event.target.closest("[data-approve-deposit]");
  const rejectButton = event.target.closest("[data-reject-deposit]");
  const approveWithdrawal = event.target.closest("[data-approve-withdrawal]");
  const rejectWithdrawal = event.target.closest("[data-reject-withdrawal]");
  const completeButton = event.target.closest("[data-complete-order]");
  const receiptButton = event.target.closest("[data-view-receipt]");

  if (receiptButton) {
    const deposit = deposits.find((item) => item.id === receiptButton.dataset.viewReceipt);
    if (deposit?.receipt) {
      document.querySelector("#receipt-preview").src = deposit.receipt;
      document.querySelector("#receipt-dialog").showModal();
    }
  } else if (approveButton) {
    const depositId = approveButton.dataset.approveDeposit;
    const deposit = deposits.find((item) => item.id === depositId);
    if (!deposit || deposit.status !== "قيد المراجعة") return;
    walletBalance += deposit.amount;
    persistWalletBalance();
    persistDeposits(deposits.map((item) =>
      item.id === depositId ? { ...item, status: "تم الاعتماد" } : item
    ));
    renderWalletAndDeposits();
    showToast("تم اعتماد الإيداع وإضافة الرصيد محليًا.");
  } else if (rejectButton) {
    const depositId = rejectButton.dataset.rejectDeposit;
    persistDeposits(deposits.map((item) =>
      item.id === depositId ? { ...item, status: "مرفوض" } : item
    ));
    renderWalletAndDeposits();
    showToast("تم رفض طلب الإيداع.");
  } else if (approveWithdrawal) {
    const withdrawalId = approveWithdrawal.dataset.approveWithdrawal;
    const withdrawal = withdrawals.find((item) => item.id === withdrawalId);
    if (!withdrawal || withdrawal.status !== "قيد المراجعة") return;
    if (walletBalance < withdrawal.amount) {
      showToast("الرصيد الحالي أقل من مبلغ طلب السحب.");
      return;
    }
    walletBalance -= withdrawal.amount;
    persistWalletBalance();
    persistWithdrawals(withdrawals.map((item) =>
      item.id === withdrawalId ? { ...item, status: "تم الاعتماد" } : item
    ));
    renderWalletAndDeposits();
    showToast("تم اعتماد السحب وخصم المبلغ.");
  } else if (rejectWithdrawal) {
    const withdrawalId = rejectWithdrawal.dataset.rejectWithdrawal;
    persistWithdrawals(withdrawals.map((item) =>
      item.id === withdrawalId ? { ...item, status: "مرفوض" } : item
    ));
    renderWalletAndDeposits();
    showToast("تم رفض طلب السحب.");
  } else if (completeButton) {
    const orderId = completeButton.dataset.completeOrder;
    persistOrders(orders.map((order) =>
      order.id === orderId ? { ...order, status: "تم التنفيذ" } : order
    ));
    renderOrders();
    renderWalletAndDeposits();
    showToast("تم تحديث حالة الطلب.");
  }
});

function cancelOrder(orderId) {
  const order = orders.find((item) => item.id === orderId);
  if (!order) return;
  if (!["قيد المراجعة والتنفيذ", "تم خصم الرصيد - قيد التنفيذ"].includes(order.status)) return;
  if (!order.refunded) {
    walletBalance += Number(order.price);
    persistWalletBalance();
  }
  persistOrders(orders.map((item) =>
    item.id === orderId ? { ...item, status: "ملغي - تم إرجاع الرصيد", refunded: true } : item
  ));
  renderOrders();
  renderWalletAndDeposits();
  showToast("تم إلغاء الطلب وإرجاع الرصيد.");
}

document.addEventListener("click", (event) => {
  const cancelOrderButton = event.target.closest("[data-cancel-order]");
  const rejectOrderButton = event.target.closest("[data-reject-order]");
  const cancelDepositButton = event.target.closest("[data-cancel-deposit]");
  const cancelWithdrawalButton = event.target.closest("[data-cancel-withdrawal]");

  if (cancelOrderButton) cancelOrder(cancelOrderButton.dataset.cancelOrder);
  if (rejectOrderButton) {
    const orderId = rejectOrderButton.dataset.rejectOrder;
    const order = orders.find((item) => item.id === orderId);
    if (!order || order.refunded) return;
    walletBalance += Number(order.price);
    persistWalletBalance();
    persistOrders(orders.map((item) =>
      item.id === orderId ? { ...item, status: "مرفوض - تم إرجاع الرصيد", refunded: true } : item
    ));
    renderOrders();
    renderWalletAndDeposits();
    showToast("تم رفض الطلب وإرجاع الرصيد.");
  }
  if (cancelDepositButton) {
    const depositId = cancelDepositButton.dataset.cancelDeposit;
    persistDeposits(deposits.map((item) =>
      item.id === depositId ? { ...item, status: "ملغي" } : item
    ));
    renderWalletAndDeposits();
    showToast("تم إلغاء طلب الإيداع.");
  }
  if (cancelWithdrawalButton) {
    const withdrawalId = cancelWithdrawalButton.dataset.cancelWithdrawal;
    persistWithdrawals(withdrawals.map((item) =>
      item.id === withdrawalId ? { ...item, status: "ملغي" } : item
    ));
    renderWalletAndDeposits();
    showToast("تم إلغاء طلب السحب.");
  }
});

document.querySelector("#menu-open").addEventListener("click", () => setMenuOpen(true));
document.querySelector("#menu-close").addEventListener("click", () => setMenuOpen(false));
menuBackdrop.addEventListener("click", () => setMenuOpen(false));
document.querySelector("#account-open").addEventListener("click", () => document.querySelector("#account-dialog").showModal());
const accountForm = document.querySelector("#account-form");
const accountNameInput = document.querySelector("#account-name");
const accountLogoutButton = document.querySelector("#account-logout");
const savedAccountName = localStorage.getItem("roma-account-name");
if (savedAccountName) {
  accountNameInput.value = savedAccountName;
  accountLogoutButton.hidden = false;
  document.querySelector("#account-open").textContent = "✓";
  document.querySelector("#account-open").setAttribute("aria-label", `حساب: ${savedAccountName}`);
}
accountForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const accountName = accountNameInput.value.trim();
  if (!accountName) return;
  localStorage.setItem("roma-account-name", accountName);
  accountLogoutButton.hidden = false;
  document.querySelector("#account-open").textContent = "✓";
  document.querySelector("#account-open").setAttribute("aria-label", `حساب: ${accountName}`);
  document.querySelector("#account-dialog").close();
  showToast("تم فتح حساب تجريبي محليًا.");
});
accountLogoutButton.addEventListener("click", () => {
  localStorage.removeItem("roma-account-name");
  accountNameInput.value = "";
  accountLogoutButton.hidden = true;
  document.querySelector("#account-open").textContent = "♙";
  document.querySelector("#account-open").setAttribute("aria-label", "تسجيل الدخول");
  document.querySelector("#account-dialog").close();
  showToast("تم تسجيل الخروج من الحساب المحلي.");
});
siteMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});
document.querySelector("#theme-toggle").addEventListener("click", (event) => {
  const lightMode = document.body.classList.toggle("light-mode");
  event.currentTarget.textContent = lightMode ? "الوضع الداكن" : "الوضع الفاتح";
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteMenu.classList.contains("open")) setMenuOpen(false);
});

document.querySelector("#copy-wallet").addEventListener("click", async () => {
  const walletId = document.querySelector("#sham-wallet-id").textContent;
  try {
    await navigator.clipboard.writeText(walletId);
    showToast("تم نسخ معرّف محفظة شام كاش.");
  } catch (error) {
    console.error("تعذر نسخ معرّف المحفظة.", error);
    showToast("تعذر نسخ المعرّف تلقائيًا.");
  }
});

document.querySelectorAll("[data-open-dialog]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector(`#${button.dataset.openDialog}`).showModal());
});
document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelectorAll(".content-dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

renderCategories();
renderProducts();
renderOrders();
renderAdminProducts();
renderWalletAndDeposits();
renderBroadcast();
calculateDepositPreview();
