/**
 * =============================================================================
 * SISTEMA FINANCEIRO - MOTOR DE ARMAZENAMENTO SEGURO & PERSISTÊNCIA
 * =============================================================================
 */

import { STORAGE_KEYS } from './constants.js';
import { normalizeCategory, normalizeTransaction } from './normalization.js';
import { DOM } from './dom.js';

let cloudSyncHook = null;
let toastHook = null;
let scopeMismatchHook = null;
let activeScopeUid = null;
let storageTransitionLocked = false;
let crossTabSessionEnforced = false;

const SCOPED_KEY_SUFFIX = {
  CATEGORIES: 'categorias',
  TRANSACTIONS: 'lancamentos',
  TAGS: 'tags',
  LAST_UPDATED: 'last_updated',
  EMPTY_INTENT: 'empty_intent'
};

export function normalizeScopeUid(uid) {
  const clean = (uid !== null && uid !== undefined) ? String(uid).trim() : '';
  return clean.length > 0 ? clean : null;
}

export function getActiveScopeUid() {
  return activeScopeUid;
}

export function getStorageScope() {
  return activeScopeUid ? `uid:${activeScopeUid}` : 'local';
}

export function setStorageScope(uid) {
  activeScopeUid = normalizeScopeUid(uid);
  return getStorageScope();
}

export function setStorageTransitionLock(locked) {
  storageTransitionLocked = Boolean(locked);
}

export function isStorageTransitionLocked() {
  return storageTransitionLocked;
}

export function setCrossTabSessionEnforced(enabled) {
  crossTabSessionEnforced = Boolean(enabled);
}

export function setScopeMismatchHook(fn) {
  scopeMismatchHook = fn;
}

export function getScopedStorageKey(logicalKey, explicitUid = undefined) {
  const targetUid = explicitUid === undefined ? activeScopeUid : normalizeScopeUid(explicitUid);
  const suffix = SCOPED_KEY_SUFFIX[logicalKey];
  if (!suffix) {
    throw new Error(`Chave lógica de armazenamento inválida: ${logicalKey}`);
  }
  if (!targetUid) {
    return STORAGE_KEYS[logicalKey];
  }
  return `financas_uid_${targetUid}_${suffix}`;
}

function canWriteToCurrentScope() {
  if (storageTransitionLocked) {
    return false;
  }
  if (crossTabSessionEnforced) {
    let markerRaw = null;
    let readSucceeded = false;
    try {
      markerRaw = localStorage.getItem(STORAGE_KEYS.ACTIVE_AUTH_UID);
      readSucceeded = true;
    } catch (e) {}

    if (readSucceeded) {
      const markerUid = normalizeScopeUid(markerRaw);
      if (markerUid !== activeScopeUid) {
        if (typeof scopeMismatchHook === 'function') {
          try {
            scopeMismatchHook(markerUid);
          } catch (hookErr) {
            console.warn('Falha ao ressincronizar escopo entre abas:', hookErr);
          }
        }
        return false;
      }
    }
  }
  return true;
}

export function clearActiveScopeStorage() {
  const keys = [
    getScopedStorageKey('CATEGORIES'),
    getScopedStorageKey('TRANSACTIONS'),
    getScopedStorageKey('TAGS'),
    getScopedStorageKey('LAST_UPDATED'),
    getScopedStorageKey('EMPTY_INTENT')
  ];
  keys.forEach((key) => {
    try { localStorage.removeItem(key); } catch (e) {}
    try { sessionStorage.removeItem(key); } catch (e) {}
  });
}

export function loadEmptyIntent() {
  const key = getScopedStorageKey('EMPTY_INTENT');
  const data = StorageEngine.get(key);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return null;
  }
  if (data.intentional !== true || data.scope !== getStorageScope()) {
    return null;
  }
  return {
    intentional: true,
    pendingSync: Boolean(data.pendingSync),
    logoutAfterSync: Boolean(data.logoutAfterSync),
    scope: data.scope,
    source: typeof data.source === 'string' ? data.source : 'manual_delete',
    createdAt: Number(data.createdAt) || 0,
    syncedAt: Number(data.syncedAt) || 0
  };
}

