/* =========================================================
   KENYANGIN YUK – app.js
   Fitur: carousel promo, kategori, pencarian, sortir, favorit,
   varian & catatan item, Dine-In/Takeaway, pajak PB1 10%,
   pembayaran QRIS/Kasir, E-Struk & Live Order Tracker
   ========================================================= */
/* ---------- Order Service (Built-in localStorage untuk GitHub Pages) ---------- */
const KY = (() => {
  const KEY = 'ky_shared_orders';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const write = list => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };

  return {
    shortCode(id) {
      const clean = String(id || '').replace(/[^a-zA-Z0-9]/g, '');
      return '#' + (clean.slice(-4) || '0001').toUpperCase();
    },
    async createOrder(payload) {
      const orders = read();
      const newOrder = { ...payload, id: 'ORD-' + Date.now(), status: 'baru', createdAt: new Date().toISOString() };
      orders.unshift(newOrder);
      write(orders);
      return newOrder;
    },
    async getOrders() { return read(); },
    async getOrder(id) { return read().find(o => String(o.id) === String(id)) || null; },
    async updateStatus(id, status) {
      const orders = read();
      const idx = orders.findIndex(o => String(o.id) === String(id));
      if (idx >= 0) { orders[idx].status = status; write(orders); return orders[idx]; }
      return null;
    }
  };
})();
window.KY = KY;
/* ---------- Data ---------- */
const PRODUCTS = [
  // ----- Fast Food -----
  { id: 1,  name: 'Independence Bundle',  cat: 'fast-food', price: 129000, img: 'independence-bundle', rating: 4.9, time: '15 min', tag: 'Best Offer',  tagColor: '',       soldOut: false },
  { id: 2,  name: 'Ultimate Burger Team', cat: 'fast-food', price: 100000, img: 'burger-ultimate',     rating: 4.8, time: '12 min', tag: 'Best Seller', tagColor: 'purple', soldOut: false },
  { id: 3,  name: 'Family Flavor Bundle', cat: 'fast-food', price: 170000, img: 'family-bundle',       rating: 4.7, time: '20 min', tag: 'Family',      tagColor: 'green',  soldOut: false },
  { id: 4,  name: 'Classic Cheeseburger', cat: 'fast-food', price: 35000,  img: 'burger-classic',      rating: 4.6, time: '10 min', tag: '',            tagColor: '',       soldOut: false },
  { id: 5,  name: 'Double Beef Burger',   cat: 'fast-food', price: 48000,  img: 'burger-double',       rating: 4.7, time: '12 min', tag: 'Hot Pick',    tagColor: '',       soldOut: false },
  { id: 6,  name: 'Sesame Cheese Burger', cat: 'fast-food', price: 42000,  img: 'burger-sesame',       rating: 4.5, time: '11 min', tag: '',            tagColor: '',       soldOut: false },
  { id: 7,  name: 'Mega Jumbo Burger',    cat: 'fast-food', price: 55000,  img: 'burger-mega',         rating: 4.8, time: '14 min', tag: 'Jumbo',       tagColor: 'purple', soldOut: false },
  { id: 8,  name: 'Pickle BBQ Burger',    cat: 'fast-food', price: 45000,  img: 'burger-bbq',          rating: 4.6, time: '12 min', tag: '',            tagColor: '',       soldOut: false },
  { id: 9,  name: 'Mini Cheese Burger',   cat: 'fast-food', price: 28000,  img: 'burger-mini',         rating: 4.4, time: '8 min',  tag: '',            tagColor: '',       soldOut: false },
  { id: 10, name: 'Double Pickle Burger', cat: 'fast-food', price: 52000,  img: 'burger-cheese-pickle',rating: 4.7, time: '13 min', tag: '',            tagColor: '',       soldOut: false },
  { id: 11, name: 'Spicy Chicken Box',    cat: 'fast-food', price: 38000,  img: 'chicken-box',         rating: 4.7, time: '12 min', tag: 'Spicy',       tagColor: '',       soldOut: false },
  { id: 12, name: 'Honey Sesame Wings',   cat: 'fast-food', price: 40000,  img: 'wings',               rating: 4.6, time: '15 min', tag: '',            tagColor: '',       soldOut: false },
  // ----- Food -----
  { id: 13, name: 'Korean Bibimbap Bowl', cat: 'food',      price: 45000,  img: 'bibimbap',            rating: 4.8, time: '16 min', tag: 'Fresh',       tagColor: 'green',  soldOut: false },
  { id: 14, name: 'Nasi Goreng Spesial',  cat: 'food',      price: 28000,  img: 'nasi-goreng',         rating: 4.6, time: '13 min', tag: '',            tagColor: '',       soldOut: false },
  { id: 15, name: 'Nasi Goreng Crispy',   cat: 'food',      price: 32000,  img: 'nasi-goreng-crispy',  rating: 4.7, time: '14 min', tag: '',            tagColor: '',       soldOut: false },
  { id: 16, name: 'Ayam Lada Hitam',      cat: 'food',      price: 44000,  img: 'ayam-lada-hitam',     rating: 4.5, time: '15 min', tag: '',            tagColor: '',       soldOut: false },
  { id: 17, name: 'Mac & Cheese',         cat: 'food',      price: 30000,  img: 'mac-cheese',          rating: 4.6, time: '10 min', tag: '',            tagColor: '',       soldOut: false },
  { id: 18, name: 'Cheesy Lasagna',       cat: 'food',      price: 42000,  img: 'lasagna',             rating: 4.7, time: '18 min', tag: 'Cheesy',      tagColor: 'purple', soldOut: false },
  { id: 19, name: 'Grilled Cheese Toast', cat: 'food',      price: 26000,  img: 'grilled-cheese',      rating: 4.4, time: '8 min',  tag: '',            tagColor: '',       soldOut: false },
  { id: 20, name: 'Mashed Potato Gravy',  cat: 'food',      price: 20000,  img: 'mashed-potato',       rating: 4.3, time: '8 min',  tag: '',            tagColor: '',       soldOut: false },
  // ----- Ice Drink -----
  { id: 21, name: 'Boba Milk Tea',        cat: 'ice-drink', price: 22000,  img: 'boba-milk-tea',       rating: 4.8, time: '8 min',  tag: 'Buy 1 Get 1', tagColor: '',       soldOut: false },
  { id: 22, name: 'Honey Milk Tea',       cat: 'ice-drink', price: 20000,  img: 'honey-milk-tea',      rating: 4.5, time: '7 min',  tag: '',            tagColor: '',       soldOut: false },
  { id: 23, name: 'Classic Milk Tea',     cat: 'ice-drink', price: 18000,  img: 'classic-milk-tea',    rating: 4.5, time: '7 min',  tag: '',            tagColor: '',       soldOut: false },
  { id: 24, name: 'Lemon Iced Tea',       cat: 'ice-drink', price: 18000,  img: 'lemon-tea',           rating: 4.6, time: '6 min',  tag: 'Fresh',       tagColor: 'green',  soldOut: false },
  { id: 25, name: 'Peach Iced Tea',       cat: 'ice-drink', price: 19000,  img: 'peach-tea',           rating: 4.5, time: '6 min',  tag: '',            tagColor: '',       soldOut: false },
  // ----- Ice Cream -----
  { id: 26, name: 'Soft Serve Cone',      cat: 'ice-cream', price: 12000,  img: 'icecream',            rating: 4.6, time: '5 min',  tag: 'Sweet',       tagColor: 'purple', soldOut: false },
  // ----- Donuts -----
  { id: 27, name: 'Pink Sprinkle Donuts', cat: 'donuts',    price: 25000,  img: 'donut',               rating: 4.8, time: '8 min',  tag: 'Hot Pick',    tagColor: '',       soldOut: false }
];

