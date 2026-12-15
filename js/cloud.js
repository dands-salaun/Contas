/**
 * =============================================================================
 * SISTEMA FINANCEIRO - AUTENTICAÇÃO FIREBASE & SINCRONIZAÇÃO REST RTDB (ETAPA 3)
 * - Firebase Authentication (Google) via SDK oficial CDN v13.5.0
 * - Isolamento rigoroso por UID vs Modo Local (sem login e file:///)
 * - Sincronização REST em /users/{uid}/financas com X-Firebase-ETag / If-Match
 * - Otimização de franquia Spark via lastUpdated.json, areStatesEqual e print=silent
 * =============================================================================
 */

import { FIREBASE_SDK_VERSION, FIREBASE_CONFIG, STORAGE_KEYS } from './constants.js';
import { DOM } from './dom.js';
import { AppState } from './state.js';
import { setCloudStatus, showToast, debounce, escapeHTML } from './utils.js';
import {
  loadCategories,
  loadTransactions,
  loadTags,
  loadLastUpdated,
  saveCategories,
  saveTransactions,
  saveTags,
  touchLastUpdated,
  updateLastUpdatedUI,
  setCloudSyncHook,
  getActiveScopeUid,
  setStorageScope,
  getScopedStorageKey,
  normalizeScopeUid,
  setStorageTransitionLock,
  setCrossTabSessionEnforced,
  setScopeMismatchHook,
  formatTimestamp,
  loadEmptyIntent,
  hasPendingIntentionalEmpty,
  markIntentionalEmptySynced,
  clearIntentionalEmptyState
} from './storage.js';
import {
  normalizeCloudRecord,
  validateStateAgainstCloudRules
} from './normalization.js';

const FIREBASE_APP_CDN_URL = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`;
const FIREBASE_AUTH_CDN_URL = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth.js`;
const RTDB_TIMEOUT_MS = 15000;
const FOCUS_CHECK_THROTTLE_MS = 30000;

async function defaultFirebaseSdkLoader() {
  const [appMod, authMod] = await Promise.all([
    import(FIREBASE_APP_CDN_URL),
    import(FIREBASE_AUTH_CDN_URL)
  ]);
  return { appMod, authMod };
}

let firebaseSdkLoader = defaultFirebaseSdkLoader;
let protocolOverrideForTests = null;
let firebaseSdkModules = null;
let firebaseAppInstance = null;
let firebaseAuthInstance = null;
let authUnsubscribe = null;
let initAuthPromise = null;

let currentAuthUser = null;
let authStateStatus = 'idle'; // 'idle' | 'loading' | 'authenticated' | 'unauthenticated' | 'unavailable' | 'file_protocol'
let syncHealthState = 'idle'; // 'idle' | 'syncing' | 'synced' | 'offline' | 'conflict' | 'quota' | 'error'
let authFeedbackMessage = '';
let authFeedbackType = 'info'; // 'info' | 'warning' | 'error'
let authSessionEpoch = 0;
let wasRestoringPersistedSession = false;
let crossTabListenerAttached = false;
let focusListenersAttached = false;
let isCheckingStartupCloud = false;
let lastFocusCheckTs = 0;

// Cache em memória estritamente vinculado ao UID ativo para otimizar leituras e ETag
let cachedRemote = {
  uid: null,
  etag: null,
  lastUpdated: null
};

const activeAbortControllers = new Set();

export function setFirebaseSdkLoader(customLoader) {
  firebaseSdkLoader = typeof customLoader === 'function' ? customLoader : defaultFirebaseSdkLoader;
}

export function setProtocolForTests(proto) {
  protocolOverrideForTests = (proto === null || proto === undefined) ? null : String(proto);
}

export function isFileProtocolEnvironment() {
  if (protocolOverrideForTests !== null) {
    return protocolOverrideForTests === 'file:';
  }
  if (typeof window === 'undefined' || !window.location) return false;
  return window.location.protocol === 'file:';
}

export function getCurrentAuthUser() {
  return currentAuthUser ? { ...currentAuthUser } : null;
}

export function getAuthStateSnapshot() {
  return {
    status: authStateStatus,
    syncHealth: syncHealthState,
    user: getCurrentAuthUser(),
    activeScopeUid: getActiveScopeUid(),
    epoch: authSessionEpoch,
    feedbackMessage: authFeedbackMessage,
    feedbackType: authFeedbackType,
    cachedEtag: cachedRemote.uid === getActiveScopeUid() ? cachedRemote.etag : null,
    syncEnabled: true
  };
}

function resetCachedRemote() {
  cachedRemote = { uid: null, etag: null, lastUpdated: null };
}

export function getCachedRemoteLastUpdated() {
  const activeUid = getActiveScopeUid();
  if (activeUid && cachedRemote.uid === activeUid && Number(cachedRemote.lastUpdated) > 0) {
    return Number(cachedRemote.lastUpdated);
  }
  return 0;
}

function isLocalStateEmpty() {
  const cats = Array.isArray(AppState.categories) ? AppState.categories : [];
  const trans = Array.isArray(AppState.transactions) ? AppState.transactions : [];
  const tags = Array.isArray(AppState.tags) ? AppState.tags : [];
  return cats.length === 0 && trans.length === 0 && tags.length === 0;
}

function isOperationContextValid(expectedUid, expectedEpoch) {
  if (!expectedUid) return false;
  if (authSessionEpoch !== expectedEpoch) return false;
  if (authStateStatus !== 'authenticated' || !currentAuthUser) return false;
  if (currentAuthUser.uid !== expectedUid) return false;
  if (getActiveScopeUid() !== expectedUid) return false;
  return true;
}

function setActiveAuthMarker(uid) {
  const clean = normalizeScopeUid(uid) || '';
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_AUTH_UID, clean);
  } catch (e) {}
}

function getActiveAuthMarker() {
  try {
    return normalizeScopeUid(localStorage.getItem(STORAGE_KEYS.ACTIVE_AUTH_UID));
  } catch (e) {
    return null;
  }
}

function mapFirebaseAuthError(err) {
  const code = err && err.code ? String(err.code) : '';
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Login cancelado: a janela de autenticação do Google foi fechada antes de concluir.';
    case 'auth/popup-blocked':
      return 'O navegador bloqueou a janela de login. Permita pop-ups para este endereço e tente novamente.';
    case 'auth/network-request-failed':
      return 'Falha de conexão com a internet durante a autenticação. O uso local permanece disponível.';
    case 'auth/unauthorized-domain':
      return 'Este domínio ainda não está autorizado no Firebase Authentication. Verifique os domínios autorizados no console.';
    case 'auth/operation-not-supported-in-this-environment':
      return 'O login com Google exige execução via HTTP/HTTPS (localhost ou GitHub Pages) e armazenamento web ativo.';
    case 'auth/user-disabled':
      return 'Esta conta de usuário foi desativada no projeto Firebase.';
    default:
      return 'Não foi possível concluir a autenticação com Google no momento. Seus dados locais permanecem protegidos.';
  }
}

function clearActiveFormsAndSelection() {
  if (typeof window !== 'undefined' && window.Financas) {
    if (typeof window.Financas.cancelEditingTransaction === 'function') {
      window.Financas.cancelEditingTransaction();
    }
    if (typeof window.Financas.cancelEditingCategory === 'function') {
      window.Financas.cancelEditingCategory();
    }
    if (typeof window.Financas.closeChartsModal === 'function') {
      window.Financas.closeChartsModal();
    }
    if (typeof window.Financas.closeManageTagsModal === 'function') {
      window.Financas.closeManageTagsModal();
    }
  }
  AppState.editingTransactionId = null;
  AppState.editingCategoryId = null;
  AppState.activeCategoryId = null;
  if (AppState.selectedTypeFilters && typeof AppState.selectedTypeFilters.clear === 'function') {
    AppState.selectedTypeFilters.clear();
  }
}

/**
 * Cancela imediatamente qualquer requisição em voo, cache de ETag ou timer pendente da sessão anterior.
 */
export function cancelPendingCloudOperations() {
  authSessionEpoch += 1;
  if (debouncedAutoCloudSync && typeof debouncedAutoCloudSync.cancel === 'function') {
    debouncedAutoCloudSync.cancel();
  }
  activeAbortControllers.forEach((ctrl) => {
    try { ctrl.abort(); } catch (e) {}
  });
  activeAbortControllers.clear();
  resetCachedRemote();
  isCheckingStartupCloud = false;
  return authSessionEpoch;
}

/**
 * Re-renderiza todos os componentes visuais dependentes dos dados do AppState
 */
export function refreshUI() {
  if (typeof window !== 'undefined' && window.Financas) {
    if (typeof window.Financas.renderTagSelectOptions === 'function') {
      window.Financas.renderTagSelectOptions();
    }
    if (typeof window.Financas.renderManageTagsList === 'function') {
      window.Financas.renderManageTagsList();
    }
    if (typeof window.Financas.rebuildSidebar === 'function') {
      window.Financas.rebuildSidebar();
    }
    if (typeof window.Financas.renderCategoryTable === 'function') {
      window.Financas.renderCategoryTable();
    }
    if (typeof window.Financas.renderDashboard === 'function') {
      window.Financas.renderDashboard();
    }
    if (AppState.currentRoute === 'category' && typeof window.Financas.renderTransactionsTable === 'function') {
      window.Financas.renderTransactionsTable();
      if (typeof window.Financas.updateMonthTotal === 'function') {
        window.Financas.updateMonthTotal();
      }
    }
  }
}

/**
 * Alterna atomicamente o escopo de dados locais (null = modo local sem login; string = UID autenticado).
 */
