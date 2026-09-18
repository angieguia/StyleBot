const DB_NAME = 'stylebot_db';
const DB_VER  = 1;
let db = null;

function openDB() {
  return new Promise((resolve, reject) => {
    if (db) { resolve(db); return; }
    const req = indexedDB.open(DB_NAME, DB_VER);
    req.onupgradeneeded = e => {
      const d = e.target.result;
      if (!d.objectStoreNames.contains('users'))
        d.createObjectStore('users');
      if (!d.objectStoreNames.contains('images'))
        d.createObjectStore('images');
      if (!d.objectStoreNames.contains('meta'))
        d.createObjectStore('meta');
    };
    req.onsuccess = e => { db = e.target.result; resolve(db); };
    req.onerror   = () => reject(req.error);
  });
}

function dbGet(store, key) {
  return openDB().then(d => new Promise((resolve, reject) => {
    const tx = d.transaction(store, 'readonly');
    const req = tx.objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror   = () => reject(req.error);
  }));
}

function dbPut(store, key, value) {
  return openDB().then(d => new Promise((resolve, reject) => {
    const tx = d.transaction(store, 'readwrite');
    const req = tx.objectStore(store).put(value, key);
    req.onsuccess = () => resolve();
    req.onerror   = () => reject(req.error);
  }));
}

function dbDelete(store, key) {
  return openDB().then(d => new Promise((resolve, reject) => {
    const tx = d.transaction(store, 'readwrite');
    const req = tx.objectStore(store).delete(key);
    req.onsuccess = () => resolve();
    req.onerror   = () => reject(req.error);
  }));
}

// Get all keys in a store that start with a prefix
function dbKeysWithPrefix(store, prefix) {
  return openDB().then(d => new Promise((resolve, reject) => {
    const tx = d.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAllKeys();
    req.onsuccess = () => resolve((req.result || []).filter(k => k.startsWith(prefix)));
    req.onerror   = () => reject(req.error);
  }));
}

// ── Save one image for a user/category
async function saveImage(username, cat, index, dataUrl) {
  await dbPut('images', `${username}:${cat}:${index}`, dataUrl);
}

// ── Save count metadata
async function saveCount(username, cat, count) {
  await dbPut('meta', `${username}:${cat}`, count);
}

// ── Load all images for a user/category in order
async function loadImages(username, cat) {
  const count = (await dbGet('meta', `${username}:${cat}`)) || 0;
  const imgs = [];
  for (let i = 0; i < count; i++) {
    const img = await dbGet('images', `${username}:${cat}:${i}`);
    if (img) imgs.push(img);
  }
  return imgs;
}

// ── Delete one image and reindex the rest
async function deleteImage(username, cat, index) {
  const count = (await dbGet('meta', `${username}:${cat}`)) || 0;
  // Shift all images after the deleted one
  for (let i = index; i < count - 1; i++) {
    const next = await dbGet('images', `${username}:${cat}:${i + 1}`);
    await dbPut('images', `${username}:${cat}:${i}`, next);
  }
  // Delete last slot
  await dbDelete('images', `${username}:${cat}:${count - 1}`);
  await saveCount(username, cat, count - 1);
}
