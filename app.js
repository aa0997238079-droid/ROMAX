const defaultCategories = [
  { id: "digital-hub", parentId: null, slug: "games-apps", name: "تطبيقات الدردشة الصوتية والبث المباشر", description: "شحن تطبيقات الدردشة الصوتية والبث المباشر.", subtitle: "CHAT & LIVE STREAMING", symbol: "↗", accent: "#48c8ff", sortOrder: 1, active: true },
  { id: "apps", parentId: "digital-hub", slug: "apps", name: "تطبيقات الدردشة والبث", description: "باقات شحن للتطبيقات الصوتية والبث المباشر.", subtitle: "CHAT & STREAMING APPS", symbol: "↗", accent: "#48c8ff", sortOrder: 1, active: true },
  { id: "electronic-games", parentId: null, slug: "electronic-games", name: "الألعاب الإلكترونية", description: "باقات ثابتة لشحن الألعاب.", subtitle: "ELECTRONIC GAMES", symbol: "✦", accent: "#a683ff", sortOrder: 2, active: true },
  { id: "games", parentId: "electronic-games", slug: "games", name: "الألعاب", description: "شدات وجواهر وباقات الألعاب.", subtitle: "GAMES", symbol: "✦", accent: "#a683ff", sortOrder: 1, active: true },
  { id: "digital-goods", parentId: null, slug: "digital-goods", name: "البطاقات الرقمية", description: "بطاقات وأرصدة رقمية بباقات ثابتة.", subtitle: "DIGITAL CARDS", symbol: "◈", accent: "#c59a54", sortOrder: 3, active: true },
  { id: "cards", parentId: "digital-goods", slug: "cards", name: "بطاقات رقمية", description: "بطاقات وأرصدة رقمية متنوعة.", subtitle: "DIGITAL CARDS", symbol: "◈", accent: "#63aaff", sortOrder: 1, active: true },
  { id: "wallets-balances", parentId: null, slug: "wallets-balances", name: "الاشتراكات والخدمات المحلية والرقمية", description: "اشتراكات رقمية وخدمات محلية ووحدات اتصال.", subtitle: "SUBSCRIPTIONS & DIGITAL SERVICES", symbol: "▣", accent: "#b69aff", sortOrder: 4, active: true },
  { id: "digital-subscriptions", parentId: "wallets-balances", slug: "digital-subscriptions", name: "الاشتراكات الرقمية", description: "اشتراكات شهرية ومدد متعددة للخدمات الرقمية.", subtitle: "DIGITAL SUBSCRIPTIONS", symbol: "◉", accent: "#b69aff", sortOrder: 1, active: true },
  { id: "mobile-units", parentId: "wallets-balances", slug: "mobile-units", name: "الوحدات والخدمات المحلية", description: "تعبئة وحدات شبكات الهاتف المحلية.", subtitle: "LOCAL MOBILE UNITS", symbol: "⌁", accent: "#55d8dc", sortOrder: 2, active: true },
  { id: "connectivity", parentId: "wallets-balances", slug: "connectivity", name: "البيانات والاتصال", description: "باقات بيانات وخدمات اتصال.", subtitle: "DATA & CONNECTIVITY", symbol: "⌁", accent: "#55d8dc", sortOrder: 3, active: true },
  { id: "digital-banks", parentId: "wallets-balances", slug: "digital-banks", name: "البنوك الرقمية", description: "خدمات رصيد ومحافظ رقمية.", subtitle: "DIGITAL BANKS", symbol: "▣", accent: "#b69aff", sortOrder: 4, active: true },
  { id: "specialist-services", parentId: "wallets-balances", slug: "specialist-services", name: "خدمات رقمية أخرى", description: "خدمات رقمية وبرمجية إضافية.", subtitle: "OTHER DIGITAL SERVICES", symbol: "◇", accent: "#c59a54", sortOrder: 5, active: true },
  { id: "software-activation", parentId: "specialist-services", slug: "software-activation", name: "تفعيل البرامج", description: "تراخيص وتفعيل البرامج.", subtitle: "SOFTWARE", symbol: "</>", accent: "#68d6bc", sortOrder: 1, active: true },
  { id: "social", parentId: "specialist-services", slug: "social", name: "سوشيال ميديا", description: "تصميم وخدمات محتوى السوشيال ميديا.", subtitle: "SOCIAL MEDIA", symbol: "◎", accent: "#63bdff", sortOrder: 2, active: true },
  { id: "vip-frames", parentId: "specialist-services", slug: "vip-frames", name: "إطارات VIP", description: "إطارات رقمية مميزة للحسابات.", subtitle: "VIP FRAMES", symbol: "◇", accent: "#f0b5ff", sortOrder: 3, active: true },
  { id: "programming", parentId: "specialist-services", slug: "programming", name: "برمجة وتصميم", description: "مواقع وحلول برمجية حسب الطلب.", subtitle: "PROGRAMMING", symbol: "{ }", accent: "#80c6ff", sortOrder: 4, active: true }
];

function loadCategories() {
  const storageKey = "roma-store-category-tree";
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) {
      localStorage.setItem(storageKey, JSON.stringify(defaultCategories));
      return defaultCategories;
    }

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || !parsed.length) {
      throw new TypeError("هيكل الفئات المحفوظ ليس قائمة صالحة.");
    }
    const defaultsById = new Map(defaultCategories.map((category) => [category.id, category]));
    const savedIds = new Set(parsed.filter((category) => category && typeof category.id === "string")
      .map((category) => category.id));
    const migrated = [
      ...parsed.map((category) => {
        const defaults = category && defaultsById.get(category.id);
        return defaults ? { ...category, ...defaults, active: category.active !== false } : category;
      }),
      ...defaultCategories.filter((category) => !savedIds.has(category.id))
    ];
    const ids = new Set();
    const slugs = new Set();
    const normalized = migrated.map((category) => {
      if (!category || typeof category.id !== "string" || !category.id.trim() ||
          ids.has(category.id) ||
          (category.parentId !== null && typeof category.parentId !== "string") ||
          typeof category.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(category.slug) ||
          slugs.has(category.slug) || typeof category.name !== "string" ||
          !category.name.trim() || typeof category.description !== "string" ||
          typeof category.subtitle !== "string" || typeof category.symbol !== "string" ||
          typeof category.accent !== "string" || !/^#[0-9a-f]{6}$/i.test(category.accent)) {
        throw new TypeError("تحتوي شجرة الفئات على سجل غير صالح.");
      }
      ids.add(category.id);
      slugs.add(category.slug);
      return {
        id: category.id,
        parentId: category.parentId,
        slug: category.slug,
        name: category.name.trim(),
        description: category.description,
        subtitle: category.subtitle,
        symbol: category.symbol,
        accent: category.accent,
        sortOrder: Number.isSafeInteger(category.sortOrder) ? category.sortOrder : 0,
        active: category.active !== false
      };
    });
    const categoriesById = new Map(normalized.map((category) => [category.id, category]));
    normalized.forEach((category) => {
      const visited = new Set([category.id]);
      let parentId = category.parentId;
      while (parentId !== null) {
        if (visited.has(parentId) || !categoriesById.has(parentId)) {
          throw new TypeError("شجرة الفئات تحتوي على أب مفقود أو حلقة.");
        }
        visited.add(parentId);
        parentId = categoriesById.get(parentId).parentId;
      }
    });
    if (JSON.stringify(normalized) !== saved) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(normalized));
      } catch (error) {
        console.error("تعذر ترحيل شجرة الفئات المحلية.", error);
      }
    }
    return normalized;
  } catch (error) {
    console.error("تعذر تحميل شجرة الفئات المحلية؛ سيتم استخدام الفئات الافتراضية.", error);
    return defaultCategories;
  }
}

const categories = loadCategories();

function getCategoryById(categoryId) {
  return categories.find((category) => category.id === categoryId || category.slug === categoryId);
}

function getChildCategories(parentId) {
  return categories
    .filter((category) => category.active && category.parentId === parentId)
    .sort((left, right) => left.sortOrder - right.sortOrder);
}

function getLeafCategories() {
  return categories.filter((category) =>
    category.active && !categories.some((child) => child.parentId === category.id)
  );
}

function getCategoryPricingMode(categoryId) {
  if (["games", "cards", "digital-subscriptions", "mobile-units", "connectivity", "digital-banks"].includes(categoryId)) {
    return "fixed_packages";
  }
  return null;
}

function getDescendantCategoryIds(categoryId) {
  const descendants = new Set([categoryId]);
  const pending = [categoryId];
  while (pending.length) {
    getChildCategories(pending.pop()).forEach((category) => {
      if (!descendants.has(category.id)) {
        descendants.add(category.id);
        pending.push(category.id);
      }
    });
  }
  return descendants;
}