export function applySessionScope(targetUid, { updateCrossTabMarker = true, forceReload = false } = {}) {
  const normalizedTarget = normalizeScopeUid(targetUid);
  const currentUid = getActiveScopeUid();

  cancelPendingCloudOperations();

  if (!forceReload && normalizedTarget === currentUid && !wasRestoringPersistedSession) {
    if (updateCrossTabMarker) {
      setActiveAuthMarker(normalizedTarget);
    }
    updateLastUpdatedUI(AppState.lastUpdated);
    renderCloudAuthUI();
    return;
  }

  setStorageTransitionLock(true);
  try {
    clearActiveFormsAndSelection();

    AppState.categories = [];
    AppState.transactions = [];
    AppState.tags = [];
    AppState.lastUpdated = 0;

    setStorageScope(normalizedTarget);
    if (updateCrossTabMarker) {
      setActiveAuthMarker(normalizedTarget);
    }
    wasRestoringPersistedSession = false;
    syncHealthState = normalizedTarget ? 'idle' : 'idle';
  } finally {
    setStorageTransitionLock(false);
  }

  AppState.categories = loadCategories();
  AppState.transactions = loadTransactions();
  AppState.tags = loadTags();
  AppState.lastUpdated = loadLastUpdated();

  if (AppState.currentRoute === 'category') {
    if (typeof window !== 'undefined' && typeof window.Financas?.navigateTo === 'function') {
      window.Financas.navigateTo('dashboard');
    } else {
      AppState.currentRoute = 'dashboard';
    }
  }

  updateLastUpdatedUI(AppState.lastUpdated);
  refreshUI();
  renderCloudAuthUI();
}

function updateHeaderAndBadgeStatus() {
  let badgeLabel = 'Sem Login';

  if (authStateStatus === 'loading') {
    setCloudStatus('syncing', '🔄 Verificando conta...');
    badgeLabel = 'Verificando...';
  } else if (authStateStatus === 'authenticated' && currentAuthUser) {
    badgeLabel = 'Google Conectado';
    if (syncHealthState === 'syncing') {
      setCloudStatus('syncing', '🔄 A sincronizar...');
    } else if (syncHealthState === 'conflict') {
      setCloudStatus('error', '⚠️ Conflito na Nuvem');
    } else if (syncHealthState === 'quota') {
      setCloudStatus('error', '⚠️ Limite da Nuvem');
    } else if (syncHealthState === 'offline') {
      setCloudStatus('error', '☁️ Modo Offline');
    } else if (syncHealthState === 'error') {
      setCloudStatus('error', '⚠️ Erro na Nuvem');
    } else {
      setCloudStatus('synced', '☁️ Nuvem Atualizada');
    }
  } else if (authStateStatus === 'file_protocol') {
    setCloudStatus('disconnected', '💻 Modo Local');
    badgeLabel = 'Arquivo Local';
  } else {
    setCloudStatus('disconnected', '💻 Modo Local');
    badgeLabel = 'Sem Login';
  }

  if (DOM.cloudBadgeText) {
    DOM.cloudBadgeText.textContent = badgeLabel;
  }
}

