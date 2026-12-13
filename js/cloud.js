/**
 * =============================================================================
 * SISTEMA FINANCEIRO - AUTENTICAÇÃO FIREBASE & ISOLAMENTO DE SESSÃO (ETAPA 1)
 * - Firebase Authentication (Google) via SDK oficial CDN v13.5.0
 * - Isolamento rigoroso por UID vs Modo Local (sem login)
 * - Sincronização remota (Realtime Database) ainda não ativada nesta etapa
 * - Integração legada com JSONBin desativada para evitar interferências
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
  updateLastUpdatedUI,
  setCloudSyncHook,
  getActiveScopeUid,
  setStorageScope,
  getScopedStorageKey,
  normalizeScopeUid,
  setStorageTransitionLock,
  setCrossTabSessionEnforced,
  setScopeMismatchHook
} from './storage.js';

const FIREBASE_APP_CDN_URL = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`;
const FIREBASE_AUTH_CDN_URL = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth.js`;

const STAGE1_SYNC_NOTICE = 'Etapa 1: A sincronização com o Firebase Realtime Database ainda não está disponível. Seus dados estão salvos com segurança neste navegador.';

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
let authFeedbackMessage = '';
let authFeedbackType = 'info'; // 'info' | 'warning' | 'error'
let authSessionEpoch = 0;
let wasRestoringPersistedSession = false;
let crossTabListenerAttached = false;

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
    user: getCurrentAuthUser(),
    activeScopeUid: getActiveScopeUid(),
    epoch: authSessionEpoch,
    feedbackMessage: authFeedbackMessage,
    feedbackType: authFeedbackType,
    syncEnabled: false
  };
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
 * Cancela imediatamente qualquer operação assíncrona ou timer pendente da sessão anterior.
 */
