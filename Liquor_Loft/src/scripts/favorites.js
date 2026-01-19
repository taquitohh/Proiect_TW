/**
 * Favorites Management Module
 * Handles adding/removing favorites with localStorage persistence
 */

const STORAGE_KEY = 'liquor_loft_favorites';

/**
 * Get all favorites from localStorage
 * @returns {Array} Array of product objects
 */
export function getFavorites() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error('Failed to get favorites from localStorage', err);
    return [];
  }
}

/**
 * Check if a product is in favorites
 * @param {number|string} productId - The product ID
 * @returns {boolean} True if product is in favorites
 */
export function isFavorite(productId) {
  if (productId == null) return false;
  const favorites = getFavorites();
  const idToMatch = String(productId);
  return favorites.some((p) => String(p.id) === idToMatch);
}

/**
 * Add a product to favorites
 * @param {Object} product - The product object
 */
export async function addFavorite(product) {
  if (!product || product.id == null) {
    console.error('Invalid product for adding to favorites', product);
    return;
  }

  const favorites = getFavorites();
  const idToAdd = String(product.id);
  
  // Don't add if already exists
  if (favorites.some((p) => String(p.id) === idToAdd)) {
    return;
  }

  favorites.push(product);
  saveFavorites(favorites);
  
  // Sync with server if logged in
  const userStr = sessionStorage.getItem('user');
  if (userStr && userStr !== 'null') {
    try {
      const user = JSON.parse(userStr);
      if (user && user.id) {
        await fetch('http://localhost:3001/api/favorites', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: user.id, productId: product.id })
        });
      }
    } catch (err) {
      console.error('Favorite server sync error:', err);
    }
  }

  notifyUpdate();
}

/**
 * Remove a product from favorites
 * @param {number|string} productId - The product ID
 */
export async function removeFavorite(productId) {
  if (productId == null) return;
  const favorites = getFavorites();
  const idToRemove = String(productId);
  const filtered = favorites.filter((p) => String(p.id) !== idToRemove);
  saveFavorites(filtered);
  
  // Sync with server if logged in
  const userStr = sessionStorage.getItem('user');
  if (userStr && userStr !== 'null') {
    try {
      const user = JSON.parse(userStr);
      if (user && user.id) {
        await fetch(`http://localhost:3001/api/favorites/${user.id}/${productId}`, {
          method: 'DELETE'
        });
      }
    } catch (err) {
      console.error('Favorite server remove error:', err);
    }
  }

  notifyUpdate();
}

/**
 * Toggle favorite status of a product
 * @param {Object} product - The product object
 * @returns {boolean} True if now favorite, false if removed
 */
export async function toggleFavorite(product) {
  if (isFavorite(product.id)) {
    await removeFavorite(product.id);
    return false;
  } else {
    await addFavorite(product);
    return true;
  }
}

export async function syncFavoritesWithServer() {
  const userStr = sessionStorage.getItem('user');
  if (!userStr || userStr === 'null') return;
  
  try {
    const user = JSON.parse(userStr);
    if (!user || !user.id) return;

    // 1. Get local guest favorites
    const localFavorites = getFavorites();

    // 2. Get server favorites
    const res = await fetch(`http://localhost:3001/api/favorites/${user.id}`);
    if (res.ok) {
      const serverFavorites = await res.json();
      const serverItems = serverFavorites.map(item => ({
        id: item.id_produs,
        name: item.nume_produs,
        brand: item.brand,
        category: item.tip_bautura,
        price: new Intl.NumberFormat('ro-RO', { style: 'currency', currency: 'RON' }).format(item.pret),
        image: item.imagine_url,
        description: item.descriere
      }));
      
      // 3. Merge by ID (Set ensures no duplicates)
      const mergedMap = new Map();
      serverItems.forEach(item => mergedMap.set(Number(item.id), item));
      localFavorites.forEach(item => mergedMap.set(Number(item.id), item));
      
      const mergedList = Array.from(mergedMap.values());
      
      // 4. Update localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedList));
      notifyUpdate();

      // 5. Sync new favorites to server
      // We can iterate and POST each, server uses INSERT IGNORE
      for (const item of localFavorites) {
        try {
          await fetch('http://localhost:3001/api/favorites', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: user.id, productId: item.id })
          });
        } catch (e) {
          console.error(`Failed to sync favorite ${item.id} to server`, e);
        }
      }
    }
  } catch (err) {
    console.error('Error syncing favorites with server:', err);
  }
}

/**
 * Save favorites to localStorage
 * @param {Array} favorites - Array of favorite products
 */
function saveFavorites(favorites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch (err) {
    console.error('Failed to save favorites to localStorage', err);
  }
}

/**
 * Dispatch custom event to notify UI of favorites update
 */
function notifyUpdate() {
  try {
    window.dispatchEvent(new CustomEvent('favorites-updated'));
  } catch (err) {
    console.error('Failed to dispatch favorites-updated event', err);
  }
}

/**
 * Clear all favorites
 */
export function clearFavorites() {
  saveFavorites([]);
  notifyUpdate();
}