const appCatalogEntries = [
  ["sugo", "سوجو (Sugo)"], ["soulchill-crystals", "سول شيل (SoulChill)"],
  ["yohoo", "يوهو ستار (YoHoo)"], ["ahlan-chat", "أهلاً شات (Ahlan Chat)"],
  ["yaahlan", "يا أهلاً (Yaahlan)"], ["party-star", "بارتي ستار (Party Star)"],
  ["poppo-live", "بوبو لايف (Poppo Live)"], ["xena-live", "زينا لايف (Xena Live)"],
  ["hala-chat", "هلا شات (Hala Chat)"], ["lama-chat", "لاما شات (Lama Chat)"],
  ["meyo", "ميو (MeYo)"], ["bigo-live", "بيغو لايف (Bigo Live)"],
  ["yalla-live", "يلا لايف (Yalla Live)"], ["yalla-chat", "يلا شات (Yalla Chat)"],
  ["cocco-live", "كوكو لايف (Cocco Live)"], ["miko-live", "ميكو لايف (Miko Live)"],
  ["taka", "تاكا (Taka)"], ["soulstar", "سول ستار (SoulStar)"],
  ["ohla-chat", "أورهلا شات (Ohla Chat)"], ["waaw-chat", "واو شات (Waaw Chat)"],
  ["yoyo", "يويو شات (YOYO)"], ["four-fun", "فور فن (4Fun)"],
  ["diwan-live", "ديوان لايف (Diwan Live)"], ["azar", "أزار (Azar)"],
  ["livu", "ليفو (LivU)"], ["tango-live", "تانجو لايف (Tango Live)"],
  ["likee", "لايكي (Likee)"], ["imo-diamonds", "إيمو (imo Diamonds)"],
  ["tiktok-coins", "تيك توك (TikTok Coins)"], ["chamet", "شاميت (Chamet)"],
  ["hiya-live", "هاي لايف (Hiya / Hi Live)"], ["whisper-chat", "ويسبر (Whisper Chat)"],
  ["nimo-tv", "نيمو تي في (Nimo TV)"], ["trovo-live", "ترو لايف (Trovo Live)"],
  ["melo-live", "ميلو لايف (Melo Live)"], ["honey-live", "هوني لايف (Honey Live)"],
  ["starmaker", "ستار ميكر (StarMaker)"], ["weplay", "وي بلاي (WePlay)"],
  ["toptop", "توب توب (TopTop)"], ["smule", "كاريوكي (Smule)"],
  ["clubhouse", "كلوب هاوس (Clubhouse)"], ["voice-club", "فويس كلوب (Voice Club)"],
  ["lami-chat", "لامي شات (Lami Chat)"], ["gala-live", "غالا لايف (Gala Live)"],
  ["superlive", "سوبر لايف (SuperLive)"], ["hello-yo", "هالو يو (Hello Yo)"],
  ["family-chat", "فاميلي شات (Family Chat)"], ["meetme", "ميت مي (MeetMe)"],
  ["sweet-live", "سويت لايف (Sweet Live)"], ["viva-live", "فيفا لايف (Viva Live)"]
];

const productArtworkImages = {
  sugo: "assets/product-icons/sugo.jpg",
  "soulchill-crystals": "assets/product-icons/soulchill-crystals.jpg",
  yohoo: "assets/product-icons/yohoo.jpg",
  yaahlan: "assets/product-icons/yaahlan.jpg",
  "party-star": "assets/product-icons/party-star.jpg",
  "poppo-live": "assets/product-icons/poppo-live.jpg",
  "xena-live": "assets/product-icons/xena-live.jpg",
  "hala-chat": "assets/product-icons/hala-chat.jpg",
  "lama-chat": "assets/product-icons/lama-chat.jpg",
  meyo: "assets/product-icons/meyo.jpg",
  "bigo-live": "assets/product-icons/bigo-live.jpg",
  "yalla-chat": "assets/product-icons/yalla-chat.jpg",
  taka: "assets/product-icons/taka.jpg",
  yoyo: "assets/product-icons/yoyo.jpg",
  "four-fun": "assets/product-icons/four-fun.jpg",
  azar: "assets/product-icons/azar.jpg",
  likee: "assets/product-icons/likee.jpg",
  "tiktok-coins": "assets/product-icons/tiktok-coins.jpg",
  "whisper-chat": "assets/product-icons/whisper-chat.jpg",
  "nimo-tv": "assets/product-icons/nimo-tv.jpg",
  "soulstar": "assets/product-icons/soulstar.jpg",
  weplay: "assets/product-icons/weplay.jpg",
  toptop: "assets/product-icons/toptop.jpg",
  smule: "assets/product-icons/smule.jpg",
  clubhouse: "assets/product-icons/clubhouse.jpg",
  "cocco-live": "assets/product-icons/cocco-live.jpg",
  "starmaker": "assets/product-icons/starmaker.jpg",
  "superlive": "assets/product-icons/superlive.jpg",
  "hello-yo": "assets/product-icons/hello-yo.jpg",
  meetme: "assets/product-icons/meetme.jpg",
  "viva-live": "assets/product-icons/viva-live.jpg"
};

const gameCatalogEntries = [
  ["pubg-uc", "ببجي موبايل (PUBG Mobile UC)"], ["pubg-new-state", "ببجي نيو ستيت (PUBG New State)"],
  ["free-fire", "فري فاير (Free Fire Diamonds)"], ["jawaker", "جواكر (Jawaker Tokens)"],
  ["mobile-legends", "موبايل ليجندز (Mobile Legends)"], ["roblox", "روبلوكس (Roblox Robux)"],
  ["clash-of-clans", "كلاش أوف كلانس (Clash of Clans)"], ["clash-royale", "كلاش رويال (Clash Royale)"],
  ["brawl-stars", "براول ستارز (Brawl Stars)"], ["yalla-ludo", "يلا لودو (Yalla Ludo)"],
  ["ludo-star", "لودو ستار (Ludo Star)"], ["call-of-duty-mobile", "كول أوف ديوتي موبايل (Call of Duty Mobile)"],
  ["fortnite", "فورت نايت (Fortnite V-Bucks)"], ["valorant", "فالورانت (Valorant Points)"],
  ["league-of-legends", "ليج أوف ليجندز (League of Legends)"], ["ea-sports-fc-mobile", "فيفا موبايل (EA Sports FC Mobile)"],
  ["efootball", "بيس / إي فوتبول (eFootball Coins)"], ["genshin-impact", "قنشن إمباكت (Genshin Impact)"],
  ["honkai-star-rail", "هونكاي ستار ريل (Honkai Star Rail)"], ["minecraft-minecoins", "ماين كرافت (Minecraft Minecoins)"],
  ["8-ball-pool", "8 بول بول (8 Ball Pool)"], ["zynga-poker", "تينيج بليتز / بوكر (Zynga Poker)"],
  ["conquer-online", "كونكر أونلاين (Conquer Online)"], ["asphalt-9", "أسفلت 9 (Asphalt 9)"],
  ["doomsday-last-survivors", "دومزداي (Doomsday: Last Survivors)"]
];

const cardCatalogEntries = [
  ["google-play", "بطاقات جوجل بلاي أمريكي (Google Play US)"],
  ["google-play-uae", "بطاقات جوجل بلاي إماراتي (Google Play UAE)"],
  ["itunes-us", "بطاقات آيتونز أمريكي (iTunes US)"],
  ["one-card", "بطاقات ون كارد (One Card)"],
  ["razer-gold", "بطاقات ريزر جولد عالمي (Razer Gold Global)"],
  ["playstation", "بطاقات بلايستيشن ستور أمريكي (PSN US)"],
  ["psn-uae", "بطاقات بلايستيشن ستور إماراتي (PSN UAE)"],
  ["xbox-gift-cards", "بطاقات إكس بوكس (Xbox Gift Cards)"],
  ["steam-wallet", "بطاقات ستيم (Steam Wallet)"],
  ["amazon-gift-cards", "بطاقات أمازون (Amazon Gift Cards)"],
  ["nintendo-eshop", "بطاقات نينتندو إي شوب (Nintendo eShop)"],
  ["virtual-prepaid-card", "بطاقات ماستر كارد افتراضية (Virtual Prepaid Card)"],
  ["skype-credit", "بطاقات سكاي بي (Skype Credit)"],
  ["viber-out", "بطاقات فايبر أوت (Viber Out)"],
  ["digital-visa", "بطاقات شحن فيزا رقمية (Digital Visa)"]
];

const subscriptionCatalogEntries = [
  ["netflix", "نتفليكس اشتراك شهري (Netflix)"],
  ["shahid-vip", "شاهد VIP اشتراك شهري (Shahid VIP)"],
  ["spotify-premium", "سبوتيفاي بريميوم (Spotify Premium)"],
  ["youtube-premium", "يوتيوب بريميوم (YouTube Premium)"],
  ["telegram-premium", "تيليجرام بريميوم (Telegram Premium)"],
  ["discord-nitro", "ديسكورد نيترو (Discord Nitro)"],
  ["chatgpt-plus", "شات جي بي تي بلس (ChatGPT Plus)"],
  ["canva-pro", "كانفا برو (Canva Pro)"]
];
const mobileUnitCatalogEntries = [
  ["syriatel-units", "تعبئة وحدات سيرياتيل (Syriatel Units)"],
  ["mtn-units", "تعبئة وحدات MTN (MTN Units)"]
];

const appBasePackages = [
  { suffix: "1", name: "شحن 1$", quantity: 1, price: 1, agentPrice: 0.89 },
  { suffix: "5", name: "شحن 5$", quantity: 5, price: 4.95, agentPrice: 4.45 },
  { suffix: "10", name: "شحن 10$", quantity: 10, price: 9.8, agentPrice: 8.85 }
];
const gamePackageBases = [1, 5, 10, 25];
const cardPackageBases = [5, 10, 20, 50];
const standardSubscriptionPackages = [
  { id: "1-month", name: "اشتراك شهر واحد", quantity: 1, price: 5.5, agentPrice: 5.25 },
  { id: "3-months", name: "اشتراك 3 أشهر", quantity: 3, price: 15, agentPrice: 14.25 },
  { id: "12-months", name: "اشتراك سنة كاملة", quantity: 12, price: 55, agentPrice: 52.5 }
];

function priceWithMarkup(cost, markup) {
  return Math.round((cost * (1 + markup) + Number.EPSILON) * 100) / 100;
}