export function hasPendingIntentionalEmpty() {
  const intent = loadEmptyIntent();
  return Boolean(intent && intent.intentional === true && intent.pendingSync === true);
}

export function markIntentionalEmptyState(source = 'manual_delete', customTs = Date.now(), options = {}) {
  if (!canWriteToCurrentScope()) return false;
  const ts = Number(customTs) || Date.now();
  const logoutAfterSync = Boolean(options && options.logoutAfterSync === true);
  return StorageEngine.set(getScopedStorageKey('EMPTY_INTENT'), {
    intentional: true,
    pendingSync: true,
    logoutAfterSync,
    scope: getStorageScope(),
    source: String(source || 'manual_delete'),
    createdAt: ts,
    syncedAt: 0
  });
}

export function markIntentionalEmptySynced(syncedTs = Date.now()) {
  if (!canWriteToCurrentScope()) return false;
  const current = loadEmptyIntent();
  const ts = Number(syncedTs) || Date.now();
  return StorageEngine.set(getScopedStorageKey('EMPTY_INTENT'), {
    intentional: true,
    pendingSync: false,
    logoutAfterSync: false,
    scope: getStorageScope(),
    source: current ? current.source : 'manual_delete',
    createdAt: current && current.createdAt ? current.createdAt : ts,
    syncedAt: ts
  });
}

export function clearIntentionalEmptyState() {
  if (!canWriteToCurrentScope()) return false;
  const key = getScopedStorageKey('EMPTY_INTENT');
  try { localStorage.removeItem(key); } catch (e) {}
  try { sessionStorage.removeItem(key); } catch (e) {}
  return true;
}

export function persistActiveScopeSnapshot(stateObj) {
  if (!stateObj || !canWriteToCurrentScope()) return false;
  StorageEngine.set(getScopedStorageKey('CATEGORIES'), Array.isArray(stateObj.categories) ? stateObj.categories : []);
  StorageEngine.set(getScopedStorageKey('TRANSACTIONS'), Array.isArray(stateObj.transactions) ? stateObj.transactions : []);
  StorageEngine.set(getScopedStorageKey('TAGS'), Array.isArray(stateObj.tags) ? stateObj.tags : []);
  return true;
}

export function setCloudSyncHook(fn) {
  cloudSyncHook = fn;
}

export function setToastHook(fn) {
  toastHook = fn;
}

function notifyCloudSync() {
  if (typeof cloudSyncHook === 'function') {
    cloudSyncHook();
  } else if (typeof window !== 'undefined' && typeof window.Financas?.triggerCloudSync === 'function') {
    window.Financas.triggerCloudSync();
  }
}

function notifyToast(message, type) {
  if (typeof toastHook === 'function') {
    toastHook(message, type);
  } else if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
    window.showToast(message, type);
  }
}

export const StorageEngine = {
  isAvailable: false,

  init() {
    try {
      const testKey = '__financas_test__';
      localStorage.setItem(testKey, '1');
      localStorage.removeItem(testKey);
      this.isAvailable = true;
    } catch (e) {
      console.warn('localStorage inacessível. Usando sessionStorage como fallback seguro:', e);
      this.isAvailable = false;
    }
  },

  set(key, data) {
    const serialized = JSON.stringify(data);
    let success = false;

    try {
      localStorage.setItem(key, serialized);
      const verify = localStorage.getItem(key);
      if (verify === serialized) success = true;
    } catch (err) {
      console.error(`Erro ao salvar no localStorage para [${key}]:`, err);
    }

    try {
      sessionStorage.setItem(key, serialized);
    } catch (e) {}

    return success;
  },

  get(key) {
    try {
      const fromLocal = localStorage.getItem(key);
      if (fromLocal) return JSON.parse(fromLocal);
    } catch (e) {
      console.warn(`Falha na leitura do localStorage [${key}]:`, e);
    }

    try {
      const fromSession = sessionStorage.getItem(key);
      if (fromSession) return JSON.parse(fromSession);
    } catch (e) {}

    return null;
  }
};

StorageEngine.init();