const CATEGORIES = [
  { key: 'ice-drink', label: 'Ice Drink', img: 'lemon-tea' },
  { key: 'fast-food', label: 'Fast Food', img: 'burger-classic' },
  { key: 'ice-cream', label: 'Ice Cream', img: 'icecream' },
  { key: 'donuts',    label: 'Donuts',    img: 'donut' },
  { key: 'food',      label: 'Food',      img: 'bibimbap' }
];

const VARIANTS_BY_CAT = {
  'fast-food': { label: 'Level Saus / Pedas', options: ['Original', 'Pedas Sedang', 'Ekstra Pedas'] },
  'food':      { label: 'Level Pedas',        options: ['Tidak Pedas', 'Pedas Sedang', 'Pedas Nampol'] },
  'ice-drink': { label: 'Takaran Es & Gula',  options: ['Normal Ice', 'Less Ice', 'Less Sugar'] },
  'ice-cream': { label: 'Penyajian',          options: ['Cone', 'Cup'] },
  'donuts':    { label: 'Penyajian',          options: ['Regular', 'Hangat'] }
};

const imgSrc = name => `../assets/img/${name}.webp`;

const SORTS = [
  { key: 'default', label: '' },
  { key: 'low',     label: 'Sorted by: lowest price' },
  { key: 'high',    label: 'Sorted by: highest price' },
  { key: 'rating',  label: 'Sorted by: top rated' }
];

const TAKEAWAY_FEE = 2000;
const TAX_RATE = 0.10; // PB1 10%

/* ---------- State ---------- */
const state = {
  view: 'home',
  category: null,
  query: '',
  sort: 0,
  grid: false,
  favs: load('ky_favs', []),
  cart: [],                                // [{ key, id, qty, variant, itemNote }]
  notifs: load('ky_notifs', []),
  myOrders: load('ky_my_orders', []),      // riwayat pesanan tersimpan lokal
  customerName: load('ky_customer', ''),
  table: '',
  orderType: 'dine-in',                    // 'dine-in' | 'takeaway'
  payment: 'qris'                          // 'qris' | 'kasir'
};

state.favs = state.favs.filter(id => PRODUCTS.some(p => p.id === id));

state.table = (new URLSearchParams(location.search).get('meja') || '')
  .replace(/[^\w\-]/g, '').slice(0, 4);

/* ---------- Helpers ---------- */
const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rupiah = n => 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
const byId = id => PRODUCTS.find(p => p.id === Number(id));

const esc = str => String(str ?? '').replace(/[&<>"']/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { }
}

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-show'), 1800);
}

const ICON_PLUS  = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const ICON_HEART = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-9.3-9A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 9.3 6c-2.3 4.5-9.3 9-9.3 9z"/></svg>';

const STATUS_TEXT = {
  baru:     'Menunggu Konfirmasi',
  diproses: 'Sedang Dimasak 👨‍🍳',
  siap:     'Siap Diantar / Diambil 🍽️',
  selesai:  'Selesai ✅',
  batal:    'Dibatalkan'
};

