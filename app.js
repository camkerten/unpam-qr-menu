// =====================================================================
//  QR Menü — uygulama mantığı
//  Mimari:  menu.json (VERİ)  →  app.js (MANTIK + SAYFALAR)  →  style.css (GÖRÜNÜM)
//  Sayfalar arası geçiş "hash router" ile: #/kategori/kahvalti, #/urun/kuymak ...
// =====================================================================
{
// ---------- 1) Arayüz metinleri (iki dil) ----------
const UI = {
  tr: {
    categories: "Kategoriler", home: "Anasayfa", news: "Duyurular", feedback: "Fikriniz Bizim İçin Değerli",
    gallery: "Galeri", contact: "İletişim", menus: "Menüler", picks: "Sizin İçin Seçtiklerimiz..",
    viewAll: "Tümünü Görüntüle", social: "Sosyal Medya", search: "Ürün ara…", results: "Arama sonuçları",
    noResult: "Aramanla eşleşen ürün bulunamadı.", description: "Açıklama", nutrition: "Besin & Alerjen",
    price: "Fiyatı", min: "dk", kcal: "kcal", grams: "gram", ml: "ml", origin: "Et kökeni",
    allergens: "Alerjenler", noAllergen: "Bilinen alerjen yok", algUnknown: "Alerjen ve besin bilgisi için lütfen personelimize danışın.", ask: "Fiyat için sorunuz", openForm: "Formu yeni sekmede aç", options: "Seçenekler", branches: "Şubelerimiz", share: "Paylaş", copied: "Bağlantı kopyalandı",
    favorites: "Beğendiklerim", noFav: "Henüz beğendiğin ürün yok. Ürün sayfasındaki kalbe dokun.",
    soldout: "Tükendi", notFound: "Sayfa bulunamadı.", address: "Adres", hours: "Çalışma saatleri",
    phone: "Telefon", directions: "Yol tarifi al", writeUs: "WhatsApp'tan yaz",
    fbIntro: "Deneyimini bizimle paylaş. Mesajın WhatsApp üzerinden doğrudan işletmeye iletilir.",
    fbName: "Adın (isteğe bağlı)", fbTable: "Masa no (isteğe bağlı)", fbMsg: "Görüş ve önerilerin…", fbSend: "Gönder",
    fbNeed: "Lütfen puan ver ya da bir mesaj yaz.",
    tags: { popular: "Popüler", new: "Yeni", vegan: "Vegan", vegetarian: "Vejetaryen", spicy: "Acı" },
    alg: { gluten: "Gluten", milk: "Süt", egg: "Yumurta", nuts: "Kabuklu yemiş", fish: "Balık", soy: "Soya", sesame: "Susam" }
  },
  en: {
    categories: "Categories", home: "Home", news: "Announcements", feedback: "Your Opinion Matters",
    gallery: "Gallery", contact: "Contact", menus: "Menus", picks: "Our Picks for You..",
    viewAll: "View All", social: "Social Media", search: "Search products…", results: "Search results",
    noResult: "No products match your search.", description: "Description", nutrition: "Nutrition & Allergens",
    price: "Price", min: "min", kcal: "kcal", grams: "g", ml: "ml", origin: "Meat origin",
    allergens: "Allergens", noAllergen: "No known allergens", algUnknown: "Please ask our staff for allergen and nutrition information.", ask: "Ask for price", openForm: "Open the form in a new tab", options: "Options", branches: "Our branches", share: "Share", copied: "Link copied",
    favorites: "My favourites", noFav: "No favourites yet. Tap the heart on a product page.",
    soldout: "Sold out", notFound: "Page not found.", address: "Address", hours: "Opening hours",
    phone: "Phone", directions: "Get directions", writeUs: "Message on WhatsApp",
    fbIntro: "Tell us about your visit. Your message goes straight to us via WhatsApp.",
    fbName: "Your name (optional)", fbTable: "Table no. (optional)", fbMsg: "Your thoughts and suggestions…", fbSend: "Send",
    fbNeed: "Please give a rating or write a message.",
    tags: { popular: "Popular", new: "New", vegan: "Vegan", vegetarian: "Vegetarian", spicy: "Spicy" },
    alg: { gluten: "Gluten", milk: "Milk", egg: "Egg", nuts: "Tree nuts", fish: "Fish", soy: "Soy", sesame: "Sesame" }
  }
};

// ---------- 2) İkonlar (SVG) ----------
const IC = {
  heart: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 4.4 2.5.8-1.3 2.3-2.5 4.4-2.5 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4 3.6 2.1-1 1.7L11 13V6h2z"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 1s.7 3-1.6 6.1C10 9.6 8 10.6 8 14a4 4 0 0 0 8 0c0-1.6-.6-2.7-1.2-3.5 2.3.8 4.2 3 4.2 6A7 7 0 0 1 5 16.5c0-4.6 3.4-6.6 5.4-9.3C12.6 4.3 13.5 1 13.5 1z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6 1-.6z"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.7 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.5 4.7H5.7z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM17 5.8a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 2c-2.7 0-3 0-4.1.1C4.4 2.2 2.2 4.4 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.5 2.3 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.5-.1 5.7-2.3 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.5-2.3-5.7-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.5.1 3.9 1.5 4 4 .1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.5-1.5 3.9-4 4-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.5-.1-3.9-1.5-4-4-.1-1-.1-1.3-.1-4s0-3 .1-4c.1-2.5 1.5-3.9 4-4 1-.1 1.3-.1 4-.1z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15V9l5.7 3z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.6 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3.1s.8-2.2 1-2.5c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.1.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2.1 1.3 2.4 1.4.3.2.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.4z"/></svg>',
  link: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8.5 19.6a4 4 0 0 1-2.8-6.8l2.1-2.1 1.4 1.4-2.1 2.1a2 2 0 0 0 2.8 2.8l2.1-2.1 1.4 1.4-2.1 2.1a4 4 0 0 1-2.8 1.2zm8.3-6.3-1.4-1.4 2.1-2.1a2 2 0 0 0-2.8-2.8l-2.1 2.1-1.4-1.4 2.1-2.1a4 4 0 0 1 5.6 5.6z"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  time: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 10.4 3.6 2.1-1 1.7L11 13V6h2z"/></svg>'
};

// ---------- 3) Uygulama durumu (state) ----------
const state = {
  data: null,
  lang: load("lang") || "tr",
  likes: new Set(JSON.parse(load("likes") || "[]")),
  query: ""
};
let ITEMS = {};        // { urunId: {...ürün, _cat: kategori} }
let CATS = {};         // { kategoriId: kategori }
let sliderTimer = null;

// ---------- Yardımcılar ----------
function load(k) { try { return localStorage.getItem("qrmenu_" + k); } catch { return null; } }
function save(k, v) { try { localStorage.setItem("qrmenu_" + k, v); } catch {} }
const $ = (id) => document.getElementById(id);
const t = () => UI[state.lang];
const tx = (o) => (o && typeof o === "object" ? o[state.lang] || o.tr : o || "");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = (n) => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " TL";
// Fiyat gösterimi: tek fiyat, birden fazla seçenek (Küçük/Orta/Büyük) ya da "sorunuz"
const priceText = (it) => it.price == null ? t().ask : it.variants ? it.variants.map((v) => `${tx(v.name)} ${money(v.price)}`).join(" · ") : money(it.price);
const fmtDate = (d) => new Date(d).toLocaleDateString(state.lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

// Fotoğraf varsa <img>, yoksa renkli yer tutucu döndürür
const PALETTE = ["#c0603a", "#8a6a3b", "#3f7a5a", "#a2485e", "#3b6a8a", "#7a5a9a", "#a08030", "#4d6b78"];
function seedColor(key) { let h = 0; for (const c of String(key)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return PALETTE[h % PALETTE.length]; }
function pic(src, key, label = "") {
  if (src) return `<img src="${esc(src)}" alt="" loading="lazy">`;
  const c = seedColor(key);
  return `<div class="ph" style="position:absolute;inset:0;background:linear-gradient(135deg,${c},color-mix(in srgb,${c} 55%,#000))"><span class="ph-letter">${esc(label.charAt(0).toUpperCase())}</span></div>`;
}
function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast"; el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1800);
}

// =====================================================================
//  4) Başlat: veriyi yükle, kabuğu çiz, router'ı çalıştır
// =====================================================================
async function init() {
  if (window.MENU_DATA) state.data = window.MENU_DATA;
  else state.data = await (await fetch("menu.json", { cache: "no-cache" })).json();

  // Google E-Tablolar bağlıysa ürünler ve fiyatlar oradan okunur.
  // Okunamazsa (internet, hatalı link vb.) menu.json'daki son kopya yedek olarak kullanılır.
  const sh = state.data.restaurant.sheets;
  if (sh?.urunler && sh?.kategoriler) {
    try {
      const cats = await loadFromSheets(sh);
      if (cats.length) state.data.categories = cats;
    } catch (err) {
      console.warn("Tablo okunamadı, menu.json yedeği kullanılıyor:", err);
    }
  }

  state.data.categories.forEach((cat) => {
    CATS[cat.id] = cat;
    cat.items.forEach((it) => (ITEMS[it.id] = { ...it, _cat: cat }));
  });
  document.documentElement.style.setProperty("--brand", state.data.restaurant.brandColor || "#b3122e");

  bindShell();
  renderShell();
  addEventListener("hashchange", route);
  route();
}

// Her sayfada aynı kalan parçalar: logo, yan menü, alt bilgi
function renderShell() {
  const r = state.data.restaurant;
  const [first, ...rest] = r.name.split(" ");
  $("brand").innerHTML = r.logo
    ? `<img src="${esc(r.logo)}" alt="${esc(r.name)}" style="height:38px;width:auto;margin:auto">`
    : `<b>${esc(first)}</b><small>${esc(rest.join(" "))}</small>`;
  document.documentElement.lang = state.lang;
  $("searchInput").placeholder = t().search;

  // Yan menü
  $("drawerTitle").textContent = t().categories;
  $("drawerNav").innerHTML = `
    <a href="#/">${t().home}</a>
    ${(state.data.restaurant.announcements || []).length ? `<a href="#/duyurular">${t().news}</a>` : ""}
    <a href="#/begendiklerim">${t().favorites}</a>
    ${state.data.restaurant.feedbackForm || state.data.restaurant.contact?.whatsapp ? `<a href="#/fikir">${t().feedback}</a>` : ""}
    <a href="#/galeri">${t().gallery}</a>
    <a href="#/iletisim">${t().contact}</a>
    <div class="nav-label">${t().menus}</div>
    ${state.data.categories.map((c) => `<a class="sub" href="#/kategori/${c.id}">${esc(tx(c.name))}</a>`).join("")}`;
  $("drawerLang").innerHTML = ["tr", "en"].map((l) =>
    `<button data-lang="${l}" class="${l === state.lang ? "on" : ""}">${l.toUpperCase()}</button>`).join("");

  // Alt bilgi
  $("footSocialTitle").textContent = t().social;
  const s = r.social || {};
  $("socials").innerHTML = ["facebook", "instagram", "x", "youtube"]
    .filter((k) => s[k]).map((k) => `<a href="${esc(s[k])}" target="_blank" rel="noopener" aria-label="${k}">${IC[k]}</a>`).join("");
  $("footNote").textContent = tx(r.notes);
}

// =====================================================================
//  4b) Google E-Tablolar'dan okuma
//  Tablo iki sayfadan oluşur: "Kategoriler" ve "Urunler".
//  Her sayfa "Web'de yayınla → CSV" ile ayrı bir link verir.
// =====================================================================
async function fetchText(url, ms = 6000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.text();
  } finally { clearTimeout(timer); }
}

// CSV'yi satır nesnelerine çevirir. Tırnak içindeki virgül ve satır sonlarını doğru okur.
function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const head = (rows.shift() || []).map((h) => h.trim().toLowerCase());
  return rows.filter((r) => r.some((v) => v.trim())).map((r) =>
    Object.fromEntries(head.map((h, i) => [h, (r[i] ?? "").trim()])));
}

