import { openDB } from "idb";

const DB_NAME = "story-db";
const DB_VERSION = 1;

const dbPromise = openDB(DB_NAME, DB_VERSION, {
  upgrade(db) {
    if (!db.objectStoreNames.contains("favorites")) {
      db.createObjectStore("favorites", { keyPath: "id" });
    }
    if (!db.objectStoreNames.contains("offline")) {
      db.createObjectStore("offline", { autoIncrement: true });
    }
  },
});

// ===== FAVORITE =====
export async function saveFavorite(story) {
  const db = await dbPromise;
  const tx = db.transaction("favorites", "readwrite");
  tx.objectStore("favorites").put(story);
  await tx.done;
}

export async function getFavorites() {
  const db = await dbPromise;
  return db.getAll("favorites");
}

export async function removeFavorite(id) {
  const db = await dbPromise;
  const tx = db.transaction("favorites", "readwrite");
  tx.objectStore("favorites").delete(id);
  await tx.done;
}

// ===== OFFLINE =====
export async function saveOfflineStory(data) {
  const db = await dbPromise;
  return db.add("offline", data);
}

export async function getOfflineStories() {
  const db = await dbPromise;
  return db.getAll("offline");
}

export async function clearOfflineStories() {
  const db = await dbPromise;
  const tx = db.transaction("offline", "readwrite");
  tx.objectStore("offline").clear();
  return tx.done;
}