const EMPTY_FAV = `
  <div class="empty-fav">
    <div class="empty-fav__icons">
      <svg viewBox="0 0 64 64" class="ef-burger" aria-hidden="true">
        <path d="M8 26a24 20 0 0 1 48 0z" fill="currentColor" stroke="none"/>
        <circle cx="25" cy="15" r="2" fill="#fff" stroke="none"/><circle cx="36" cy="11" r="1.6" fill="#fff" stroke="none"/>
        <rect x="8" y="30" width="48" height="5" rx="2.5" fill="currentColor" stroke="none"/>
        <path d="M8 39h48a0 0 0 0 1 0 0 14 12 0 0 1-14 11H22A14 12 0 0 1 8 39z" fill="currentColor" stroke="none"/>
        <path d="M22 39l10 6 10-6z" fill="#fff" stroke="none"/>
      </svg>
      <svg viewBox="0 0 64 64" class="ef-cup" aria-hidden="true">
        <path d="M30 14V6h12" stroke-width="3.5"/>
        <path d="M12 16h40" stroke-width="4"/>
        <path d="M16 20h32l-3.5 34a4 4 0 0 1-4 3.5H23.5a4 4 0 0 1-4-3.5z" fill="currentColor" stroke="none"/>
      </svg>
    </div>
    <p>You haven't added any favorite food or drinks here yet.</p>
  </div>`;

/* ---------- Categories ---------- */
function renderCategories() {
  $('#cats').innerHTML = CATEGORIES.map(c => `
    <button class="cat ${state.category === c.key ? 'is-active' : ''}" data-cat="${c.key}" aria-pressed="${state.category === c.key}">
      <div class="cat__icon"><img src="${imgSrc(c.img)}" alt="" loading="lazy"></div>
      <span>${c.label}</span>
    </button>`).join('');
}

/* ---------- Products ---------- */
function visibleProducts() {
  let list = PRODUCTS.slice();

  if (state.view === 'fav') list = list.filter(p => state.favs.includes(p.id));
  if (state.category)       list = list.filter(p => p.cat === state.category);
  if (state.query) {
    const q = state.query.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.cat.replace('-', ' ').includes(q));
  }

  const s = SORTS[state.sort].key;
  if (s === 'low')    list.sort((a, b) => a.price - b.price);
  if (s === 'high')   list.sort((a, b) => b.price - a.price);
  if (s === 'rating') list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderProducts() {
  const list = visibleProducts();
  const box = $('#picksList');

  let title = 'Popular Pick';
  if (state.view === 'fav') title = 'My Favorites';
  else if (state.category) title = CATEGORIES.find(c => c.key === state.category).label;
  $('#picksTitle').textContent = title;

  $('#btnViewAll').innerHTML = (state.grid ? 'Show Less' : 'View All') +
    '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  box.classList.toggle('is-grid', state.grid || state.view === 'fav');

  if (!list.length) {
    box.innerHTML = state.view === 'fav' && !state.query
      ? EMPTY_FAV
      : `<div class="empty"><b>No menu found</b>Try another keyword or pick a different category.</div>`;
    return;
  }

  box.innerHTML = list.map(p => {
    const tagHtml = p.soldOut
      ? `<span class="card__tag card__tag--soldout">Habis</span>`
      : (p.tag ? `<span class="card__tag ${p.tagColor ? 'card__tag--' + p.tagColor : ''}">${p.tag}</span>` : '');

    return `
      <article class="card ${p.soldOut ? 'is-soldout' : ''}">
        ${tagHtml}
        <button class="card__heart ${state.favs.includes(p.id) ? 'is-on' : ''}" data-fav="${p.id}" aria-label="Favorite ${p.name}">${ICON_HEART}</button>
        <div class="card__plate"><img src="${imgSrc(p.img)}" alt="${p.name}" loading="lazy"></div>
        <h3 class="card__name">${p.name}</h3>
        <p class="card__meta">⭐ ${p.rating} &nbsp;•&nbsp; ${p.time}</p>
        <div class="card__foot">
          <span class="card__price">${rupiah(p.price)}</span>
          <button class="card__add" data-add="${p.id}" ${p.soldOut ? 'disabled' : ''} aria-label="Add ${p.name} to cart">${ICON_PLUS}</button>
        </div>
      </article>`;
  }).join('');
}

function setNav(key) {
  $$('.nav__btn[data-nav]').forEach(b => {
    const on = b.dataset.nav === key;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-current', on ? 'page' : 'false');
  });
}

function renderView() {
  const v = state.view;
  const show = (sel, on) => { $(sel).hidden = !on; };

  show('#heroSection',  v === 'home' || v === 'promo');
  show('#cats',         v === 'home');
  show('#picksSection', v === 'home' || v === 'fav');
  show('#promo',        v === 'home' || v === 'promo');
  show('#profileView',  v === 'profile');
  show('.search',       v !== 'profile');
  if (v === 'profile') $('#sortNote').hidden = true;
  else $('#sortNote').hidden = state.sort === 0;

  $('#searchInput').placeholder = v === 'fav' ? 'Find what your favorite' : 'Find what you want to eat...';
  $('.picks__head').hidden = v === 'fav';

  setNav(v);
  renderProducts();
  if (v === 'profile') renderProfile();
}

