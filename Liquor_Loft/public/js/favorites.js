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
 * @param {number} productId - The product ID
 * @returns {boolean} True if product is in favorites
 */
export function isFavorite(productId) {
  const favorites = getFavorites();
  return favorites.some((p) => p.id === productId);
}

/**
 * Add a product to favorites
 * @param {Object} product - The product object
 */
export function addFavorite(product) {
  if (!product || typeof product.id === 'undefined') {
    console.error('Invalid product for adding to favorites', product);
    return;
  }

  const favorites = getFavorites();
  
  // Don't add if already exists
  if (favorites.some((p) => p.id === product.id)) {
    return;
  }

  favorites.push(product);
  saveFavorites(favorites);
  notifyUpdate();
}

/**
 * Remove a product from favorites
 * @param {number} productId - The product ID
 */
export function removeFavorite(productId) {
  const favorites = getFavorites();
  const filtered = favorites.filter((p) => p.id !== productId);
  saveFavorites(filtered);
  notifyUpdate();
}

/**
 * Toggle favorite status of a product
 * @param {Object} product - The product object
 * @returns {boolean} True if now favorite, false if removed
 */
export function toggleFavorite(product) {
  if (isFavorite(product.id)) {
    removeFavorite(product.id);
    return false;
  } else {
    addFavorite(product);
    return true;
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
