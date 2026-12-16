// Storage: IndexedDB (asynchronous, large quota, persistent) with a localStorage
// fallback. Two stores:
//   kv      key → value   (state per course, migration flags)
//   revlog  append-only review log: { ts, courseId, questionId, correct, score, cbm,
//           responseTimeSec, selectedOptions, mock, generated, kind }
// Every write is wrapped in try/catch: a failing write never crashes the app.

const DB_NAME = "bacoach";
const DB_VERSION = 1;
let dbPromise = null;
let mode = "indexeddb"; // or "localstorage" when IndexedDB is unavailable

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new Error("no IndexedDB"));
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
      if (!db.objectStoreNames.contains("revlog")) {
        const s = db.createObjectStore("revlog", { keyPath: "seq", autoIncrement: true });
        s.createIndex("courseId", "courseId");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("IndexedDB blocked"));
  });
  return dbPromise;
}

const tx = async (store, kind, fn) => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const t = db.transaction(store, kind);
    const out = fn(t.objectStore(store));
    t.oncomplete = () => resolve(out?.result ?? out);
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
};

const withTimeout = (promise, ms, label) =>
  Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error(`${label} timeout`)), ms))]);

/**
 * Open the database (max 3 s, otherwise localStorage) and ask the browser not to evict it.
 * persist() can show a permission prompt (Firefox), so it is never awaited for startup.
 */
export async function initStorage() {
  try {
    await withTimeout(openDB(), 3000, "IndexedDB");
    mode = "indexeddb";
  } catch (e) {
    console.warn("[storage] IndexedDB unavailable, using localStorage:", e?.message);
    dbPromise = null;
    mode = "localstorage";
  }
  const status = { mode, persisted: false };
  try {
    navigator.storage?.persisted?.().then((v) => { status.persisted = v; if (!v) navigator.storage.persist?.().then((p) => { status.persisted = p; }).catch(() => {}); }).catch(() => {});
  } catch { /* not supported */ }
  return status;
}

export const storageMode = () => mode;

const lsKey = (k) => `bacoach.kv.${k}`;
const lsRevlogKey = (courseId) => `bacoach.revlog.${courseId}`;

export async function kvGet(key) {
  if (mode === "localstorage") {
    try { const v = localStorage.getItem(lsKey(key)); return v == null ? undefined : JSON.parse(v); } catch { return undefined; }
  }
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const req = db.transaction("kv").objectStore("kv").get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (e) {
    console.warn("[storage] read failed:", e?.message);
    return undefined;
  }
}

export async function kvSet(key, value) {
  try {
    if (mode === "localstorage") localStorage.setItem(lsKey(key), JSON.stringify(value));
    else await tx("kv", "readwrite", (s) => s.put(value, key));
    return true;
  } catch (e) {
    console.warn("[storage] write failed:", e?.message);
    return false;
  }
}

export async function revlogAdd(entry) {
  try {
    if (mode === "localstorage") {
      const all = JSON.parse(localStorage.getItem(lsRevlogKey(entry.courseId)) || "[]");
      all.push(entry);
      localStorage.setItem(lsRevlogKey(entry.courseId), JSON.stringify(all));
    } else {
      await tx("revlog", "readwrite", (s) => s.add(entry));
    }
    return true;
  } catch (e) {
    console.warn("[storage] revlog write failed:", e?.message);
    return false;
  }
}

export async function revlogAddMany(entries) {
  if (!entries.length) return true;
  try {
    if (mode === "localstorage") {
      const key = lsRevlogKey(entries[0].courseId);
      const all = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(key, JSON.stringify(all.concat(entries)));
    } else {
      await tx("revlog", "readwrite", (s) => { for (const e of entries) s.add(e); });
    }
    return true;
  } catch (e) {
    console.warn("[storage] revlog bulk write failed:", e?.message);
    return false;
  }
}

export async function revlogAll(courseId) {
  try {
    if (mode === "localstorage") return JSON.parse(localStorage.getItem(lsRevlogKey(courseId)) || "[]");
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const req = db.transaction("revlog").objectStore("revlog").index("courseId").getAll(courseId);
      req.onsuccess = () => resolve(req.result.sort((a, b) => a.ts - b.ts));
      req.onerror = () => reject(req.error);
    });
  } catch (e) {
    console.warn("[storage] revlog read failed:", e?.message);
    return [];
  }
}

/** Replace the whole revlog of one course (used by Import and Reset). */
export async function revlogReplace(courseId, entries) {
  try {
    if (mode === "localstorage") {
      localStorage.setItem(lsRevlogKey(courseId), JSON.stringify(entries));
      return true;
    }
    const db = await openDB();
    const keys = await new Promise((resolve, reject) => {
      const req = db.transaction("revlog").objectStore("revlog").index("courseId").getAllKeys(courseId);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    await tx("revlog", "readwrite", (s) => {
      for (const k of keys) s.delete(k);
      for (const e of entries) { const { seq, ...rest } = e; s.add(rest); } // eslint-disable-line no-unused-vars
    });
    return true;
  } catch (e) {
    console.warn("[storage] revlog replace failed:", e?.message);
    return false;
  }
}