function renderProfile() {
  $('#profileName').textContent = state.customerName ? `Hey, ${state.customerName}!` : 'Hey, Foodie!';
  $('#statOrders').textContent = state.myOrders.length;
  $('#statFavs').textContent = state.favs.length;
}

/* ---------- Cart & Perhitungan Biaya ---------- */
function cartCount() { return state.cart.reduce((n, i) => n + i.qty, 0); }
function cartSubtotal() { return state.cart.reduce((n, i) => n + (byId(i.id)?.price || 0) * i.qty, 0); }

function calcTotals() {
  const sub = cartSubtotal();
  const fee = state.orderType === 'takeaway' ? TAKEAWAY_FEE : 0;
  const tax = Math.round(sub * TAX_RATE);
  const total = sub + fee + tax;
  return { sub, fee, tax, total };
}

function addToCart(id, qty = 1, variant = '', itemNote = '') {
  const p = byId(id);
  if (!p) return;
  const cleanNote = String(itemNote || '').trim();
  const key = `${id}|${variant}|${cleanNote}`;
  const item = state.cart.find(i => i.key === key);
  if (item) item.qty += qty;
  else state.cart.push({ key, id: Number(id), qty, variant, itemNote: cleanNote });

  renderCartBadge(true);
  renderCart();
  toast(`${qty}× ${p.name} ditambahkan`);
}

function changeQty(key, delta) {
  const item = state.cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(i => i !== item);
  renderCartBadge(false);
  renderCart();
}

function renderCartBadge(animate) {
  const badge = $('#cartBadge');
  const n = cartCount();
  badge.hidden = n === 0;
  badge.textContent = n;
  if (animate) {
    badge.classList.remove('pop');
    void badge.offsetWidth;
    badge.classList.add('pop');
  }
}

function renderCart() {
  const body = $('#cartBody');
  const foot = $('#cartFoot');

  if (!state.cart.length) {
    foot.hidden = true;
    body.innerHTML = `<div class="empty"><b>Your cart is empty</b>Pick something tasty from the menu and tap +.</div>`;
    return;
  }

  foot.hidden = false;
  body.innerHTML = state.cart.map(i => {
    const p = byId(i.id);
    if (!p) return '';
    const meta = [i.variant, i.itemNote].filter(Boolean).join(' • ');
    return `
      <div class="line">
        <div class="line__img"><img src="${imgSrc(p.img)}" alt=""></div>
        <div>
          <p class="line__name">${esc(p.name)}</p>
          ${meta ? `<p class="line__meta">${esc(meta)}</p>` : ''}
          <p class="line__price">${rupiah(p.price * i.qty)}</p>
        </div>
        <div class="qty">
          <button data-qty="${esc(i.key)}" data-d="-1" aria-label="Decrease">−</button>
          <span>${i.qty}</span>
          <button data-qty="${esc(i.key)}" data-d="1" aria-label="Increase">+</button>
        </div>
      </div>`;
  }).join('');

  const { sub, fee, tax, total } = calcTotals();
  $('#cartSubtotal').textContent = rupiah(sub);
  $('#cartFeeLabel').textContent = state.orderType === 'takeaway' ? 'Biaya Kemasan (Takeaway)' : 'Layanan Meja (Dine-In)';
  $('#cartFee').textContent = fee === 0 ? 'Gratis' : rupiah(fee);
  $('#cartTax').textContent = rupiah(tax);
  $('#cartTotal').textContent = rupiah(total);
}

function setOrderType(type) {
  state.orderType = type;
  $$('.type-opt').forEach(b => b.classList.toggle('is-active', b.dataset.type === type));
  $('#tableField').hidden = type === 'takeaway';
  renderTable();
  renderCart();
}

/* ---------- Sheets ---------- */
const SHEETS = ['cartSheet', 'paymentSheet', 'receiptSheet', 'historySheet', 'orderSheet', 'notifSheet'];

function openSheet(id) {
  SHEETS.forEach(sid => {
    const el = $('#' + sid);
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  });
  $('#overlay').hidden = false;
  const target = $('#' + id);
  if (target) {
    target.classList.add('is-open');
    target.setAttribute('aria-hidden', 'false');
  }
}
function closeSheets() {
  SHEETS.forEach(sid => {
    const el = $('#' + sid);
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  });
  $('#overlay').hidden = true;
  setNav(state.view);
  resetSwipe();
}
function openCart() { setNav('cart'); openSheet('cartSheet'); }

function renderTable() {
  const chip = $('#tableChip');
  if (state.orderType === 'takeaway') {
    chip.hidden = false;
    chip.textContent = 'Takeaway';
  } else {
    chip.hidden = !state.table;
    chip.textContent = `Table ${state.table}`;
  }
  const input = $('#tableInput');
  if (input && input !== document.activeElement) input.value = state.table;
  const cust = $('#customerInput');
  if (cust && cust !== document.activeElement) cust.value = state.customerName;
}