export function loadLastUpdated() {
  const key = getScopedStorageKey('LAST_UPDATED');
  const data = StorageEngine.get(key);
  if (data && typeof data === 'number') return data;
  if (data && !isNaN(Number(data))) return Number(data);
  try {
    const raw = localStorage.getItem(key);
    if (raw && !isNaN(Number(raw))) return Number(raw);
  } catch (e) {}
  return 0;
}

export function formatTimestamp(ts) {
  if (!ts || isNaN(Number(ts)) || Number(ts) <= 0) return 'Nunca';
  try {
    const d = new Date(Number(ts));
    if (isNaN(d.getTime())) return 'Nunca';
    return d.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  } catch (e) {
    return 'Nunca';
  }
}

export function updateLastUpdatedUI(customTs) {
  if (DOM.cloudLastUpdatedText) {
    const ts = customTs !== undefined ? customTs : loadLastUpdated();
    const formatted = formatTimestamp(ts);
    DOM.cloudLastUpdatedText.textContent = `Última modificação local: ${formatted}`;
  }
}

export function touchLastUpdated(ts) {
  if (!canWriteToCurrentScope()) return 0;
  const prevTs = (typeof window !== 'undefined' && window.Financas?.AppState)
    ? (Number(window.Financas.AppState.lastUpdated) || 0)
    : 0;
  const numTs = ts === undefined
    ? Math.max(Date.now(), prevTs + 1)
    : (Number(ts) || Date.now());
  if (typeof window !== 'undefined' && window.Financas?.AppState) {
    window.Financas.AppState.lastUpdated = numTs;
  }
  StorageEngine.set(getScopedStorageKey('LAST_UPDATED'), numTs);
  updateLastUpdatedUI(numTs);
  return numTs;
}

export function loadCategories() {
  const data = StorageEngine.get(getScopedStorageKey('CATEGORIES'));
  if (Array.isArray(data) && data.length > 0) {
    return data.map((c, idx) => normalizeCategory(c, idx)).filter(c => c.name.length > 0);
  }
  return [];
}

export function saveCategories(categories, skipTouch = false) {
  if (!canWriteToCurrentScope()) return false;
  if (Array.isArray(categories) && categories.length > 0) {
    clearIntentionalEmptyState();
  }
  const saved = StorageEngine.set(getScopedStorageKey('CATEGORIES'), categories);
  if (!skipTouch) {
    touchLastUpdated();
    notifyCloudSync();
  }
  if (!saved) {
    notifyToast('Atenção: verifique se o navegador bloqueia dados locais.', 'error');
  }
  return saved;
}

export function loadTransactions() {
  const data = StorageEngine.get(getScopedStorageKey('TRANSACTIONS'));
  if (Array.isArray(data) && data.length > 0) {
    return data.map((t, idx) => normalizeTransaction(t, idx)).filter(t => t.categoryName.length > 0);
  }
  return [];
}

export function saveTransactions(transactions, skipTouch = false) {
  if (!canWriteToCurrentScope()) return false;
  if (Array.isArray(transactions) && transactions.length > 0) {
    clearIntentionalEmptyState();
  }
  const saved = StorageEngine.set(getScopedStorageKey('TRANSACTIONS'), transactions);
  if (!skipTouch) {
    touchLastUpdated();
    notifyCloudSync();
  }
  if (!saved) {
    notifyToast('Atenção: verifique se o navegador bloqueia dados locais.', 'error');
  }
  return saved;
}

export function loadTags() {
  const data = StorageEngine.get(getScopedStorageKey('TAGS'));
  if (Array.isArray(data)) {
    return data.map(t => String(t).trim()).filter(Boolean);
  }
  return [];
}

export function saveTags(tags, skipTouch = false) {
  if (!canWriteToCurrentScope()) return false;
  const list = Array.isArray(tags) ? tags.map(t => String(t).trim()).filter(Boolean) : [];
  if (list.length > 0) {
    clearIntentionalEmptyState();
  }
  const saved = StorageEngine.set(getScopedStorageKey('TAGS'), list);
  if (!skipTouch) {
    touchLastUpdated();
    notifyCloudSync();
  }
  return saved;
}