const requestedCatalogProducts = [
  ...appCatalogEntries.map(([id, name]) => ({
    id,
    name,
    description: `شحن رصيد ${name.split(" (")[0]}`,
    categoryId: "apps",
    price: 1,
    unit: "رصيد",
    pricingMode: "fixed_packages",
    fieldLabel: "رقم الـ ID الخاص بالحساب",
    packages: appBasePackages.map((item) => ({
      id: `${id}-${item.suffix}`,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      agentPrice: item.agentPrice
    })),
    tag: "تطبيق دردشة وبث",
    symbol: id.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase()
  })),
  ...gameCatalogEntries.map(([id, name]) => ({
    id,
    name,
    description: `شحن ${name.split(" (")[0]}`,
    categoryId: "games",
    price: priceWithMarkup(gamePackageBases[0], 0.1),
    unit: "رصيد",
    pricingMode: "fixed_packages",
    fieldLabel: "رقم الـ ID الخاص بالحساب",
    packages: gamePackageBases.map((cost) => ({
      id: `${id}-${cost}`,
      name: `باقة $${cost}`,
      quantity: cost,
      price: priceWithMarkup(cost, 0.1),
      agentPrice: priceWithMarkup(cost, 0.05)
    })),
    tag: "شحن ألعاب",
    symbol: id.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase()
  })),
  ...cardCatalogEntries.map(([id, name]) => ({
    id,
    name,
    description: `بطاقة رقمية ${name.split(" (")[0]}`,
    categoryId: "cards",
    price: priceWithMarkup(cardPackageBases[0], 0.1),
    unit: "USD",
    pricingMode: "fixed_packages",
    fieldLabel: "رقم واتساب أو بريد إلكتروني لاستلام الكود",
    packages: cardPackageBases.map((cost) => ({
      id: `${id}-${cost}`,
      name: `بطاقة $${cost}`,
      quantity: cost,
      price: priceWithMarkup(cost, 0.1),
      agentPrice: priceWithMarkup(cost, 0.05)
    })),
    tag: "بطاقة رقمية",
    symbol: id.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase()
  })),
  ...subscriptionCatalogEntries.map(([id, name]) => ({
    id,
    name,
    description: `اشتراك رقمي ${name.split(" (")[0]}`,
    categoryId: "digital-subscriptions",
    price: id === "chatgpt-plus" ? 22 : standardSubscriptionPackages[0].price,
    unit: "شهر",
    pricingMode: "fixed_packages",
    fieldLabel: "رقم الـ ID الخاص بالحساب",
    packages: id === "chatgpt-plus"
      ? [{ id: `${id}-1-month`, name: "اشتراك شهر واحد", quantity: 1, price: 22, agentPrice: 21 }]
      : standardSubscriptionPackages.map((item) => ({
          ...item,
          id: `${id}-${item.id}`
        })),
    tag: "اشتراك رقمي",
    symbol: id.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase()
  })),
  ...mobileUnitCatalogEntries.map(([id, name]) => ({
    id,
    name,
    description: `باقات تعبئة وحدات ${name.split(" (")[0]}`,
    categoryId: "mobile-units",
    price: 1.1,
    unit: "وحدة",
    pricingMode: "fixed_packages",
    fieldLabel: "رقم الـ ID الخاص بالحساب",
    packages: [
      { id: `${id}-1000`, name: "1,000 وحدة", quantity: 1000, price: 1.1, agentPrice: 1.05 },
      { id: `${id}-5000`, name: "5,000 وحدة", quantity: 5000, price: 5.5, agentPrice: 5.25 },
      { id: `${id}-10000`, name: "10,000 وحدة", quantity: 10000, price: 11, agentPrice: 10.5 },
      { id: `${id}-25000`, name: "25,000 وحدة", quantity: 25000, price: 27.5, agentPrice: 26.25 }
    ],
    tag: "خدمة محلية",
    symbol: id === "syriatel-units" ? "SYR" : "MTN"
  }))
];

const legacyProducts = [
  { id: "digital-wallet", name: "خدمات البنوك الرقمية", description: "خدمات رقمية حسب توفر المزوّد", categoryId: "digital-banks", price: 10, tag: "خدمة رقمية", symbol: "▣" },
  { id: "software-license", name: "ترخيص برنامج أصلي", description: "تفعيل رسمي حسب المنتج والجهاز", categoryId: "software-activation", price: 25, tag: "ترخيص رسمي", symbol: "</>" },
  { id: "social-design", name: "تصميم محتوى سوشيال ميديا", description: "تصاميم لمنشورات حسابك", categoryId: "social", price: 12, tag: "خدمة تصميم", symbol: "◎" },
  { id: "vip-frame", name: "إطار حساب VIP", description: "إطارات رقمية حسب اللعبة المتاحة", categoryId: "vip-frames", price: 3, tag: "VIP", symbol: "◇" },
  { id: "web-development", name: "برمجة موقع إلكتروني", description: "تطوير موقع يناسب احتياجك", categoryId: "programming", price: 120, tag: "حسب الطلب", symbol: "{ }" }
];

const catalogVersion = "2026-12-05-icons-1";
const defaultProducts = [...requestedCatalogProducts, ...legacyProducts].map((product, index) => ({
  ...product,
  categoryLabel: categories.find((category) => category.id === product.categoryId).name,
  artBg: index % 2 === 0 ? "#211a14" : "#1d1b17",
  available: true,
  shippingMethod: "manual",
  apiUrl: "",
  serviceId: "",
  imageUrl: productArtworkImages[product.id] || "",
  fieldLabel: product.fieldLabel || "رقم الـ ID الخاص بالحساب",
  pricingMode: product.pricingMode || "fixed_packages",
  packages: product.packages || [{
    id: "default",
    name: "باقة أساسية",
    quantity: 1,
    price: product.price,
    agentPrice: product.price
  }]
}));

let products = loadProducts();
let orders = loadOrders();
let selectedProductId = null;
let managingProductId = null;
let editorPackages = [];
const sessionApiKeys = new Map();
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

function normalizeProductImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  const localArtwork = value.trim();
  if (/^assets\/product-icons\/[a-z0-9-]+\.jpg$/.test(localArtwork)) return localArtwork;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && !url.username && !url.password ? url.href.slice(0, 1000) : null;
  } catch (error) {
    return null;
  }
}