const TR_MAP = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", İ: "i" };
const slug = (s) => s.replace(/[çğıöşüâİ]/gi, (c) => TR_MAP[c.toLowerCase()] || TR_MAP[c] || c)
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// "1.000" → 1000, "250,50" → 250.5, "abc" → NaN
const num = (v) => Number(String(v).replace(/\s|TL|₺/gi, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."));

async function loadFromSheets(sh) {
  // İki linkin hangisinin hangi sayfa olduğu başlık satırından anlaşılır (sıra karışsa da çalışır)
  const tables = (await Promise.all([fetchText(sh.urunler), fetchText(sh.kategoriler)])).map(parseCSV);
  const isItems = (t) => "urun_id" in (t[0] || {}) || "fiyat" in (t[0] || {});
  const itemRows = tables.find(isItems), catRows = tables.find((t) => !isItems(t));
  if (!itemRows || !catRows || !("kategori_id" in (catRows[0] || {})))
    throw new Error("Tablo başlıkları beklenen biçimde değil");

  const cats = catRows
    .filter((r) => r.kategori_id && r.ad)
    .sort((a, b) => (num(a.sira) || 0) - (num(b.sira) || 0))
    .map((r) => ({
      id: r.kategori_id, name: { tr: r.ad }, image: r.foto || "",
      ...(r.not ? { note: { tr: r.not } } : {}), items: []
    }));
  const byId = Object.fromEntries(cats.map((c) => [c.id, c]));
  const used = new Set();

  for (const r of itemRows) {
    const cat = byId[r.kategori_id];
    if (!cat || !r.ad || r.aktif?.toUpperCase() === "HAYIR") continue;   // gizli ya da eksik satır
    const variants = r.secenekler ? r.secenekler.split(";").map((p) => {
      const [k, v] = p.split("="); return { name: { tr: (k || "").trim() }, price: num(v) };
    }).filter((v) => v.name.tr && Number.isFinite(v.price)) : [];
    let price = num(r.fiyat);
    if (!Number.isFinite(price) && variants.length) price = Math.min(...variants.map((v) => v.price));
    if (!Number.isFinite(price)) continue;                               // fiyatı okunamayan satır atlanır
    let id = r.urun_id || slug(r.ad), n = 2;
    while (used.has(id)) id = (r.urun_id || slug(r.ad)) + "-" + n++;
    used.add(id);
    cat.items.push({
      id, name: { tr: r.ad }, price,
      ...(r.aciklama ? { desc: { tr: r.aciklama } } : {}),
      ...(variants.length > 1 ? { variants } : {}),
      ...(num(r.gram) > 0 ? { grams: num(r.gram) } : {}),
      ...(r.et_kokeni ? { origin: { tr: r.et_kokeni } } : {}),
      ...(r.foto ? { images: [r.foto] } : {})
    });
  }
  return cats.filter((c) => c.items.length);
}

// =====================================================================
//  5) Router: adres çubuğundaki #/... kısmına göre doğru sayfayı çiz
// =====================================================================
function route() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [page, id] = parts;
  closeDrawer();
  clearInterval(sliderTimer);
  if (page !== "ara") { $("searchbar").hidden = true; state.query = ""; $("searchInput").value = ""; }

  const pages = {
    undefined: viewHome,
    kategori: () => viewCategory(id),
    urun: () => viewItem(id),
    ara: viewSearch,
    duyurular: viewNews,
    begendiklerim: viewFavorites,
    fikir: viewFeedback,
    galeri: viewGallery,
    iletisim: viewContact
  };
  (pages[page] || viewNotFound)();
  if (page !== "ara") scrollTo(0, 0);
}
const render = (html) => ($("view").innerHTML = html);
const backbar = (title, href = "#/") => `<div class="backbar"><a href="${href}" aria-label="Geri">‹</a><span>${esc(title)}</span></div>`;

// ---------- Ana sayfa ----------
function viewHome() {
  const r = state.data.restaurant;
  const slides = r.slides || [];
  const picks = (r.featured || []).map((id) => ITEMS[id]).filter(Boolean);
  render(`
    <section class="slider">
      <div class="slides" id="slides">
        ${slides.map((s, i) => `
          <a class="slide" ${s.link ? `href="#/${esc(s.link)}"` : ""}>${pic(s.image, "slide" + i, "")}
            ${s.caption ? `<div class="slide-cap">${esc(tx(s.caption))}</div>` : ""}
          </a>`).join("")}
      </div>
      <div class="dots" id="dots">${slides.map((_, i) => `<span class="${i ? "" : "on"}"></span>`).join("")}</div>
    </section>

    ${picks.length ? `
    <section class="box">
      <h2 class="box-title">${t().picks}</h2>
      <div class="picks">
        ${picks.map((it) => `
          <a class="pick" href="#/urun/${it.id}">
            <div class="pick-img ph" style="position:relative">${pic(it.images?.[0], it.id, tx(it.name))}</div>
            <div class="pick-name">${esc(tx(it.name))}</div>
            <div class="pick-price">${it.price == null ? t().ask : money(it.price)}</div>
          </a>`).join("")}
      </div>
    </section>` : ""}

    <section class="box">
      <h2 class="box-title">${t().menus}</h2>
      <div class="cat-grid">
        ${state.data.categories.map((c) => `
          <a class="cat-tile" href="#/kategori/${c.id}">
            ${pic(c.image, c.id, "")}
            <span>${esc(tx(c.name))}</span>
          </a>`).join("")}
      </div>
    </section>

    ${(r.announcements || []).length ? `
    <section class="box">
      <h2 class="box-title">${t().news}</h2>
      ${newsHTML(r.announcements.slice(0, 1))}
      <p class="center" style="margin-top:12px"><a class="btn" href="#/duyurular">${t().viewAll}</a></p>
    </section>` : ""}
  `);
  startSlider();
}

// Slider: kendiliğinden kayar, parmakla da kaydırılabilir
function startSlider() {
  const track = $("slides"), dots = [...$("dots").children];
  if (!track || dots.length < 2) return;
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  track.addEventListener("scroll", () => dots.forEach((d, i) => d.classList.toggle("on", i === current())), { passive: true });
  sliderTimer = setInterval(() => {
    const next = (current() + 1) % dots.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  }, 4000);
}

// ---------- Kategori sayfası (ürün listesi) ----------
function viewCategory(id) {
  const cat = CATS[id];
  if (!cat) return viewNotFound();
  render(backbar(tx(cat.name)) + (cat.note ? `<p class="cat-note">${esc(tx(cat.note))}</p>` : "") + listHTML(cat.items));
}

function listHTML(items) {
  return items.map((it) => {
    const soldout = it.available === false;
    return `
    <a class="item-row" href="#/urun/${it.id}" ${soldout ? 'style="opacity:.55"' : ""}>
      <div class="thumb ph" style="position:relative">${pic(it.images?.[0], it.id, tx(it.name))}</div>
      <div class="info">
        <h3>${esc(tx(it.name))}</h3>
        <p class="desc">${esc(tx(it.desc))}</p>
        ${soldout ? `<p class="price">${t().soldout}</p>` : it.variants
          ? `<div class="vlist">${it.variants.map((v) => `<span>${esc(tx(v.name))} <b>${money(v.price)}</b></span>`).join("")}</div>`
          : `<p class="price">${it.price == null ? t().ask : money(it.price)}</p>`}
        <div class="meta">
          <span class="${state.likes.has(it.id) ? "liked" : ""}">${IC.heart}</span>
          ${it.prep ? `<span>${IC.clock}${it.prep} ${t().min}</span>` : ""}
          ${it.kcal != null ? `<span>${IC.flame}${it.kcal} ${t().kcal}</span>` : ""}
        </div>
      </div>
    </a>`;
  }).join("");
}

// ---------- Ürün detayı ----------
function viewItem(id, tab = "desc") {
  const it = ITEMS[id];
  if (!it) return viewNotFound();
  const soldout = it.available === false;
  const imgs = it.images?.length ? it.images : [""];
  const liked = state.likes.has(id);

  const facts = [];
  if (it.grams) facts.push([it.grams, t().grams]);
  if (it.ml) facts.push([it.ml, t().ml]);
  if (it.kcal != null) facts.push([it.kcal, t().kcal]);
  if (it.prep) facts.push([it.prep, t().min]);
  if (it.origin) facts.push([tx(it.origin), t().origin]);

  const descTab = `
    <p class="d-desc">${esc(tx(it.desc))}</p>
    ${(it.tags || []).length ? `<div class="chips" style="margin-top:12px">${it.tags.map((g) => `<span class="chip">${t().tags[g] || esc(g)}</span>`).join("")}</div>` : ""}`;
  const nutTab = `
    ${facts.length ? `<div class="facts">${facts.map(([v, l]) => `<div class="fact"><b>${esc(v)}</b><small>${l}</small></div>`).join("")}</div>` : ""}
    <p class="label">${t().allergens}</p>
    ${!Array.isArray(it.allergens)
      ? `<p class="d-desc" style="margin-top:0">${t().algUnknown}</p>`
      : `<div class="chips">${it.allergens.length ? it.allergens.map((a) => `<span class="chip">${t().alg[a] || esc(a)}</span>`).join("") : `<span class="chip">${t().noAllergen}</span>`}</div>`}`;

  const url = location.href;
  render(`
    ${backbar(tx(it._cat.name), "#/kategori/" + it._cat.id)}
    <div class="slider">
      <div class="slides">${imgs.map((src, i) => `<div class="slide detail-img">${pic(src, it.id + i, tx(it.name))}</div>`).join("")}</div>
      <button class="heart ${liked ? "on" : ""}" id="likeBtn" aria-label="Beğen">${IC.heart}</button>
    </div>
    <div class="tabs">
      <button data-tab="desc" class="${tab === "desc" ? "on" : ""}">${t().description}</button>
      <button data-tab="nut" class="${tab === "nut" ? "on" : ""}">${t().nutrition}</button>
    </div>
    <div class="detail">
      <h1>${esc(tx(it.name))}</h1>
      ${soldout ? `<p class="d-price">${t().soldout}</p>` : it.variants
        ? `<div class="vtable">${it.variants.map((v) => `<div><span>${esc(tx(v.name))}</span><b>${money(v.price)}</b></div>`).join("")}</div>`
        : `<p class="d-price">${it.price == null ? t().ask : `${t().price} ${money(it.price)}`}</p>`}
      ${tab === "desc" ? descTab : nutTab}
      <div class="share">${t().share}
        <a href="https://wa.me/?text=${encodeURIComponent(tx(it.name) + " " + url)}" target="_blank" rel="noopener" aria-label="WhatsApp">${IC.whatsapp}</a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="Facebook">${IC.facebook}</a>
        <a href="https://x.com/intent/post?url=${encodeURIComponent(url)}" target="_blank" rel="noopener" aria-label="X">${IC.x}</a>
        <button id="copyBtn" aria-label="Kopyala">${IC.link}</button>
      </div>
    </div>`);

  $("likeBtn").onclick = () => {
    state.likes.has(id) ? state.likes.delete(id) : state.likes.add(id);
    save("likes", JSON.stringify([...state.likes]));
    $("likeBtn").classList.toggle("on", state.likes.has(id));
  };
  document.querySelectorAll("[data-tab]").forEach((b) => (b.onclick = () => viewItem(id, b.dataset.tab)));
  $("copyBtn").onclick = async () => {
    try { await navigator.clipboard.writeText(url); toast(t().copied); } catch { toast(url); }
  };
}

// ---------- Arama ----------
function viewSearch() {
  const q = state.query.trim().toLocaleLowerCase(state.lang);
  const found = q.length < 2 ? [] : Object.values(ITEMS).filter((it) =>
    (tx(it.name) + " " + tx(it.desc) + " " + tx(it._cat.name)).toLocaleLowerCase(state.lang).includes(q));
  render(backbar(t().results) + (found.length ? listHTML(found) : q.length >= 2 ? `<p class="empty">${t().noResult}</p>` : ""));
}

// ---------- Duyurular ----------
function newsHTML(list) {
  return list.map((n) => `
    <article class="news">
      <time>${fmtDate(n.date)}</time>
      <h3>${esc(tx(n.title))}</h3>
      <p>${esc(tx(n.text))}</p>
    </article>`).join("");
}
function viewNews() {
  render(backbar(t().news) + `<section class="box">${newsHTML(state.data.restaurant.announcements || [])}</section>`);
}

// ---------- Beğendiklerim ----------
function viewFavorites() {
  const list = [...state.likes].map((id) => ITEMS[id]).filter(Boolean);
  render(backbar(t().favorites) + (list.length ? listHTML(list) : `<p class="empty">${t().noFav}</p>`));
}

// ---------- Görüş formu (WhatsApp'a yönlendirir, sunucu gerekmez) ----------
function viewFeedback() {
  // Google Form bağlantısı varsa form sayfanın içinde açılır; yanıtlar Google E-Tablolar'a düşer
  const form = state.data.restaurant.feedbackForm;
  if (form) {
    const embed = form + (form.includes("?") ? "&" : "?") + "embedded=true";
    render(backbar(t().feedback) + `
      <section class="box" style="padding:0;overflow:hidden">
        <iframe src="${esc(embed)}" title="${esc(t().feedback)}" style="width:100%;height:75vh;border:0;display:block" loading="lazy"></iframe>
      </section>
      <p class="center" style="margin:0 12px 12px"><a class="btn" href="${esc(form)}" target="_blank" rel="noopener">${t().openForm}</a></p>`);
    return;
  }
  let stars = 0;
  render(backbar(t().feedback) + `
    <section class="box">
      <p style="font-size:14px;color:var(--muted);margin-bottom:14px">${t().fbIntro}</p>
      <form class="form" id="fbForm">
        <div class="stars" id="stars">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-star="${n}" aria-label="${n}">★</button>`).join("")}</div>
        <input id="fbName" placeholder="${t().fbName}">
        <input id="fbTable" inputmode="numeric" placeholder="${t().fbTable}">
        <textarea id="fbMsg" placeholder="${t().fbMsg}"></textarea>
        <button class="btn" type="submit">${t().fbSend}</button>
      </form>
    </section>`);
  $("stars").onclick = (e) => {
    const b = e.target.closest("[data-star]"); if (!b) return;
    stars = +b.dataset.star;
    [...$("stars").children].forEach((s, i) => s.classList.toggle("on", i < stars));
  };
  $("fbForm").onsubmit = (e) => {
    e.preventDefault();
    const msg = $("fbMsg").value.trim();
    if (!stars && !msg) return toast(t().fbNeed);
    const text = [
      `⭐ ${"★".repeat(stars)}${"☆".repeat(5 - stars)}`,
      $("fbName").value && `👤 ${$("fbName").value}`,
      $("fbTable").value && `🍽 Masa ${$("fbTable").value}`,
      msg
    ].filter(Boolean).join("\n");
    open(`https://wa.me/${state.data.restaurant.contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };
}

