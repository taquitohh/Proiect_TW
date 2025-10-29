const STORAGE_KEY = 'liquor_loft_cart_v1';

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to read cart', err);
    return [];
  }
}

function write(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('cart-updated', { detail: { count: getCount() } }));
  } catch (err) {
    console.error('Failed to write cart', err);
  }
}

export function getCart() {
  return read();
}

export function clearCart() {
  write([]);
}

export function getCount() {
  const cart = read();
  return cart.reduce((s, it) => s + (it.qty || 0), 0);
}

export function addItem(item, qty = 1) {
  const cart = read();
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty = (existing.qty || 0) + qty;
  } else {
    cart.push({ ...item, qty });
  }
  write(cart);
  return cart;
}

export function updateQty(id, qty) {
  const cart = read();
  const idx = cart.findIndex((c) => c.id === id);
  if (idx >= 0) {
    cart[idx].qty = Math.max(0, Math.floor(qty));
    if (cart[idx].qty === 0) cart.splice(idx, 1);
    write(cart);
  }
  return cart;
}

export function removeItem(id) {
  const cart = read().filter((c) => c.id !== id);
  write(cart);
  return cart;
}

export function total() {
  const cart = read();
  return cart.reduce((s, it) => {
    // price is a string like '179,00 RON' — parse numbers conservatively
    const num = Number(String(it.price).replace(/[^0-9,.-]+/g, '').replace(',', '.')) || 0;
    return s + (num * (it.qty || 1));
  }, 0);
}

// On load, dispatch current count so NavBar can initialize
if (typeof window !== 'undefined') {
  window.dispatchEvent(new CustomEvent('cart-updated', { detail: { count: getCount() } }));
}

export default { getCart, addItem, updateQty, removeItem, clearCart, getCount, total };