export function cancelPendingCloudOperations() {
  authSessionEpoch += 1;
  if (debouncedAutoCloudSync && typeof debouncedAutoCloudSync.cancel === 'function') {
    debouncedAutoCloudSync.cancel();
  }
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
 * Limpa a memória imediatamente antes da troca para impedir qualquer exposição ou transferência entre contas.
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

    // Limpa imediatamente o estado em memória antes de mudar o escopo
    AppState.categories = [];
    AppState.transactions = [];
    AppState.tags = [];
    AppState.lastUpdated = 0;

    setStorageScope(normalizedTarget);
    if (updateCrossTabMarker) {
      setActiveAuthMarker(normalizedTarget);
    }
    wasRestoringPersistedSession = false;
  } finally {
    setStorageTransitionLock(false);
  }

  // Carrega estritamente os dados pertencentes ao novo escopo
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
  let badgeLabel = 'Modo Local';

  if (authStateStatus === 'loading') {
    setCloudStatus('syncing', '🔄 Verificando conta...');
    badgeLabel = 'Verificando...';
  } else if (authStateStatus === 'authenticated' && currentAuthUser) {
    setCloudStatus('pending', '👤 Conta Conectada (Local)');
    badgeLabel = 'Google Conectado';
  } else if (authStateStatus === 'file_protocol') {
    setCloudStatus('disconnected', '💻 Modo Local');
    badgeLabel = 'Arquivo Local';
  } else if (authStateStatus === 'unavailable') {
    setCloudStatus('disconnected', '💻 Modo Local');
    badgeLabel = 'Modo Local';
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

  if (DOM.cloudAuthModeLabel) {
    DOM.cloudAuthModeLabel.textContent = isAuthenticated
      ? 'Conta Google autenticada (armazenamento local isolado por conta)'
      : 'Modo sem login ativo (armazenamento exclusivamente local neste navegador)';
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

function handleFirebaseUserChange(firebaseUser) {
  if (firebaseUser && firebaseUser.uid) {
    const cleanUid = normalizeScopeUid(firebaseUser.uid);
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
  } else {
    currentAuthUser = null;
    authStateStatus = 'unauthenticated';
    setCrossTabSessionEnforced(true);
    applySessionScope(null, { updateCrossTabMarker: true });
  }
}

export async function initFirebaseAuth() {
  if (isFileProtocolEnvironment()) {
    currentAuthUser = null;
    authStateStatus = 'file_protocol';
    authFeedbackType = 'info';
    authFeedbackMessage = 'Modo arquivo local (file:///) detectado: todas as funcionalidades locais estão ativas. Para entrar com Google, abra via localhost ou GitHub Pages.';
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
    // Segura exibição até o Firebase confirmar a sessão persistida, evitando flash do modo sem login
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
          console.warn('[Firebase Auth] Persistência local indisponível neste navegador, mantendo sessão atual:', persistErr);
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
            handleFirebaseUserChange(user);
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
      handleFirebaseUserChange(signedUser);
      const label = currentAuthUser?.email || currentAuthUser?.displayName || 'Conta Google';
      showToast(`Conectado como ${label}. Perfil local isolado ativo!`, 'success');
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

export async function signOutGoogle() {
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
    authStateStatus = firebaseAuthInstance ? 'unauthenticated' : authStateStatus;
    applySessionScope(null, { updateCrossTabMarker: true, forceReload: true });
    showToast('Sessão encerrada. Você está agora no modo local sem login.', 'info');
    return { status: 'unauthenticated' };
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
      // Outra aba efetuou logout: remove imediatamente dados autenticados da memória e volta ao escopo local
      currentAuthUser = null;
      if (authStateStatus === 'authenticated') {
        authStateStatus = 'unauthenticated';
      }
      applySessionScope(null, { updateCrossTabMarker: false, forceReload: true });
      return;
    }

    // Outra aba entrou em outra conta: limpa imediatamente os dados da conta anterior
    const sdkCurrentUser = firebaseAuthInstance && firebaseAuthInstance.currentUser;
    if (sdkCurrentUser && normalizeScopeUid(sdkCurrentUser.uid) === externalUid) {
      handleFirebaseUserChange(sdkCurrentUser);
    } else {
      // Caso o evento storage chegue antes do onAuthStateChanged do IndexedDB, isola o escopo imediatamente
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

  // Se outra aba atualizou categorias, lançamentos ou tags do MESMO escopo ativo, recarrega em memória
  const activeKeys = [
    getScopedStorageKey('CATEGORIES'),
    getScopedStorageKey('TRANSACTIONS'),
    getScopedStorageKey('TAGS'),
    getScopedStorageKey('LAST_UPDATED')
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

/**
 * Comparador semântico de estados (preservado para testes e para a Etapa 2 de sincronização RTDB).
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

// =============================================================================
// PROTEÇÃO ETAPA 1: BLOQUEIO DE SINCRONIZAÇÃO REMOTA & DESATIVAÇÃO DO JSONBIN
// =============================================================================

let isCheckingStartupCloud = false;

export function resetStartupSyncLock() {
  isCheckingStartupCloud = false;
}

export function loadCloudCredentials() {
  renderCloudAuthUI();
}

export function saveCloudCredentials() {
  showToast(STAGE1_SYNC_NOTICE, 'info');
}

export async function syncToCloud() {
  showToast(STAGE1_SYNC_NOTICE, 'info');
  return { status: 'stage1_sync_unavailable' };
}

export async function syncFromCloud() {
  showToast(STAGE1_SYNC_NOTICE, 'info');
  return { status: 'stage1_sync_unavailable' };
}

export async function checkAndSyncCloudOnStartup() {
  if (!currentAuthUser) {
    updateHeaderAndBadgeStatus();
    return { status: 'disconnected' };
  }
  updateHeaderAndBadgeStatus();
  return { status: 'stage1_sync_unavailable' };
}

export async function executeAutoCloudSync() {
  // Etapa 1: nenhuma requisição de rede é enviada ao JSONBin nem ao Realtime Database
  return { status: 'stage1_sync_unavailable' };
}

export const debouncedAutoCloudSync = debounce(executeAutoCloudSync, 3000);

export function triggerCloudSync() {
  // Etapa 1: mantém dados apenas no armazenamento local isolado, sem disparar chamadas ao JSONBin
  return;
}

export function setupCloudFocusListener() {
  if (typeof window === 'undefined') return;
  if (!crossTabListenerAttached) {
    window.addEventListener('storage', handleCrossTabStorageEvent);
    crossTabListenerAttached = true;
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
  authFeedbackMessage = '';
  authFeedbackType = 'info';
  wasRestoringPersistedSession = false;
  protocolOverrideForTests = null;
  firebaseSdkLoader = defaultFirebaseSdkLoader;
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
