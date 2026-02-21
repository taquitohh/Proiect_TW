// Minimal cart module: stores cart in localStorage and dispatches "cart-updated" events.
const KEY = 'll_cart_v1';
const RON_FORMATTER = new Intl.NumberFormat('ro-RO', {
  style: 'currency',
  currency: 'RON',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function parsePrice(value) {
  if (value == null) return 0;
  const normalized = String(value)
    .replace(/RON|lei|LEI|ron/gi, '')
    .replace(/\s+/g, '')
    .replace(/\./g, '')
    .replace(/,/g, '.')
    .replace(/[^0-9.\-]/g, '');
  const num = Number(normalized);
  return Number.isFinite(num) ? num : 0;
}

function formatPrice(value) {
  return RON_FORMATTER.format(Number(value) || 0);
}

function normalizeItem(raw) {
  if (!raw) {
    return {
      id: 0,
      name: '',
      price: formatPrice(0),
      priceValue: 0,
      image: null,
      qty: 1,
    };
  }
  const priceValue = raw.priceValue != null ? Number(raw.priceValue) : parsePrice(raw.price);
  const qty = Math.max(1, Number(raw.qty) || 1);
  return {
    ...raw,
    id: Number(raw.id),
    name: raw.name ?? '',
    priceValue: Number.isFinite(priceValue) ? priceValue : 0,
    price: formatPrice(priceValue),
    image: raw.image ?? null,
    qty,
  };
}

function readRaw() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('cart.read error', e);
    return [];
  }
}

function read() {
  const data = readRaw();
  return Array.isArray(data) ? data.map(normalizeItem) : [];
}

function write(cart) {
  try {
    const normalized = cart.map(normalizeItem);
    localStorage.setItem(KEY, JSON.stringify(normalized));
    window.dispatchEvent(new CustomEvent('cart-updated', { detail: { cart: normalized } }));
    
    // Sync with server if logged in
    const userStr = sessionStorage.getItem('user');
    if (userStr && userStr !== 'null') {
      try {
        const user = JSON.parse(userStr);
        if (user && user.id) {
          fetch(`http://localhost:3001/api/cart/sync`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId: user.id,
              items: normalized.map(i => ({ productId: i.id, quantity: i.qty }))
            })
          }).catch(err => console.error('Cart sync error:', err));
        }
      } catch (parseErr) {
        console.error('Error parsing user for sync:', parseErr);
      }
    }
  } catch (e) {
    console.error('cart.write error', e);
  }
}

export async function syncWithServer() {
  const userStr = sessionStorage.getItem('user');
  if (!userStr || userStr === 'null') return;
  
  try {
    const user = JSON.parse(userStr);
    if (!user || !user.id) return;

    // 1. Get local items added while guest
    const localCart = read();

    // 2. Get server items
    const res = await fetch(`http://localhost:3001/api/cart/${user.id}`);
    if (res.ok) {
      const serverCart = await res.json();
      const serverItems = serverCart.map(item => normalizeItem({
        id: item.id_produs,
        name: item.nume_produs,
        price: item.pret,
        priceValue: Number(item.pret),
        image: item.imagine_url,
        qty: item.cantitate
      }));
      
      // 3. Merge: Local items take precedence or combine quantities
      // We'll use a Map to merge by ID
      const mergedMap = new Map();
      
      // Add server items first
      serverItems.forEach(item => mergedMap.set(Number(item.id), item));
      
      // Merge local items
      localCart.forEach(item => {
        const id = Number(item.id);
        if (mergedMap.has(id)) {
          const existing = mergedMap.get(id);
          // If already on server, we combine quantities
          existing.qty += item.qty;
        } else {
          mergedMap.set(id, item);
        }
      });

      const mergedCart = Array.from(mergedMap.values());
      
      // 4. Update localStorage
      localStorage.setItem(KEY, JSON.stringify(mergedCart));
      window.dispatchEvent(new CustomEvent('cart-updated', { detail: { cart: mergedCart } }));

      // 5. Update server with merged version
      await fetch(`http://localhost:3001/api/cart/sync`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          items: mergedCart.map(i => ({ productId: i.id, quantity: i.qty }))
        })
      });
    }
  } catch (err) {
    console.error('Error syncing cart with server:', err);
  }
}

export function getCart() {
  return read();
}

export function addItem(item, qty = 1) {
  console.debug('cart.addItem', item, qty);
  const cart = read();
  const id = Number(item.id);
  const existing = cart.find((c) => Number(c.id) === id);
  const priceValue = parsePrice(item.priceValue != null ? item.priceValue : item.price);
  const priceDisplay = item.price && item.price.trim() ? item.price : formatPrice(priceValue);
  if (existing) {
    existing.qty = Math.max(1, (existing.qty || 0) + Number(qty));
    existing.priceValue = priceValue;
    existing.price = formatPrice(priceValue);
    if (item.image) existing.image = item.image;
    if (item.name) existing.name = item.name;
  } else {
    cart.push(
      normalizeItem({
        id,
        name: item.name,
        price: priceDisplay,
        priceValue,
        image: item.image || null,
        qty: Number(qty),
      })
    );
  }
  write(cart);
  return cart;
}

export function removeItem(id) {
  console.debug('cart.removeItem', id);
  const cart = read().filter((c) => Number(c.id) !== Number(id));
  write(cart);
  return cart;
}

export function updateItemQty(id, qty) {
  console.debug('cart.updateItemQty', id, qty);
  const cart = read().map((c) => {
    if (Number(c.id) === Number(id)) {
      return normalizeItem({ ...c, qty: Math.max(1, Number(qty)) });
    }
    return c;
  });
  write(cart);
  return cart;
}

export function clearCart() {
  console.debug('cart.clearCart');
  write([]);
}

export function getTotal() {
  const cart = read();
  const total = cart.reduce((sum, it) => sum + (Number(it.priceValue) || 0) * (it.qty || 1), 0);
  return Number(total.toFixed(2));
}

export function formatCartPrice(value) {
  return formatPrice(value);
}

export function parseCartPrice(value) {
  return parsePrice(value);
}

// expose a simple default object for legacy import styles
export default {
  getCart,
  addItem,
  removeItem,
  updateItemQty,
  clearCart,
  getTotal,
  formatCartPrice,
  parseCartPrice,
};