// ---------- Galeri ----------
function viewGallery() {
  const g = state.data.restaurant.gallery || [];
  render(backbar(t().gallery) + `<section class="box"><div class="gallery">
    ${g.map((src, i) => `<div class="ph" style="position:relative">${pic(src, "g" + i, "")}</div>`).join("")}
  </div></section>`);
}

// ---------- İletişim ----------
function viewContact() {
  const r = state.data.restaurant, c = r.contact || {};
  render(backbar(t().contact) + `
    <section class="box">
      ${(r.branches || []).map((b) => `<a class="contact-row" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.name + " " + b.address)}" target="_blank" rel="noopener"><span class="ic">${IC.pin}</span><span><b>${esc(tx(b.name))}</b>${esc(b.address)}<br><u style="color:var(--brand)">${t().directions}</u></span></a>`).join("")}
      ${c.hours ? `<div class="contact-row"><span class="ic">${IC.time}</span><span><b>${t().hours}</b>${esc(tx(c.hours))}</span></div>` : ""}
      ${(r.phones || []).map((p) => `<a class="contact-row" href="tel:${esc(p.replace(/\s/g, ""))}"><span class="ic">${IC.phone}</span><span><b>${t().phone}</b>${esc(p)}</span></a>`).join("")}
      ${c.whatsapp ? `<a class="contact-row" href="https://wa.me/${esc(c.whatsapp)}" target="_blank" rel="noopener"><span class="ic wa">${IC.whatsapp}</span><span><b>WhatsApp</b>${t().writeUs}</span></a>` : ""}
    </section>`);
}

function viewNotFound() { render(backbar("") + `<p class="empty">${t().notFound}</p>`); }

// =====================================================================
//  6) Kabuk olayları: yan menü, arama, dil
// =====================================================================
function openDrawer() { $("drawer").classList.add("open"); $("overlay").classList.add("open"); }
function closeDrawer() { $("drawer").classList.remove("open"); $("overlay").classList.remove("open"); }

function bindShell() {
  $("menuBtn").onclick = openDrawer;
  $("drawerClose").onclick = closeDrawer;
  $("overlay").onclick = closeDrawer;
  addEventListener("keydown", (e) => e.key === "Escape" && closeDrawer());

  $("searchBtn").onclick = () => {
    const bar = $("searchbar");
    bar.hidden = !bar.hidden;
    if (!bar.hidden) $("searchInput").focus();
  };
  $("searchClose").onclick = () => { $("searchbar").hidden = true; if (location.hash.startsWith("#/ara")) history.back(); };
  $("searchInput").oninput = (e) => {
    state.query = e.target.value;
    if (location.hash !== "#/ara") location.hash = "#/ara"; else viewSearch();
  };

  $("drawerLang").onclick = (e) => {
    const b = e.target.closest("[data-lang]"); if (!b) return;
    state.lang = b.dataset.lang; save("lang", state.lang);
    renderShell(); route();
  };
}

init().catch((err) => {
  $("view").innerHTML = `<p class="empty">Menü yüklenemedi.<br><small>${esc(err.message)}</small></p>`;
});
}
