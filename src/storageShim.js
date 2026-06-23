// ----------------------------------------------------------------
// STORAGE SHIM
// Provides the same get/set/delete/list interface the site code
// already uses (window.storage.*), but backed by Firestore instead
// of the Claude.ai artifact sandbox. The rest of the app's code
// (App.jsx) does not need to change at all.
// ----------------------------------------------------------------
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  getDocs,
} from "firebase/firestore";
import { firebaseConfig } from "./firebaseConfig.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// All keys live in a single Firestore collection called "storage".
// Shared vs personal data both go in the same place here since this
// site has no per-user accounts — every visitor sees the same content,
// and only the password-protected admin panel can write to it.
const COLLECTION = "site_storage";

function docRef(key) {
  // Firestore document IDs can't contain "/", so this mirrors the
  // key restrictions already documented in the site's storage API.
  return doc(db, COLLECTION, key);
}

export const storage = {
  async get(key) {
    try {
      const snap = await getDoc(docRef(key));
      if (!snap.exists()) return null;
      return { key, value: snap.data().value, shared: true };
    } catch (e) {
      console.error("storage.get failed", e);
      throw e;
    }
  },

  async set(key, value) {
    try {
      await setDoc(docRef(key), { value, updatedAt: Date.now() });
      return { key, value, shared: true };
    } catch (e) {
      console.error("storage.set failed", e);
      return null;
    }
  },

  async delete(key) {
    try {
      await deleteDoc(docRef(key));
      return { key, deleted: true, shared: true };
    } catch (e) {
      console.error("storage.delete failed", e);
      return null;
    }
  },

  async list(prefix = "") {
    try {
      const snap = await getDocs(collection(db, COLLECTION));
      const keys = snap.docs
        .map((d) => d.id)
        .filter((k) => k.startsWith(prefix));
      return { keys, prefix, shared: true };
    } catch (e) {
      console.error("storage.list failed", e);
      return null;
    }
  },
};

// Attach to window so the existing App.jsx code (written against
// window.storage.get/set/...) works completely unmodified.
if (typeof window !== "undefined") {
  window.storage = storage;
}