function demoHash(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function getProductArtworkUrl(product) {
  if (product.imageUrl) return product.imageUrl;
  const hue = parseInt(demoHash(product.id).slice(0, 4), 16) % 360;
  const mark = escapeHtml((product.symbol || product.name).slice(0, 5));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
    <defs>
      <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="hsl(${hue} 27% 12%)"/>
        <stop offset="1" stop-color="hsl(${hue} 32% 24%)"/>
      </linearGradient>
      <radialGradient id="glow">
        <stop stop-color="#dfb96f" stop-opacity=".42"/>
        <stop offset="1" stop-color="#dfb96f" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="640" height="360" fill="url(#background)"/>
    <circle cx="320" cy="174" r="155" fill="url(#glow)"/>
    <circle cx="320" cy="174" r="110" fill="none" stroke="#dfc28f" stroke-opacity=".22"/>
    <circle cx="320" cy="174" r="86" fill="none" stroke="#dfc28f" stroke-opacity=".35" stroke-dasharray="3 9"/>
    <rect x="216" y="91" width="208" height="166" rx="35" fill="#12110f" fill-opacity=".72" stroke="#dfc28f" stroke-opacity=".62"/>
    <text x="320" y="188" text-anchor="middle" dominant-baseline="middle" fill="#f1d59d" font-family="Arial,sans-serif" font-size="${mark.length > 3 ? 46 : 58}" font-weight="700" letter-spacing="2">${mark}</text>
    <path d="M56 305h528" stroke="#dfc28f" stroke-opacity=".2"/>
    <circle cx="320" cy="305" r="4" fill="#dfc28f" fill-opacity=".7"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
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

function persistWalletBalance(nextBalance = walletBalance) {
  if (!Number.isFinite(nextBalance) || nextBalance < 0) {
    showToast("تعذر تحديث الرصيد: المبلغ غير صالح.");
    return false;
  }
  try {
    localStorage.setItem("roma-store-wallet", String(nextBalance));
    walletBalance = nextBalance;
    return true;
  } catch (error) {
    console.error("تعذر حفظ رصيد المحفظة.", error);
    showToast("تعذر حفظ الرصيد محليًا. تحقق من مساحة التخزين.");
    return false;
  }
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
  const amountInput = document.querySelector("#deposit-amount");
  const amountLabel = document.querySelector("#deposit-amount-label");
  const amountIsUsd = method === "usdt";
  const methodLabels = {
    sham: "شام كاش (Sham Cash)",
    syriatel: "سيريتل كاش (Syriatel Cash)",
    pyramid: "الهرم (Pyramid)",
    vodafone: "فودافون كاش (Vodafone Cash)",
    usdt: "USDT (TRC20)"
  };
  amountLabel.textContent = amountIsUsd
    ? "المبلغ المراد إيداعه بالدولار الأمريكي (USD)"
    : "المبلغ المراد تحويله بالليرة السورية (SYP)";
  amountInput.min = amountIsUsd ? "0.10" : String(Math.ceil(exchangeRates.SYP * 0.1));
  amountInput.step = amountIsUsd ? "0.10" : "1";
  amountInput.inputMode = amountIsUsd ? "decimal" : "numeric";
  if (method === "sham") {
    methodAccount.textContent = paymentAccounts.sham;
    methodNote.textContent = "حوّل مبلغ الليرة السورية إلى حساب شام كاش ثم أدخل رقم الإشعار.";
  } else if (method === "pyramid") {
    methodAccount.textContent = paymentAccounts.pyramid;
    methodNote.textContent = "حوّل مبلغ الليرة السورية إلى حساب شركة الهرم ثم أدخل رقم الإشعار.";
  } else if (method === "usdt") {
    methodAccount.textContent = paymentAccounts.usdt;
    methodNote.textContent = "حوّل USDT عبر شبكة TRC20 ثم أدخل رقم مرجع العملية.";
  } else {
    methodAccount.textContent = paymentAccounts.cash;
    methodNote.textContent = `حوّل مبلغ الليرة السورية إلى حساب ${methodLabels[method]} ثم أدخل رقم الإشعار.`;
  }
  calculateDepositPreview();
}

function loadProducts() {
  try {
    const saved = localStorage.getItem("roma-store-products");
    if (!saved) return defaultProducts;
    const storedProducts = JSON.parse(saved);
    if (!Array.isArray(storedProducts)) throw new TypeError("قائمة المنتجات المحفوظة ليست مصفوفة.");
    const migratedStoredProducts = storedProducts.map((product) =>
      product && product.id === "data-bundle"
        ? { ...product, id: "syriatel-units" }
        : product
    );
    const needsCatalogMigration = localStorage.getItem("roma-store-catalog-version") !== catalogVersion;
    const defaultProductsById = new Map(defaultProducts.map((product) => [product.id, product]));
    const storedIds = new Set(migratedStoredProducts
      .filter((product) => product && typeof product.id === "string")
      .map((product) => product.id));
    const parsed = [
      ...migratedStoredProducts.map((product) => {
        const defaults = product && defaultProductsById.get(product.id);
        if (!needsCatalogMigration || !defaults) return product;
        return {
          ...product,
          ...defaults,
          unit: defaults.unit || "",
          minQuantity: defaults.minQuantity || null,
          maxQuantity: defaults.maxQuantity || null,
          quantityStep: defaults.quantityStep || null,
          unitPrices: defaults.unitPrices || null,
          available: product.available !== false,
          shippingMethod: product.shippingMethod === "api" ? "api" : "manual",
          apiUrl: typeof product.apiUrl === "string" ? product.apiUrl : defaults.apiUrl,
          serviceId: typeof product.serviceId === "string" ? product.serviceId : defaults.serviceId,
          imageUrl: typeof product.imageUrl === "string" ? product.imageUrl : defaults.imageUrl
        };
      }),
      ...defaultProducts.filter((product) => !storedIds.has(product.id))
    ];
    const normalizedProducts = parsed.filter((product) =>
      product &&
      typeof product.id === "string" &&
      typeof product.name === "string" &&
      product.name.trim().length > 0 &&
      product.name.length <= 90 &&
      getLeafCategories().some((category) =>
        category.id === (typeof product.categoryId === "string" ? product.categoryId : product.category)
      ) &&
      Number.isFinite(Number(product.price)) &&
      Number(product.price) > 0
    ).map((product) => {
      const categoryId = typeof product.categoryId === "string" ? product.categoryId : product.category;
      const category = categories.find((entry) => entry.id === categoryId);
      const defaults = defaultProducts.find((entry) => entry.id === product.id);
      const minQuantity = Number(product.minQuantity);
      const maxQuantity = Number(product.maxQuantity);
      const quantityStep = Number(product.quantityStep);
      const hasValidQuantityConfig =
        typeof product.unit === "string" &&
        product.unit.trim().length > 0 &&
        Number.isSafeInteger(minQuantity) &&
        minQuantity > 0 &&
        Number.isSafeInteger(maxQuantity) &&
        maxQuantity >= minQuantity &&
        Number.isSafeInteger(quantityStep) &&
        quantityStep > 0;
      const positivePrice = (value, fallback) => {
        const price = Number(value);
        return Number.isFinite(price) && price > 0 ? price : fallback;
      };
      const requiredPricingMode = getCategoryPricingMode(categoryId);
      const pricingMode = requiredPricingMode ||
        (["fixed_packages", "open_quantity"].includes(product.pricingMode)
          ? product.pricingMode
          : (defaults?.pricingMode || (hasValidQuantityConfig ? "open_quantity" : "fixed_packages")));
      const savedPackages = Array.isArray(product.packages)
        ? product.packages.filter((item) =>
            item &&
            typeof item.name === "string" &&
            item.name.trim() &&
            Number.isSafeInteger(Number(item.quantity)) &&
            Number(item.quantity) > 0 &&
            Number.isFinite(Number(item.price)) &&
            Number(item.price) > 0
          ).map((item, packageIndex) => ({
            id: typeof item.id === "string" ? item.id : `package-${packageIndex}`,
            name: item.name.trim().slice(0, 70),
            quantity: Number(item.quantity),
            price: Number(item.price),
            agentPrice: positivePrice(item.agentPrice, Number(item.price))
          }))
        : null;
      const packages = pricingMode === "open_quantity"
        ? (savedPackages || [])
        : (savedPackages?.length
          ? savedPackages
          : (defaults?.packages?.length
            ? defaults.packages
            : [{
                id: "default",
                name: "باقة أساسية",
                quantity: 1,
                price: Number(product.price),
                agentPrice: Number(product.price)
              }]));
      const unitPrices = product.unitPrices && typeof product.unitPrices === "object"
        ? {
            regular: positivePrice(product.unitPrices.regular, defaults?.unitPrices?.regular || Number(product.price)),
            agent: positivePrice(product.unitPrices.agent, defaults?.unitPrices?.agent || Number(product.price))
          }
        : (defaults?.unitPrices || (hasValidQuantityConfig
          ? { regular: Number(product.price), agent: Number(product.price) }
          : null));
      const imageUrl = normalizeProductImageUrl(product.imageUrl || defaults?.imageUrl);
      if (product.imageUrl && !imageUrl) {
        console.warn(`تجاهل رابط صورة غير صالح للمنتج ${product.id}.`);
      }
      return {
        id: product.id,
        name: product.name.trim(),
        description: typeof product.description === "string" ? product.description.slice(0, 160) : "باقة رقمية حسب الطلب",
        categoryId,
        categoryLabel: category.name,
        price: pricingMode === "fixed_packages" ? packages[0].price : Number(product.price),
        unit: typeof product.unit === "string" && product.unit.trim()
          ? product.unit.trim().slice(0, 40)
          : (defaults?.unit || ""),
        minQuantity: hasValidQuantityConfig ? minQuantity : (defaults?.minQuantity || null),
        maxQuantity: hasValidQuantityConfig ? maxQuantity : (defaults?.maxQuantity || null),
        quantityStep: hasValidQuantityConfig ? quantityStep : (defaults?.quantityStep || null),
        unitPrices,
        available: product.available !== false,
        shippingMethod: product.shippingMethod === "api" ? "api" : "manual",
        apiUrl: typeof product.apiUrl === "string" ? product.apiUrl.slice(0, 500) : "",
        serviceId: typeof product.serviceId === "string" ? product.serviceId.slice(0, 100) : "",
        imageUrl: imageUrl || "",
        fieldLabel: typeof product.fieldLabel === "string" && product.fieldLabel.trim()
            ? product.fieldLabel.trim().slice(0, 60)
            : (defaults?.fieldLabel || "معرّف اللاعب / الحساب"),
        pricingMode,
        packages,
        tag: typeof product.tag === "string" ? product.tag.slice(0, 40) : "باقة رقمية",
        symbol: typeof product.symbol === "string" && product.symbol.trim()
          ? product.symbol.trim().slice(0, 20)
          : (defaults?.symbol || category.symbol),
        artBg: "#211a14",
        artGlow: "rgba(197, 154, 84, .28)",
        symbolColor: category.accent
      };
    });
    if (JSON.stringify(normalizedProducts) !== saved || needsCatalogMigration) {
      try {
        localStorage.setItem("roma-store-products", JSON.stringify(normalizedProducts));
        localStorage.setItem("roma-store-catalog-version", catalogVersion);
      } catch (error) {
        console.error("تعذر ترحيل بيانات المنتجات المحلية.", error);
      }
    }
    return normalizedProducts;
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
    localStorage.setItem("roma-store-catalog-version", catalogVersion);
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
  return walletBalance >= 100 ? "agent" : "regular";
}

function getAccountRankLabel(rank = getAccountRank()) {
  return rank === "agent" ? "وكيل" : "عادي";
}

function isFreeQuantityProduct(product) {
  return product.pricingMode === "open_quantity" &&
    Boolean(product.unit && product.minQuantity && product.maxQuantity && product.quantityStep);
}

function getUnitPrice(product) {
  if (!isFreeQuantityProduct(product)) return Number(product.price);
  const rank = getAccountRank();
  return Number(product.unitPrices?.[rank] ?? product.price);
}

function getPackagePrice(packageItem, rank = getAccountRank()) {
  return rank === "agent"
    ? Number(packageItem.agentPrice ?? packageItem.price)
    : Number(packageItem.price);
}

function getProductStartingPrice(product) {
  if (isFreeQuantityProduct(product)) return getUnitPrice(product);
  return product.packages?.length
    ? getPackagePrice(product.packages[0])
    : Number(product.price);
}

function formatPrice(price) {
  if (currency === "SYP") {
    return `${(price * exchangeRates.SYP).toLocaleString("ar-SY", { maximumFractionDigits: 0 })} ل.س`;
  }
  if (currency === "EGP") {
    return `${(price * exchangeRates.EGP).toLocaleString("ar-EG", { maximumFractionDigits: 2 })} ج.م`;
  }
  return formatUsdPrice(price);
}

function formatUnitPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 4
  }).format(price);
}

function formatUsdPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
  }).format(price);
}

function formatSypAmount(amount) {
  return `${Number(amount).toLocaleString("ar-SY", { maximumFractionDigits: 0 })} ل.س`;
}

function formatDepositAmounts(deposit) {
  const paidAmount = Number(deposit.paidAmount);
  const paidLabel = deposit.paidCurrency === "SYP" && Number.isFinite(paidAmount) && paidAmount > 0
    ? `<small>المدفوع: ${formatSypAmount(paidAmount)} — 1 USD = ${formatSypAmount(Number(deposit.exchangeRate) || exchangeRates.SYP)}</small>`
    : "";
  return `<span class="deposit-amount-cell"><strong>${formatUsdPrice(Number(deposit.amount))}</strong>${paidLabel}</span>`;
}

async function submitOrderToProvider(order) {
  if (!apiConfig.enabled || !apiConfig.baseUrl) return null;
  try {
    const response = await fetch(`${apiConfig.baseUrl}${apiConfig.submitOrderEndpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: order.productId,
        categoryId: order.categoryId,
        serviceId: order.serviceId,
        packageId: order.packageId,
        playerId: order.playerId,
        amountUsd: order.price,
        currency: order.currency,
        quantity: order.quantity,
        unit: order.unit,
        priceTier: order.priceTier,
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
  const previousBalance = walletBalance;
  let refundedAmount = 0;
  let nextOrders = orders.map((item) =>
    item.id === orderId ? { ...item, status: normalizedStatus, providerReference: result.providerReference || item.providerReference } : item
  );

  if (normalizedStatus === "مرفوض" && !order.refunded) {
    refundedAmount = Number(order.price);
    if (!persistWalletBalance(previousBalance + refundedAmount)) return;
    nextOrders = nextOrders.map((item) =>
      item.id === orderId ? { ...item, refunded: true } : item
    );
  }

  if (!persistOrders(nextOrders)) {
    if (refundedAmount) persistWalletBalance(previousBalance);
    return;
  }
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
  const method = document.querySelector("#deposit-method").value;
  const amountUsd = method === "usdt"
    ? amount
    : Math.round((amount / exchangeRates.SYP + Number.EPSILON) * 100) / 100;
  preview.hidden = false;
  preview.textContent = method === "usdt"
    ? `سيُضاف إلى المحفظة عند الاعتماد: ${formatUsdPrice(amountUsd)}`
    : `المبلغ المدفوع: ${amount.toLocaleString("ar-SY", { maximumFractionDigits: 0 })} ل.س — الصافي للمحفظة: ${formatUsdPrice(amountUsd)} (1 USD = ${exchangeRates.SYP.toLocaleString("ar-SY")} ل.س)`;
}

function renderCategories() {
  categoryTabs.innerHTML = [
    `<button class="category-tab ${activeCategory === "all" ? "active" : ""}" data-category="all" type="button">الكل <span>${String(products.length).padStart(2, "0")}</span></button>`,
    ...getLeafCategories().map((category) =>
      `<button class="category-tab ${activeCategory === category.id ? "active" : ""}" data-category="${escapeHtml(category.id)}" type="button">${escapeHtml(category.name)}</button>`
    )
  ].join("");
}

function renderCategoryLandingCards() {
  const landingGrid = document.querySelector("#main-categories");
  const roots = getChildCategories(null);
  landingGrid.innerHTML = roots.map((category) => `
    <button type="button" class="main-category-card" data-jump-category="${escapeHtml(category.id)}" style="--category-accent:${category.accent}">
      <span class="main-category-icon" aria-hidden="true">${escapeHtml(category.symbol)}</span>
      <strong>${escapeHtml(category.name)}</strong>
      <small>${escapeHtml(category.description)}</small>
    </button>
  `).join("");
}

function renderCategoryPage() {
  const category = activeCategory === "all" ? null : getCategoryById(activeCategory);
  const title = document.querySelector("#category-route-title");
  const description = document.querySelector("#category-route-description");
  const breadcrumb = document.querySelector("#category-breadcrumb");
  const childLinks = document.querySelector("#category-children");
  const trail = [];
  let current = category;
  while (current) {
    trail.unshift(current);
    current = current.parentId ? getCategoryById(current.parentId) : null;
  }

  title.textContent = category ? category.name : "جميع الفئات";
  description.textContent = category
    ? category.description
    : "اختر فئة لاستعراض المنتجات المرتبطة بها.";
  document.title = category
    ? `${category.name} | إمبراطورية روما`
    : "إمبراطورية روما | شحن ألعاب وبرمجة";
  breadcrumb.innerHTML = [
    `<button type="button" data-category-nav="all">الرئيسية</button>`,
    ...trail.map((item, index) => index === trail.length - 1
      ? `<span aria-current="page">${escapeHtml(item.name)}</span>`
      : `<button type="button" data-category-nav="${escapeHtml(item.id)}">${escapeHtml(item.name)}</button>`)
  ].join('<span class="breadcrumb-separator" aria-hidden="true">/</span>');

  const children = category ? getChildCategories(category.id) : getChildCategories(null);
  childLinks.innerHTML = children.map((item) => `
    <button type="button" class="category-child-link" data-category-nav="${escapeHtml(item.id)}">
      <span class="category-child-symbol" aria-hidden="true">${escapeHtml(item.symbol)}</span>
      <span><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.description)}</small></span>
      <span class="category-child-arrow" aria-hidden="true">←</span>
    </button>
  `).join("");
  childLinks.hidden = children.length === 0;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("ar");
  const selectedCategory = activeCategory === "all" ? null : getCategoryById(activeCategory);
  const matchingCategoryIds = selectedCategory
    ? getDescendantCategoryIds(selectedCategory.id)
    : null;
  const visible = products.filter((product) => {
    const matchesCategory = !matchingCategoryIds || matchingCategoryIds.has(product.categoryId);
    const matchesSearch = `${product.name} ${product.description} ${product.categoryLabel}`
      .toLocaleLowerCase("ar")
      .includes(query);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = visible.map((product) => `
    <article class="product-card">
      <div class="product-art" style="--art-bg:${product.artBg};--art-glow:${product.artGlow};--symbol-color:${product.symbolColor}">
        <img class="product-art-image" src="${escapeHtml(getProductArtworkUrl(product))}" alt="${escapeHtml(product.name)}" loading="lazy">
        <span class="product-tag">${escapeHtml(product.available ? product.tag : "غير متوفر حاليًا")}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${escapeHtml(product.categoryLabel)}</span>
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.description)}</p>
        <div class="product-bottom">
          <span class="product-price">${isFreeQuantityProduct(product)
            ? `${formatUnitPrice(getUnitPrice(product))} / ${escapeHtml(product.unit)}`
            : `${product.packages.length > 1 ? "ابتداءً من " : ""}${formatPrice(getProductStartingPrice(product))}`}</span>
          <div class="product-actions">
            <button class="buy-now-button" type="button" data-buy="${escapeHtml(product.id)}" ${product.available ? "" : "disabled"}>
              ${product.available ? "شحن الآن" : "غير متوفر"}
            </button>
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
        <td>${escapeHtml(order.productName)}${order.packageName
          ? ` — ${escapeHtml(order.packageName)}`
          : order.quantity ? ` — ${order.quantity} ${escapeHtml(order.unit || "")}` : ""}</td>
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
  adminCategory.innerHTML = getLeafCategories().map((category) =>
    `<option value="${category.id}">${escapeHtml(category.name)}</option>`
  ).join("");

  adminProductsTable.innerHTML = products.length
    ? products.map((product) => `
      <tr>
        <td>${escapeHtml(product.name)}</td>
        <td>${escapeHtml(product.categoryLabel)}</td>
        <td>
          <span class="availability-state ${product.available ? "is-available" : "is-unavailable"}">
            ${product.available ? "متوفر" : "غير متوفر"}
          </span>
          ${isFreeQuantityProduct(product)
          ? `<div class="rank-price-list">
              <span>عادي / 100: ${formatUsdPrice(product.unitPrices.regular * 100)}</span>
              <span>وكيل / 100: ${formatUsdPrice(product.unitPrices.agent * 100)}</span>
            </div>`
          : `<div class="rank-price-list">
              <span>عادي: ${formatUsdPrice(product.packages[0].price)}</span>
              <span>وكيل: ${formatUsdPrice(getPackagePrice(product.packages[0], "agent"))}</span>
            </div>`}</td>
        <td>
          <div class="price-editor">
            ${isFreeQuantityProduct(product)
              ? ["regular", "agent"].map((rank) => `
                  <label>
                    <span>${getAccountRankLabel(rank)} / 100</span>
                    <input type="number" min="0.0001" step="0.0001" value="${Number((product.unitPrices[rank] * 100).toFixed(4))}" data-rank-price="${rank}" aria-label="سعر كل 100 وحدة لرتبة ${getAccountRankLabel(rank)} لـ ${escapeHtml(product.name)}">
                  </label>
                `).join("")
              : '<span class="form-hint">تُدار أسعار الباقات من إعدادات المنتج.</span>'}
            ${isFreeQuantityProduct(product)
              ? `<button type="button" class="small-action" data-save-price="${escapeHtml(product.id)}">حفظ</button>`
              : ""}
            <button type="button" class="small-action" data-manage-product="${escapeHtml(product.id)}">إعدادات</button>
          </div>
        </td>
      </tr>
    `).join("")
    : '<tr><td colspan="4" class="table-empty">لا توجد منتجات.</td></tr>';
}