export function renderCloudAuthUI() {
  updateHeaderAndBadgeStatus();

  const isAuthenticated = authStateStatus === 'authenticated' && Boolean(currentAuthUser);
  const isLoading = authStateStatus === 'loading';
  const isFileProto = authStateStatus === 'file_protocol';
  const isSyncBusy = syncHealthState === 'syncing';

  if (DOM.cloudAuthModeLabel) {
    DOM.cloudAuthModeLabel.textContent = isAuthenticated
      ? 'Conta Google conectada (dados locais isolados e sincronizados com o Firebase)'
      : 'Modo sem login ativo (armazenamento exclusivamente local neste navegador)';
  }

  if (DOM.cloudStageNoticeText) {
    DOM.cloudStageNoticeText.textContent = isAuthenticated
      ? 'Sincronização automática ativa: suas alterações são salvas neste navegador e enviadas com proteção contra conflitos para sua conta.'
      : 'Sincronização opcional: entre com sua conta Google para sincronizar seus dados na nuvem. Sem login, tudo funciona localmente.';
  }

  if (DOM.cloudAuthAccountBox) {
    DOM.cloudAuthAccountBox.classList.toggle('is-authenticated', isAuthenticated);
  }

  if (DOM.cloudAuthUserName) {
    if (isAuthenticated) {
      DOM.cloudAuthUserName.textContent = currentAuthUser.displayName || 'Conta Google Conectada';
    } else if (isLoading) {
      DOM.cloudAuthUserName.textContent = 'Verificando sessão...';
    } else {
      DOM.cloudAuthUserName.textContent = 'Nenhuma conta Google conectada';
    }
  }

  if (DOM.cloudAuthUserEmail) {
    if (isAuthenticated) {
      DOM.cloudAuthUserEmail.textContent = currentAuthUser.email || `UID: ${currentAuthUser.uid}`;
    } else {
      DOM.cloudAuthUserEmail.textContent = 'Você pode utilizar todas as funções financeiras localmente sem fazer login.';
    }
  }

  if (DOM.cloudAuthAvatar) {
    if (isAuthenticated) {
      const initialSource = (currentAuthUser.displayName || currentAuthUser.email || 'G').trim();
      const initial = escapeHTML(initialSource.charAt(0).toUpperCase() || 'G');
      DOM.cloudAuthAvatar.innerHTML = `<span class="auth-avatar-initial">${initial}</span>`;
      DOM.cloudAuthAvatar.classList.add('is-authenticated');
    } else {
      DOM.cloudAuthAvatar.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      `;
      DOM.cloudAuthAvatar.classList.remove('is-authenticated');
    }
  }

  if (DOM.btnGoogleLogin) {
    DOM.btnGoogleLogin.style.display = isAuthenticated ? 'none' : 'inline-flex';
    DOM.btnGoogleLogin.disabled = isLoading || isFileProto;
    DOM.btnGoogleLogin.style.opacity = (isLoading || isFileProto) ? '0.65' : '';
    DOM.btnGoogleLogin.title = isFileProto
      ? 'Disponível ao abrir via localhost ou GitHub Pages (HTTP/HTTPS)'
      : 'Entrar com sua conta Google';
  }

  if (DOM.btnSyncToCloud) {
    DOM.btnSyncToCloud.style.display = isAuthenticated ? 'inline-flex' : 'none';
    DOM.btnSyncToCloud.disabled = !isAuthenticated || isLoading || isSyncBusy;
    DOM.btnSyncToCloud.style.opacity = (!isAuthenticated || isLoading || isSyncBusy) ? '0.7' : '';
  }

  if (DOM.btnSyncFromCloud) {
    DOM.btnSyncFromCloud.style.display = isAuthenticated ? 'inline-flex' : 'none';
    DOM.btnSyncFromCloud.disabled = !isAuthenticated || isLoading || isSyncBusy;
    DOM.btnSyncFromCloud.style.opacity = (!isAuthenticated || isLoading || isSyncBusy) ? '0.7' : '';
  }

  if (DOM.btnGoogleLogout) {
    DOM.btnGoogleLogout.style.display = isAuthenticated ? 'inline-flex' : 'none';
    DOM.btnGoogleLogout.disabled = isLoading;
    DOM.btnGoogleLogout.style.opacity = isLoading ? '0.65' : '';
  }

  if (DOM.cloudAuthFeedback) {
    if (authFeedbackMessage) {
      DOM.cloudAuthFeedback.textContent = authFeedbackMessage;
      DOM.cloudAuthFeedback.className = `cloud-auth-feedback feedback-${authFeedbackType}`;
      DOM.cloudAuthFeedback.style.display = 'block';
    } else {
      DOM.cloudAuthFeedback.textContent = '';
      DOM.cloudAuthFeedback.style.display = 'none';
    }
  }

  updateLastUpdatedUI(AppState.lastUpdated);
}

function handleFirebaseUserChange(firebaseUser, { triggerStartupSync = true } = {}) {
  if (firebaseUser && firebaseUser.uid) {
    const cleanUid = normalizeScopeUid(firebaseUser.uid);
    const previousUid = getActiveScopeUid();
    currentAuthUser = {
      uid: cleanUid,
      displayName: firebaseUser.displayName ? String(firebaseUser.displayName).trim() : '',
      email: firebaseUser.email ? String(firebaseUser.email).trim() : '',
      photoURL: firebaseUser.photoURL ? String(firebaseUser.photoURL).trim() : ''
    };
    authStateStatus = 'authenticated';
    authFeedbackMessage = '';
    setCrossTabSessionEnforced(true);
    applySessionScope(cleanUid, { updateCrossTabMarker: true });

    if (triggerStartupSync && (previousUid !== cleanUid || syncHealthState === 'idle')) {
      checkAndSyncCloudOnStartup({ silent: true, showNotification: true });
    }
  } else {
    currentAuthUser = null;
    authStateStatus = 'unauthenticated';
    syncHealthState = 'idle';
    setCrossTabSessionEnforced(true);
    applySessionScope(null, { updateCrossTabMarker: true });
  }
}

export async function initFirebaseAuth() {
  if (isFileProtocolEnvironment()) {
    currentAuthUser = null;
    authStateStatus = 'file_protocol';
    syncHealthState = 'idle';
    authFeedbackType = 'info';
    authFeedbackMessage = 'Modo arquivo local (file:///) detectado: todas as funcionalidades locais estão ativas. Para sincronizar com Google, abra via localhost ou GitHub Pages.';
    if (getActiveScopeUid() !== null) {
      applySessionScope(null, { updateCrossTabMarker: false, forceReload: true });
    } else {
      renderCloudAuthUI();
    }
    return { status: 'file_protocol' };
  }

  if (firebaseAuthInstance) {
    renderCloudAuthUI();
    return { status: authStateStatus, user: getCurrentAuthUser() };
  }

  if (initAuthPromise) {
    return initAuthPromise;
  }

  const persistedMarkerUid = getActiveAuthMarker();
  if (persistedMarkerUid && getActiveScopeUid() === null) {
    wasRestoringPersistedSession = true;
    setStorageTransitionLock(true);
    AppState.categories = [];
    AppState.transactions = [];
    AppState.tags = [];
    AppState.lastUpdated = 0;
    refreshUI();
  }

  authStateStatus = 'loading';
  renderCloudAuthUI();

  initAuthPromise = (async () => {
    try {
      const modules = await firebaseSdkLoader();
      firebaseSdkModules = modules;
      const { appMod, authMod } = modules;

      if (!appMod || !authMod || typeof appMod.initializeApp !== 'function' || typeof authMod.getAuth !== 'function') {
        throw new Error('Módulos de autenticação do Firebase inválidos ou incompletos.');
      }

      if (typeof appMod.getApps === 'function' && appMod.getApps().length > 0 && typeof appMod.getApp === 'function') {
        firebaseAppInstance = appMod.getApp();
      } else {
        firebaseAppInstance = appMod.initializeApp(FIREBASE_CONFIG);
      }

      firebaseAuthInstance = authMod.getAuth(firebaseAppInstance);

      if (typeof authMod.setPersistence === 'function' && authMod.browserLocalPersistence) {
        try {
          await authMod.setPersistence(firebaseAuthInstance, authMod.browserLocalPersistence);
        } catch (persistErr) {
          console.warn('[Firebase Auth] Persistência local indisponível neste navegador:', persistErr);
        }
      }

      await new Promise((resolve) => {
        let resolvedInitial = false;
        const safetyTimer = setTimeout(() => {
          if (!resolvedInitial) {
            resolvedInitial = true;
            resolve();
          }
        }, 6000);

        authUnsubscribe = authMod.onAuthStateChanged(
          firebaseAuthInstance,
          (user) => {
            setStorageTransitionLock(false);
            handleFirebaseUserChange(user, { triggerStartupSync: true });
            if (!resolvedInitial) {
              resolvedInitial = true;
              clearTimeout(safetyTimer);
              resolve();
            }
          },
          (err) => {
            console.warn('[Firebase Auth] Erro no observador de sessão:', err);
            setStorageTransitionLock(false);
            currentAuthUser = null;
            authStateStatus = 'unavailable';
            syncHealthState = 'idle';
            authFeedbackType = 'warning';
            authFeedbackMessage = mapFirebaseAuthError(err);
            applySessionScope(null, { updateCrossTabMarker: false, forceReload: wasRestoringPersistedSession });
            if (!resolvedInitial) {
              resolvedInitial = true;
              clearTimeout(safetyTimer);
              resolve();
            }
          }
        );
      });

      return { status: authStateStatus, user: getCurrentAuthUser() };
    } catch (err) {
      console.warn('[Firebase Auth] Falha ao carregar SDK do Firebase (modo local mantido):', err);
      setStorageTransitionLock(false);
      firebaseAuthInstance = null;
      currentAuthUser = null;
      authStateStatus = 'unavailable';
      syncHealthState = 'idle';
      authFeedbackType = 'warning';
      authFeedbackMessage = 'Serviço de autenticação indisponível no momento (verifique sua conexão com a internet). O aplicativo continua funcionando normalmente no modo local.';

      if (wasRestoringPersistedSession || getActiveScopeUid() !== null) {
        wasRestoringPersistedSession = false;
        applySessionScope(null, { updateCrossTabMarker: false, forceReload: true });
      } else {
        renderCloudAuthUI();
      }
      return { status: 'unavailable', error: err };
    } finally {
      initAuthPromise = null;
    }
  })();

  return initAuthPromise;
}

export async function signInWithGoogle() {
  if (isFileProtocolEnvironment()) {
    authFeedbackType = 'warning';
    authFeedbackMessage = 'O login com Google não é suportado via arquivo local (file:///). Abra via localhost ou GitHub Pages para autenticar.';
    renderCloudAuthUI();
    showToast(authFeedbackMessage, 'error');
    return { status: 'file_protocol' };
  }

  authFeedbackMessage = '';
  renderCloudAuthUI();

  if (!firebaseAuthInstance || !firebaseSdkModules) {
    const initRes = await initFirebaseAuth();
    if (!firebaseAuthInstance || !firebaseSdkModules) {
      showToast(authFeedbackMessage || 'Serviço de autenticação indisponível.', 'error');
      return initRes;
    }
  }

  const { authMod } = firebaseSdkModules;
  const epochBeforePopup = authSessionEpoch;

  if (DOM.btnGoogleLogin) {
    DOM.btnGoogleLogin.disabled = true;
    DOM.btnGoogleLogin.style.opacity = '0.7';
  }
  setCloudStatus('syncing', '🔄 Autenticando...');

  try {
    const provider = new authMod.GoogleAuthProvider();
    if (typeof provider.setCustomParameters === 'function') {
      provider.setCustomParameters({ prompt: 'select_account' });
    }

    const credentialResult = await authMod.signInWithPopup(firebaseAuthInstance, provider);
    const signedUser = credentialResult && credentialResult.user ? credentialResult.user : firebaseAuthInstance.currentUser;

    if (signedUser && signedUser.uid) {
      // Caso o onAuthStateChanged ainda não tenha processado este UID, aplica agora
      if (getActiveScopeUid() !== normalizeScopeUid(signedUser.uid)) {
        handleFirebaseUserChange(signedUser, { triggerStartupSync: true });
      }
      const label = currentAuthUser?.email || currentAuthUser?.displayName || 'Conta Google';
      showToast(`Conectado como ${label}!`, 'success');
      return { status: 'authenticated', user: getCurrentAuthUser(), previousEpoch: epochBeforePopup };
    }

    renderCloudAuthUI();
    return { status: authStateStatus };
  } catch (err) {
    console.warn('[Firebase Auth] Falha no login com Google:', err);
    authFeedbackType = (err && (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request'))
      ? 'info'
      : 'error';
    authFeedbackMessage = mapFirebaseAuthError(err);
    renderCloudAuthUI();
    showToast(authFeedbackMessage, authFeedbackType === 'info' ? 'info' : 'error');
    return { status: 'error', code: err?.code || 'unknown', message: authFeedbackMessage };
  } finally {
    if (DOM.btnGoogleLogin && authStateStatus !== 'authenticated' && !isFileProtocolEnvironment()) {
      DOM.btnGoogleLogin.disabled = false;
      DOM.btnGoogleLogin.style.opacity = '';
    }
  }
}

export async function signOutGoogle(options = {}) {
  const skipFlush = Boolean(options && options.skipFlush === true);
  const customToast = (options && typeof options.customToast === 'string') ? options.customToast : '';
  let hadUnsyncedOfflineChanges = false;

  // Se houver alterações recentes aguardando o debounce de 3s, tenta enviar antes de encerrar a sessão
  if (!skipFlush && authStateStatus === 'authenticated' && currentAuthUser && (debouncedAutoCloudSync.pending() || hasPendingIntentionalEmpty())) {
    debouncedAutoCloudSync.cancel();
    const flushRes = await executeAutoCloudSync();
    if (flushRes && flushRes.status && flushRes.status !== 'synced' && flushRes.status !== 'already_equal' && flushRes.status !== 'aborted_empty_local') {
      hadUnsyncedOfflineChanges = true;
    }
  }

  cancelPendingCloudOperations();
  authFeedbackMessage = '';

  if (DOM.btnGoogleLogout) {
    DOM.btnGoogleLogout.disabled = true;
    DOM.btnGoogleLogout.style.opacity = '0.7';
  }

  try {
    if (firebaseAuthInstance && firebaseSdkModules?.authMod?.signOut) {
      await firebaseSdkModules.authMod.signOut(firebaseAuthInstance);
    }
    currentAuthUser = null;
    syncHealthState = 'idle';
    authStateStatus = firebaseAuthInstance ? 'unauthenticated' : authStateStatus;
    applySessionScope(null, { updateCrossTabMarker: true, forceReload: true });
    if (customToast) {
      showToast(customToast, 'success');
    } else if (hadUnsyncedOfflineChanges) {
      showToast('Sessão encerrada. Alterações pendentes permanecem salvas neste navegador para o seu próximo login.', 'info');
    } else {
      showToast('Sessão encerrada. Você está agora no modo local sem login.', 'info');
    }
    return { status: 'unauthenticated', hadUnsyncedOfflineChanges };
  } catch (err) {
    console.warn('[Firebase Auth] Erro ao encerrar sessão:', err);
    authFeedbackType = 'error';
    authFeedbackMessage = 'Não foi possível encerrar a sessão completamente. Tente novamente.';
    renderCloudAuthUI();
    showToast(authFeedbackMessage, 'error');
    return { status: 'error', error: err };
  } finally {
    if (DOM.btnGoogleLogout) {
      DOM.btnGoogleLogout.disabled = false;
      DOM.btnGoogleLogout.style.opacity = '';
    }
  }
}

// =============================================================================
// COMUNICAÇÃO REST COM O FIREBASE REALTIME DATABASE (/users/{uid}/financas)
// =============================================================================

async function getValidIdToken(expectedUid, forceRefresh = false) {
  const sdkUser = firebaseAuthInstance && firebaseAuthInstance.currentUser;
  if (!sdkUser || normalizeScopeUid(sdkUser.uid) !== expectedUid) {
    const err = new Error('Sessão de autenticação alterada ou encerrada.');
    err.code = 'AUTH_CONTEXT_CHANGED';
    throw err;
  }
  if (typeof sdkUser.getIdToken !== 'function') {
    const err = new Error('Método getIdToken indisponível na sessão atual.');
    err.code = 'TOKEN_UNAVAILABLE';
    throw err;
  }
  return sdkUser.getIdToken(Boolean(forceRefresh));
}

function extractEtagFromResponse(response, bodyIsNull = false) {
  const raw = (response && response.headers && typeof response.headers.get === 'function')
    ? (response.headers.get('ETag') || response.headers.get('etag'))
    : null;
  if (raw && String(raw).trim().length > 0) {
    return String(raw).trim();
  }
  if (bodyIsNull) {
    return 'null_etag';
  }
  return null;
}

function buildRtdbPayload(uploadTs) {
  const categorias = (Array.isArray(AppState.categories) ? AppState.categories : []).map((c) => ({
    id: String(c.id),
    name: String(c.name),
    type: String(c.type)
  }));

  const lancamentos = (Array.isArray(AppState.transactions) ? AppState.transactions : []).map((t) => {
    const item = {
      id: String(t.id),
      categoryName: String(t.categoryName || ''),
      year: Number(t.year),
      monthIndex: Number(t.monthIndex),
      description: String(t.description !== undefined ? t.description : ''),
      installment: String(t.installment !== undefined ? t.installment : '-'),
      value: Number(t.value),
      isPaid: Boolean(t.isPaid),
      tag: String(t.tag !== undefined ? t.tag : '')
    };
    if (t.groupId !== null && t.groupId !== undefined && String(t.groupId).length > 0) {
      item.groupId = String(t.groupId);
    }
    if (t.linkedId !== null && t.linkedId !== undefined && String(t.linkedId).length > 0) {
      item.linkedId = String(t.linkedId);
    }
    if (t.categoryId !== null && t.categoryId !== undefined && String(t.categoryId).length > 0) {
      item.categoryId = String(t.categoryId);
    }
    if (t.categoryType !== null && t.categoryType !== undefined && String(t.categoryType).length > 0) {
      item.categoryType = String(t.categoryType);
    }
    if (typeof t.isRevenue === 'boolean') {
      item.isRevenue = t.isRevenue;
    }
    return item;
  });

  const tags = (Array.isArray(AppState.tags) ? AppState.tags : []).map(tg => String(tg));

  return {
    lastUpdated: Number(uploadTs),
    categorias,
    lancamentos,
    tags
  };
}

function sanitizeFirebaseErrorDetail(rawText) {
  if (!rawText || typeof rawText !== 'string') return '';
  let clean = rawText.trim();
  if (!clean || clean.startsWith('<')) return '';

  // Remove eventuais tokens, parâmetros de autenticação, JWTs ou chaves públicas acidentalmente ecoados
  clean = clean
    .replace(/https?:\/\/[^\s"']*[?&](?:auth|token|access_token|id_token|key)=[^\s"']*/gi, '[URL_REDACTED]')
    .replace(/([?&](?:auth|token|access_token|id_token|key)=)[^&\s"']+/gi, '$1[REDACTED]')
    .replace(/\b(?:auth|token|access_token|id_token)\s*[:=]\s*["']?[^\s"',;]+/gi, 'auth=[REDACTED]')
    .replace(/\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g, '[REDACTED_JWT]')
    .replace(/\bAIza[0-9A-Za-z_-]{20,}\b/g, '[REDACTED_KEY]')
    .replace(/\s+/g, ' ')
    .trim();

  if (clean.length > 220) {
    clean = clean.slice(0, 217) + '...';
  }
  return clean;
}

async function readSafeFirebaseErrorDetail(response) {
  if (!response) return '';
  try {
    let parsed = null;
    if (typeof response.clone === 'function') {
      try {
        parsed = await response.clone().json();
      } catch (e) {
        if (typeof response.text === 'function') {
          const txt = await response.text();
          try {
            parsed = JSON.parse(txt);
          } catch (_) {
            return sanitizeFirebaseErrorDetail(txt);
          }
        }
      }
    } else if (typeof response.json === 'function') {
      parsed = await response.json();
    } else if (typeof response.text === 'function') {
      const txt = await response.text();
      try {
        parsed = JSON.parse(txt);
      } catch (_) {
        return sanitizeFirebaseErrorDetail(txt);
      }
    }

    if (parsed && typeof parsed === 'object' && typeof parsed.error === 'string') {
      return sanitizeFirebaseErrorDetail(parsed.error);
    }
    if (typeof parsed === 'string') {
      return sanitizeFirebaseErrorDetail(parsed);
    }
  } catch (e) {
    // Corpo ausente ou não-JSON; mantém mensagem padrão por código HTTP
  }
  return '';
}

function classifyAndApplySyncError(errOrStatus, { showUserToast = false, prefix = 'Falha na sincronização' } = {}) {
  const httpStatus = typeof errOrStatus === 'number' ? errOrStatus : (errOrStatus && errOrStatus.httpStatus ? errOrStatus.httpStatus : 0);
  const code = errOrStatus && errOrStatus.code ? String(errOrStatus.code) : '';
  const name = errOrStatus && errOrStatus.name ? String(errOrStatus.name) : '';
  const serverDetail = (errOrStatus && typeof errOrStatus === 'object' && errOrStatus.serverDetail)
    ? sanitizeFirebaseErrorDetail(String(errOrStatus.serverDetail))
    : '';

  if (code === 'AUTH_CONTEXT_CHANGED' || name === 'AbortError') {
    return { category: 'aborted', message: '', serverDetail: '' };
  }

  if (httpStatus >= 400 && httpStatus !== 412 && serverDetail) {
    console.warn(`[Firebase RTDB] HTTP ${httpStatus}: ${serverDetail}`);
  }

  let message = '';
  let feedbackKind = 'warning';

  if (httpStatus === 401) {
    syncHealthState = 'error';
    feedbackKind = 'error';
    message = 'Sua sessão de autenticação expirou. Saia e entre novamente com Google para retomar a sincronização. Seus dados locais estão preservados.';
  } else if (httpStatus === 403) {
    syncHealthState = 'error';
    feedbackKind = 'error';
    message = 'Permissão negada pelo Firebase Realtime Database (verifique a autenticação ou a validade dos registros). Seus dados locais foram preservados.';
  } else if (httpStatus === 402 || httpStatus === 429 || httpStatus === 503) {
    syncHealthState = 'quota';
    feedbackKind = 'warning';
    message = 'Sincronização temporariamente indisponível (limite da franquia gratuita do Firebase atingido ou serviço ocupado). O aplicativo segue funcionando localmente.';
  } else if (httpStatus === 412) {
    syncHealthState = 'conflict';
    feedbackKind = 'warning';
    message = 'Conflito detectado: os dados na nuvem foram atualizados em outra aba ou dispositivo. Seus dados locais foram preservados sem sobrescrita.';
  } else if (code === 'TIMEOUT' || code === ' auth/network-request-failed' || code === 'auth/network-request-failed' || httpStatus === 0) {
    syncHealthState = 'offline';
    feedbackKind = 'info';
    message = 'Sem conexão com a nuvem no momento (modo offline ou tempo limite excedido). Suas alterações continuam salvas localmente neste navegador.';
  } else {
    syncHealthState = 'error';
    feedbackKind = 'error';
    const detailPart = serverDetail ? ` Detalhe retornado: "${serverDetail}".` : '';
    message = `Não foi possível comunicar com o banco na nuvem (HTTP ${httpStatus}).${detailPart} Seus dados locais estão seguros.`;
  }

  authFeedbackType = feedbackKind;
  authFeedbackMessage = message;
  renderCloudAuthUI();

  if (showUserToast && message) {
    showToast(`${prefix}: ${message}`, feedbackKind === 'error' ? 'error' : 'info');
  }

  return { category: syncHealthState, message, httpStatus, serverDetail };
}

async function rtdbRestRequest(expectedUid, expectedEpoch, {
  method = 'GET',
  subPath = '',
  body = undefined,
  requestEtag = false,
  ifMatch = null,
  printSilent = false,
  _retried401 = false
} = {}) {
  if (!isOperationContextValid(expectedUid, expectedEpoch)) {
    const err = new Error('Operação cancelada por mudança de conta.');
    err.code = 'AUTH_CONTEXT_CHANGED';
    throw err;
  }

  let idToken;
  try {
    idToken = await getValidIdToken(expectedUid, _retried401);
  } catch (tokenErr) {
    throw tokenErr;
  }

  if (!isOperationContextValid(expectedUid, expectedEpoch)) {
    const err = new Error('Operação cancelada por mudança de conta.');
    err.code = 'AUTH_CONTEXT_CHANGED';
    throw err;
  }

  const baseUrl = String(FIREBASE_CONFIG.databaseURL || '').replace(/\/+$/, '');
  const encodedUid = encodeURIComponent(expectedUid);
  const pathPart = subPath
    ? `/users/${encodedUid}/financas/${subPath}.json`
    : `/users/${encodedUid}/financas.json`;
  const queryParams = [`auth=${encodeURIComponent(idToken)}`];
  // O Firebase RTDB proíbe combinar print=silent com requisições condicionais (if-match / if-none-match)
  if (printSilent && !ifMatch) {
    queryParams.push('print=silent');
  }
  const url = `${baseUrl}${pathPart}?${queryParams.join('&')}`;

  const headers = {};
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (requestEtag && !ifMatch) {
    headers['X-Firebase-ETag'] = 'true';
  }
  if (ifMatch) {
    headers['if-match'] = String(ifMatch);
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  let timedOut = false;
  let timer = null;

  if (controller) {
    activeAbortControllers.add(controller);
    timer = setTimeout(() => {
      timedOut = true;
      try { controller.abort(); } catch (e) {}
    }, RTDB_TIMEOUT_MS);
  }

  try {
    const response = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller ? controller.signal : undefined
    });

    if (!isOperationContextValid(expectedUid, expectedEpoch)) {
      const err = new Error('Operação cancelada por mudança de conta.');
      err.code = 'AUTH_CONTEXT_CHANGED';
      throw err;
    }

    if (response.status === 401 && !_retried401) {
      return rtdbRestRequest(expectedUid, expectedEpoch, {
        method,
        subPath,
        body,
        requestEtag,
        ifMatch,
        printSilent,
        _retried401: true
      });
    }

    return response;
  } catch (fetchErr) {
    if (timedOut) {
      const timeoutErr = new Error('Tempo limite da requisição excedido.');
      timeoutErr.code = 'TIMEOUT';
      throw timeoutErr;
    }
    throw fetchErr;
  } finally {
    if (timer) clearTimeout(timer);
    if (controller) activeAbortControllers.delete(controller);
  }
}

function applyNormalizedRecordToLocalState(normalizedRecord, expectedUid, expectedEpoch) {
  if (!isOperationContextValid(expectedUid, expectedEpoch)) {
    return false;
  }

  AppState.categories = normalizedRecord.categorias;
  AppState.transactions = normalizedRecord.lancamentos;
  AppState.tags = normalizedRecord.tags;

  clearIntentionalEmptyState();
  saveCategories(AppState.categories, true);
  saveTransactions(AppState.transactions, true);
  saveTags(AppState.tags, true);
  touchLastUpdated(normalizedRecord.lastUpdated || Date.now());

  refreshUI();
  return true;
}

/**
 * Comparador semântico de estados locais e remotos.
 */
export function areStatesEqual(localState, remoteRecord) {
  if (!remoteRecord || typeof remoteRecord !== 'object') return false;

  const remoteCats = Array.isArray(remoteRecord.categorias)
    ? remoteRecord.categorias
    : (Array.isArray(remoteRecord.categories) ? remoteRecord.categories : []);
  const remoteTrans = Array.isArray(remoteRecord.lancamentos)
    ? remoteRecord.lancamentos
    : (Array.isArray(remoteRecord.transactions) ? remoteRecord.transactions : []);
  const remoteTags = Array.isArray(remoteRecord.tags)
    ? remoteRecord.tags
    : (Array.isArray(remoteRecord.finance_tags) ? remoteRecord.finance_tags : []);

  const localCats = Array.isArray(localState.categories) ? localState.categories : [];
  const localTrans = Array.isArray(localState.transactions) ? localState.transactions : [];
  const localTags = Array.isArray(localState.tags) ? localState.tags : [];

  if (localCats.length !== remoteCats.length ||
      localTrans.length !== remoteTrans.length ||
      localTags.length !== remoteTags.length) {
    return false;
  }

  const catFingerprint = (list) => list.map(c =>
    `${String(c.id || '')}|${String(c.name || '').trim().toLowerCase()}|${String(c.type || '').trim().toLowerCase()}`
  ).sort().join(';;');
  if (catFingerprint(localCats) !== catFingerprint(remoteCats)) return false;

  const tagFingerprint = (list) => list.map(t => String(t || '').trim().toLowerCase()).sort().join(';;');
  if (tagFingerprint(localTags) !== tagFingerprint(remoteTags)) return false;

  const transFingerprint = (list) => list.map(t =>
    `${String(t.id || '')}|${Number(t.value || 0)}|${Number(t.monthIndex || 0)}|${Number(t.year || 0)}|${String(t.description || '').trim()}|${String(t.installment || '').trim()}|${Boolean(t.isPaid)}|${String(t.tag || '').trim()}|${String(t.groupId || '')}|${String(t.linkedId || '')}|${String(t.categoryId || '')}|${String(t.categoryName || '').trim().toLowerCase()}|${String(t.categoryType || '').trim().toLowerCase()}|${Boolean(t.isRevenue)}`
  ).sort().join(';;');

  return transFingerprint(localTrans) === transFingerprint(remoteTrans);
}

async function finalizeIntentionalEmptySync(opUid, opEpoch, confirmedTs) {
  if (!isOperationContextValid(opUid, opEpoch)) return false;
  if (!isLocalStateEmpty()) return false;

  const intent = loadEmptyIntent();
  if (!intent || intent.intentional !== true) return false;

  const shouldLogout = intent.source === 'danger_zone' && intent.logoutAfterSync === true;
  markIntentionalEmptySynced(confirmedTs);

  if (shouldLogout) {
    const logoutRes = await signOutGoogle({
      skipFlush: true,
      customToast: 'Todos os dados da conta foram apagados na nuvem e a sessão foi encerrada. Você retornou ao modo local.'
    });
    return Boolean(logoutRes && logoutRes.status === 'unauthenticated');
  }
  return false;
}

export function resetStartupSyncLock() {
  isCheckingStartupCloud = false;
}

/**
 * Verificação inteligente na inicialização, no login e ao retornar o foco à aba.
 * Consulta primeiro /lastUpdated.json (~15 bytes) para economizar franquia gratuita.
 */
export async function checkAndSyncCloudOnStartup({ silent = true, showNotification = true, force = false } = {}) {
  if (authStateStatus !== 'authenticated' || !currentAuthUser) {
    updateHeaderAndBadgeStatus();
    return { status: 'disconnected' };
  }

  const opUid = getActiveScopeUid();
  const opEpoch = authSessionEpoch;
  if (!opUid || opUid !== currentAuthUser.uid) {
    return { status: 'disconnected' };
  }

  if (force) {
    isCheckingStartupCloud = false;
  }
  if (isCheckingStartupCloud) {
    return { status: 'busy' };
  }
  isCheckingStartupCloud = true;

  const localTsAtStart = Number(AppState.lastUpdated) || 0;
  const localWasEmptyAtStart = isLocalStateEmpty();

  syncHealthState = 'syncing';
  updateHeaderAndBadgeStatus();

  try {
    // 1. Consulta leve apenas do timestamp remoto (/lastUpdated.json)
    const tsRes = await rtdbRestRequest(opUid, opEpoch, {
      method: 'GET',
      subPath: 'lastUpdated'
    });

    if (!tsRes.ok) {
      const serverDetail = await readSafeFirebaseErrorDetail(tsRes);
      if (!isOperationContextValid(opUid, opEpoch)) {
        return { status: 'aborted_context_change' };
      }
      const errInfo = classifyAndApplySyncError({ httpStatus: tsRes.status, serverDetail }, { showUserToast: !silent });
      return { status: 'error', code: tsRes.status, category: errInfo.category, detail: errInfo.serverDetail };
    }

    const rawRemoteTs = await tsRes.json();
    if (!isOperationContextValid(opUid, opEpoch)) {
      return { status: 'aborted_context_change' };
    }

    // Caso 1A: Banco remoto completamente vazio para esta conta (primeiro uso na nuvem)
    if (rawRemoteTs === null || rawRemoteTs === undefined) {
      cachedRemote = { uid: opUid, etag: 'null_etag', lastUpdated: 0 };
      authFeedbackMessage = '';
      if (isLocalStateEmpty()) {
        if (hasPendingIntentionalEmpty()) {
          const loggedOut = await finalizeIntentionalEmptySync(opUid, opEpoch, Number(AppState.lastUpdated) || Date.now());
          if (loggedOut) {
            return { status: 'empty_synced', loggedOut: true };
          }
        }
        syncHealthState = 'synced';
        renderCloudAuthUI();
        return { status: 'empty_synced' };
      }
      // Conta possui dados locais ainda não enviados e banco remoto vazio -> dispara envio inicial
      syncHealthState = 'syncing';
      renderCloudAuthUI();
      triggerCloudSync();
      return { status: 'sync_to_cloud_triggered' };
    }

    const remoteTsNum = Number(rawRemoteTs) || 0;
    const currentLocalTs = Number(AppState.lastUpdated) || 0;

    // Caso 1B: Timestamps idênticos e perfil local já populado -> evita download do JSON completo!
    if (!isLocalStateEmpty() && currentLocalTs > 0 && remoteTsNum === currentLocalTs) {
      if (cachedRemote.uid === opUid) {
        cachedRemote.lastUpdated = remoteTsNum;
      }
      authFeedbackMessage = '';
      syncHealthState = 'synced';
      renderCloudAuthUI();
      return { status: 'up_to_date', optimized: true };
    }

    // 2. Divergência detectada ou perfil local vazio com nuvem populada -> baixa JSON completo com ETag
    const fullRes = await rtdbRestRequest(opUid, opEpoch, {
      method: 'GET',
      subPath: '',
      requestEtag: true
    });

    if (!fullRes.ok) {
      const serverDetail = await readSafeFirebaseErrorDetail(fullRes);
      if (!isOperationContextValid(opUid, opEpoch)) {
        return { status: 'aborted_context_change' };
      }
      const errInfo = classifyAndApplySyncError({ httpStatus: fullRes.status, serverDetail }, { showUserToast: !silent });
      return { status: 'error', code: fullRes.status, category: errInfo.category, detail: errInfo.serverDetail };
    }

    const rawRecord = await fullRes.json();
    if (!isOperationContextValid(opUid, opEpoch)) {
      return { status: 'aborted_context_change' };
    }

    const normalized = normalizeCloudRecord(rawRecord);
    const fetchedEtag = extractEtagFromResponse(fullRes, normalized.isEmptyNode);
    cachedRemote = {
      uid: opUid,
      etag: fetchedEtag,
      lastUpdated: normalized.lastUpdated
    };

    // Se o usuário editou localmente enquanto o download estava em andamento, não atropela a edição local
    const latestLocalTs = Number(AppState.lastUpdated) || 0;
    if (!localWasEmptyAtStart && latestLocalTs > localTsAtStart && latestLocalTs > normalized.lastUpdated) {
      syncHealthState = 'syncing';
      renderCloudAuthUI();
      triggerCloudSync();
      return { status: 'sync_to_cloud_triggered' };
    }

    if (areStatesEqual(AppState, normalized)) {
      if (normalized.lastUpdated > latestLocalTs) {
        touchLastUpdated(normalized.lastUpdated);
      }
      if (isLocalStateEmpty() && hasPendingIntentionalEmpty()) {
        const loggedOut = await finalizeIntentionalEmptySync(opUid, opEpoch, normalized.lastUpdated || latestLocalTs || Date.now());
        if (loggedOut) {
          return { status: 'up_to_date', loggedOut: true };
        }
      }
      authFeedbackMessage = '';
      syncHealthState = 'synced';
      renderCloudAuthUI();
      return { status: 'up_to_date' };
    }

    const localEmptyNow = isLocalStateEmpty();
    const pendingIntentionalEmpty = localEmptyNow && hasPendingIntentionalEmpty();
    const remoteHasData = !normalized.isEmptyNode && (
      normalized.categorias.length > 0 || normalized.lancamentos.length > 0 || normalized.tags.length > 0
    );

    // Se houve exclusão integral intencional pendente (ex.: realizada offline e seguida de reload)
    // e a exclusão é mais recente que o estado remoto, envia a exclusão para a nuvem em vez de ressuscitar os dados!
    if (pendingIntentionalEmpty && latestLocalTs > normalized.lastUpdated) {
      syncHealthState = 'syncing';
      renderCloudAuthUI();
      triggerCloudSync();
      return { status: 'sync_to_cloud_triggered', intentionalEmptyPending: true };
    }

    if (normalized.lastUpdated > latestLocalTs || (localEmptyNow && !pendingIntentionalEmpty && remoteHasData)) {
      if (!localEmptyNow || pendingIntentionalEmpty) {
        const cloudDateStr = formatTimestamp(normalized.lastUpdated);
        const promptText = pendingIntentionalEmpty
          ? `Existe uma versão mais recente na nuvem (atualizada em ${cloudDateStr}), posterior à exclusão realizada offline neste navegador.\n\nDeseja carregar a versão mais recente da nuvem agora?\n\n[OK] = Carregar da nuvem\n[Cancelar] = Manter exclusão local pendente`
          : `Existe uma versão mais recente na nuvem (atualizada em ${cloudDateStr}).\n\nDeseja carregar a versão da nuvem agora?\n\n[OK] = Carregar da nuvem\n[Cancelar] = Manter dados deste aparelho`;
        const confirmRestore = (typeof window !== 'undefined' && typeof window.confirm === 'function')
          ? window.confirm(promptText)
          : true;

        if (!isOperationContextValid(opUid, opEpoch)) {
          return { status: 'aborted_context_change' };
        }

        if (!confirmRestore) {
          syncHealthState = 'conflict';
          authFeedbackType = 'warning';
          authFeedbackMessage = 'Você optou por manter os dados locais enquanto a nuvem possui uma versão mais recente. Use "Enviar para a Nuvem" ou "Restaurar da Nuvem" quando desejar alinhar.';
          renderCloudAuthUI();
          return { status: 'user_kept_local' };
        }
      }

      applyNormalizedRecordToLocalState(normalized, opUid, opEpoch);
      authFeedbackMessage = '';
      syncHealthState = 'synced';
      renderCloudAuthUI();

      if (showNotification) {
        showToast('☁️ Dados sincronizados com a versão mais recente da sua conta!', 'success');
      }
      return { status: 'updated_from_cloud', cloudLastUpdated: normalized.lastUpdated };
    }

    if (latestLocalTs > normalized.lastUpdated && (!localEmptyNow || pendingIntentionalEmpty)) {
      syncHealthState = 'syncing';
      renderCloudAuthUI();
      triggerCloudSync();
      return { status: 'sync_to_cloud_triggered' };
    }

    if ((!localEmptyNow || pendingIntentionalEmpty) && remoteHasData) {
      const confirmAlign = (typeof window !== 'undefined' && typeof window.confirm === 'function')
        ? window.confirm(
            'Detectamos dados diferentes na nuvem com o mesmo horário de modificação.\n\nDeseja carregar a versão da nuvem?\n\n[OK] = Carregar da nuvem\n[Cancelar] = Manter dados deste aparelho'
          )
        : true;

      if (!isOperationContextValid(opUid, opEpoch)) {
        return { status: 'aborted_context_change' };
      }

      if (!confirmAlign) {
        syncHealthState = 'conflict';
        authFeedbackType = 'warning';
        authFeedbackMessage = 'Divergência mantida localmente. Use os botões de sincronização manual para decidir qual versão prevalecerá.';
        renderCloudAuthUI();
        return { status: 'user_kept_local' };
      }

      applyNormalizedRecordToLocalState(normalized, opUid, opEpoch);
    }

    authFeedbackMessage = '';
    syncHealthState = 'synced';
    renderCloudAuthUI();
    return { status: 'aligned_with_cloud' };
  } catch (err) {
    const info = classifyAndApplySyncError(err, { showUserToast: false });
    if (info.category === 'aborted') {
      return { status: 'aborted' };
    }
    return { status: info.category === 'offline' ? 'offline' : 'error', error: err };
  } finally {
    isCheckingStartupCloud = false;
  }
}

async function performCloudUpload({ mode = 'auto' } = {}) {
  const isManual = mode === 'manual';

  if (authStateStatus !== 'authenticated' || !currentAuthUser) {
    if (isManual) {
      showToast('Entre com sua conta Google para enviar dados para a nuvem.', 'info');
    }
    return { status: 'unauthenticated' };
  }

  const opUid = getActiveScopeUid();
  const opEpoch = authSessionEpoch;
  if (!opUid || opUid !== currentAuthUser.uid) {
    return { status: 'unauthenticated' };
  }

  const localEmpty = isLocalStateEmpty();
  const intentionalEmptyPending = localEmpty && hasPendingIntentionalEmpty();

  // Proteção crítica: auto-sync NUNCA sobrescreve a nuvem quando o perfil local está vazio sem marcador explícito de exclusão intencional
  if (!isManual && localEmpty && !intentionalEmptyPending) {
    return { status: 'aborted_empty_local' };
  }

  // Valida compatibilidade estrita com as regras publicadas sem truncar nem descartar registros
  const validation = validateStateAgainstCloudRules({
    categories: AppState.categories,
    transactions: AppState.transactions,
    tags: AppState.tags
  });

  if (!validation.valid) {
    syncHealthState = 'error';
    authFeedbackType = 'error';
    authFeedbackMessage = `Sincronização bloqueada para preservar seus dados: ${validation.reason}`;
    renderCloudAuthUI();
    if (isManual) {
      showToast(authFeedbackMessage, 'error');
    }
    return { status: 'validation_failed', reason: validation.reason };
  }

  syncHealthState = 'syncing';
  renderCloudAuthUI();

  try {
    const localLastUpdated = Number(AppState.lastUpdated) || 0;
    let etagToUse = null;
    let verifiedViaLightweightCheck = false;

    // Em auto-sync com ETag já conhecido na sessão, faz check leve em /lastUpdated.json antes de baixar tudo
    if (!isManual && !localEmpty && cachedRemote.uid === opUid && cachedRemote.etag) {
      const tsRes = await rtdbRestRequest(opUid, opEpoch, {
        method: 'GET',
        subPath: 'lastUpdated'
      });

      if (tsRes.ok) {
        const rawRemoteTs = await tsRes.json();
        if (!isOperationContextValid(opUid, opEpoch)) {
          return { status: 'aborted_context_change' };
        }

        if ((rawRemoteTs === null || rawRemoteTs === undefined) && cachedRemote.etag === 'null_etag') {
          etagToUse = 'null_etag';
          verifiedViaLightweightCheck = true;
        } else if (typeof rawRemoteTs === 'number' && rawRemoteTs === cachedRemote.lastUpdated && rawRemoteTs <= localLastUpdated) {
          etagToUse = cachedRemote.etag;
          verifiedViaLightweightCheck = true;
        }
      }
    }

    // Caso não tenha ETag válido em cache (ou seja envio manual / divergência detectada), lê o nó completo com ETag
    if (!verifiedViaLightweightCheck) {
      const checkRes = await rtdbRestRequest(opUid, opEpoch, {
        method: 'GET',
        subPath: '',
        requestEtag: true
      });

      if (!checkRes.ok) {
        const serverDetail = await readSafeFirebaseErrorDetail(checkRes);
        if (!isOperationContextValid(opUid, opEpoch)) {
          return { status: 'aborted_context_change' };
        }
        const errInfo = classifyAndApplySyncError({ httpStatus: checkRes.status, serverDetail }, {
          showUserToast: isManual,
          prefix: 'Falha ao verificar nuvem antes do envio'
        });
        return { status: 'error', code: checkRes.status, category: errInfo.category, detail: errInfo.serverDetail };
      }

      const rawRemote = await checkRes.json();
      if (!isOperationContextValid(opUid, opEpoch)) {
        return { status: 'aborted_context_change' };
      }

      const remoteNorm = normalizeCloudRecord(rawRemote);
      etagToUse = extractEtagFromResponse(checkRes, remoteNorm.isEmptyNode);
      cachedRemote = {
        uid: opUid,
        etag: etagToUse,
        lastUpdated: remoteNorm.lastUpdated
      };

      const remoteHasData = !remoteNorm.isEmptyNode && (
        remoteNorm.categorias.length > 0 || remoteNorm.lancamentos.length > 0 || remoteNorm.tags.length > 0
      );

      if (isLocalStateEmpty() && remoteHasData && !hasPendingIntentionalEmpty()) {
        syncHealthState = 'conflict';
        authFeedbackType = 'warning';
        authFeedbackMessage = 'Envio bloqueado por segurança: seu perfil local está vazio, mas sua conta possui dados salvos na nuvem. Use "Restaurar da Nuvem" para baixá-los.';
        renderCloudAuthUI();
        if (isManual) {
          showToast(authFeedbackMessage, 'error');
        }
        return { status: 'blocked_empty_local' };
      }

      if (isLocalStateEmpty() && !remoteHasData && isManual) {
        if (hasPendingIntentionalEmpty()) {
          const loggedOut = await finalizeIntentionalEmptySync(opUid, opEpoch, remoteNorm.lastUpdated || localLastUpdated || Date.now());
          if (loggedOut) {
            return { status: 'nothing_to_upload', loggedOut: true };
          }
        }
        syncHealthState = 'synced';
        authFeedbackMessage = '';
        renderCloudAuthUI();
        showToast('Não há dados locais nem remotos para enviar no momento.', 'info');
        return { status: 'nothing_to_upload' };
      }

      if (areStatesEqual(AppState, remoteNorm)) {
        if (remoteNorm.lastUpdated > localLastUpdated) {
          touchLastUpdated(remoteNorm.lastUpdated);
        }
        if (isLocalStateEmpty() && hasPendingIntentionalEmpty()) {
          const loggedOut = await finalizeIntentionalEmptySync(opUid, opEpoch, remoteNorm.lastUpdated || localLastUpdated || Date.now());
          if (loggedOut) {
            return { status: 'already_equal', loggedOut: true };
          }
        }
        authFeedbackMessage = '';
        syncHealthState = 'synced';
        renderCloudAuthUI();
        if (isManual) {
          showToast('Seus dados na nuvem já estão idênticos aos dados deste navegador!', 'info');
        }
        return { status: 'already_equal' };
      }

      if (remoteNorm.lastUpdated > localLastUpdated) {
        if (!isManual) {
          syncHealthState = 'conflict';
          authFeedbackType = 'warning';
          authFeedbackMessage = 'Auto-save pausado por segurança: a nuvem possui alterações mais recentes feitas em outra sessão. Use "Restaurar da Nuvem" ou "Enviar para a Nuvem" em Configurações.';
          renderCloudAuthUI();
          return { status: 'conflict_remote_newer' };
        }

        const cloudDateStr = formatTimestamp(remoteNorm.lastUpdated);
        const forceUpload = (typeof window !== 'undefined' && typeof window.confirm === 'function')
          ? window.confirm(
              `Atenção: Os dados na nuvem são mais recentes (${cloudDateStr}) que os dados deste navegador.\n\nSe continuar, você sobrescreverá a versão mais recente da nuvem. Deseja forçar o envio?`
            )
          : true;

        if (!isOperationContextValid(opUid, opEpoch)) {
          return { status: 'aborted_context_change' };
        }

        if (!forceUpload) {
          syncHealthState = 'conflict';
          renderCloudAuthUI();
          return { status: 'cancelled_by_user' };
        }
      }
    }

    if (!isOperationContextValid(opUid, opEpoch) || (!isManual && isLocalStateEmpty() && !hasPendingIntentionalEmpty())) {
      return { status: 'aborted_context_change' };
    }

    const uploadTs = Math.max(Date.now(), (Number(AppState.lastUpdated) || 0) + 1);
    const payload = buildRtdbPayload(uploadTs);

    let putRes = await rtdbRestRequest(opUid, opEpoch, {
      method: 'PUT',
      subPath: '',
      body: payload,
      ifMatch: etagToUse
    });

    // Tratamento explícito de conflito concorrente HTTP 412 (Precondition Failed via If-Match)
    if (putRes.status === 412) {
      let conflictLastUpdated = null;
      if (typeof putRes.json === 'function') {
        try {
          const conflictBody = await putRes.json();
          if (conflictBody && typeof conflictBody === 'object' && Number(conflictBody.lastUpdated) > 0) {
            conflictLastUpdated = Number(conflictBody.lastUpdated);
          }
        } catch (e) {}
      }
      const conflictEtag = extractEtagFromResponse(putRes, false);
      if (conflictEtag) {
        cachedRemote = { uid: opUid, etag: conflictEtag, lastUpdated: conflictLastUpdated };
      } else {
        resetCachedRemote();
      }

      if (!isManual) {
        classifyAndApplySyncError(412, { showUserToast: true, prefix: 'Conflito de sincronização' });
        return { status: 'conflict_412' };
      }

      const confirmForceOn412 = (typeof window !== 'undefined' && typeof window.confirm === 'function')
        ? window.confirm(
            'Conflito de sincronização (HTTP 412): outra alteração foi salva na nuvem no mesmo instante.\n\nDeseja forçar o envio dos seus dados locais atuais sobre a versão remota?\n\n[OK] = Sobrescrever nuvem com meus dados locais\n[Cancelar] = Cancelar envio e preservar a nuvem'
          )
        : false;

      if (!isOperationContextValid(opUid, opEpoch)) {
        return { status: 'aborted_context_change' };
      }

      if (!confirmForceOn412) {
        classifyAndApplySyncError(412, { showUserToast: false });
        return { status: 'conflict_412_cancelled' };
      }

      // Reobtém o ETag atual do servidor para gravar de forma atômica após confirmação explícita
      const refreshEtagRes = await rtdbRestRequest(opUid, opEpoch, {
        method: 'GET',
        subPath: '',
        requestEtag: true
      });

      if (!refreshEtagRes.ok) {
        const serverDetail = await readSafeFirebaseErrorDetail(refreshEtagRes);
        if (!isOperationContextValid(opUid, opEpoch)) {
          return { status: 'aborted_context_change' };
        }
        const errInfo = classifyAndApplySyncError({ httpStatus: refreshEtagRes.status, serverDetail }, { showUserToast: true });
        return { status: 'error', code: refreshEtagRes.status, category: errInfo.category, detail: errInfo.serverDetail };
      }

      const refreshedRaw = await refreshEtagRes.json();
      const refreshedEtag = extractEtagFromResponse(refreshEtagRes, refreshedRaw === null);

      putRes = await rtdbRestRequest(opUid, opEpoch, {
        method: 'PUT',
        subPath: '',
        body: payload,
        ifMatch: refreshedEtag
      });

      if (putRes.status === 412) {
        classifyAndApplySyncError(412, { showUserToast: true, prefix: 'Conflito persistente' });
        return { status: 'conflict_412' };
      }
    }

    if (!putRes.ok) {
      const serverDetail = await readSafeFirebaseErrorDetail(putRes);
      if (!isOperationContextValid(opUid, opEpoch)) {
        return { status: 'aborted_context_change' };
      }
      const errInfo = classifyAndApplySyncError({ httpStatus: putRes.status, serverDetail }, {
        showUserToast: isManual,
        prefix: 'Falha ao gravar na nuvem'
      });
      return { status: 'error', code: putRes.status, category: errInfo.category, detail: errInfo.serverDetail };
    }

    // Resposta de sucesso do PUT condicional (HTTP 200 com o objeto JSON salvo pelo Firebase)
    let savedBody = undefined;
    if (putRes.status !== 204 && typeof putRes.json === 'function') {
      try {
        savedBody = await putRes.json();
      } catch (parseErr) {
        if (!isOperationContextValid(opUid, opEpoch)) {
          return { status: 'aborted_context_change' };
        }
        const errInfo = classifyAndApplySyncError({
          httpStatus: putRes.status || 200,
          serverDetail: 'Resposta JSON inválida ao confirmar gravação'
        }, {
          showUserToast: isManual,
          prefix: 'Falha ao confirmar gravação na nuvem'
        });
        return { status: 'error', code: putRes.status || 200, category: errInfo.category, detail: errInfo.serverDetail };
      }
    }

    if (!isOperationContextValid(opUid, opEpoch)) {
      return { status: 'aborted_context_change' };
    }

    const confirmedUploadTs = (savedBody && typeof savedBody === 'object' && Number(savedBody.lastUpdated) > 0)
      ? Number(savedBody.lastUpdated)
      : uploadTs;

    const newEtag = extractEtagFromResponse(putRes, savedBody === null);
    cachedRemote = {
      uid: opUid,
      etag: newEtag,
      lastUpdated: confirmedUploadTs
    };

    touchLastUpdated(confirmedUploadTs);
    if (isLocalStateEmpty() && hasPendingIntentionalEmpty()) {
      const loggedOut = await finalizeIntentionalEmptySync(opUid, opEpoch, confirmedUploadTs);
      if (loggedOut) {
        return { status: 'synced', lastUpdated: confirmedUploadTs, loggedOut: true };
      }
    }
    authFeedbackMessage = '';
    syncHealthState = 'synced';
    renderCloudAuthUI();

    if (isManual) {
      showToast('Backup sincronizado na nuvem com sucesso!', 'success');
    }
    return { status: 'synced', lastUpdated: confirmedUploadTs };
  } catch (err) {
    const info = classifyAndApplySyncError(err, {
      showUserToast: isManual,
      prefix: 'Falha ao enviar para a nuvem'
    });
    if (info.category === 'aborted') {
      return { status: 'aborted' };
    }
    return { status: info.category === 'offline' ? 'offline' : 'error', error: err };
  }
}

export async function syncToCloud() {
  return performCloudUpload({ mode: 'manual' });
}

export async function executeAutoCloudSync() {
  return performCloudUpload({ mode: 'auto' });
}

export const debouncedAutoCloudSync = debounce(executeAutoCloudSync, 3000);

export function triggerCloudSync() {
  if (authStateStatus !== 'authenticated' || !currentAuthUser) {
    return;
  }
  if (isLocalStateEmpty() && !hasPendingIntentionalEmpty()) {
    return;
  }
  syncHealthState = 'syncing';
  updateHeaderAndBadgeStatus();
  debouncedAutoCloudSync();
}

export async function syncFromCloud() {
  if (authStateStatus !== 'authenticated' || !currentAuthUser) {
    showToast('Entre com sua conta Google para restaurar seus dados da nuvem.', 'info');
    return { status: 'unauthenticated' };
  }

  const opUid = getActiveScopeUid();
  const opEpoch = authSessionEpoch;
  if (!opUid || opUid !== currentAuthUser.uid) {
    return { status: 'unauthenticated' };
  }

  syncHealthState = 'syncing';
  renderCloudAuthUI();

  try {
    const response = await rtdbRestRequest(opUid, opEpoch, {
      method: 'GET',
      subPath: '',
      requestEtag: true
    });

    if (!response.ok) {
      const serverDetail = await readSafeFirebaseErrorDetail(response);
      if (!isOperationContextValid(opUid, opEpoch)) {
        return { status: 'aborted_context_change' };
      }
      const errInfo = classifyAndApplySyncError({ httpStatus: response.status, serverDetail }, {
        showUserToast: true,
        prefix: 'Falha ao restaurar da nuvem'
      });
      return { status: 'error', code: response.status, category: errInfo.category, detail: errInfo.serverDetail };
    }

    const rawData = await response.json();
    if (!isOperationContextValid(opUid, opEpoch)) {
      return { status: 'aborted_context_change' };
    }

    const record = normalizeCloudRecord(rawData);
    const fetchedEtag = extractEtagFromResponse(response, record.isEmptyNode);
    cachedRemote = {
      uid: opUid,
      etag: fetchedEtag,
      lastUpdated: record.lastUpdated
    };

    if (record.isEmptyNode) {
      authFeedbackMessage = '';
      syncHealthState = 'synced';
      renderCloudAuthUI();
      showToast('Sua conta ainda não possui dados salvos na nuvem.', 'info');
      return { status: 'remote_empty' };
    }

    const localLastUpdated = Number(AppState.lastUpdated) || 0;
    if ((!isLocalStateEmpty() || hasPendingIntentionalEmpty()) && localLastUpdated > record.lastUpdated && !areStatesEqual(AppState, record)) {
      const forceDownload = (typeof window !== 'undefined' && typeof window.confirm === 'function')
        ? window.confirm(
            'Atenção: Você possui alterações locais mais recentes que ainda não foram enviadas para a nuvem.\n\nRestaurar agora substituirá suas alterações locais não salvas. Deseja continuar?'
          )
        : true;

      if (!isOperationContextValid(opUid, opEpoch)) {
        return { status: 'aborted_context_change' };
      }

      if (!forceDownload) {
        syncHealthState = 'conflict';
        renderCloudAuthUI();
        return { status: 'cancelled_by_user' };
      }
    }

    applyNormalizedRecordToLocalState(record, opUid, opEpoch);
    authFeedbackMessage = '';
    syncHealthState = 'synced';
    renderCloudAuthUI();

    showToast(
      `Dados restaurados da nuvem! ${AppState.categories.length} categorias e ${AppState.transactions.length} lançamentos carregados.`,
      'success'
    );
    return { status: 'restored', lastUpdated: record.lastUpdated };
  } catch (err) {
    const info = classifyAndApplySyncError(err, {
      showUserToast: true,
      prefix: 'Falha ao restaurar da nuvem'
    });
    if (info.category === 'aborted') {
      return { status: 'aborted' };
    }
    return { status: info.category === 'offline' ? 'offline' : 'error', error: err };
  }
}

/**
 * Sincroniza mudanças de sessão ou dados locais realizadas em outras abas do mesmo navegador.
 */
export function handleCrossTabStorageEvent(event) {
  if (!event || !event.key) return;

  if (event.key === STORAGE_KEYS.ACTIVE_AUTH_UID) {
    const externalUid = normalizeScopeUid(event.newValue);
    const localActiveUid = getActiveScopeUid();

    if (externalUid === localActiveUid) return;

    cancelPendingCloudOperations();

    if (externalUid === null) {
      currentAuthUser = null;
      syncHealthState = 'idle';
      if (authStateStatus === 'authenticated') {
        authStateStatus = 'unauthenticated';
      }
      applySessionScope(null, { updateCrossTabMarker: false, forceReload: true });
      return;
    }

    const sdkCurrentUser = firebaseAuthInstance && firebaseAuthInstance.currentUser;
    if (sdkCurrentUser && normalizeScopeUid(sdkCurrentUser.uid) === externalUid) {
      handleFirebaseUserChange(sdkCurrentUser, { triggerStartupSync: false });
    } else {
      currentAuthUser = {
        uid: externalUid,
        displayName: currentAuthUser && currentAuthUser.uid === externalUid ? currentAuthUser.displayName : 'Conta Google Conectada',
        email: currentAuthUser && currentAuthUser.uid === externalUid ? currentAuthUser.email : '',
        photoURL: ''
      };
      authStateStatus = 'authenticated';
      applySessionScope(externalUid, { updateCrossTabMarker: false, forceReload: true });
    }
    return;
  }

  const activeKeys = [
    getScopedStorageKey('CATEGORIES'),
    getScopedStorageKey('TRANSACTIONS'),
    getScopedStorageKey('TAGS'),
    getScopedStorageKey('LAST_UPDATED'),
    getScopedStorageKey('EMPTY_INTENT')
  ];

  if (activeKeys.includes(event.key)) {
    AppState.categories = loadCategories();
    AppState.transactions = loadTransactions();
    AppState.tags = loadTags();
    AppState.lastUpdated = loadLastUpdated();
    updateLastUpdatedUI(AppState.lastUpdated);
    refreshUI();
  }
}

export function loadCloudCredentials() {
  renderCloudAuthUI();
}

export function saveCloudCredentials() {
  renderCloudAuthUI();
}

export function setupCloudFocusListener() {
  if (typeof window === 'undefined') return;

  if (!crossTabListenerAttached) {
    window.addEventListener('storage', handleCrossTabStorageEvent);
    crossTabListenerAttached = true;
  }

  if (!focusListenersAttached && typeof document !== 'undefined') {
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        if (authStateStatus === 'authenticated' && currentAuthUser) {
          const now = Date.now();
          if (now - lastFocusCheckTs >= FOCUS_CHECK_THROTTLE_MS) {
            lastFocusCheckTs = now;
            checkAndSyncCloudOnStartup({ silent: true, showNotification: true });
          }
        }
      } else if (document.visibilityState === 'hidden') {
        if (authStateStatus === 'authenticated' && currentAuthUser && typeof debouncedAutoCloudSync?.flush === 'function') {
          debouncedAutoCloudSync.flush();
        }
      }
    };

    const handlePageHide = () => {
      if (authStateStatus === 'authenticated' && currentAuthUser && typeof debouncedAutoCloudSync?.flush === 'function') {
        debouncedAutoCloudSync.flush();
      }
    };

    const handleOnline = () => {
      if (authStateStatus === 'authenticated' && currentAuthUser) {
        if (hasPendingIntentionalEmpty() || debouncedAutoCloudSync.pending()) {
          debouncedAutoCloudSync.cancel();
          executeAutoCloudSync();
        } else {
          checkAndSyncCloudOnStartup({ silent: true, showNotification: true });
        }
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('online', handleOnline);
    focusListenersAttached = true;
  }
}

export function resetFirebaseAuthForTests() {
  if (typeof authUnsubscribe === 'function') {
    try { authUnsubscribe(); } catch (e) {}
  }
  authUnsubscribe = null;
  firebaseSdkModules = null;
  firebaseAppInstance = null;
  firebaseAuthInstance = null;
  initAuthPromise = null;
  currentAuthUser = null;
  authStateStatus = 'idle';
  syncHealthState = 'idle';
  authFeedbackMessage = '';
  authFeedbackType = 'info';
  wasRestoringPersistedSession = false;
  protocolOverrideForTests = null;
  firebaseSdkLoader = defaultFirebaseSdkLoader;
  lastFocusCheckTs = 0;
  setCrossTabSessionEnforced(false);
  setStorageTransitionLock(false);
  setStorageScope(null);
  cancelPendingCloudOperations();
}

setScopeMismatchHook((markerUid) => {
  handleCrossTabStorageEvent({
    key: STORAGE_KEYS.ACTIVE_AUTH_UID,
    newValue: markerUid || ''
  });
});

setCloudSyncHook(triggerCloudSync);