/* ---------- Payment Flow (QRIS & Kasir) ---------- */
function openPayment() {
  if (!state.cart.length) return;

  const name = $('#customerInput').value.trim();
  if (!name) {
    toast('Masukkan nama pemesan terlebih dahulu');
    $('#customerInput').focus();
    return;
  }
  state.customerName = name;
  save('ky_customer', name);

  if (state.orderType === 'dine-in') {
    const table = $('#tableInput').value.trim();
    if (!table) {
      toast('Masukkan nomor meja terlebih dahulu');
      $('#tableInput').focus();
      return;
    }
    state.table = table;
    renderTable();
  }

  const { total } = calcTotals();
  const typeText = state.orderType === 'dine-in'
    ? `Dine-In · Meja ${state.table}`
    : 'Takeaway (Bawa Pulang)';

  $('#paySummaryName').textContent = `Pemesan: ${name}`;
  $('#paySummaryType').textContent = typeText;
  $('#payTotal').textContent = rupiah(total);
  $('#qrisNominal').textContent = rupiah(total);
  $('#kasirNominal').textContent = rupiah(total);

  const qrData = encodeURIComponent(`KENYANGIN-YUK|${name}|${typeText}|RP-${total}`);
  $('#qrisImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${qrData}`;

  selectPayment(state.payment);
  setNav('cart');
  openSheet('paymentSheet');
}

function selectPayment(method) {
  state.payment = method;
  $$('.pay-card').forEach(btn => btn.classList.toggle('is-active', btn.dataset.pay === method));
  $('#panelQris').hidden = method !== 'qris';
  $('#panelKasir').hidden = method !== 'kasir';
  $('#btnConfirmPay').textContent = method === 'qris'
    ? 'Saya Sudah Bayar · Kirim Pesanan'
    : 'Pesan & Bayar di Kasir';
}

async function confirmPayment() {
  if (!state.cart.length) return;

  const { sub, fee, tax, total } = calcTotals();
  const isQris = state.payment === 'qris';
  const tableVal = state.orderType === 'dine-in' ? state.table : 'Takeaway';

  const payload = {
    customerName: state.customerName,
    orderType: state.orderType,
    table: tableVal,
    payment: state.payment,
    note: $('#noteInput').value.trim(),
    items: state.cart.map(i => ({
      id: i.id,
      name: byId(i.id).name,
      qty: i.qty,
      price: byId(i.id).price,
      variant: i.variant,
      itemNote: i.itemNote
    })),
    subtotal: sub,
    packagingFee: fee,
    tax,
    total
  };

  const btn = $('#btnConfirmPay');
  btn.disabled = true;
  btn.textContent = 'Mengirim pesanan…';

  try {
    const saved = await KY.createOrder(payload);
    const code = KY.shortCode(saved.id);
    const payLabel = isQris ? 'QRIS' : 'Bayar di Kasir';

    // Simpan ke riwayat lokal agar tidak hilang saat refresh
    state.myOrders.unshift({ ...payload, ...saved, code });
    state.myOrders = state.myOrders.slice(0, 25);
    save('ky_my_orders', state.myOrders);

    pushNotif(`Order ${code} terkirim 🎉`, `${state.customerName} (${tableVal}) • ${payLabel} • ${rupiah(total)}`);

    state.cart = [];
    $('#noteInput').value = '';
    renderCartBadge(false);
    renderCart();
    renderActiveOrderBar();

    // Langsung buka E-Struk Digital
    openReceipt(saved.id);
    watchOrder(saved.id);
  } catch (err) {
    toast('Gagal mengirim pesanan. Silakan coba lagi.');
  } finally {
    btn.disabled = false;
    selectPayment(state.payment);
  }
}

/* ---------- E-Struk Digital & Live Tracker ---------- */
function renderActiveOrderBar() {
  const bar = $('#activeOrderBar');
  const active = state.myOrders.find(o => !['selesai', 'batal'].includes(o.status));
  if (!active) {
    bar.hidden = true;
    bar.innerHTML = '';
    return;
  }
  const code = active.code || KY.shortCode(active.id);
  bar.hidden = false;
  bar.innerHTML = `
    <div class="tracker-bar" id="btnTrackActive" data-receipt="${esc(active.id)}">
      <div class="tracker-bar__left">
        <span class="tracker-bar__dot"></span>
        <div style="min-width:0">
          <p class="tracker-bar__title">Pesanan ${esc(code)} · ${STATUS_TEXT[active.status] || 'Diproses'}</p>
          <p class="tracker-bar__sub">${esc(active.customerName || 'Foodie')} • ${esc(active.table)} • ${rupiah(active.total)}</p>
        </div>
      </div>
      <span class="tracker-bar__btn">E-Struk</span>
    </div>`;
}

function openReceipt(id) {
  const o = state.myOrders.find(x => String(x.id) === String(id));
  if (!o) return;
  const code = o.code || KY.shortCode(o.id);
  const st = o.status || 'baru';
  const stepIdx = { baru: 1, diproses: 2, siap: 3, selesai: 4, batal: 0 }[st] || 1;
  const isQris = o.payment === 'qris';

  const itemsHtml = (o.items || []).map(i => {
    const meta = [i.variant, i.itemNote].filter(Boolean).join(' • ');
    return `
      <div class="estruk__item">
        <div>
          <b>${i.qty}× ${esc(i.name)}</b>
          ${meta ? `<small>${esc(meta)}</small>` : ''}
        </div>
        <span>${rupiah((i.price || 0) * i.qty)}</span>
      </div>`;
  }).join('');

  const sheet = $('#receiptSheet');
  if (sheet) sheet.dataset.orderId = String(o.id);

  $('#receiptBody').innerHTML = `
    <div class="estruk">
      <div class="estruk__head">
        <p style="font-size:11px;font-weight:700;color:var(--muted)">KENYANGIN YUK</p>
        <div class="estruk__code">${esc(code)}</div>
        <p class="estruk__sub">${new Date(o.createdAt || Date.now()).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</p>
        <span class="estruk__pill">${STATUS_TEXT[st] || st}</span>
      </div>

      ${st !== 'batal' ? `
      <div class="estruk__steps">
        <div class="step ${stepIdx >= 1 ? 'is-done' : ''}"><b>1</b>Diterima</div>
        <div class="step ${stepIdx >= 2 ? 'is-done' : ''}"><b>2</b>Dimasak</div>
        <div class="step ${stepIdx >= 3 ? 'is-done' : ''}"><b>3</b>Siap</div>
        <div class="step ${stepIdx >= 4 ? 'is-done' : ''}"><b>4</b>Selesai</div>
      </div>` : ''}

      <div class="estruk__meta">
        <div><span>Nama Pemesan</span><b>${esc(o.customerName || '-')}</b></div>
        <div><span>Tipe / Meja</span><b>${o.orderType === 'takeaway' ? 'Takeaway' : 'Dine-In · Meja ' + esc(o.table)}</b></div>
        <div><span>Pembayaran</span><b>${isQris ? 'QRIS (Terkonfirmasi)' : 'Bayar di Kasir'}</b></div>
        ${o.note ? `<div><span>Catatan</span><b>${esc(o.note)}</b></div>` : ''}
      </div>

      <div class="estruk__items">${itemsHtml}</div>

      <div class="estruk__totals">
        <div><span>Subtotal</span><span>${rupiah(o.subtotal)}</span></div>
        ${o.packagingFee ? `<div><span>Biaya Kemasan</span><span>${rupiah(o.packagingFee)}</span></div>` : ''}
        <div><span>Pajak Resto (PB1 10%)</span><span>${rupiah(o.tax || 0)}</span></div>
        <div class="is-grand"><span>Total Bayar</span><span>${rupiah(o.total)}</span></div>
      </div>
    </div>`;

  openSheet('receiptSheet');
}

function openHistory() {
  const body = $('#historyBody');
  if (!state.myOrders.length) {
    body.innerHTML = `<div class="empty"><b>Belum ada riwayat pesanan</b>Pesanan yang kamu buat akan tersimpan di sini beserta E-Struknya.</div>`;
  } else {
    body.innerHTML = state.myOrders.map(o => {
      const code = o.code || KY.shortCode(o.id);
      const count = (o.items || []).reduce((n, i) => n + (i.qty || 0), 0);
      return `
        <div class="hist-card" data-receipt="${esc(o.id)}">
          <div class="hist-card__top">
            <span class="hist-card__code">${esc(code)} · ${esc(o.customerName || 'Foodie')}</span>
            <span class="hist-card__status">${STATUS_TEXT[o.status] || 'Diproses'}</span>
          </div>
          <p class="hist-card__mid">${count} item · ${o.orderType === 'takeaway' ? 'Takeaway' : 'Meja ' + esc(o.table)} · ${o.payment === 'kasir' ? 'Kasir' : 'QRIS'}</p>
          <div class="hist-card__bot">
            <span>${new Date(o.createdAt || Date.now()).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
            <b>${rupiah(o.total)} ›</b>
          </div>
        </div>`;
    }).join('');
  }
  openSheet('historySheet');
}

function watchOrder(id) {
  const idx = state.myOrders.findIndex(x => String(x.id) === String(id));
  let last = idx >= 0 ? state.myOrders[idx].status : 'baru';

  const timer = setInterval(async () => {
    try {
      const o = await KY.getOrder(id);
      if (!o || o.status === last) return;
      last = o.status;

      const pos = state.myOrders.findIndex(x => String(x.id) === String(id));
      if (pos >= 0) {
        state.myOrders[pos].status = o.status;
        save('ky_my_orders', state.myOrders);
      }
      renderActiveOrderBar();

      const recSheet = $('#receiptSheet');
      if (recSheet && recSheet.classList.contains('is-open') && recSheet.dataset.orderId === String(id)) {
        openReceipt(id);
      }

      const code = KY.shortCode(id);
      if (o.status === 'diproses') { pushNotif('Sedang dimasak 👨‍🍳', `Pesanan ${code} sedang disiapkan dapur.`); toast('Pesananmu sedang dimasak 👨‍🍳'); }
      if (o.status === 'siap')     { pushNotif('Pesanan Siap! 🍽️', `Pesanan ${code} (${o.table}) sudah siap.`); toast('Pesananmu sudah siap 🍽️'); }
      if (o.status === 'selesai')  { pushNotif('Pesanan Selesai ✅', `Terima kasih! Pesanan ${code} telah selesai.`); }
      if (o.status === 'batal')    { pushNotif('Pesanan Dibatalkan', `Pesanan ${code} dibatalkan.`); }
      if (['selesai', 'batal'].includes(o.status)) clearInterval(timer);
    } catch { }
  }, 3000);
}

/* ---------- Order sheet (Varian + Catatan Item + Geser) ---------- */
const order = { id: null, qty: 1, variant: '' };

function openOrder(id) {
  const p = byId(id);
  if (!p) return;
  if (p.soldOut) {
    toast('Maaf, menu ini sedang habis');
    return;
  }
  order.id = p.id;
  order.qty = 1;

  const cfg = VARIANTS_BY_CAT[p.cat] || { label: 'Varian', options: ['Regular'] };
  order.variant = cfg.options[0];

  $('#orderImg').src = imgSrc(p.img);
  $('#orderImg').alt = p.name;
  $('#orderName').textContent = p.name;
  $('#orderMeta').textContent = `⭐ ${p.rating}  •  ${p.time}`;
  $('#orderPrice').textContent = rupiah(p.price) + ' / item';
  $('#orderVariantLabel').textContent = cfg.label;
  $('#orderVariants').innerHTML = cfg.options.map(opt => `
    <button type="button" class="var-pill ${opt === order.variant ? 'is-active' : ''}" data-var="${esc(opt)}">${esc(opt)}</button>
  `).join('');
  $('#orderItemNote').value = '';

  renderOrderQty();
  resetSwipe();
  openSheet('orderSheet');
}

function renderOrderQty() {
  const p = byId(order.id);
  $('#qtyVal').textContent = order.qty;
  $('#orderTotal').textContent = rupiah(p.price * order.qty);
  $('#qtyMinus').disabled = order.qty <= 1;
}

const swipe = { pos: 0, max: 0, drag: false, startX: 0, done: false };

function setSwipe(x) {
  swipe.pos = x;
  const handle = $('#swipeHandle');
  handle.style.transform = `translateX(${x}px)`;
  const half = handle.offsetWidth / 2 + 4;
  $('#swipeFill').style.width = swipe.done ? '100%' : (x > 0 ? (x + half) + 'px' : '0px');
  $('#swipeLabel').style.opacity = swipe.done ? 1 : Math.max(0, 1 - x / ((swipe.max || 200) * 0.55));
}

function resetSwipe() {
  swipe.done = false;
  swipe.drag = false;
  const track = $('#swipeTrack');
  track.classList.remove('is-drag', 'is-done');
  $('#swipeLabel').textContent = 'Slide to add to cart';
  setSwipe(0);
}

function completeSwipe() {
  if (swipe.done) return;
  swipe.done = true;
  $('#swipeTrack').classList.add('is-done');
  $('#swipeLabel').textContent = 'Added to cart';
  setSwipe(swipe.max || ($('#swipeTrack').clientWidth - $('#swipeHandle').offsetWidth - 8));
  addToCart(order.id, order.qty, order.variant, $('#orderItemNote').value);
  setTimeout(closeSheets, 650);
}

function initSwipe() {
  const track = $('#swipeTrack');
  const handle = $('#swipeHandle');
  const calcMax = () => track.clientWidth - handle.offsetWidth - 8;

  handle.addEventListener('pointerdown', e => {
    if (swipe.done) return;
    swipe.drag = true;
    swipe.max = calcMax();
    swipe.startX = e.clientX - swipe.pos;
    handle.setPointerCapture(e.pointerId);
    track.classList.add('is-drag');
  });
  handle.addEventListener('pointermove', e => {
    if (!swipe.drag) return;
    setSwipe(Math.min(Math.max(0, e.clientX - swipe.startX), swipe.max));
  });
  const end = () => {
    if (!swipe.drag) return;
    swipe.drag = false;
    track.classList.remove('is-drag');
    if (swipe.pos >= swipe.max * 0.85) completeSwipe();
    else setSwipe(0);
  };
  handle.addEventListener('pointerup', end);
  handle.addEventListener('pointercancel', end);

  handle.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
      e.preventDefault();
      swipe.max = calcMax();
      completeSwipe();
    }
  });

  $('#qtyMinus').addEventListener('click', () => { order.qty = Math.max(1, order.qty - 1); renderOrderQty(); });
  $('#qtyPlus').addEventListener('click',  () => { order.qty = Math.min(99, order.qty + 1); renderOrderQty(); });
}

