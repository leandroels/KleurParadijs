// Alles blijft op het apparaat zelf, in IndexedDB.
//  - drawings: kleurwerk per kleurplaat  { color: Blob, thumb: dataURL, updated }
//  - custom:   zelf toegevoegde kleurplaten { blob: Blob (lijnwerk), created }

const DB_NAME = 'kleurparadijs';
let dbPromise;

function db() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = () => {
        const d = req.result;
        if (!d.objectStoreNames.contains('drawings')) d.createObjectStore('drawings');
        if (!d.objectStoreNames.contains('custom')) d.createObjectStore('custom');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

async function run(store, mode, fn) {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction(store, mode);
    const req = fn(tx.objectStore(store));
    tx.oncomplete = () => resolve(req && req.result);
    tx.onerror = () => reject(tx.error);
  });
}

export const loadDrawing = (id) => run('drawings', 'readonly', (s) => s.get(id));
export const saveDrawing = (id, value) => run('drawings', 'readwrite', (s) => s.put(value, id));
export const deleteDrawing = (id) => run('drawings', 'readwrite', (s) => s.delete(id));
export const clearDrawings = () => run('drawings', 'readwrite', (s) => s.clear());

export const saveCustom = (id, value) => run('custom', 'readwrite', (s) => s.put(value, id));
export const deleteCustom = (id) => run('custom', 'readwrite', (s) => s.delete(id));

/** Alle eigen kleurplaten, oudste eerst: [{ id, blob, created }] */
export async function listCustom() {
  const d = await db();
  return new Promise((resolve, reject) => {
    const out = [];
    const req = d.transaction('custom').objectStore('custom').openCursor();
    req.onsuccess = () => {
      const cur = req.result;
      if (cur) { out.push({ id: cur.key, ...cur.value }); cur.continue(); }
      else resolve(out.sort((a, b) => a.created - b.created));
    };
    req.onerror = () => reject(req.error);
  });
}