function renderPackageEditor() {
  const list = document.querySelector("#product-package-list");
  list.innerHTML = editorPackages.length
    ? editorPackages.map((item, index) => `
        <div class="package-editor-row" data-package-index="${index}">
          <input type="text" maxlength="70" value="${escapeHtml(item.name)}" data-package-name aria-label="اسم الباقة">
          <input type="number" min="1" step="1" value="${item.quantity}" data-package-quantity aria-label="كمية الباقة">
          <input type="number" min="0.01" step="0.01" value="${item.price}" data-package-price aria-label="سعر المستخدم العادي بالدولار">
          <input type="number" min="0.01" step="0.01" value="${item.agentPrice}" data-package-agent-price aria-label="سعر الوكيل بالدولار">
          <button type="button" class="small-action danger-action" data-remove-package="${index}">حذف</button>
        </div>
      `).join("")
    : '<small class="form-hint">لا توجد باقات بعد. أضف باقة واحدة على الأقل.</small>';
}

function openProductSettings(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) {
    showToast("تعذر العثور على المنتج. حدّث الصفحة وحاول مجددًا.");
    return;
  }
  managingProductId = product.id;
  editorPackages = (product.packages || []).map((item) => ({ ...item }));
  document.querySelector("#product-settings-title").textContent = `إعدادات ${product.name}`;
  document.querySelector("#product-field-label").value = product.fieldLabel || "معرّف اللاعب / الحساب";
  document.querySelector("#product-available").checked = product.available !== false;
  document.querySelector("#product-shipping-method").value = product.shippingMethod || "manual";
  document.querySelector("#product-api-url").value = product.apiUrl || "";
  document.querySelector("#product-api-key").value = sessionApiKeys.get(product.id) || "";
  document.querySelector("#product-api-service-id").value = product.serviceId || "";
  document.querySelector("#product-image-url").value = product.imageUrl || "";
  const pricingModeSelect = document.querySelector("#product-pricing-mode");
  const categoryPricingMode = getCategoryPricingMode(product.categoryId);
  pricingModeSelect.value = categoryPricingMode || product.pricingMode || "fixed_packages";
  pricingModeSelect.disabled = Boolean(categoryPricingMode);
  const pricingModeHint = document.querySelector("#product-pricing-mode-hint");
  pricingModeHint.hidden = !categoryPricingMode;
  pricingModeHint.textContent = categoryPricingMode === "open_quantity"
    ? "هذا القسم يعتمد الكميات المرنة."
    : categoryPricingMode === "fixed_packages"
      ? "هذا القسم يعتمد الباقات المحددة."
      : "";
  document.querySelector("#product-unit").value = product.unit || "";
  document.querySelector("#product-min-quantity").value = String(product.minQuantity || "");
  document.querySelector("#product-max-quantity").value = String(product.maxQuantity || "");
  document.querySelector("#product-quantity-step").value = String(product.quantityStep || "");
  document.querySelector("#price-per-100-regular").value =
    String(Number(((product.unitPrices?.regular || 0) * 100).toFixed(4)) || "");
  document.querySelector("#price-per-100-agent").value =
    String(Number(((product.unitPrices?.agent || 0) * 100).toFixed(4)) || "");
  renderPackageEditor();
  updateProductSettingsVisibility();
  document.querySelector("#product-settings").hidden = false;
  document.querySelector("#product-settings").scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateProductSettingsVisibility() {
  document.querySelector("#product-api-fields").hidden =
    document.querySelector("#product-shipping-method").value !== "api";
  const mode = document.querySelector("#product-pricing-mode").value;
  document.querySelector("#fixed-package-settings").hidden = mode !== "fixed_packages";
  document.querySelector("#open-quantity-settings").hidden = mode !== "open_quantity";
}

function renderWalletAndDeposits() {
  const badge = document.querySelector("#wallet-badge");
  badge.hidden = false;
  const balanceText = balanceVisible ? formatUsdPrice(walletBalance) : "••••••";
  document.querySelector("#wallet-balance").textContent = balanceText;
  document.querySelector("#wallet-page-balance").textContent = balanceText;
  document.querySelector("#home-wallet-balance").textContent = balanceText;
  ["#balance-toggle", "#wallet-page-balance-toggle"].forEach((selector) => {
    const toggle = document.querySelector(selector);
    toggle.setAttribute("aria-pressed", String(balanceVisible));
    toggle.setAttribute("aria-label", balanceVisible ? "إخفاء الرصيد" : "إظهار الرصيد");
  });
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
        <td>${formatDepositAmounts(deposit)}</td>
        <td>${escapeHtml(deposit.transactionId)}</td>
        <td>
          ${deposit.receipt
            ? `<button type="button" class="receipt-thumb-button" data-view-receipt="${escapeHtml(deposit.id)}" aria-label="عرض إيصال التحويل"><img class="receipt-thumb" src="${escapeHtml(deposit.receipt)}" alt="إيصال التحويل"></button>`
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
        <td>${formatDepositAmounts(deposit)}</td>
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
      <td>${escapeHtml(order.productName)}${order.packageName
        ? ` — ${escapeHtml(order.packageName)}`
        : order.quantity ? ` — ${order.quantity} ${escapeHtml(order.unit || "")}` : ""}</td>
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
  if (!product.available) {
    showToast("هذا المنتج غير متوفر حاليًا.");
    return;
  }
  if (product.pricingMode === "fixed_packages" && !product.packages.length) {
    showToast("لا توجد باقات مفعلة لهذا المنتج. تواصل مع الإدارة.");
    return;
  }
  selectedProductId = product.id;
  buyForm.reset();
  document.querySelector("#buy-product-name").textContent = product.name;
  const productArt = document.querySelector("#buy-product-art");
  productArt.style.setProperty("--art-bg", product.artBg);
  productArt.style.setProperty("--art-glow", product.artGlow);
  productArt.style.setProperty("--symbol-color", product.symbolColor);
  productArt.setAttribute("aria-label", `صورة توضيحية لمنتج ${product.name}`);
  productArt.innerHTML = `<img class="purchase-product-image" src="${escapeHtml(getProductArtworkUrl(product))}" alt="${escapeHtml(product.name)}">`;
  document.querySelector("#player-id-label").textContent = product.fieldLabel || "معرّف اللاعب / الحساب";
  document.querySelector("#player-id").placeholder = `أدخل ${product.fieldLabel || "معرّف اللاعب / الحساب"}`;
  document.querySelector("#purchase-shipping-notice").textContent = product.shippingMethod === "api"
    ? "تم إعداد هذا المنتج لنظام API، لكن الشحن الآلي غير موصول من هذه الصفحة. يلزم خادم وسيط آمن."
    : "سيُرسل الطلب للمراجعة اليدوية، ولا يُنفّذ الشحن تلقائيًا.";
  const quantityBox = document.querySelector("#quantity-purchase");
  const packageBox = document.querySelector("#fixed-package-purchase");
  const packageSelect = document.querySelector("#purchase-package");
  const quantityInput = document.querySelector("#purchase-quantity");
  if (isFreeQuantityProduct(product)) {
    packageBox.hidden = true;
    quantityBox.hidden = false;
    quantityInput.min = String(product.minQuantity);
    quantityInput.max = String(product.maxQuantity);
    quantityInput.step = String(product.quantityStep);
    quantityInput.value = String(product.minQuantity);
    document.querySelector("#purchase-unit-label").textContent =
      `${product.unit} • تسعير ${getAccountRankLabel()}`;
    document.querySelector("#quantity-limits").textContent =
      `الحد الأدنى ${product.minQuantity} — الحد الأقصى ${product.maxQuantity} ${product.unit} • الزيادة ${product.quantityStep}`;
    updatePurchaseTotal();
  } else {
    quantityBox.hidden = true;
    packageBox.hidden = false;
    packageSelect.innerHTML = product.packages.map((item) =>
      `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} — ${item.quantity} ${escapeHtml(product.unit || "وحدة")} — ${formatUsdPrice(getPackagePrice(item))}</option>`
    ).join("");
    updatePurchaseTotal();
  }
  buyDialog.showModal();
  document.querySelector("#player-id").focus();
}

function updatePurchaseTotal() {
  const product = products.find((entry) => entry.id === selectedProductId);
  if (!product) return;
  if (!isFreeQuantityProduct(product)) {
    const packageId = document.querySelector("#purchase-package").value;
    const selectedPackage = product.packages.find((item) => item.id === packageId);
    if (!selectedPackage) return;
    document.querySelector("#buy-product-price").textContent =
      `الباقة: ${selectedPackage.name} — ${selectedPackage.quantity} ${product.unit || "وحدة"}`;
    document.querySelector("#purchase-dialog-total").textContent =
      formatUsdPrice(getPackagePrice(selectedPackage));
    return;
  }
  const quantityInput = document.querySelector("#purchase-quantity");
  let quantity = Number(quantityInput.value);
  if (!Number.isFinite(quantity)) quantity = product.minQuantity;
  quantity = Math.round(quantity);
  quantityInput.value = String(quantity);
  const total = quantity * getUnitPrice(product);
  document.querySelector("#buy-product-price").textContent =
    `سعر الوحدة: ${formatUnitPrice(getUnitPrice(product))} لكل ${product.unit}`;
  document.querySelector("#purchase-dialog-total").textContent = formatUsdPrice(total);
  const validQuantity =
    quantity >= product.minQuantity &&
    quantity <= product.maxQuantity &&
    (quantity - product.minQuantity) % product.quantityStep === 0;
  quantityInput.setAttribute("aria-invalid", String(!validQuantity));
}

function changePurchaseQuantity(direction) {
  const product = products.find((entry) => entry.id === selectedProductId);
  if (!product) return;
  const input = document.querySelector("#purchase-quantity");
  const current = Number(input.value);
  const currentQuantity = Number.isFinite(current) ? current : product.minQuantity;
  const stepIndex = (currentQuantity - product.minQuantity) / product.quantityStep;
  const nextStepIndex = direction > 0 ? Math.floor(stepIndex) + 1 : Math.ceil(stepIndex) - 1;
  const next = Math.min(
    product.maxQuantity,
    Math.max(product.minQuantity, product.minQuantity + nextStepIndex * product.quantityStep)
  );
  input.value = String(next);
  updatePurchaseTotal();
}

document.querySelector("#quantity-minus").addEventListener("click", () => changePurchaseQuantity(-1));
document.querySelector("#quantity-plus").addEventListener("click", () => changePurchaseQuantity(1));

document.querySelector("#purchase-quantity").addEventListener("input", updatePurchaseTotal);
document.querySelector("#purchase-package").addEventListener("change", updatePurchaseTotal);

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
  const category = categoryId === "all" ? null : getCategoryById(categoryId);
  if (categoryId !== "all" && (!category || !category.active)) {
    showToast("لم يتم العثور على هذه الفئة.");
    return;
  }
  const route = category
    ? `#/categories/${encodeURIComponent(category.id)}`
    : "#/categories";
  if (location.hash === route) {
    syncCategoryRoute(false);
    return;
  }
  location.hash = route;
}

