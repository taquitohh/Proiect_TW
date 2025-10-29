const STORAGE_KEY = 'liquor_loft_favs_v1';

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to read favs', err);
    return [];
  }
}

function write(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('favs-updated', { detail: { count: getCount() } }));
  } catch (err) {
    console.error('Failed to write favs', err);
  }
}

export function getFavs() {
  return read();
}

export function getCount() {
  return read().length;
}

export function isFav(id) {
  return read().includes(id);
}

export function addFav(id) {
  const list = read();
  if (!list.includes(id)) {
    list.push(id);
    write(list);
  }
  return list;
}

export function removeFav(id) {
  const list = read().filter((x) => x !== id);
  write(list);
  return list;
}

export function toggleFav(id) {
  const list = read();
  if (list.includes(id)) {
    const out = list.filter((x) => x !== id);
    write(out);
    return out;
  } else {
    list.push(id);
    write(list);
    return list;
  }
}

// initialise
if (typeof window !== 'undefined') {
  window.dispatchEvent(new CustomEvent('favs-updated', { detail: { count: getCount() } }));
}

export default { getFavs, getCount, isFav, addFav, removeFav, toggleFav };