/* ---------- Notifikasi ---------- */
function pushNotif(title, text) {
  state.notifs.unshift({ id: Date.now(), title, text, time: Date.now(), read: false });
  state.notifs = state.notifs.slice(0, 20);
  save('ky_notifs', state.notifs);
  renderBell();
}

function renderBell() {
  const n = state.notifs.filter(x => !x.read).length;
  const badge = $('#bellBadge');
  badge.hidden = n === 0;
  badge.textContent = n;
}

function renderNotifs() {
  const body = $('#notifBody');
  if (!state.notifs.length) {
    body.innerHTML = `<div class="empty"><b>No notifications yet</b>We'll let you know when your order is on its way.</div>`;
    return;
  }
  body.innerHTML = state.notifs.map(n => `
    <div class="notif ${n.read ? '' : 'is-new'}">
      <div class="notif__icon">🧾</div>
      <div class="notif__text">
        <p class="notif__title">${esc(n.title)}</p>
        <p class="notif__desc">${esc(n.text)}</p>
      </div>
      <span class="notif__time">${new Date(n.time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
    </div>`).join('');
}

function openNotifs() {
  renderNotifs();
  openSheet('notifSheet');
  state.notifs.forEach(n => { n.read = true; });
  save('ky_notifs', state.notifs);
  renderBell();
}

