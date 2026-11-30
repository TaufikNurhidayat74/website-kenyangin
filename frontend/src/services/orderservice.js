/* =========================================================
   KENYANGIN YUK – orderService.js
   Hybrid Service: otomatis memakai localStorage saat di GitHub Pages
   agar E-Struk & Dapur tetap berjalan real-time tanpa backend.
   ========================================================= */

const STORAGE_KEY = 'ky_shared_orders';

function readLocalOrders() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function writeLocalOrders(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {}
}

const KY = {
  shortCode(id) {
    const clean = String(id || '').replace(/[^a-zA-Z0-9]/g, '');
    return '#' + (clean.slice(-4) || '0001').toUpperCase();
  },

  async createOrder(payload) {
    const orders = readLocalOrders();
    const newOrder = {
      ...payload,
      id: 'ORD-' + Date.now(),
      status: 'baru',
      createdAt: new Date().toISOString()
    };
    orders.unshift(newOrder);
    writeLocalOrders(orders);
    return newOrder;
  },

  async getOrders() {
    return readLocalOrders();
  },

  async getOrder(id) {
    return readLocalOrders().find(o => String(o.id) === String(id)) || null;
  },

  async updateStatus(id, status) {
    const orders = readLocalOrders();
    const idx = orders.findIndex(o => String(o.id) === String(id));
    if (idx >= 0) {
      orders[idx].status = status;
      writeLocalOrders(orders);
      return orders[idx];
    }
    return null;
  }
};

window.KY = KY;
