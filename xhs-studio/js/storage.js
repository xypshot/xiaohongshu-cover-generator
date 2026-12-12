/**
 * XHS Studio - Local Draft Persistence
 * Text/layout state -> localStorage
 * High-res inserted images -> IndexedDB (prevents 5MB localStorage overflow)
 */
(function (global) {
  'use strict';

  const STATE_KEY = 'xhs_studio_state_v1';
  const DB_NAME = 'xhs_studio_db_v1';
  const STORE_NAME = 'images';

  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(resolve => {
      if (!global.indexedDB) {
        resolve(null);
        return;
      }
      try {
        const req = global.indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = function (e) {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = function () {
          resolve(req.result);
        };
        req.onerror = function () {
          resolve(null);
        };
      } catch (err) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function putImage(imgObj) {
    const db = await openDB();
    if (!db || !imgObj || !imgObj.id) return;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({
          id: imgObj.id,
          name: imgObj.name || '',
          dataUrl: imgObj.dataUrl,
          width: imgObj.width || 0,
          height: imgObj.height || 0
        });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) {
        resolve(false);
      }
    });
  }

  async function getAllImagesMap() {
    const db = await openDB();
    if (!db) return {};
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => {
          const map = {};
          (req.result || []).forEach(item => {
            map[item.id] = item;
          });
          resolve(map);
        };
        req.onerror = () => resolve({});
      } catch (e) {
        resolve({});
      }
    });
  }

  async function pruneUnusedImages(usedIdsSet) {
    const db = await openDB();
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAllKeys();
      req.onsuccess = () => {
        (req.result || []).forEach(key => {
          if (!usedIdsSet.has(key)) {
            store.delete(key);
          }
        });
      };
    } catch (e) {
      // ignore
    }
  }

  async function saveState(state) {
    try {
      const usedImageIds = new Set();
      const imageTasks = [];

      const strippedSlides = (state.slides || []).map(slide => {
        const imageRefs = (slide.images || []).map(img => {
          usedImageIds.add(img.id);
          imageTasks.push(putImage(img));
          return {
            id: img.id,
            name: img.name || '',
            width: img.width || 0,
            height: img.height || 0
          };
        });
        return Object.assign({}, slide, { images: imageRefs });
      });

      const payload = {
        rawCopy: state.rawCopy || '',
        activeCategory: state.activeCategory || 'all',
        layoutMode: state.layoutMode || 'standard',
        styleId: state.styleId || 'memo',
        paletteId: state.paletteId || 'warm',
        showPageNum: state.showPageNum !== false,
        activeSlideIndex: state.activeSlideIndex || 0,
        slides: strippedSlides,
        savedAt: Date.now()
      };

      localStorage.setItem(STATE_KEY, JSON.stringify(payload));
      await Promise.all(imageTasks);
      pruneUnusedImages(usedImageIds);
    } catch (e) {
      console.warn('Save draft failed:', e);
    }
  }

  async function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const imgMap = await getAllImagesMap();

      if (Array.isArray(parsed.slides)) {
        parsed.slides = parsed.slides.map(slide => {
          const hydratedImages = (slide.images || [])
            .map(ref => {
              if (ref.dataUrl) return ref;
              return imgMap[ref.id] || null;
            })
            .filter(Boolean);
          return Object.assign({}, slide, { images: hydratedImages });
        });
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  async function clearAll() {
    try {
      localStorage.removeItem(STATE_KEY);
      const db = await openDB();
      if (db) {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
      }
    } catch (e) {
      // ignore
    }
  }

  global.XHS_STORAGE = {
    saveState,
    loadState,
    clearAll
  };
})(window);
