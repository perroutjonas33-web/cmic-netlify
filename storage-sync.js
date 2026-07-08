const API_URL = '/.netlify/functions/storage';
const localCache = {};
const syncQueue = [];
let isSyncing = false;

async function syncQueue_() {
  if (isSyncing || syncQueue.length === 0) return;
  isSyncing = true;

  while (syncQueue.length > 0) {
    const { method, key, value } = syncQueue.shift();
    try {
      if (method === 'set') {
        await fetch(`${API_URL}?key=${encodeURIComponent(key)}`, {
          method: 'POST',
          body: value
        });
      } else if (method === 'remove') {
        await fetch(`${API_URL}?key=${encodeURIComponent(key)}`, {
          method: 'DELETE'
        });
      }
    } catch (e) {
      console.warn('Sync failed:', e);
      syncQueue.unshift({ method, key, value });
      break;
    }
  }
  isSyncing = false;
}

async function loadFromServer(key) {
  try {
    const res = await fetch(`${API_URL}?key=${encodeURIComponent(key)}`);
    const { data } = await res.json();
    if (data) localCache[key] = data;
    return data;
  } catch (e) {
    console.warn('Load failed:', e);
    return null;
  }
}

const originalStorage = {
  getItem: localStorage.getItem.bind(localStorage),
  setItem: localStorage.setItem.bind(localStorage),
  removeItem: localStorage.removeItem.bind(localStorage),
  clear: localStorage.clear.bind(localStorage)
};

localStorage.getItem = function(key) {
  if (localCache.hasOwnProperty(key)) {
    return localCache[key];
  }
  const local = originalStorage.getItem(key);
  if (local) {
    localCache[key] = local;
    return local;
  }
  return null;
};

localStorage.setItem = function(key, value) {
  localCache[key] = value;
  originalStorage.setItem(key, value);
  syncQueue.push({ method: 'set', key, value });
  setTimeout(syncQueue_, 500);
};

localStorage.removeItem = function(key) {
  delete localCache[key];
  originalStorage.removeItem(key);
  syncQueue.push({ method: 'remove', key });
  setTimeout(syncQueue_, 500);
};

localStorage.clear = function() {
  Object.keys(localCache).forEach(key => delete localCache[key]);
  originalStorage.clear();
};

window.addEventListener('beforeunload', () => {
  syncQueue_ ();
});

console.log('✓ Storage sync initialized');