function syncCategoryRoute(shouldScroll) {
  const hash = location.hash;
  let routeCategoryId = null;
  let isCategoryRoute = false;
  if (hash === "#/categories" || hash === "#/categories/") {
    isCategoryRoute = true;
  } else if (hash.indexOf("#/categories/") === 0) {
    isCategoryRoute = true;
    try {
      routeCategoryId = decodeURIComponent(hash.slice("#/categories/".length));
    } catch (error) {
      console.error("معرّف الفئة في المسار غير صالح.", error);
    }
  } else if (hash && hash !== "#" && hash !== "#products") {
    return;
  }

  const category = routeCategoryId ? getCategoryById(routeCategoryId) : null;
  if (routeCategoryId && (!category || !category.active)) {
    showToast("لم يتم العثور على الفئة المطلوبة.");
    location.hash = "#/categories";
  }
  activeCategory = category ? category.id : "all";
  renderCategories();
  renderCategoryPage();
  renderProducts();
  if (shouldScroll && isCategoryRoute) {
    requestAnimationFrame(() => document.querySelector("#products").scrollIntoView({ behavior: "smooth" }));
  }
}

window.addEventListener("hashchange", () => syncCategoryRoute(true));

categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectCategory(button.dataset.category);
});

document.addEventListener("click", (event) => {
  const categoryButton = event.target.closest("[data-category-nav]");
  if (categoryButton) selectCategory(categoryButton.dataset.categoryNav);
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
  if (!product || !product.available) {
    showToast("هذا المنتج غير متوفر حاليًا.");
    return;
  }
  if (!playerId) {
    showToast("أدخل معرّف الحساب.");
    return;
  }
  let quantity = 1;
  let totalPrice = Number(product.price);
  let packageName;
  let packageId = null;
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
  } else {
    const selectedPackageId = document.querySelector("#purchase-package").value;
    const selectedPackage = product.packages.find((item) => item.id === selectedPackageId);
    if (!selectedPackage) {
      showToast("اختر باقة صالحة لهذا المنتج.");
      return;
    }
    packageId = selectedPackage.id;
    quantity = selectedPackage.quantity;
    packageName = selectedPackage.name;
    totalPrice = getPackagePrice(selectedPackage);
  }
  if (walletBalance < totalPrice) {
    showToast(`رصيد المحفظة غير كافٍ. المطلوب ${formatUsdPrice(totalPrice)}.`);
    return;
  }

  const order = {
    id: `#${Date.now()}`,
    productId: product.id,
    categoryId: product.categoryId,
    productName: product.name,
    packageId,
    playerId,
    transactionId: "",
    quantity,
    unit: product.unit || "وحدة",
    packageName,
    price: totalPrice,
    currency: "USD",
    priceTier: getAccountRank(),
    shippingMethod: product.shippingMethod,
    serviceId: product.serviceId,
    status: "تم خصم الرصيد - قيد التنفيذ"
  };
  const previousBalance = walletBalance;
  if (!persistWalletBalance(Math.max(0, previousBalance - totalPrice))) return;
  if (!persistOrders([order, ...orders])) {
    persistWalletBalance(previousBalance);
    return;
  }

  buyDialog.close();
  buyForm.reset();
  selectedProductId = null;
  renderOrders();
  renderWalletAndDeposits();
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
function toggleBalanceVisibility() {
  balanceVisible = !balanceVisible;
  renderWalletAndDeposits();
}

document.querySelector("#balance-toggle").addEventListener("click", toggleBalanceVisibility);
document.querySelector("#wallet-page-balance-toggle").addEventListener("click", toggleBalanceVisibility);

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
    ...categories.filter((category) => category.active)
      .map((category) => ({ title: category.name, subtitle: "قسم", type: "category", value: category.id })),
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

document.querySelector("#main-categories").addEventListener("click", (event) => {
  const button = event.target.closest("[data-jump-category]");
  if (button) selectCategory(button.dataset.jumpCategory);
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
    categoryId: category.id,
    categoryLabel: category.name,
    price,
    unit: getCategoryPricingMode(category.id) === "open_quantity" ? "كوينز" : "",
    minQuantity: getCategoryPricingMode(category.id) === "open_quantity" ? 1 : null,
    maxQuantity: getCategoryPricingMode(category.id) === "open_quantity" ? 10000 : null,
    quantityStep: getCategoryPricingMode(category.id) === "open_quantity" ? 1 : null,
    unitPrices: getCategoryPricingMode(category.id) === "open_quantity"
      ? { regular: price, agent: price }
      : null,
    available: true,
    shippingMethod: "manual",
    apiUrl: "",
    serviceId: "",
    fieldLabel: "معرّف اللاعب / الحساب",
    pricingMode: getCategoryPricingMode(category.id) || "fixed_packages",
    packages: getCategoryPricingMode(category.id) === "open_quantity"
      ? []
      : [{ id: "default", name: "باقة أساسية", quantity: 1, price, agentPrice: price }],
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
  const manageButton = event.target.closest("[data-manage-product]");
  if (manageButton) {
    openProductSettings(manageButton.dataset.manageProduct);
    return;
  }
  const button = event.target.closest("[data-save-price]");
  if (!button) return;
  const row = button.closest("tr");
  const productId = button.dataset.savePrice;
  const product = products.find((entry) => entry.id === productId);
  if (!product) {
    showToast("تعذر العثور على المنتج. حدّث الصفحة وحاول مجددًا.");
    return;
  }
  let updatedProduct;
  if (isFreeQuantityProduct(product)) {
    const unitPrices = {};
    for (const rank of ["regular", "agent"]) {
      const input = row.querySelector(`[data-rank-price="${rank}"]`);
      const price = Number(input.value);
      if (!Number.isFinite(price) || price <= 0) {
        showToast("أدخل سعرًا موجبًا وصحيحًا لكل رتبة.");
        input.focus();
        return;
      }
      unitPrices[rank] = price / 100;
    }
    updatedProduct = { ...product, price: unitPrices.regular, unitPrices };
  } else {
    showToast("تُدار أسعار هذا المنتج من إعدادات الباقات.");
    return;
  }
  const nextProducts = products.map((entry) =>
    entry.id === productId ? updatedProduct : entry
  );
  if (!persistProducts(nextProducts)) return;
  renderCategories();
  renderProducts();
  renderAdminProducts();
  showToast("تم تحديث السعر محليًا.");
});

document.querySelector("#product-shipping-method").addEventListener("change", updateProductSettingsVisibility);
document.querySelector("#product-pricing-mode").addEventListener("change", updateProductSettingsVisibility);
document.querySelector("#close-product-settings").addEventListener("click", () => {
  document.querySelector("#product-settings").hidden = true;
  managingProductId = null;
});

document.querySelector("#add-package").addEventListener("click", () => {
  const nameInput = document.querySelector("#package-name");
  const quantityInput = document.querySelector("#package-quantity");
  const priceInput = document.querySelector("#package-price");
  const agentPriceInput = document.querySelector("#package-agent-price");
  const name = nameInput.value.trim();
  const quantity = Number(quantityInput.value);
  const price = Number(priceInput.value);
  const agentPrice = Number(agentPriceInput.value);
  if (!name || name.length > 70 || !Number.isSafeInteger(quantity) || quantity <= 0 ||
      !Number.isFinite(price) || price <= 0 || !Number.isFinite(agentPrice) || agentPrice <= 0) {
    showToast("أدخل اسم الباقة وكمية صحيحة وسعرًا موجبًا للمستخدم والوكيل.");
    return;
  }
  editorPackages.push({
    id: `package-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    quantity,
    price,
    agentPrice
  });
  nameInput.value = "";
  quantityInput.value = "";
  priceInput.value = "";
  agentPriceInput.value = "";
  renderPackageEditor();
});

document.querySelector("#product-package-list").addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-package]");
  if (!removeButton) return;
  editorPackages.splice(Number(removeButton.dataset.removePackage), 1);
  renderPackageEditor();
});

document.querySelector("#product-settings-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const product = products.find((entry) => entry.id === managingProductId);
  if (!product) {
    showToast("تعذر العثور على المنتج. افتح إعداداته مجددًا.");
    return;
  }

  const fieldLabel = document.querySelector("#product-field-label").value.trim();
  const shippingMethod = document.querySelector("#product-shipping-method").value;
  const apiUrl = document.querySelector("#product-api-url").value.trim();
  const serviceId = document.querySelector("#product-api-service-id").value.trim();
  const apiKey = document.querySelector("#product-api-key").value.trim();
  const imageUrlInput = document.querySelector("#product-image-url").value.trim();
  const imageUrl = normalizeProductImageUrl(imageUrlInput);
  if (!fieldLabel || fieldLabel.length > 60) {
    showToast("أدخل اسمًا صحيحًا لحقل العميل.");
    return;
  }
  if (imageUrlInput && !imageUrl) {
    showToast("أدخل رابط صورة صحيحًا وآمنًا يبدأ بـ HTTPS.");
    return;
  }
  if (shippingMethod === "api") {
    let parsedUrl;
    try {
      parsedUrl = new URL(apiUrl);
    } catch (error) {
      showToast("أدخل رابط API صحيحًا يبدأ بـ HTTPS.");
      return;
    }
    const activeApiKey = apiKey || sessionApiKeys.get(product.id);
    if (parsedUrl.protocol !== "https:" || !serviceId || !activeApiKey) {
      showToast("طريقة API تتطلب رابط HTTPS ومعرّف خدمة ومفتاحًا لهذه الجلسة.");
      return;
    }
    if (apiKey) sessionApiKeys.set(product.id, apiKey);
  } else {
    sessionApiKeys.delete(product.id);
  }

  const pricingMode = getCategoryPricingMode(product.categoryId) ||
    document.querySelector("#product-pricing-mode").value;
  let updatedProduct = {
    ...product,
    fieldLabel,
    available: document.querySelector("#product-available").checked,
    shippingMethod,
    apiUrl: shippingMethod === "api" ? apiUrl : "",
    serviceId: shippingMethod === "api" ? serviceId : "",
    imageUrl: imageUrl || "",
    pricingMode,
    unit: document.querySelector("#product-unit").value.trim()
  };
  if (pricingMode === "open_quantity") {
    const minQuantity = Number(document.querySelector("#product-min-quantity").value);
    const maxQuantity = Number(document.querySelector("#product-max-quantity").value);
    const quantityStep = Number(document.querySelector("#product-quantity-step").value);
    const unit = updatedProduct.unit;
    const per100 = {
      regular: Number(document.querySelector("#price-per-100-regular").value),
      agent: Number(document.querySelector("#price-per-100-agent").value)
    };
    if (!unit || !Number.isSafeInteger(minQuantity) || minQuantity < 1 ||
        !Number.isSafeInteger(maxQuantity) || maxQuantity < minQuantity ||
        !Number.isSafeInteger(quantityStep) || quantityStep < 1 ||
        Object.values(per100).some((price) => !Number.isFinite(price) || price <= 0)) {
      showToast("أكمل الوحدة والحدود والزيادة وأسعار كل 100 وحدة بقيم صحيحة.");
      return;
    }
    updatedProduct = {
      ...updatedProduct,
      minQuantity,
      maxQuantity,
      quantityStep,
      unitPrices: {
        regular: per100.regular / 100,
        agent: per100.agent / 100
      },
      price: per100.regular / 100
    };
  } else {
    const packageRows = [...document.querySelectorAll("#product-package-list .package-editor-row")];
    const packages = packageRows.map((row, index) => ({
      id: editorPackages[index]?.id || `package-${index}`,
      name: row.querySelector("[data-package-name]").value.trim(),
      quantity: Number(row.querySelector("[data-package-quantity]").value),
      price: Number(row.querySelector("[data-package-price]").value),
      agentPrice: Number(row.querySelector("[data-package-agent-price]").value)
    }));
    if (!packages.length || packages.some((item) =>
      !item.name || item.name.length > 70 ||
      !Number.isSafeInteger(item.quantity) || item.quantity <= 0 ||
      !Number.isFinite(item.price) || item.price <= 0 ||
      !Number.isFinite(item.agentPrice) || item.agentPrice <= 0
    )) {
      showToast("أضف باقة واحدة على الأقل وتأكد من اسمها وكميتها وسعرها.");
      return;
    }
    updatedProduct = {
      ...updatedProduct,
      packages,
      price: packages[0].price
    };
  }

  if (!persistProducts(products.map((entry) => entry.id === product.id ? updatedProduct : entry))) return;
  renderProducts();
  renderAdminProducts();
  openProductSettings(updatedProduct.id);
  showToast(shippingMethod === "api"
    ? "حُفظت إعدادات المنتج. مفتاح API مؤقت وغير محفوظ؛ الربط الآلي يتطلب خادمًا وسيطًا."
    : "حُفظت إعدادات المنتج.");
});

document.querySelector("#currency-select").addEventListener("change", (event) => {
  currency = event.target.value;
  localStorage.setItem("roma-store-currency", currency);
  renderProducts();
  renderOrders();
  renderWalletAndDeposits();
  showToast(`تم تغيير عرض الأسعار إلى ${currency}.`);
});

document.querySelector("#deposit-method").addEventListener("change", () => {
  document.querySelector("#deposit-amount").value = "";
  updateMethodInfo();
});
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
  const paidAmount = Number(document.querySelector("#deposit-amount").value);
  const transactionId = document.querySelector("#deposit-transaction").value.trim();
  const methodSelect = document.querySelector("#deposit-method");
  const method = methodSelect.value;
  const methodLabel = methodSelect.selectedOptions[0].textContent;
  const receiptInput = document.querySelector("#deposit-receipt");
  const paidCurrency = method === "usdt" ? "USD" : "SYP";
  const minimumPaidAmount = paidCurrency === "USD" ? 0.1 : Math.ceil(exchangeRates.SYP * 0.1);
  if (!Number.isFinite(paidAmount) || paidAmount < minimumPaidAmount ||
      (paidCurrency === "SYP" && !Number.isSafeInteger(paidAmount)) || !transactionId) {
    showToast(paidCurrency === "SYP"
      ? `أدخل مبلغًا صحيحًا لا يقل عن ${formatSypAmount(minimumPaidAmount)} ورقم الإشعار.`
      : "أدخل مبلغًا صحيحًا لا يقل عن $0.10 ورقم الإشعار.");
    return;
  }
  if (!receiptInput.files.length) {
    showToast("أرفق صورة إيصال التحويل لإرسال طلب الإيداع.");
    return;
  }
  let receipt = "";
  try {
    receipt = await readReceiptPreview(receiptInput.files[0]);
  } catch (error) {
    showToast(error.message);
    return;
  }
  const creditedUsd = paidCurrency === "USD"
    ? Math.round((paidAmount + Number.EPSILON) * 100) / 100
    : Math.round((paidAmount / exchangeRates.SYP + Number.EPSILON) * 100) / 100;
  if (!Number.isFinite(creditedUsd) || creditedUsd < 0.1) {
    showToast("المبلغ المحوّل أقل من الحد الأدنى بعد احتساب سعر الصرف.");
    return;
  }
  const deposit = {
    id: `DEP-${Date.now()}`,
    amount: creditedUsd,
    currency: "USD",
    paidAmount,
    paidCurrency,
    exchangeRate: paidCurrency === "SYP" ? exchangeRates.SYP : 1,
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
  document.querySelector("#receipt-file-status").textContent =
    "أرفق صورة الإشعار؛ ستُصغّر وتُحفظ محليًا في هذا المتصفح.";
  updateMethodInfo();
  renderWalletAndDeposits();
  switchTab("wallet");
  showToast(`أُرسل طلب الإيداع بقيمة ${formatUsdPrice(creditedUsd)}، ولا يُضاف الرصيد قبل الاعتماد.`);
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
    const previousBalance = walletBalance;
    if (!persistWalletBalance(previousBalance + Number(deposit.amount))) return;
    if (!persistDeposits(deposits.map((item) =>
      item.id === depositId ? { ...item, status: "تم الاعتماد" } : item
    ))) {
      persistWalletBalance(previousBalance);
      return;
    }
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
    const previousBalance = walletBalance;
    if (!persistWalletBalance(previousBalance - Number(withdrawal.amount))) return;
    if (!persistWithdrawals(withdrawals.map((item) =>
      item.id === withdrawalId ? { ...item, status: "تم الاعتماد" } : item
    ))) {
      persistWalletBalance(previousBalance);
      return;
    }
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
  const previousBalance = walletBalance;
  const refundedAmount = order.refunded ? 0 : Number(order.price);
  if (!order.refunded) {
    if (!persistWalletBalance(previousBalance + refundedAmount)) return;
  }
  if (!persistOrders(orders.map((item) =>
    item.id === orderId ? { ...item, status: "ملغي - تم إرجاع الرصيد", refunded: true } : item
  ))) {
    if (refundedAmount) persistWalletBalance(previousBalance);
    return;
  }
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
    const previousBalance = walletBalance;
    if (!persistWalletBalance(previousBalance + Number(order.price))) return;
    if (!persistOrders(orders.map((item) =>
      item.id === orderId ? { ...item, status: "مرفوض - تم إرجاع الرصيد", refunded: true } : item
    ))) {
      persistWalletBalance(previousBalance);
      return;
    }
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

renderCategoryLandingCards();
syncCategoryRoute(location.hash.indexOf("#/categories") === 0);
renderOrders();
renderAdminProducts();
renderWalletAndDeposits();
renderBroadcast();
calculateDepositPreview();