/* ---------- Hero carousel ---------- */
function initHero() {
  const track = $('#heroTrack');
  const slides = $$('.slide', track);
  const dots = $('#heroDots');
  let index = 0, timer;

  dots.innerHTML = slides.map((_, i) => `<button aria-label="Slide ${i + 1}" data-slide="${i}"></button>`).join('');
  const setDot = () => $$('button', dots).forEach((d, i) => d.classList.toggle('is-active', i === index));
  const goTo = i => {
    index = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[index].offsetLeft - track.offsetLeft, behavior: 'smooth' });
    setDot();
  };

  dots.addEventListener('click', e => {
    const b = e.target.closest('[data-slide]');
    if (b) { goTo(Number(b.dataset.slide)); restart(); }
  });

  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== index && i >= 0 && i < slides.length) { index = i; setDot(); }
  }, { passive: true });

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = () => { if (!reduce) timer = setInterval(() => goTo(index + 1), 4500); };
  const stop = () => clearInterval(timer);
  const restart = () => { stop(); start(); };

  track.addEventListener('pointerdown', stop);
  track.addEventListener('pointerup', restart);
  setDot();
  start();
}

/* ---------- Events ---------- */
function bindEvents() {
  $('#searchInput').addEventListener('input', e => {
    state.query = e.target.value.trim();
    if (state.view === 'promo') { state.view = 'home'; renderView(); }
    else renderProducts();
  });

  $('#btnSort').addEventListener('click', () => {
    state.sort = (state.sort + 1) % SORTS.length;
    const note = $('#sortNote');
    note.hidden = state.sort === 0;
    note.textContent = SORTS[state.sort].label;
    renderProducts();
  });

  $('#cats').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.category = state.category === b.dataset.cat ? null : b.dataset.cat;
    renderCategories();
    renderProducts();
  });

  $('#btnViewAll').addEventListener('click', () => {
    state.grid = !state.grid;
    renderProducts();
  });

  $('#picksList').addEventListener('click', e => {
    const fav = e.target.closest('[data-fav]');
    const add = e.target.closest('[data-add]');
    if (fav) {
      const id = Number(fav.dataset.fav);
      const on = state.favs.includes(id);
      state.favs = on ? state.favs.filter(f => f !== id) : [...state.favs, id];
      save('ky_favs', state.favs);
      toast(on ? 'Removed from favorites' : 'Saved to favorites');
      renderProducts();
    }
    if (add && !add.disabled) openOrder(add.dataset.add);
  });

  // Pilih varian di Order Sheet
  $('#orderVariants').addEventListener('click', e => {
    const pill = e.target.closest('[data-var]');
    if (!pill) return;
    order.variant = pill.dataset.var;
    $$('.var-pill', $('#orderVariants')).forEach(b => b.classList.toggle('is-active', b === pill));
  });

  // Klik global (tombol order di banner & buka E-Struk)
  $('#app').addEventListener('click', e => {
    const o = e.target.closest('[data-order]');
    if (o) openOrder(o.dataset.order);

    const rec = e.target.closest('[data-receipt]');
    if (rec) openReceipt(rec.dataset.receipt);
  });

  // Keranjang, Pembayaran, Struk & Riwayat
  $('#btnCart').addEventListener('click', openCart);
  $('#btnCloseCart').addEventListener('click', closeSheets);
  $('#btnClosePay').addEventListener('click', closeSheets);
  $('#btnBackCart').addEventListener('click', openCart);
  $('#btnCloseReceipt').addEventListener('click', closeSheets);
  $('#btnCloseHistory').addEventListener('click', closeSheets);
  $('#btnCloseOrder').addEventListener('click', closeSheets);
  $('#btnCloseNotif').addEventListener('click', closeSheets);
  $('#overlay').addEventListener('click', closeSheets);

  $$('.type-opt').forEach(btn => btn.addEventListener('click', () => setOrderType(btn.dataset.type)));

  $('#btnCheckout').addEventListener('click', openPayment);
  $('#btnConfirmPay').addEventListener('click', confirmPayment);
  $$('.pay-card').forEach(card => card.addEventListener('click', () => selectPayment(card.dataset.pay)));

  $('#cartBody').addEventListener('click', e => {
    const q = e.target.closest('[data-qty]');
    if (q) changeQty(q.dataset.qty, Number(q.dataset.d));
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheets(); });

  $('#btnBell').addEventListener('click', openNotifs);

  $('#customerInput').addEventListener('input', e => {
    state.customerName = e.target.value;
    save('ky_customer', state.customerName.trim());
  });

  $('#tableInput').addEventListener('input', e => {
    e.target.value = e.target.value.replace(/[^\w\-]/g, '').slice(0, 4);
    state.table = e.target.value;
    renderTable();
  });

  $$('.nav__btn').forEach(btn => btn.addEventListener('click', () => {
    const go = btn.dataset.nav;
    if (go === 'cart') { openCart(); return; }
    state.view = go;
    renderView();
    $('#screen').scrollTo({ top: 0 });
  }));

  $('#btnOpenHistory').addEventListener('click', openHistory);

  $('#profileView').addEventListener('click', e => {
    const b = e.target.closest('[data-soon]');
    if (b) toast(`${b.dataset.soon} is coming soon`);
  });
}

/* ---------- Init ---------- */
renderCategories();
renderView();
renderCart();
renderCartBadge(false);
renderBell();
renderTable();
renderActiveOrderBar();
// Lanjutkan pemantauan status pesanan aktif jika halaman sempat di-refresh
state.myOrders.filter(o => !['selesai', 'batal'].includes(o.status)).forEach(o => watchOrder(o.id));
initSwipe();
initHero();
bindEvents();
