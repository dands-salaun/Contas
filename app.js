/**
 * SISTEMA FINANCEIRO - BUNDLE CONSOLIDADO
 * Gerado automaticamente a partir dos módulos em js/
 */
(function() {
'use strict';

// --- MÓDULO: js/constants.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - CONSTANTES & CONFIGURAÇÕES GLOBAIS
 * =============================================================================
 */

const FIREBASE_SDK_VERSION = '13.5.0';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDZyl7Qz_oNlfC_NUXy-fVbobyXJPM0GPk',
  authDomain: 'financaspro-bd213.firebaseapp.com',
  databaseURL: 'https://financaspro-bd213-default-rtdb.firebaseio.com',
  projectId: 'financaspro-bd213',
  storageBucket: 'financaspro-bd213.firebasestorage.app',
  messagingSenderId: '546766462929',
  appId: '1:546766462929:web:eb3a9da49c616ad32a0af0'
};

const LEGACY_STORAGE_KEYS = {
  CATEGORIES: 'financas_categorias',
  TRANSACTIONS: 'financas_lancamentos',
  TAGS: 'finance_tags',
  TAGS_ALT: 'financas_tags',
  JSONBIN_KEY: 'financas_jsonbin_key',
  JSONBIN_BIN_ID: 'financas_jsonbin_bin_id',
  LAST_UPDATED: 'financas_last_updated'
};

const STORAGE_KEYS = {
  CATEGORIES: 'financas_local_categorias',
  TRANSACTIONS: 'financas_local_lancamentos',
  TAGS: 'financas_local_tags',
  LAST_UPDATED: 'financas_local_last_updated',
  EMPTY_INTENT: 'financas_local_empty_intent',
  ACTIVE_AUTH_UID: 'financas_active_auth_uid'
};

const DEFAULT_TAGS = [];

const CATEGORY_TYPES = [
  { id: 'Receita', label: 'Receitas', badgeClass: 'badge-receita', isRevenue: true },
  { id: 'Conta Fixa', label: 'Contas Fixas', badgeClass: 'badge-fixa', isRevenue: false },
  { id: 'Cartão de Crédito', label: 'Cartões de Crédito', badgeClass: 'badge-cartao', isRevenue: false },
  { id: 'Variável Prevista', label: 'Variáveis Previstas', badgeClass: 'badge-variavel', isRevenue: false },
  { id: 'Repasse', label: 'Repasses', badgeClass: 'badge-repasse', isRevenue: true }
];

const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const MONTH_SHORT = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
];

// --- MÓDULO: js/dom.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - CACHE & ACESSO A ELEMENTOS DO DOM
 * Getters dinâmicos para garantir resiliência e integridade das referências
 * =============================================================================
 */

const get = (id) => (typeof document !== 'undefined' ? document.getElementById(id) : null);
const getAll = (sel) => (typeof document !== 'undefined' ? document.querySelectorAll(sel) : []);

const DOM = {
  get headerTitle() { return get('headerTitle'); },
  get fixedNavLinks() { return getAll('.nav-link[data-route]'); },
  get dynamicCategorySections() { return get('dynamicCategorySections'); },
  get mobileToggle() { return get('mobileToggle') || get('btnMenuToggle'); },
  get btnMenuToggle() { return get('btnMenuToggle'); },
  get sidebarOverlay() { return get('sidebarOverlay'); },
  get sidebar() { return get('sidebar'); },
  get toastContainer() { return get('toast-container') || get('toastContainer'); },

  // Seletor de Ano no Header
  get yearDisplay() { return get('yearDisplay'); },
  get btnPrevYear() { return get('btnPrevYear'); },
  get btnNextYear() { return get('btnNextYear'); },

  // Views SPA
  get viewDashboard() { return get('viewDashboard'); },
  get viewConfiguracoes() { return get('viewConfiguracoes'); },
  get viewCategoryDetail() { return get('viewCategoryDetail'); },

  // Dashboard
  get dashMonthLabel() { return get('dashMonthLabel'); },
  get dashboardMetrics() { return get('dashboardMetrics'); },
  get dashMonthTabsBar() { return get('dashMonthTabsBar'); },
  get dashboardSheetsWrapper() { return get('dashboardSheetsWrapper'); },
  get dashboardTablesContainer() { return get('dashboardTablesContainer'); },
  get dashCategoryCount() { return get('dashCategoryCount'); },
  get btnGoToConfig() { return get('btnGoToConfig'); },
  get btnAbrirFiltros() { return get('btnAbrirFiltros'); },

  // Drawer de Filtros
  get overlayFiltros() { return get('overlayFiltros'); },
  get drawerFiltros() { return get('drawerFiltros'); },
  get btnFecharFiltros() { return get('btnFecharFiltros'); },
  get drawerTiposList() { return get('drawerTiposList'); },
  get btnLimparFiltros() { return get('btnLimparFiltros'); },
  get btnConcluidoFiltros() { return get('btnConcluidoFiltros'); },

  // Configurações
  get categoryForm() { return get('categoryForm'); },
  get categoryNameInput() { return get('categoryName'); },
  get categoryTypeSelect() { return get('categoryType'); },
  get btnAddCategory() { return get('btnAddCategory'); },
  get btnSubmitCategoryText() { return get('btnSubmitCategoryText'); },
  get btnSubmitCategoryIcon() { return get('btnSubmitCategoryIcon'); },
  get btnCancelEditCategory() { return get('btnCancelEditCategory'); },
  get categoryTableBody() { return get('categoryTableBody'); },
  get emptyState() { return get('emptyState'); },
  get categoryCountLabel() { return get('categoryCountLabel'); },
  get nameError() { return get('nameError'); },
  get typeError() { return get('typeError'); },
  get storageStatusBadge() { return get('storageStatusBadge'); },
  get btnExportBackup() { return get('btnExportBackup'); },
  get importBackupInput() { return get('importBackupInput'); },
  get btnClearAllData() { return get('btnClearAllData'); },

  // Autenticação & Nuvem (Firebase)
  get btnGoogleLogin() { return get('btnGoogleLogin'); },
  get btnGoogleLogout() { return get('btnGoogleLogout'); },
  get cloudAuthAccountBox() { return get('cloudAuthAccountBox'); },
  get cloudAuthModeLabel() { return get('cloudAuthModeLabel'); },
  get cloudAuthUserName() { return get('cloudAuthUserName'); },
  get cloudAuthUserEmail() { return get('cloudAuthUserEmail'); },
  get cloudAuthAvatar() { return get('cloudAuthAvatar'); },
  get cloudAuthFeedback() { return get('cloudAuthFeedback'); },
  get cloudStageNotice() { return get('cloudStageNotice'); },
  get cloudStageNoticeText() { return get('cloudStageNoticeText'); },
  get cloudBadgeText() { return get('cloudBadgeText'); },
  get btnSyncToCloud() { return get('btnSyncToCloud'); },
  get btnSyncFromCloud() { return get('btnSyncFromCloud'); },
  get cloudStatusBadge() { return get('cloudStatusBadge'); },
  get cloudLastUpdatedText() { return get('cloudLastUpdatedText'); },
  get cloudStatus() { return get('cloudStatus'); },

  // Categoria & Lançamentos
  get catHeaderName() { return get('catHeaderName'); },
  get catHeaderBadge() { return get('catHeaderBadge'); },
  get monthTabsBar() { return get('monthTabsBar'); },
  get transactionForm() { return get('transactionForm'); },
  get transDescriptionInput() { return get('transDescription'); },
  get transInstallmentInput() { return get('transInstallment'); },
  get transValueInput() { return get('transValue'); },
  get transDescError() { return get('transDescError'); },
  get transInstallmentError() { return get('transInstallmentError'); },
  get transValueError() { return get('transValueError'); },
  get itemTag() { return get('itemTag'); },
  get itemTagError() { return get('itemTagError'); },
  get btnManageTags() { return get('btnManageTags'); },
  get modalManageTagsOverlay() { return get('modalManageTagsOverlay'); },
  get btnCloseManageTags() { return get('btnCloseManageTags'); },
  get btnDoneManageTags() { return get('btnDoneManageTags'); },
  get formAddTag() { return get('formAddTag'); },
  get newTagNameInput() { return get('newTagNameInput'); },
  get btnAddTagBtn() { return get('btnAddTagBtn'); },
  get newTagError() { return get('newTagError'); },
  get manageTagsList() { return get('manageTagsList'); },
  get manageTagsEmpty() { return get('manageTagsEmpty'); },
  get transRepasseGroup() { return get('transRepasseGroup'); },
  get transRepasseSelect() { return get('transRepasseSelect'); },
  get transRepasseError() { return get('transRepasseError'); },
  get btnAddTransaction() { return get('btnAddTransaction'); },
  get btnSubmitTransIcon() { return get('btnSubmitTransIcon'); },
  get btnSubmitTransText() { return get('btnSubmitTransText'); },
  get btnCancelEdit() { return get('btnCancelEdit'); },
  get transactionTable() { return get('transactionTable'); },
  get transactionTableBody() { return get('transactionTableBody'); },
  get transactionTableFoot() { return get('transactionTableFoot'); },
  get transTotalValue() { return get('transTotalValue'); },
  get transCountLabel() { return get('transCountLabel'); },
  get emptyTransState() { return get('emptyTransState'); },
  get filtroTipoCompra() { return get('filtroTipoCompra'); },

  // Visualização Gráfica (Modal de Gráficos)
  get btnOpenChartsModal() { return get('btnOpenChartsModal'); },
  get modalChartsOverlay() { return get('modalChartsOverlay'); },
  get btnCloseChartsModal() { return get('btnCloseChartsModal'); },
  get chartsModalSubtitle() { return get('chartsModalSubtitle'); },
  get chartMonthSelect() { return get('chartMonthSelect'); },
  get btnChartPeriodYear() { return get('btnChartPeriodYear'); },
  get btnChartGroupCategory() { return get('btnChartGroupCategory'); },
  get btnChartGroupType() { return get('btnChartGroupType'); },
  get btnChartGroupTag() { return get('btnChartGroupTag'); },
  get chartsTotalExpensesVal() { return get('chartsTotalExpensesVal'); },
  get chartsCountLabel() { return get('chartsCountLabel'); },
  get donutContainer() { return get('donutContainer'); },
  get rankingContainer() { return get('rankingContainer'); },
  get evolutionContainer() { return get('evolutionContainer'); }
};


// --- MÓDULO: js/normalization.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - NORMALIZAÇÃO ROBUSTA DE DADOS
 * =============================================================================
 */

function normalizeCategoryType(rawType) {
  if (!rawType) return 'Conta Fixa';
  const clean = rawType.toString().trim().toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  if (clean.includes('receit')) return 'Receita';
  if (clean.includes('cartao') || clean.includes('credito')) return 'Cartão de Crédito';
  if (clean.includes('fix')) return 'Conta Fixa';
  if (clean.includes('var') || clean.includes('previst')) return 'Variável Prevista';
  if (clean.includes('repass')) return 'Repasse';

  return rawType.toString().trim();
}

function normalizeCategory(item, idx = 0) {
  if (typeof item === 'string') {
    return {
      id: 'cat_' + Date.now() + '_' + idx,
      name: item.trim(),
      type: 'Conta Fixa'
    };
  }

  const name = (item.name || item.nome || item.descricao || item.title || '').toString().trim();
  const rawType = (item.type || item.tipo || item.categoria || item.grupo || 'Conta Fixa').toString().trim();
  const type = normalizeCategoryType(rawType);
  const id = item.id ? String(item.id) : ('cat_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).substring(2, 6));

  return { id, name, type };
}

function normalizeTransaction(item, idx = 0) {
  const id = item.id ? String(item.id) : ('lanc_' + Date.now() + '_' + idx);
  const groupId = item.groupId ? String(item.groupId) : null;
  const linkedId = item.linkedId ? String(item.linkedId) : null;
  const categoryId = item.categoryId ? String(item.categoryId) : null;
  const categoryName = (item.categoryName || item.categoria || item.category || '').toString().trim();
  
  let year = new Date().getFullYear();
  if (item.year !== undefined && item.year !== null) {
    year = Number(item.year);
  } else if (item.ano !== undefined && item.ano !== null) {
    year = Number(item.ano);
  }

  let monthIndex = new Date().getMonth();
  if (item.monthIndex !== undefined && item.monthIndex !== null) {
    monthIndex = Number(item.monthIndex);
  } else if (item.mes !== undefined && item.mes !== null) {
    monthIndex = Number(item.mes);
  }

  const description = (item.description || item.descricao || item.desc || '').toString().trim();
  const installment = (item.installment || item.parcela || '-').toString().trim();
  const value = Number(item.value !== undefined ? item.value : (item.valor !== undefined ? item.valor : 0)) || 0;
  const isPaid = Boolean(item.isPaid !== undefined ? item.isPaid : (item.pago !== undefined ? item.pago : (item.status === true || item.status === 'pago')));
  const isRevenue = item.isRevenue !== undefined ? Boolean(item.isRevenue) : undefined;
  const categoryType = item.categoryType ? normalizeCategoryType(item.categoryType) : undefined;
  const tag = (item.tag || item.classificacao || item.classification || '').toString().trim();

  return { id, groupId, linkedId, categoryId, categoryName, categoryType, year, monthIndex, description, installment, value, isPaid, isRevenue, tag };
}

/**
 * Converte coleções retornadas pelo Firebase RTDB (Array, Objeto indexado ou null/undefined)
 * em um Array seguro, preservando a ordem numérica dos índices.
 */
function coerceRtdbCollection(rawCollection) {
  if (rawCollection === null || rawCollection === undefined) {
    return [];
  }
  if (Array.isArray(rawCollection)) {
    return rawCollection.filter(item => item !== null && item !== undefined);
  }
  if (typeof rawCollection === 'object') {
    return Object.keys(rawCollection)
      .sort((a, b) => Number(a) - Number(b))
      .map(k => rawCollection[k])
      .filter(item => item !== null && item !== undefined);
  }
  return null; // Valor escalar inválido para coleção
}

/**
 * Normaliza o registro completo retornado pelo Firebase Realtime Database,
 * tratando nó raiz null, arrays vazios omitidos e campos opcionais ausentes.
 */
function normalizeCloudRecord(rawRecord) {
  if (rawRecord === null || rawRecord === undefined) {
    return {
      isEmptyNode: true,
      lastUpdated: 0,
      categorias: [],
      lancamentos: [],
      tags: []
    };
  }

  if (typeof rawRecord !== 'object' || Array.isArray(rawRecord)) {
    throw new Error('Formato remoto inválido: o nó raiz deve ser um objeto JSON.');
  }

  const rawCatsSource = rawRecord.categorias !== undefined ? rawRecord.categorias : rawRecord.categories;
  const rawTransSource = rawRecord.lancamentos !== undefined ? rawRecord.lancamentos : rawRecord.transactions;
  const rawTagsSource = rawRecord.tags !== undefined ? rawRecord.tags : rawRecord.finance_tags;

  const rawCats = coerceRtdbCollection(rawCatsSource);
  const rawTrans = coerceRtdbCollection(rawTransSource);
  const rawTags = coerceRtdbCollection(rawTagsSource);

  if (rawCats === null || rawTrans === null || rawTags === null) {
    throw new Error('Formato remoto inválido: coleções não podem conter valores escalares.');
  }

  const categorias = rawCats.map((c, idx) => normalizeCategory(c, idx));
  const catNameById = new Map();
  categorias.forEach(c => {
    if (c.id && c.name) catNameById.set(c.id, c.name);
  });

  const lancamentos = rawTrans.map((t, idx) => {
    const norm = normalizeTransaction(t, idx);
    if (!norm.categoryName && norm.categoryId && catNameById.has(norm.categoryId)) {
      norm.categoryName = catNameById.get(norm.categoryId);
    }
    return norm;
  });

  const tags = rawTags.map(t => String(t).trim()).filter(Boolean);
  const lastUpdated = Number(rawRecord.lastUpdated) > 0 ? Number(rawRecord.lastUpdated) : 0;

  return {
    isEmptyNode: false,
    lastUpdated,
    categorias,
    lancamentos,
    tags
  };
}

/**
 * Valida se categorias, lançamentos e tags respeitam integralmente os limites e tipos
 * das Security Rules publicadas no Firebase RTDB, sem truncar nem descartar registros.
 */
function validateStateAgainstCloudRules({ categories = [], transactions = [], tags = [] } = {}) {
  if (!Array.isArray(categories) || !Array.isArray(transactions) || !Array.isArray(tags)) {
    return { valid: false, reason: 'As coleções de categorias, lançamentos e classificações devem ser listas válidas.' };
  }

  if (categories.length > 99999) {
    return { valid: false, reason: 'Quantidade de categorias excede o limite suportado pelas regras (99.999).' };
  }
  if (transactions.length > 999999) {
    return { valid: false, reason: 'Quantidade de lançamentos excede o limite suportado pelas regras (999.999).' };
  }
  if (tags.length > 99999) {
    return { valid: false, reason: 'Quantidade de classificações excede o limite suportado pelas regras (99.999).' };
  }

  for (let i = 0; i < categories.length; i++) {
    const c = categories[i];
    if (!c || typeof c !== 'object' || Array.isArray(c)) {
      return { valid: false, reason: `Categoria na posição #${i + 1} possui estrutura inválida.` };
    }
    if (typeof c.id !== 'string' || c.id.length === 0 || c.id.length > 200) {
      return { valid: false, reason: `Categoria na posição #${i + 1} possui identificador inválido (máx. 200 caracteres).` };
    }
    if (typeof c.name !== 'string' || c.name.trim().length === 0 || c.name.length > 300) {
      return { valid: false, reason: `Categoria na posição #${i + 1} está sem nome ou excede 300 caracteres.` };
    }
    if (typeof c.type !== 'string' || c.type.trim().length === 0 || c.type.length > 120) {
      return { valid: false, reason: `Categoria "${c.name}" possui tipo inválido ou acima de 120 caracteres.` };
    }
  }

  for (let i = 0; i < transactions.length; i++) {
    const t = transactions[i];
    if (!t || typeof t !== 'object' || Array.isArray(t)) {
      return { valid: false, reason: `Lançamento na posição #${i + 1} possui estrutura inválida.` };
    }
    const label = t.description ? `"${t.description.slice(0, 40)}"` : `#${i + 1}`;
    if (typeof t.id !== 'string' || t.id.length === 0 || t.id.length > 200) {
      return { valid: false, reason: `Lançamento ${label} possui identificador inválido (máx. 200 caracteres).` };
    }
    if (t.groupId !== null && t.groupId !== undefined && (typeof t.groupId !== 'string' || t.groupId.length === 0 || t.groupId.length > 200)) {
      return { valid: false, reason: `Lançamento ${label} possui groupId inválido (máx. 200 caracteres).` };
    }
    if (t.linkedId !== null && t.linkedId !== undefined && (typeof t.linkedId !== 'string' || t.linkedId.length === 0 || t.linkedId.length > 200)) {
      return { valid: false, reason: `Lançamento ${label} possui linkedId inválido (máx. 200 caracteres).` };
    }
    if (t.categoryId !== null && t.categoryId !== undefined && (typeof t.categoryId !== 'string' || t.categoryId.length === 0 || t.categoryId.length > 200)) {
      return { valid: false, reason: `Lançamento ${label} possui categoryId inválido (máx. 200 caracteres).` };
    }
    if (typeof t.categoryName !== 'string' || t.categoryName.trim().length === 0 || t.categoryName.length > 300) {
      return { valid: false, reason: `Lançamento ${label} está sem nome de categoria ou excede 300 caracteres.` };
    }
    if (t.categoryType !== null && t.categoryType !== undefined && (typeof t.categoryType !== 'string' || t.categoryType.length === 0 || t.categoryType.length > 120)) {
      return { valid: false, reason: `Lançamento ${label} possui tipo de categoria inválido (máx. 120 caracteres).` };
    }
    if (typeof t.year !== 'number' || !Number.isFinite(t.year) || t.year < 1900 || t.year > 9999) {
      return { valid: false, reason: `Lançamento ${label} possui ano inválido (${t.year}). Permitido: 1900 a 9999.` };
    }
    if (typeof t.monthIndex !== 'number' || !Number.isInteger(t.monthIndex) || t.monthIndex < 0 || t.monthIndex > 11) {
      return { valid: false, reason: `Lançamento ${label} possui mês inválido (${t.monthIndex}). Permitido: inteiro de 0 a 11.` };
    }
    if (t.description !== undefined && (typeof t.description !== 'string' || t.description.length > 2000)) {
      return { valid: false, reason: `Lançamento ${label} possui descrição acima do limite de 2.000 caracteres.` };
    }
    if (t.installment !== undefined && (typeof t.installment !== 'string' || t.installment.length > 100)) {
      return { valid: false, reason: `Lançamento ${label} possui campo de parcela acima de 100 caracteres.` };
    }
    if (typeof t.value !== 'number' || !Number.isFinite(t.value) || t.value < -1000000000 || t.value > 1000000000) {
      return { valid: false, reason: `Lançamento ${label} possui valor numérico fora dos limites permitidos.` };
    }
    if (typeof t.isPaid !== 'boolean') {
      return { valid: false, reason: `Lançamento ${label} possui status de pagamento inválido.` };
    }
    if (t.isRevenue !== undefined && typeof t.isRevenue !== 'boolean') {
      return { valid: false, reason: `Lançamento ${label} possui indicador de receita inválido.` };
    }
    if (t.tag !== undefined && (typeof t.tag !== 'string' || t.tag.length > 200)) {
      return { valid: false, reason: `Lançamento ${label} possui classificação acima de 200 caracteres.` };
    }
  }

  for (let i = 0; i < tags.length; i++) {
    const tg = tags[i];
    if (typeof tg !== 'string' || tg.trim().length === 0 || tg.length > 200) {
      return { valid: false, reason: `Classificação na posição #${i + 1} é inválida, vazia ou excede 200 caracteres.` };
    }
  }

  return { valid: true, reason: '' };
}

// --- MÓDULO: js/storage.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - MOTOR DE ARMAZENAMENTO SEGURO & PERSISTÊNCIA
 * =============================================================================
 */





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

function normalizeScopeUid(uid) {
  const clean = (uid !== null && uid !== undefined) ? String(uid).trim() : '';
  return clean.length > 0 ? clean : null;
}

function getActiveScopeUid() {
  return activeScopeUid;
}

function getStorageScope() {
  return activeScopeUid ? `uid:${activeScopeUid}` : 'local';
}

function setStorageScope(uid) {
  activeScopeUid = normalizeScopeUid(uid);
  return getStorageScope();
}

function setStorageTransitionLock(locked) {
  storageTransitionLocked = Boolean(locked);
}

function isStorageTransitionLocked() {
  return storageTransitionLocked;
}

function setCrossTabSessionEnforced(enabled) {
  crossTabSessionEnforced = Boolean(enabled);
}

function setScopeMismatchHook(fn) {
  scopeMismatchHook = fn;
}

function getScopedStorageKey(logicalKey, explicitUid = undefined) {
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

function clearActiveScopeStorage() {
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

function loadEmptyIntent() {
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

function hasPendingIntentionalEmpty() {
  const intent = loadEmptyIntent();
  return Boolean(intent && intent.intentional === true && intent.pendingSync === true);
}

function markIntentionalEmptyState(source = 'manual_delete', customTs = Date.now(), options = {}) {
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

function markIntentionalEmptySynced(syncedTs = Date.now()) {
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

function clearIntentionalEmptyState() {
  if (!canWriteToCurrentScope()) return false;
  const key = getScopedStorageKey('EMPTY_INTENT');
  try { localStorage.removeItem(key); } catch (e) {}
  try { sessionStorage.removeItem(key); } catch (e) {}
  return true;
}

function persistActiveScopeSnapshot(stateObj) {
  if (!stateObj || !canWriteToCurrentScope()) return false;
  StorageEngine.set(getScopedStorageKey('CATEGORIES'), Array.isArray(stateObj.categories) ? stateObj.categories : []);
  StorageEngine.set(getScopedStorageKey('TRANSACTIONS'), Array.isArray(stateObj.transactions) ? stateObj.transactions : []);
  StorageEngine.set(getScopedStorageKey('TAGS'), Array.isArray(stateObj.tags) ? stateObj.tags : []);
  return true;
}

function setCloudSyncHook(fn) {
  cloudSyncHook = fn;
}

function setToastHook(fn) {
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

const StorageEngine = {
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

function loadLastUpdated() {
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

function formatTimestamp(ts) {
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

function updateLastUpdatedUI(customTs) {
  if (DOM.cloudLastUpdatedText) {
    const ts = customTs !== undefined ? customTs : loadLastUpdated();
    const formatted = formatTimestamp(ts);
    DOM.cloudLastUpdatedText.textContent = `Última modificação local: ${formatted}`;
  }
}

function touchLastUpdated(ts) {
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

function loadCategories() {
  const data = StorageEngine.get(getScopedStorageKey('CATEGORIES'));
  if (Array.isArray(data) && data.length > 0) {
    return data.map((c, idx) => normalizeCategory(c, idx)).filter(c => c.name.length > 0);
  }
  return [];
}

function saveCategories(categories, skipTouch = false) {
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

function loadTransactions() {
  const data = StorageEngine.get(getScopedStorageKey('TRANSACTIONS'));
  if (Array.isArray(data) && data.length > 0) {
    return data.map((t, idx) => normalizeTransaction(t, idx)).filter(t => t.categoryName.length > 0);
  }
  return [];
}

function saveTransactions(transactions, skipTouch = false) {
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

function loadTags() {
  const data = StorageEngine.get(getScopedStorageKey('TAGS'));
  if (Array.isArray(data)) {
    return data.map(t => String(t).trim()).filter(Boolean);
  }
  return [];
}

function saveTags(tags, skipTouch = false) {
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

// --- MÓDULO: js/state.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - ESTADO GLOBAL DA APLICAÇÃO (STATE MANAGEMENT)
 * =============================================================================
 */



const hoje = new Date();
let mesSelecionado = hoje.getMonth() + 1;
let anoSelecionado = hoje.getFullYear();

// Se o mês atual for Dezembro (11), o próximo mês é Janeiro (0) do ano seguinte
if (mesSelecionado > 11) {
  mesSelecionado = 0;
  anoSelecionado += 1;
}

const AppState = {
  categories: loadCategories(),
  transactions: loadTransactions(),
  lastUpdated: loadLastUpdated(),
  currentRoute: 'dashboard',
  activeCategoryId: null,
  selectedMonthIndex: mesSelecionado, // 0 a 11 (inicia no próximo mês)
  selectedYear: anoSelecionado,       // ex: 2026/2027 (com rollover de ano)
  editingTransactionId: null,        // id do lançamento em modo de edição
  editingCategoryId: null,           // id da categoria em modo de edição
  selectedTypeFilters: new Set(),    // tipos selecionados no Drawer de Filtros
  tags: loadTags()                   // lista de tags/classificações
};

// --- MÓDULO: js/utils.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - FEEDBACK VISUAL & UTILITÁRIOS
 * =============================================================================
 */




function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Exibe notificação flutuante (Toast) adaptada ao Dark Mode.
 * @param {string} message Texto da notificação
 * @param {'success'|'error'|'info'} type Tipo do alerta
 */
function showToast(message, type = 'success') {
  const container = DOM.toastContainer;
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icon = type === 'success' 
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

  toast.innerHTML = `${icon}<span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-hide');
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 300);
  }, 3000);
}

// Vincula ao storage e global
setToastHook(showToast);
if (typeof window !== 'undefined') {
  window.showToast = showToast;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value || 0);
}

/**
 * Aplica máscara dinâmica de moeda (BRL) em tempo real no evento input.
 * Permite valores negativos para estornos sem travar ao apagar dígitos.
 * @param {Event} e - Evento input
 */
function handleCurrencyInput(e) {
  const input = e.target;
  let rawValue = input.value;

  if (!rawValue || rawValue.trim() === '' || rawValue.trim() === '-') {
    return;
  }

  const isNegative = rawValue.includes('-');
  const digits = rawValue.replace(/\D/g, '');

  if (!digits || digits === '0') {
    input.value = isNegative ? '-R$ 0,00' : 'R$ 0,00';
    return;
  }

  const valor = parseFloat(digits) / 100;
  let valorFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor);

  if (isNegative) {
    valorFormatado = '-' + valorFormatado.replace(/^-/, '');
  }

  input.value = valorFormatado;
}

/**
 * Desmascara string de moeda BRL para float para persistência e cálculos.
 * @param {string|number} valorFormatado - Ex: "1.500,00", "R$ 1.500,00", "-R$ 50,00"
 * @returns {number} Valor numérico float
 */
function parseCurrencyToFloat(valorFormatado) {
  if (typeof valorFormatado === 'number') {
    return isNaN(valorFormatado) ? 0 : valorFormatado;
  }
  if (!valorFormatado || typeof valorFormatado !== 'string') {
    return 0;
  }

  const isNegative = valorFormatado.includes('-');
  let limpo = valorFormatado
    .replace(/R\$/g, '')
    .replace(/\s/g, '')
    .replace(/\./g, '');

  limpo = limpo.replace(',', '.');
  let valorFloat = parseFloat(limpo);

  if (isNaN(valorFloat)) {
    return 0;
  }

  if (isNegative && valorFloat > 0) {
    valorFloat = -valorFloat;
  }

  return valorFloat;
}

/**
 * Debounce para evitar sobrecarga de requisições
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
function debounce(fn, delay = 3000) {
  let timer = null;
  let lastArgs = null;
  let lastThis = null;

  const debounced = function(...args) {
    lastArgs = args;
    lastThis = this;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      fn.apply(lastThis, lastArgs);
    }, delay);
  };

  debounced.flush = function() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      return fn.apply(lastThis, lastArgs);
    }
  };

  debounced.pending = function() {
    return Boolean(timer);
  };

  debounced.cancel = function() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    lastArgs = null;
    lastThis = null;
  };

  return debounced;
}

/**
 * Atualiza o indicador #cloudStatus no cabeçalho
 */
function setCloudStatus(state, customText) {
  if (!DOM.cloudStatus) return;

  DOM.cloudStatus.classList.remove('syncing', 'synced', 'error', 'disconnected', 'pending');

  let defaultText = '';
  if (state === 'syncing') {
    DOM.cloudStatus.classList.add('syncing');
    defaultText = '🔄 A sincronizar...';
    DOM.cloudStatus.style.color = '#f59e0b';
    DOM.cloudStatus.style.borderColor = 'rgba(245, 158, 11, 0.4)';
    DOM.cloudStatus.style.backgroundColor = 'rgba(245, 158, 11, 0.12)';
  } else if (state === 'synced') {
    DOM.cloudStatus.classList.add('synced');
    defaultText = '☁️ Nuvem Atualizada';
    DOM.cloudStatus.style.color = '#10b981';
    DOM.cloudStatus.style.borderColor = 'rgba(16, 185, 129, 0.35)';
    DOM.cloudStatus.style.backgroundColor = 'rgba(16, 185, 129, 0.12)';
  } else if (state === 'pending') {
    DOM.cloudStatus.classList.add('pending');
    defaultText = '🔑 Chave Salva';
    DOM.cloudStatus.style.color = '#3b82f6';
    DOM.cloudStatus.style.borderColor = 'rgba(59, 130, 246, 0.4)';
    DOM.cloudStatus.style.backgroundColor = 'rgba(59, 130, 246, 0.12)';
  } else if (state === 'error') {
    DOM.cloudStatus.classList.add('error');
    defaultText = '⚠️ Erro na Nuvem';
    DOM.cloudStatus.style.color = '#ef4444';
    DOM.cloudStatus.style.borderColor = 'rgba(239, 68, 68, 0.4)';
    DOM.cloudStatus.style.backgroundColor = 'rgba(239, 68, 68, 0.12)';
  } else {
    DOM.cloudStatus.classList.add('disconnected');
    defaultText = '☁️ Nuvem Desconectada';
    DOM.cloudStatus.style.color = '';
    DOM.cloudStatus.style.borderColor = '';
    DOM.cloudStatus.style.backgroundColor = '';
  }

  const fullText = customText || defaultText;
  DOM.cloudStatus.title = fullText;
  DOM.cloudStatus.setAttribute('aria-label', fullText);

  const match = fullText.match(/^(\S+)\s*(.*)$/);
  if (match && match[2]) {
    DOM.cloudStatus.innerHTML = `<span class="status-icon">${match[1]}</span> <span class="status-text">${escapeHTML(match[2])}</span>`;
  } else {
    DOM.cloudStatus.innerHTML = `<span class="status-text">${escapeHTML(fullText)}</span>`;
  }
}

// --- MÓDULO: js/calculations.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - CAMADA DE CÁLCULO E REGRAS DE NEGÓCIO PURAS
 * Isolada do DOM - Altamente testável via testes unitários
 * =============================================================================
 */




/**
 * LÓGICA DE PARCELAMENTO & VIRADA DE ANO:
 * Gera parcelas e contas fixas/variáveis considerando a transição de ano (ex: mês 11 de 2026 -> mês 0 de 2027).
 * 
 * @param {Object} params
 * @param {string} params.description
 * @param {number} params.value
 * @param {string} [params.installment='-']
 * @param {number} params.monthIndex
 * @param {number} params.year
 * @param {string} params.categoryName
 * @param {string} [params.categoryType='Conta Fixa']
 * @param {boolean} [params.isPaid=false]
 * @param {string} [params.tag='']
 * @returns {Array<Object>}
 */
function generateTransactionsMultiYear({
  description = '',
  value = 0,
  installment = '-',
  monthIndex = 0,
  year = new Date().getFullYear(),
  categoryId = null,
  categoryName = '',
  categoryType = 'Conta Fixa',
  isPaid = false,
  shouldPropagate = true,
  linkedId = null,
  isRevenue = undefined,
  tag = ''
} = {}) {
  const descVal = (description || '').toString().trim();
  const valNum = Number(value) || 0;
  const installmentRaw = (installment || '-').toString().trim();
  const currentMonth = Number(monthIndex) || 0;
  const currentYear = Number(year) || new Date().getFullYear();
  const typeNorm = normalizeCategoryType(categoryType);
  const isFixedOrVariable = (typeNorm === 'Conta Fixa' || typeNorm === 'Variável Prevista' || typeNorm === 'Receita' || typeNorm === 'Repasse');
  const fractionMatch = installmentRaw.match(/^(\d+)\s*\/\s*(\d+)$/);
  const tagVal = (tag || '').toString().trim();

  // 1. REGRA PARA CONTAS FIXAS E VARIÁVEIS PREVISTAS:
  if (isFixedOrVariable && !fractionMatch) {
    if (!shouldPropagate) {
      return [{
        id: 'lanc_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
        groupId: null,
        linkedId: linkedId || null,
        categoryId: categoryId || null,
        categoryName: categoryName.trim(),
        categoryType: typeNorm,
        year: currentYear,
        monthIndex: ((currentMonth % 12) + 12) % 12,
        description: descVal,
        installment: installmentRaw || '-',
        value: valNum,
        isPaid: Boolean(isPaid),
        tag: tagVal,
        ...(isRevenue !== undefined ? { isRevenue } : {})
      }];
    }

    const groupId = 'grp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const result = [{
      id: 'lanc_' + Date.now() + '_0_' + Math.random().toString(36).substring(2, 6),
      groupId,
      linkedId: linkedId || null,
      categoryId: categoryId || null,
      categoryName: categoryName.trim(),
      categoryType: typeNorm,
      year: currentYear,
      monthIndex: currentMonth,
      description: descVal,
      installment: installmentRaw || '-',
      value: valNum,
      isPaid: Boolean(isPaid),
      tag: tagVal,
      ...(isRevenue !== undefined ? { isRevenue } : {})
    }];

    // Gera os lançamentos do mês seguinte (currentMonth + 1) até o índice 11 (Dezembro) do ano atual
    for (let m = currentMonth + 1; m <= 11; m++) {
      result.push({
        id: 'lanc_' + Date.now() + '_' + (m - currentMonth) + '_' + Math.random().toString(36).substring(2, 6),
        groupId,
        linkedId: linkedId || null,
        categoryId: categoryId || null,
        categoryName: categoryName.trim(),
        categoryType: typeNorm,
        year: currentYear,
        monthIndex: m,
        description: descVal,
        installment: installmentRaw || '-',
        value: valNum,
        isPaid: false,
        tag: tagVal,
        ...(isRevenue !== undefined ? { isRevenue } : {})
      });
    }
    return result;
  }

  // 2. REGRA PARA CONTAS PARCELADAS (MANTÉM-SE A VIRADA DE ANO):
  if (fractionMatch) {
    const currentInst = parseInt(fractionMatch[1], 10);
    const totalInst = parseInt(fractionMatch[2], 10);

    if (currentInst <= 0 || totalInst <= 0) {
      throw new Error('Os números da parcela devem ser maiores que zero.');
    }

    if (currentInst > totalInst) {
      throw new Error('A parcela atual não pode ser maior que o total.');
    }

    const groupId = 'grp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
    const result = [];
    const totalRemaining = totalInst - currentInst + 1;

    for (let i = 0; i < totalRemaining; i++) {
      const p = currentInst + i;
      const targetMonth = (currentMonth + i) % 12;
      const targetYear = currentYear + Math.floor((currentMonth + i) / 12);

      result.push({
        id: 'lanc_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7) + '_' + p,
        groupId,
        linkedId: linkedId || null,
        categoryId: categoryId || null,
        categoryName: categoryName.trim(),
        categoryType: typeNorm,
        year: targetYear,
        monthIndex: targetMonth,
        description: descVal,
        installment: `${p}/${totalInst}`,
        value: valNum,
        isPaid: Boolean(isPaid && i === 0),
        tag: tagVal,
        ...(isRevenue !== undefined ? { isRevenue } : {})
      });
    }
    return result;
  }

  // Lançamento avulso
  return [{
    id: 'lanc_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
    groupId: null,
    linkedId: linkedId || null,
    categoryId: categoryId || null,
    categoryName: categoryName.trim(),
    categoryType: typeNorm,
    year: currentYear,
    monthIndex: ((currentMonth % 12) + 12) % 12,
    description: descVal,
    installment: installmentRaw || '-',
    value: valNum,
    isPaid: Boolean(isPaid),
    tag: tagVal,
    ...(isRevenue !== undefined ? { isRevenue } : {})
  }];
}

/**
 * Cria par sincronizado de despesa no Cartão de Crédito e receita no Repasse
 * vinculados pelo mesmo linkedId único para neutralidade financeira no dashboard.
 * 
 * @param {Object} params
 * @returns {{ expenses: Array<Object>, revenues: Array<Object>, all: Array<Object> }}
 */
function createExpenseWithRepasseMirror({
  description = '',
  value = 0,
  installment = '-',
  monthIndex = 0,
  year = new Date().getFullYear(),
  cardCategory = null,
  repasseCategory = null,
  shouldPropagate = false,
  tag = ''
} = {}) {
  const generatedExpense = generateTransactionsMultiYear({
    description,
    value,
    installment,
    monthIndex,
    year,
    categoryId: cardCategory ? cardCategory.id : null,
    categoryName: cardCategory ? cardCategory.name : '',
    categoryType: cardCategory ? cardCategory.type : 'Cartão de Crédito',
    isPaid: false,
    shouldPropagate,
    tag
  });

  if (!repasseCategory) {
    return {
      expenses: generatedExpense,
      revenues: [],
      all: [...generatedExpense]
    };
  }

  const cardName = cardCategory ? cardCategory.name : 'Cartão';
  const repasseDesc = `${description} ( ${cardName} )`;

  const generatedRevenue = generateTransactionsMultiYear({
    description: repasseDesc,
    value,
    installment,
    monthIndex,
    year,
    categoryId: repasseCategory.id,
    categoryName: repasseCategory.name,
    categoryType: repasseCategory.type,
    isPaid: false,
    shouldPropagate,
    isRevenue: true,
    tag
  });

  const totalPairs = Math.min(generatedExpense.length, generatedRevenue.length);
  for (let i = 0; i < totalPairs; i++) {
    const linkToken = 'link_' + Date.now() + '_' + i + '_' + Math.random().toString(36).substring(2, 7);
    generatedExpense[i].linkedId = linkToken;
    generatedRevenue[i].linkedId = linkToken;
  }

  return {
    expenses: generatedExpense,
    revenues: generatedRevenue,
    all: [...generatedExpense, ...generatedRevenue]
  };
}

/**
 * EXCLUSÃO EM CASCATA COM SUPORTE A GROUPID E TRANSIÇÃO DE ANOS:
 * @param {Array<Object>} transactions Lista de lançamentos
 * @param {string} transactionId ID do lançamento a excluir
 * @param {boolean} shouldDeleteSubsequent Se true (confirmou), exclui também meses seguintes do mesmo groupId
 * @returns {{ transactions: Array<Object>, deletedCount: number, deletedTarget: Object|null }}
 */
function deleteTransactionCascade(transactions = [], transactionId, shouldDeleteSubsequent = false) {
  const target = transactions.find(t => t.id === transactionId);
  if (!target) {
    return { transactions: [...transactions], deletedCount: 0, deletedTarget: null };
  }

  const targetAbsoluteTime = (Number(target.year) * 12) + Number(target.monthIndex);

  if (shouldDeleteSubsequent) {
    const groupItemsToDelete = new Set();
    const linkedIdsToDelete = new Set();

    transactions.forEach(item => {
      const itemAbsoluteTime = (Number(item.year) * 12) + Number(item.monthIndex);
      const isTarget = item.id === target.id;
      const isFutureGroup = Boolean(target.groupId && item.groupId === target.groupId && itemAbsoluteTime >= targetAbsoluteTime);
      const isLegacyInstallment = Boolean(!target.groupId && target.installment && target.installment.includes('/') &&
        item.categoryName.toLowerCase() === target.categoryName.toLowerCase() &&
        item.description.toLowerCase() === target.description.toLowerCase() &&
        itemAbsoluteTime >= targetAbsoluteTime);

      if (isTarget || isFutureGroup || isLegacyInstallment) {
        groupItemsToDelete.add(item.id);
        if (item.linkedId) linkedIdsToDelete.add(item.linkedId);
      }
    });

    const remaining = transactions.filter(item => {
      if (groupItemsToDelete.has(item.id)) return false;
      if (item.linkedId && linkedIdsToDelete.has(item.linkedId)) return false;
      return true;
    });

    return {
      transactions: remaining,
      deletedCount: transactions.length - remaining.length,
      deletedTarget: target
    };
  } else {
    const remaining = transactions.filter(item => {
      if (item.id === target.id) return false;
      if (target.linkedId && item.linkedId === target.linkedId) return false;
      return true;
    });
    return {
      transactions: remaining,
      deletedCount: transactions.length - remaining.length,
      deletedTarget: target
    };
  }
}

/**
 * Determina com precisão se uma transação pertence ao fluxo de 'Repasse',
 * diferenciando-a categoricamente de receitas legítimas (Salário, Investimentos, etc.).
 * 
 * @param {Object} tx Lançamento a verificar
 * @param {Array<Object>} transactions Lista de lançamentos para consulta de vínculos
 * @returns {boolean}
 */
function isRepasseTransaction(tx, transactions = []) {
  if (!tx) return false;
  const normType = tx.categoryType ? normalizeCategoryType(tx.categoryType) : null;
  if (normType === 'Repasse') return true;
  if (normType === 'Receita') return false;

  if (typeof AppState !== 'undefined' && Array.isArray(AppState.categories)) {
    const cat = AppState.categories.find(c => {
      if (tx.categoryId) return c.id === tx.categoryId;
      return c.name && (c.name.toLowerCase() === (tx.categoryName || '').toLowerCase());
    });
    if (cat && cat.type) {
      const cType = normalizeCategoryType(cat.type);
      if (cType === 'Repasse') return true;
      if (cType === 'Receita') return false;
    }
  }

  // Fallback: se possuir linkedId e a transação espelhada for do Cartão de Crédito
  if (tx.linkedId && Array.isArray(transactions)) {
    const other = transactions.find(o => o.linkedId === tx.linkedId && o.id !== tx.id);
    if (other) {
      const otherType = other.categoryType ? normalizeCategoryType(other.categoryType) : null;
      if (otherType === 'Cartão de Crédito') return true;
    }
  }

  return false;
}

/**
 * EDIÇÃO EM CASCATA COM SUPORTE A GROUPID E TRANSIÇÃO DE ANOS:
 * @param {Array<Object>} transactions Lista de lançamentos
 * @param {string} transactionId ID do lançamento a editar
 * @param {Object} newValues Novos valores { description, value, installment, tag }
 * @param {boolean} shouldPropagateToFuture Se true (confirmou), aplica nos meses seguintes do mesmo groupId
 * @returns {{ transactions: Array<Object>, updatedCount: number }}
 */
function updateTransactionCascade(transactions = [], transactionId, { description, value, installment, tag } = {}, shouldPropagateToFuture = false) {
  const target = transactions.find(t => t.id === transactionId);
  if (!target) {
    return { transactions: [...transactions], updatedCount: 0 };
  }

  const isTargetFraction = Boolean(target.installment && target.installment.includes('/'));
  let isFixedOrVariable = false;
  if (!isTargetFraction) {
    if (target.categoryType) {
      const norm = normalizeCategoryType(target.categoryType);
      isFixedOrVariable = (norm === 'Conta Fixa' || norm === 'Variável Prevista' || norm === 'Receita' || norm === 'Repasse');
    } else if (typeof AppState !== 'undefined' && Array.isArray(AppState.categories)) {
      const cat = AppState.categories.find(c => {
        if (target.categoryId) return c.id === target.categoryId;
        const matchName = c.name.toLowerCase() === (target.categoryName || '').toLowerCase();
        if (!matchName) return false;
        if (target.categoryType) return normalizeCategoryType(c.type) === normalizeCategoryType(target.categoryType);
        return true;
      });
      if (cat) {
        const norm = normalizeCategoryType(cat.type);
        isFixedOrVariable = (norm === 'Conta Fixa' || norm === 'Variável Prevista' || norm === 'Receita' || norm === 'Repasse');
      }
    }
  }

  const targetYear = Number(target.year);
  const targetMonth = Number(target.monthIndex);
  const targetAbsoluteTime = (targetYear * 12) + targetMonth;

  const primaryIdsToUpdate = new Set();
  const linkedUpdatesMap = new Map();

  const isTargetRepasse = isRepasseTransaction(target, transactions);

  let targetCleanBase = '';
  let targetSuffix = '';
  let targetFinalDesc = undefined;

  if (description !== undefined) {
    const rawDesc = String(description).trim();
    if (isTargetRepasse) {
      const suffixMatch = rawDesc.match(/\s*\(\s*[^)]+\s*\)$/);
      if (suffixMatch) {
        targetCleanBase = rawDesc.slice(0, rawDesc.length - suffixMatch[0].length).trim();
        targetSuffix = suffixMatch[0];
      } else {
        targetCleanBase = rawDesc;
        const oldMatch = (target.description || '').match(/\s*\(\s*[^)]+\s*\)$/);
        targetSuffix = oldMatch ? oldMatch[0] : '';
      }
      targetFinalDesc = targetSuffix ? `${targetCleanBase}${targetSuffix}` : targetCleanBase;
    } else {
      targetCleanBase = rawDesc;
      targetFinalDesc = rawDesc;
    }
  }

  const newFractionMatch = installment !== undefined ? String(installment).trim().match(/^(\d+)\s*\/\s*(\d+)$/) : null;
  const newP = newFractionMatch ? parseInt(newFractionMatch[1], 10) : null;
  const newTotal = newFractionMatch ? parseInt(newFractionMatch[2], 10) : null;

  if (newFractionMatch) {
    if (newP <= 0 || newTotal <= 0) {
      throw new Error('Os números da parcela devem ser maiores que zero.');
    }
    if (newP > newTotal) {
      throw new Error('A parcela atual não pode ser maior que o total.');
    }
  }

  // Se for uma conta avulsa sendo editada para parcelada com propagação
  if (shouldPropagateToFuture && newFractionMatch && !target.groupId) {
    target.groupId = 'grp_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
  }

  const pruneIds = new Set();
  const newTransactionsToAdd = [];

  if (shouldPropagateToFuture && newFractionMatch && target.groupId) {
    let maxExistingP = newP;
    transactions.forEach(t => {
      if (t.groupId === target.groupId) {
        const m = String(t.installment || '').match(/^(\d+)\s*\/\s*(\d+)$/);
        if (m) {
          const p = parseInt(m[1], 10);
          if (p > maxExistingP) maxExistingP = p;
          if (p > newTotal) {
            pruneIds.add(t.id);
            if (t.linkedId) {
              const linkedMirror = transactions.find(mItem => mItem.linkedId === t.linkedId && mItem.id !== t.id);
              if (linkedMirror) pruneIds.add(linkedMirror.id);
            }
          }
        }
      }
    });

    if (newTotal > maxExistingP) {
      const targetMirror = target.linkedId ? transactions.find(t => t.linkedId === target.linkedId && t.id !== target.id) : null;
      for (let p = maxExistingP + 1; p <= newTotal; p++) {
        const offset = p - newP;
        const itemMonth = (targetMonth + offset) % 12;
        const itemYear = targetYear + Math.floor((targetMonth + offset) / 12);
        const newLinkedId = targetMirror ? ('link_' + Date.now() + '_' + p + '_' + Math.random().toString(36).substring(2, 7)) : null;

        const newTx = {
          id: 'lanc_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7) + '_' + p,
          groupId: target.groupId,
          linkedId: newLinkedId,
          categoryId: target.categoryId || null,
          categoryName: target.categoryName,
          categoryType: target.categoryType,
          year: itemYear,
          monthIndex: itemMonth,
          description: targetFinalDesc !== undefined ? targetFinalDesc : (description !== undefined ? description : target.description),
          installment: `${p}/${newTotal}`,
          value: value !== undefined ? Number(value) : target.value,
          isPaid: false,
          tag: tag !== undefined ? tag : target.tag,
          ...(target.isRevenue !== undefined ? { isRevenue: target.isRevenue } : {})
        };
        newTransactionsToAdd.push(newTx);

        if (targetMirror) {
          let mirrorSuffix = targetSuffix;
          if (!mirrorSuffix && targetMirror.description) {
            const m = targetMirror.description.match(/\s*\(\s*[^)]+\s*\)$/);
            if (m) mirrorSuffix = m[0];
          }

          const mirrorDesc = isTargetRepasse
            ? targetCleanBase
            : (mirrorSuffix ? `${targetCleanBase}${mirrorSuffix}` : (description !== undefined ? description : (targetMirror.description || newTx.description)));

          const newMirrorTx = {
            id: 'lanc_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7) + '_mir_' + p,
            groupId: targetMirror.groupId || target.groupId,
            linkedId: newLinkedId,
            categoryId: targetMirror.categoryId || null,
            categoryName: targetMirror.categoryName,
            categoryType: targetMirror.categoryType,
            year: itemYear,
            monthIndex: itemMonth,
            description: mirrorDesc,
            installment: `${p}/${newTotal}`,
            value: value !== undefined ? Number(value) : target.value,
            isPaid: false,
            tag: tag !== undefined ? tag : target.tag,
            ...(targetMirror.isRevenue !== undefined ? { isRevenue: targetMirror.isRevenue } : {})
          };
          newTransactionsToAdd.push(newMirrorTx);
        }
      }
    }
  }

  transactions.forEach(item => {
    let shouldUpdate = false;
    if (item.id === target.id) {
      shouldUpdate = true;
    } else if (shouldPropagateToFuture && target.groupId && item.groupId === target.groupId) {
      const itemYear = Number(item.year);
      const itemMonth = Number(item.monthIndex);

      if (isFixedOrVariable) {
        shouldUpdate = (itemYear === targetYear && itemMonth >= targetMonth && itemMonth <= 11);
      } else {
        const itemAbsoluteTime = (itemYear * 12) + itemMonth;
        shouldUpdate = (itemAbsoluteTime >= targetAbsoluteTime);
      }
    }

    if (shouldUpdate && !pruneIds.has(item.id)) {
      primaryIdsToUpdate.add(item.id);

      let itemInstallmentToUse = item.installment;
      if (item.id === target.id) {
        itemInstallmentToUse = installment !== undefined ? installment : item.installment;
      } else if (shouldPropagateToFuture && newFractionMatch) {
        const itemFracMatch = String(item.installment || '').match(/^(\d+)\s*\/\s*(\d+)$/);
        if (itemFracMatch) {
          itemInstallmentToUse = `${itemFracMatch[1]}/${newTotal}`;
        }
      }

      if (item.linkedId) {
        linkedUpdatesMap.set(item.linkedId, {
          sourceId: item.id,
          value: value !== undefined ? Number(value) : item.value,
          installment: itemInstallmentToUse,
          tag: tag !== undefined ? tag : item.tag,
          sourceIsRepasse: isTargetRepasse,
          cleanBaseDescription: targetCleanBase,
          targetSuffix: targetSuffix,
          newDescription: targetFinalDesc !== undefined ? targetFinalDesc : item.description
        });
      }
    }
  });

  let updatedCount = 0;
  const updatedTransactions = [];

  transactions.forEach(item => {
    if (pruneIds.has(item.id)) {
      return;
    }

    if (primaryIdsToUpdate.has(item.id)) {
      updatedCount++;
      let itemInstallment = item.installment;
      if (item.id === target.id) {
        itemInstallment = installment !== undefined ? installment : item.installment;
      } else if (shouldPropagateToFuture && newFractionMatch) {
        const itemFracMatch = String(item.installment || '').match(/^(\d+)\s*\/\s*(\d+)$/);
        if (itemFracMatch) {
          itemInstallment = `${itemFracMatch[1]}/${newTotal}`;
        }
      }

      updatedTransactions.push({
        ...item,
        groupId: target.groupId || item.groupId,
        description: targetFinalDesc !== undefined ? targetFinalDesc : (description !== undefined ? description : item.description),
        value: value !== undefined ? Number(value) : item.value,
        installment: itemInstallment,
        tag: tag !== undefined ? tag : item.tag
      });
      return;
    }

    if (item.linkedId && linkedUpdatesMap.has(item.linkedId)) {
      const updateData = linkedUpdatesMap.get(item.linkedId);
      if (item.id !== updateData.sourceId) {
        updatedCount++;
        let newDesc = item.description;
        if (description !== undefined) {
          const isItemRepasse = isRepasseTransaction(item, transactions);

          if (isItemRepasse) {
            let suffix = updateData.targetSuffix;
            if (!suffix) {
              const oldMatch = (item.description || '').match(/\s*\(\s*[^)]+\s*\)$/);
              suffix = oldMatch ? oldMatch[0] : '';
            }
            newDesc = suffix ? `${updateData.cleanBaseDescription}${suffix}` : updateData.cleanBaseDescription;
          } else {
            newDesc = updateData.cleanBaseDescription;
          }
        }
        updatedTransactions.push({
          ...item,
          description: newDesc,
          value: updateData.value,
          installment: updateData.installment !== undefined ? updateData.installment : item.installment,
          tag: updateData.tag
        });
        return;
      }
    }

    // Se pertence ao mesmo grupo de parcelamento mas ocorreu antes do mês editado, alinha o total de parcelas (denominador)
    if (shouldPropagateToFuture && newFractionMatch && target.groupId && item.groupId === target.groupId) {
      const pastFracMatch = String(item.installment || '').match(/^(\d+)\s*\/\s*(\d+)$/);
      if (pastFracMatch && parseInt(pastFracMatch[2], 10) !== newTotal) {
        updatedCount++;
        const alignedInstallment = `${pastFracMatch[1]}/${newTotal}`;
        updatedTransactions.push({
          ...item,
          installment: alignedInstallment
        });

        // Se tiver espelho vinculado no repasse, alinha também o denominador do espelho
        if (item.linkedId) {
          const mirror = transactions.find(m => m.linkedId === item.linkedId && m.id !== item.id);
          if (mirror) {
            const mFrac = String(mirror.installment || '').match(/^(\d+)\s*\/\s*(\d+)$/);
            if (mFrac && parseInt(mFrac[2], 10) !== newTotal) {
              // Será atualizado quando o loop alcançar o mirror
            }
          }
        }
        return;
      }
    }

    // Se é um espelho de um item anterior cujo denominador precisa ser alinhado
    if (shouldPropagateToFuture && newFractionMatch && item.linkedId) {
      const mainTx = transactions.find(m => m.linkedId === item.linkedId && m.id !== item.id && target.groupId && m.groupId === target.groupId);
      if (mainTx) {
        const mFrac = String(item.installment || '').match(/^(\d+)\s*\/\s*(\d+)$/);
        if (mFrac && parseInt(mFrac[2], 10) !== newTotal) {
          updatedCount++;
          updatedTransactions.push({
            ...item,
            installment: `${mFrac[1]}/${newTotal}`
          });
          return;
        }
      }
    }

    updatedTransactions.push(item);
  });

  if (newTransactionsToAdd.length > 0) {
    updatedTransactions.push(...newTransactionsToAdd);
    updatedCount += newTransactionsToAdd.length;
  }

  return {
    transactions: updatedTransactions,
    updatedCount
  };
}

/**
 * CÁLCULOS E FILTROS BASEADOS EM ANO E MÊS:
 * Soma totais de receitas, despesas, saldo previsto e totais por categoria
 * cruzando e filtrando estritamente monthIndex E year.
 * 
 * @param {Array<Object>} transactions
 * @param {Array<Object>} categories
 * @param {number} monthIndex
 * @param {number} year
 * @returns {{
 *   totalReceitas: number,
 *   totalDespesas: number,
 *   saldoPrevisto: number,
 *   totalLancamentos: number,
 *   categoryTotals: Map<string, number>
 * }}
 */
function calculateTotalsByMonthAndYear(transactions = [], categories = [], monthIndex = 0, year = new Date().getFullYear()) {
  const targetMonth = Number(monthIndex);
  const targetYear = Number(year);

  let totalReceitas = 0;
  let totalDespesas = 0;
  let totalLancamentos = 0;
  const categoryTotals = new Map();

  const categoryTypeMap = new Map();
  const categoryCompositeTypeMap = new Map();
  const categoryIdTypeMap = new Map();
  const validCategoryNames = new Set();
  const validCategoryIds = new Set();
  const hasCategoriesFilter = Array.isArray(categories) && categories.length > 0;

  if (hasCategoriesFilter) {
    categories.forEach(c => {
      if (c && c.name) {
        const norm = normalizeCategoryType(c.type);
        const nameLower = c.name.trim().toLowerCase();
        categoryTypeMap.set(nameLower, norm);
        categoryCompositeTypeMap.set(`${nameLower}__${norm.toLowerCase()}`, norm);
        validCategoryNames.add(nameLower);
        if (c.id) {
          categoryIdTypeMap.set(c.id, norm);
          validCategoryIds.add(c.id);
        }
      }
    });
  }

  if (Array.isArray(transactions)) {
    transactions.forEach(t => {
      if (Number(t.monthIndex) === targetMonth && Number(t.year) === targetYear) {
        const catNameKey = (t.categoryName || '').trim().toLowerCase();
        const normTxType = t.categoryType ? normalizeCategoryType(t.categoryType) : null;
        const compKey = normTxType ? `${catNameKey}__${normTxType.toLowerCase()}` : '';

        const hasValidCategory = t.categoryId
          ? validCategoryIds.has(t.categoryId)
          : (compKey ? categoryCompositeTypeMap.has(compKey) : validCategoryNames.has(catNameKey));

        // Se uma lista de categorias foi fornecida, ignora lançamentos órfãos de categorias inexistentes
        if (hasCategoriesFilter && !hasValidCategory) {
          return;
        }

        totalLancamentos++;
        const type = normTxType 
          || (t.categoryId ? categoryIdTypeMap.get(t.categoryId) : null)
          || (compKey ? categoryCompositeTypeMap.get(compKey) : null)
          || categoryTypeMap.get(catNameKey) 
          || 'Conta Fixa';
        const val = Number(t.value) || 0;

        const prevCatTotal = categoryTotals.get(catNameKey) || 0;
        categoryTotals.set(catNameKey, Math.round((prevCatTotal + val) * 100) / 100);

        const isItemRevenue = Boolean(t.isRevenue === true || type === 'Receita' || type === 'Repasse');
        if (isItemRevenue) {
          totalReceitas += val;
        } else {
          totalDespesas += val;
        }
      }
    });
  }

  totalReceitas = Math.round(totalReceitas * 100) / 100;
  totalDespesas = Math.round(totalDespesas * 100) / 100;
  const saldoPrevisto = Math.round((totalReceitas - totalDespesas) * 100) / 100;

  return {
    totalReceitas,
    totalDespesas,
    saldoPrevisto,
    totalLancamentos,
    categoryTotals
  };
}

// --- MÓDULO: js/cloud.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - AUTENTICAÇÃO FIREBASE & SINCRONIZAÇÃO REST RTDB (ETAPA 3)
 * - Firebase Authentication (Google) via SDK oficial CDN v13.5.0
 * - Isolamento rigoroso por UID vs Modo Local (sem login e file:///)
 * - Sincronização REST em /users/{uid}/financas com X-Firebase-ETag / If-Match
 * - Otimização de franquia Spark via lastUpdated.json, areStatesEqual e print=silent
 * =============================================================================
 */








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

function setFirebaseSdkLoader(customLoader) {
  firebaseSdkLoader = typeof customLoader === 'function' ? customLoader : defaultFirebaseSdkLoader;
}

function setProtocolForTests(proto) {
  protocolOverrideForTests = (proto === null || proto === undefined) ? null : String(proto);
}

function isFileProtocolEnvironment() {
  if (protocolOverrideForTests !== null) {
    return protocolOverrideForTests === 'file:';
  }
  if (typeof window === 'undefined' || !window.location) return false;
  return window.location.protocol === 'file:';
}

function getCurrentAuthUser() {
  return currentAuthUser ? { ...currentAuthUser } : null;
}

function getAuthStateSnapshot() {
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

function getCachedRemoteLastUpdated() {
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
function cancelPendingCloudOperations() {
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
function refreshUI() {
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
function applySessionScope(targetUid, { updateCrossTabMarker = true, forceReload = false } = {}) {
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

function renderCloudAuthUI() {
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

async function initFirebaseAuth() {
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

async function signInWithGoogle() {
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

async function signOutGoogle(options = {}) {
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
function areStatesEqual(localState, remoteRecord) {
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

function resetStartupSyncLock() {
  isCheckingStartupCloud = false;
}

/**
 * Verificação inteligente na inicialização, no login e ao retornar o foco à aba.
 * Consulta primeiro /lastUpdated.json (~15 bytes) para economizar franquia gratuita.
 */
async function checkAndSyncCloudOnStartup({ silent = true, showNotification = true, force = false } = {}) {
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

async function syncToCloud() {
  return performCloudUpload({ mode: 'manual' });
}

async function executeAutoCloudSync() {
  return performCloudUpload({ mode: 'auto' });
}

const debouncedAutoCloudSync = debounce(executeAutoCloudSync, 3000);

function triggerCloudSync() {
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

async function syncFromCloud() {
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
function handleCrossTabStorageEvent(event) {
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

function loadCloudCredentials() {
  renderCloudAuthUI();
}

function saveCloudCredentials() {
  renderCloudAuthUI();
}

function setupCloudFocusListener() {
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

function resetFirebaseAuthForTests() {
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

// --- MÓDULO: js/router.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - ROTEADOR SPA (SINGLE PAGE APPLICATION)
 * =============================================================================
 */




function closeMobileSidebar() {
  if (DOM.sidebar) {
    DOM.sidebar.classList.remove('sidebar-open');
    DOM.sidebar.classList.remove('open');
  }
  if (DOM.sidebarOverlay) {
    DOM.sidebarOverlay.classList.remove('active');
  }
}

function resetAllForms() {
  if (typeof window !== 'undefined' && typeof window.Financas?.cancelEditingTransaction === 'function') {
    window.Financas.cancelEditingTransaction();
  }

  if (DOM.categoryForm) DOM.categoryForm.reset();
  if (DOM.transactionForm) DOM.transactionForm.reset();

  if (DOM.nameError) DOM.nameError.textContent = '';
  if (DOM.typeError) DOM.typeError.textContent = '';
  if (DOM.categoryNameInput) DOM.categoryNameInput.style.borderColor = '';
  if (DOM.categoryTypeSelect) DOM.categoryTypeSelect.style.borderColor = '';

  if (DOM.transDescError) DOM.transDescError.textContent = '';
  if (DOM.transInstallmentError) DOM.transInstallmentError.textContent = '';
  if (DOM.transValueError) DOM.transValueError.textContent = '';
  if (DOM.transDescriptionInput) DOM.transDescriptionInput.style.borderColor = '';
  if (DOM.transInstallmentInput) DOM.transInstallmentInput.style.borderColor = '';
  if (DOM.transValueInput) DOM.transValueInput.style.borderColor = '';
}

function navigateTo(route, categoryId = null) {
  closeMobileSidebar();
  resetAllForms();
  AppState.currentRoute = route;
  AppState.activeCategoryId = categoryId;

  DOM.fixedNavLinks.forEach(link => {
    if (link.getAttribute('data-route') === route) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  document.querySelectorAll('.category-item-link').forEach(link => {
    if (route === 'category' && link.getAttribute('data-category-id') === categoryId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  if (DOM.viewDashboard) DOM.viewDashboard.classList.remove('active');
  if (DOM.viewConfiguracoes) DOM.viewConfiguracoes.classList.remove('active');
  if (DOM.viewCategoryDetail) DOM.viewCategoryDetail.classList.remove('active');

  if (route === 'dashboard') {
    if (DOM.headerTitle) DOM.headerTitle.textContent = 'Dashboard';
    if (DOM.viewDashboard) DOM.viewDashboard.classList.add('active');
    if (typeof window !== 'undefined' && typeof window.Financas?.renderDashboard === 'function') {
      window.Financas.renderDashboard();
    }
  } else if (route === 'configuracoes') {
    if (DOM.headerTitle) DOM.headerTitle.textContent = 'Configurações';
    if (DOM.viewConfiguracoes) DOM.viewConfiguracoes.classList.add('active');
    if (typeof window !== 'undefined' && typeof window.Financas?.renderCategoryTable === 'function') {
      window.Financas.renderCategoryTable();
    }
    if (typeof window !== 'undefined' && typeof window.Financas?.loadCloudCredentials === 'function') {
      window.Financas.loadCloudCredentials();
    }
  } else if (route === 'category' && categoryId) {
    const category = AppState.categories.find(c => c.id === categoryId);
    if (category) {
      if (DOM.headerTitle) DOM.headerTitle.textContent = category.name;
      if (DOM.viewCategoryDetail) DOM.viewCategoryDetail.classList.add('active');
      if (typeof window !== 'undefined' && typeof window.Financas?.setupCategoryDetailView === 'function') {
        window.Financas.setupCategoryDetailView(category);
      }
    } else {
      navigateTo('configuracoes');
    }
  }

  if (window.innerWidth <= 768 && DOM.sidebar) {
    DOM.sidebar.classList.remove('open');
  }
}

// --- MÓDULO: js/sidebar.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - SIDEBAR DINÂMICA
 * =============================================================================
 */








function rebuildSidebar() {
  if (!DOM.dynamicCategorySections) return;
  DOM.dynamicCategorySections.innerHTML = '';
  const matchedCategoryIds = new Set();

  CATEGORY_TYPES.forEach(typeObj => {
    const categoriesOfType = AppState.categories.filter(c => {
      const match = normalizeCategoryType(c.type) === typeObj.id;
      if (match) matchedCategoryIds.add(c.id);
      return match;
    });

    const groupContainer = document.createElement('div');
    groupContainer.className = 'nav-section';

    const groupHeader = document.createElement('div');
    groupHeader.className = 'type-group-header';
    groupHeader.innerHTML = `
      <span>${escapeHTML(typeObj.label)}</span>
      <span class="type-badge-count">${categoriesOfType.length}</span>
    `;
    groupContainer.appendChild(groupHeader);

    if (categoriesOfType.length === 0) {
      const emptyHint = document.createElement('div');
      emptyHint.className = 'type-empty-hint';
      emptyHint.textContent = 'Nenhuma cadastrada';
      groupContainer.appendChild(emptyHint);
    } else {
      const list = document.createElement('ul');
      list.className = 'nav-list';

      categoriesOfType.forEach(cat => {
        const li = document.createElement('li');
        const isActive = (AppState.currentRoute === 'category' && AppState.activeCategoryId === cat.id);

        li.innerHTML = `
          <button class="category-item-link ${isActive ? 'active' : ''}" data-category-id="${escapeHTML(cat.id)}" title="${escapeHTML(cat.name)}">
            <span class="category-bullet"></span>
            <span>${escapeHTML(cat.name)}</span>
          </button>
        `;

        li.querySelector('button').addEventListener('click', () => {
          navigateTo('category', cat.id);
        });

        list.appendChild(li);
      });

      groupContainer.appendChild(list);
    }

    DOM.dynamicCategorySections.appendChild(groupContainer);
  });

  const remainingCategories = AppState.categories.filter(c => !matchedCategoryIds.has(c.id));
  if (remainingCategories.length > 0) {
    const extraGroup = document.createElement('div');
    extraGroup.className = 'nav-section';

    const extraHeader = document.createElement('div');
    extraHeader.className = 'type-group-header';
    extraHeader.innerHTML = `
      <span>Outras Categorias</span>
      <span class="type-badge-count">${remainingCategories.length}</span>
    `;
    extraGroup.appendChild(extraHeader);

    const extraList = document.createElement('ul');
    extraList.className = 'nav-list';

    remainingCategories.forEach(cat => {
      const li = document.createElement('li');
      const isActive = (AppState.currentRoute === 'category' && AppState.activeCategoryId === cat.id);

      li.innerHTML = `
        <button class="category-item-link ${isActive ? 'active' : ''}" data-category-id="${escapeHTML(cat.id)}" title="${escapeHTML(cat.name)}">
          <span class="category-bullet"></span>
          <span>${escapeHTML(cat.name)}</span>
        </button>
      `;

      li.querySelector('button').addEventListener('click', () => {
        navigateTo('category', cat.id);
      });

      extraList.appendChild(li);
    });

    extraGroup.appendChild(extraList);
    DOM.dynamicCategorySections.appendChild(extraGroup);
  }
}

// --- MÓDULO: js/dashboard.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - DASHBOARD CONSOLIDADO & DRAWER DE FILTROS
 * =============================================================================
 */











/**
 * Retorna as categorias ativas no Dashboard de acordo com os filtros selecionados no Drawer.
 * Se nenhum filtro estiver ativo, retorna todas as categorias.
 * @returns {Array<Object>}
 */
function getFilteredCategoriesForDashboard() {
  const selectedTypes = AppState.selectedTypeFilters;
  if (!selectedTypes || selectedTypes.size === 0) {
    return AppState.categories;
  }
  return AppState.categories.filter(c => {
    const norm = normalizeCategoryType(c.type);
    const isCustom = !CATEGORY_TYPES.some(t => normalizeCategoryType(c.type) === t.id);
    return selectedTypes.has(norm) || (isCustom && selectedTypes.has('Outras Despesas'));
  });
}

/**
 * Renderiza os 4 cartões de métricas do topo do Dashboard considerando os filtros ativos.
 * @param {number} currentMonth
 * @param {number} currentYear
 * @returns {Object} Resumo com os totais calculados
 */
function renderDashboardMetrics(currentMonth, currentYear) {
  const monthName = MONTH_NAMES[currentMonth];
  const isFiltered = Boolean(AppState.selectedTypeFilters && AppState.selectedTypeFilters.size > 0);
  const filteredCategories = getFilteredCategoriesForDashboard();

  let summary;
  if (isFiltered && filteredCategories.length === 0) {
    summary = {
      totalReceitas: 0,
      totalDespesas: 0,
      saldoPrevisto: 0,
      totalLancamentos: 0,
      categoryTotals: new Map()
    };
  } else {
    summary = calculateTotalsByMonthAndYear(AppState.transactions, filteredCategories, currentMonth, currentYear);
  }

  if (DOM.dashboardMetrics) {
    DOM.dashboardMetrics.innerHTML = `
      <div class="metric-card">
        <div class="metric-card-header">
          <span class="metric-card-title">Total de Receitas</span>
          <span class="badge badge-receita">${monthName}/${currentYear}</span>
        </div>
        <div class="metric-card-val" style="color: var(--success);">${formatCurrency(summary.totalReceitas)}</div>
        <div class="metric-card-sub">${isFiltered ? 'Entradas nos tipos filtrados' : 'Entradas no período'}</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-header">
          <span class="metric-card-title">Total de Despesas</span>
          <span class="badge badge-fixa">${monthName}/${currentYear}</span>
        </div>
        <div class="metric-card-val" style="color: var(--danger);">${formatCurrency(summary.totalDespesas)}</div>
        <div class="metric-card-sub">${isFiltered ? 'Despesas nos tipos filtrados' : 'Contas, cartões e variáveis'}</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-header">
          <span class="metric-card-title">Saldo Previsto</span>
          <span class="badge ${summary.saldoPrevisto >= 0 ? 'badge-receita' : 'badge-fixa'}">${monthName}/${currentYear}</span>
        </div>
        <div class="metric-card-val" style="color: ${summary.saldoPrevisto >= 0 ? 'var(--success)' : 'var(--danger)'};">
          ${formatCurrency(summary.saldoPrevisto)}
        </div>
        <div class="metric-card-sub">${isFiltered ? 'Saldo dos tipos filtrados' : 'Receitas - Despesas'}</div>
      </div>

      <div class="metric-card">
        <div class="metric-card-header">
          <span class="metric-card-title">Lançamentos</span>
          <span class="badge badge-variavel">${monthName}/${currentYear}</span>
        </div>
        <div class="metric-card-val">${summary.totalLancamentos}</div>
        <div class="metric-card-sub">${isFiltered ? 'Itens nos tipos filtrados' : 'Itens no mês e ano selecionados'}</div>
      </div>
    `;
  }

  if (DOM.dashCategoryCount) {
    if (isFiltered) {
      DOM.dashCategoryCount.textContent = `${filteredCategories.length} de ${AppState.categories.length} categorias (${AppState.selectedTypeFilters.size} tipos filtrados)`;
    } else {
      DOM.dashCategoryCount.textContent = `${AppState.categories.length} ${AppState.categories.length === 1 ? 'categoria cadastrada' : 'categorias cadastradas'}`;
    }
  }

  return summary;
}

function renderDashboard() {
  const currentMonth = Number(AppState.selectedMonthIndex);
  const currentYear = Number(AppState.selectedYear);
  const monthName = MONTH_NAMES[currentMonth];
  
  if (DOM.dashMonthLabel) {
    DOM.dashMonthLabel.textContent = `Mês de referência: ${monthName} de ${currentYear} • ${AppState.categories.length} categorias cadastradas`;
  }

  // Sincroniza abas de meses no Dashboard
  if (DOM.dashMonthTabsBar) {
    DOM.dashMonthTabsBar.querySelectorAll('.month-tab').forEach(tab => {
      const tabMonth = parseInt(tab.getAttribute('data-month'), 10);
      if (tabMonth === currentMonth) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
  }

  // 1. Métricas do Topo
  renderDashboardMetrics(currentMonth, currentYear);

  // 2. Renderiza as Tabelas no formato Planilha
  renderDashboardTables(currentMonth, currentYear);
}

/**
 * Renderiza o layout de planilha financeira: tabelas empilhadas verticalmente por Tipo
 */
function renderDashboardTables(currentMonth, currentYear) {
  if (!DOM.dashboardTablesContainer) return;
  DOM.dashboardTablesContainer.innerHTML = '';

  if (AppState.categories.length === 0) {
    DOM.dashboardTablesContainer.innerHTML = `
      <div class="empty-state" style="padding: 40px 20px;">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 12px; opacity: 0.5;">
          <rect width="18" height="18" x="3" y="3" rx="2"/>
          <path d="M3 9h18M9 21V9"/>
        </svg>
        <p class="empty-title">Nenhuma categoria cadastrada ainda</p>
        <p class="empty-desc">Cadastre suas categorias em Configurações para visualizar a planilha consolidada.</p>
      </div>
    `;
    return;
  }

  const processedCategoryIds = new Set();

  CATEGORY_TYPES.forEach(typeObj => {
    const categoriesOfType = AppState.categories.filter(c => {
      const match = normalizeCategoryType(c.type) === typeObj.id;
      if (match) processedCategoryIds.add(c.id);
      return match;
    });

    if (categoriesOfType.length === 0) return;

    renderSpreadsheetBlock(typeObj.id, typeObj.label, categoriesOfType, Boolean(typeObj.isRevenue), currentMonth, currentYear);
  });

  const remainingCategories = AppState.categories.filter(c => !processedCategoryIds.has(c.id));
  if (remainingCategories.length > 0) {
    renderSpreadsheetBlock('Outras Despesas', 'Outras Despesas', remainingCategories, false, currentMonth, currentYear);
  }

  applyTypeFilters();
}

/**
 * Constrói uma tabela individual de bloco de planilha para um determinado Tipo de Categoria
 */
function renderSpreadsheetBlock(typeId, groupTitle, categories, isRevenue, currentMonth, currentYear) {
  let blockTotal = 0;

  const card = document.createElement('div');
  card.className = 'sheet-table-card';
  card.setAttribute('data-type-id', typeId || groupTitle);
  card.setAttribute('data-type-label', groupTitle);

  const table = document.createElement('table');
  table.className = 'sheet-table';

  table.innerHTML = `
    <thead>
      <tr class="sheet-group-header-row">
        <th colspan="3">
          <div class="sheet-group-title-content">
            <span class="sheet-group-name">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect width="18" height="18" x="3" y="3" rx="2"/>
                <path d="M3 9h18M9 21V9"/>
              </svg>
              ${escapeHTML(groupTitle)}
            </span>
            <span class="sheet-group-badge">${categories.length} ${categories.length === 1 ? 'item' : 'itens'}</span>
          </div>
        </th>
      </tr>
      <tr class="sheet-cols-header-row">
        <th style="width: 70px; text-align: center;">Situação</th>
        <th>Nome da Categoria</th>
        <th style="text-align: right; width: 180px;">Valor Total</th>
      </tr>
    </thead>
  `;

  const tbody = document.createElement('tbody');

  categories.forEach(cat => {
    const catTransactions = AppState.transactions.filter(t => {
      const matchCat = t.categoryId 
        ? (t.categoryId === cat.id) 
        : (t.categoryName.trim().toLowerCase() === cat.name.trim().toLowerCase() &&
           (t.categoryType ? normalizeCategoryType(t.categoryType) === normalizeCategoryType(cat.type) : true));
      return matchCat && Number(t.monthIndex) === currentMonth && Number(t.year) === currentYear;
    });

    const catTotal = catTransactions.reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
    blockTotal += catTotal;

    const hasTransactions = catTransactions.length > 0;
    const allPaid = hasTransactions && catTransactions.every(t => t.isPaid === true);

    const tr = document.createElement('tr');
    tr.setAttribute('data-category-name', cat.name.toLowerCase());

    tr.innerHTML = `
      <td style="text-align: center;">
        <input 
          type="checkbox" 
          class="sheet-cat-checkbox" 
          data-category-id="${escapeHTML(cat.id)}"
          ${allPaid ? 'checked' : ''}
          ${!hasTransactions ? 'disabled title="Sem lançamentos neste mês"' : 'title="Marcar lançamentos deste mês como pagos/pendentes"'}
        />
      </td>
      <td class="destaque-nome">
        <button type="button" class="sheet-cat-btn destaque-nome" data-category-id="${escapeHTML(cat.id)}" title="Acessar lançamentos de ${escapeHTML(cat.name)}">
          <span class="destaque-nome">${escapeHTML(cat.name)}</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="opacity: 0.5;">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </td>
      <td style="text-align: right;" class="sheet-val-cell destaque-valor">
        <strong class="destaque-valor">${formatCurrency(catTotal)}</strong>
      </td>
    `;

    tr.querySelector('.sheet-cat-btn').addEventListener('click', () => {
      navigateTo('category', cat.id);
    });

    const chk = tr.querySelector('.sheet-cat-checkbox');
    if (hasTransactions) {
      chk.addEventListener('change', (e) => {
        const isChecked = e.target.checked;
        catTransactions.forEach(t => {
          t.isPaid = isChecked;
        });
        saveTransactions(AppState.transactions);
        triggerCloudSync();
        showToast(`${cat.name}: status atualizado para ${isChecked ? 'pago' : 'pendente'}.`);
      });
    }

    tbody.appendChild(tr);
  });

  table.appendChild(tbody);

  const tfoot = document.createElement('tfoot');
  const subtotalClass = isRevenue ? 'subtotal-val-receita' : 'subtotal-val-despesa';

  tfoot.innerHTML = `
    <tr class="sheet-subtotal-row">
      <td colspan="2" style="font-weight: 600; color: var(--text-secondary);">
        Subtotal ${escapeHTML(groupTitle)}
      </td>
      <td style="text-align: right;" class="destaque-valor ${subtotalClass}">
        ${formatCurrency(blockTotal)}
      </td>
    </tr>
  `;

  table.appendChild(tfoot);

  const tableResponsive = document.createElement('div');
  tableResponsive.className = 'table-responsive';
  tableResponsive.appendChild(table);

  card.appendChild(tableResponsive);
  DOM.dashboardTablesContainer.appendChild(card);
}

/**
 * Renderiza dinamicamente a lista de checkboxes de tipos no Drawer
 */
function renderDrawerTypeFilters() {
  if (!DOM.drawerTiposList) return;
  DOM.drawerTiposList.innerHTML = '';

  const registeredTypes = new Map();

  CATEGORY_TYPES.forEach(t => {
    const count = AppState.categories.filter(c => normalizeCategoryType(c.type) === t.id).length;
    registeredTypes.set(t.id, { id: t.id, label: t.label, count });
  });

  const customCats = AppState.categories.filter(c => !CATEGORY_TYPES.some(t => normalizeCategoryType(c.type) === t.id));
  if (customCats.length > 0) {
    registeredTypes.set('Outras Despesas', { id: 'Outras Despesas', label: 'Outras Despesas', count: customCats.length });
  }

  registeredTypes.forEach(typeInfo => {
    const isChecked = AppState.selectedTypeFilters.has(typeInfo.id);

    const labelItem = document.createElement('label');
    labelItem.className = 'drawer-checkbox-item';
    labelItem.innerHTML = `
      <div class="drawer-checkbox-label">
        <input 
          type="checkbox" 
          class="drawer-checkbox" 
          value="${escapeHTML(typeInfo.id)}"
          ${isChecked ? 'checked' : ''}
        />
        <span>${escapeHTML(typeInfo.label)}</span>
      </div>
      <span class="type-badge-count">${typeInfo.count}</span>
    `;

    const checkbox = labelItem.querySelector('.drawer-checkbox');
    checkbox.addEventListener('change', (e) => {
      const val = e.target.value;
      if (e.target.checked) {
        AppState.selectedTypeFilters.add(val);
      } else {
        AppState.selectedTypeFilters.delete(val);
      }
      applyTypeFilters();
    });

    DOM.drawerTiposList.appendChild(labelItem);
  });
}

/**
 * Aplica a filtragem por Tipo de Categoria nas tabelas do Dashboard
 */
function applyTypeFilters() {
  const selectedTypes = AppState.selectedTypeFilters;
  const tableCards = document.querySelectorAll('#dashboardTablesContainer .sheet-table-card');

  if (DOM.btnAbrirFiltros) {
    if (selectedTypes.size > 0) {
      DOM.btnAbrirFiltros.classList.add('has-active-filter');
      DOM.btnAbrirFiltros.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
        </svg>
        <span>Filtros (${selectedTypes.size})</span>
      `;
    } else {
      DOM.btnAbrirFiltros.classList.remove('has-active-filter');
      DOM.btnAbrirFiltros.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
        </svg>
        <span>Filtros</span>
      `;
    }
  }

  tableCards.forEach(card => {
    const cardTypeId = card.getAttribute('data-type-id');
    const cardTypeLabel = card.getAttribute('data-type-label');

    if (selectedTypes.size === 0) {
      card.style.display = '';
    } else {
      const isMatch = selectedTypes.has(cardTypeId) || selectedTypes.has(cardTypeLabel);
      if (isMatch) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    }
  });

  const currentMonth = Number(AppState.selectedMonthIndex);
  const currentYear = Number(AppState.selectedYear);
  renderDashboardMetrics(currentMonth, currentYear);
}

/**
 * Limpa todos os filtros ativos e restaura a visualização de todas as tabelas
 */
function clearTypeFilters() {
  AppState.selectedTypeFilters.clear();
  if (DOM.drawerTiposList) {
    DOM.drawerTiposList.querySelectorAll('.drawer-checkbox').forEach(cb => {
      cb.checked = false;
    });
  }
  applyTypeFilters();
  showToast('Filtros limpos. Exibindo todos os tipos.');
}

/**
 * Abre o Menu Lateral (Drawer) de Filtros
 */
function openFiltersDrawer() {
  renderDrawerTypeFilters();
  if (DOM.overlayFiltros) DOM.overlayFiltros.classList.add('open');
  if (DOM.drawerFiltros) DOM.drawerFiltros.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/**
 * Fecha o Menu Lateral (Drawer) de Filtros
 */
function closeFiltersDrawer() {
  if (DOM.overlayFiltros) DOM.overlayFiltros.classList.remove('open');
  if (DOM.drawerFiltros) DOM.drawerFiltros.classList.remove('open');
  document.body.style.overflow = '';
}

// --- MÓDULO: js/charts.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - VISUALIZAÇÃO GRÁFICA (MENSAL E ANUAL)
 * Gráficos em SVG puro (Donut Chart, Ranking de Barras e Evolução dos 12 Meses)
 * 100% nativo, zero dependências externas, compatível com file:/// e offline.
 * =============================================================================
 */







const CHART_PALETTE = [
  '#3b82f6', // Azul (Primary)
  '#ef4444', // Vermelho (Danger)
  '#10b981', // Verde (Success)
  '#f59e0b', // Âmbar (Warning)
  '#8b5cf6', // Roxo (Purple)
  '#06b6d4', // Ciano (Info)
  '#ec4899', // Rosa
  '#14b8a6', // Teal
  '#f97316', // Laranja
  '#6366f1', // Índigo
  '#84cc16', // Lima
  '#e11d48'  // Carmim
];

let currentPeriodMode = 'month'; // 'month' | 'year'
let currentGroupMode = 'category'; // 'category' | 'type' | 'tag'
let currentChartMonthIndex = null;

/**
 * Calcula dados agregados de despesas para renderização gráfica
 */
function createCategoryResolver(categories = []) {
  const catIdMap = new Map();
  const catCompositeMap = new Map();
  const catNameMap = new Map();

  (categories || []).forEach(c => {
    if (c.id) catIdMap.set(String(c.id), c);
    if (c.name) {
      const nameKey = String(c.name).trim().toLowerCase();
      const typeKey = normalizeCategoryType(c.type).toLowerCase();
      catCompositeMap.set(`${nameKey}__${typeKey}`, c);
      if (!catNameMap.has(nameKey)) {
        catNameMap.set(nameKey, c);
      }
    }
  });

  return (t) => {
    if (t.categoryId && catIdMap.has(String(t.categoryId))) {
      return catIdMap.get(String(t.categoryId));
    }
    if (t.categoryName) {
      const nameKey = String(t.categoryName).trim().toLowerCase();
      if (t.categoryType) {
        const typeKey = normalizeCategoryType(t.categoryType).toLowerCase();
        const comp = catCompositeMap.get(`${nameKey}__${typeKey}`);
        if (comp) return comp;
      }
      return catNameMap.get(nameKey) || null;
    }
    return null;
  };
}

function calculateExpensesChartData(transactions, categories, {
  periodMode = 'month',
  groupMode = 'category',
  monthIndex = AppState.selectedMonthIndex,
  year = AppState.selectedYear
} = {}) {
  const targetYear = Number(year);
  const targetMonth = Number(monthIndex);
  const resolveCategory = createCategoryResolver(categories);

  // Filtra transações do ano e (opcionalmente) do mês selecionado
  const filtered = (transactions || []).filter(t => {
    if (Number(t.year) !== targetYear) return false;
    if (periodMode === 'month' && Number(t.monthIndex) !== targetMonth) return false;

    const val = Number(t.value) || 0;
    if (val === 0) return false;

    const cat = resolveCategory(t);
    const rawType = cat ? cat.type : t.categoryType;
    const normType = rawType ? normalizeCategoryType(rawType) : null;
    const typeConfig = normType ? CATEGORY_TYPES.find(ct => ct.id === normType) : null;
    const isRev = typeConfig 
      ? Boolean(typeConfig.isRevenue) 
      : Boolean(t.isRevenue === true || normType === 'Receita' || normType === 'Repasse');

    if (isRev) return false;
    return true;
  });

  // Agrupamento por Categoria, Tipo de Conta ou Tag
  const groups = new Map();

  filtered.forEach(t => {
    const val = Number(t.value) || 0;
    const cat = resolveCategory(t);

    let key = '';
    let label = '';

    if (groupMode === 'category') {
      key = cat ? String(cat.id) : (t.categoryName ? String(t.categoryName).trim() : 'Outros');
      label = cat ? cat.name : (t.categoryName ? String(t.categoryName).trim() : 'Outros');
    } else if (groupMode === 'type') {
      const rawType = cat ? cat.type : t.categoryType;
      const normType = rawType ? normalizeCategoryType(rawType) : 'Outras Despesas';
      key = normType;
      label = normType;
    } else if (groupMode === 'tag') {
      const rawTag = (t.tag && typeof t.tag === 'string') ? t.tag.trim() : '';
      if (rawTag) {
        key = rawTag;
        label = rawTag;
      } else {
        const rawType = cat ? cat.type : t.categoryType;
        const normType = rawType ? normalizeCategoryType(rawType) : 'Conta Fixa';
        key = normType;
        label = normType;
      }
    }

    if (!groups.has(key)) {
      groups.set(key, { key, label, total: 0 });
    }
    groups.get(key).total += val;
  });

  // Arredonda os totais dos grupos a 2 casas decimais
  groups.forEach(g => {
    g.total = Math.round(g.total * 100) / 100;
  });

  // Total líquido de todas as despesas computadas (incluindo estornos e saldos negativos)
  const allGroupsRawTotal = Array.from(groups.values()).reduce((acc, curr) => acc + curr.total, 0);
  const totalExpenses = Math.max(Math.round(allGroupsRawTotal * 100) / 100, 0);

  // Converte para lista ordenada por maior valor positivo (itens com saldo <= 0 não ocupam fatia positiva no Donut)
  const items = Array.from(groups.values())
    .filter(g => g.total > 0)
    .sort((a, b) => b.total - a.total);

  // Base para distribuição das fatias da rosca e barras de progresso (soma das despesas positivas)
  const positiveGrossTotal = items.reduce((acc, curr) => acc + curr.total, 0);
  const baseForDistribution = positiveGrossTotal > 0 ? positiveGrossTotal : totalExpenses;

  // Calcula percentuais e cores garantindo limite de 100%
  items.forEach((item, idx) => {
    item.percentage = baseForDistribution > 0 ? Math.min((item.total / baseForDistribution) * 100, 100) : 0;
    item.color = CHART_PALETTE[idx % CHART_PALETTE.length];
  });

  return {
    items,
    totalExpenses,
    count: filtered.length,
    periodMode,
    groupMode,
    year: targetYear,
    monthIndex: targetMonth
  };
}

/**
 * Calcula a evolução das despesas e receitas nos 12 meses do ano
 */
function calculateMonthlyEvolutionData(transactions, categories, year = AppState.selectedYear) {
  const targetYear = Number(year);
  const resolveCategory = createCategoryResolver(categories);

  const monthlyTotals = Array.from({ length: 12 }, (_, i) => ({
    monthIndex: i,
    monthName: MONTH_NAMES[i],
    monthShort: MONTH_SHORT[i],
    expenses: 0,
    revenues: 0
  }));

  (transactions || []).forEach(t => {
    if (Number(t.year) !== targetYear) return;
    const m = Number(t.monthIndex);
    if (m < 0 || m > 11) return;

    const val = Number(t.value) || 0;
    if (val === 0) return;

    const cat = resolveCategory(t);
    const rawType = cat ? cat.type : t.categoryType;
    const normType = rawType ? normalizeCategoryType(rawType) : null;
    const typeConfig = normType ? CATEGORY_TYPES.find(ct => ct.id === normType) : null;
    const isRev = typeConfig 
      ? Boolean(typeConfig.isRevenue) 
      : Boolean(t.isRevenue === true || normType === 'Receita' || normType === 'Repasse');

    if (isRev) {
      monthlyTotals[m].revenues += val;
    } else {
      monthlyTotals[m].expenses += val;
    }
  });

  monthlyTotals.forEach(m => {
    m.expenses = Math.round(Math.max(m.expenses, 0) * 100) / 100;
    m.revenues = Math.round(Math.max(m.revenues, 0) * 100) / 100;
  });

  const maxExpense = Math.max(...monthlyTotals.map(m => m.expenses), 1);

  return {
    year: targetYear,
    monthlyTotals,
    maxExpense
  };
}

/**
 * Gera o SVG do gráfico de rosca (Donut Chart)
 */
function renderDonutChartSVG(items, totalExpenses) {
  const radius = 80;
  const strokeWidth = 24;
  const cx = 120;
  const cy = 120;
  const circumference = 2 * Math.PI * radius; // ~502.65

  if (!items || items.length === 0 || totalExpenses <= 0) {
    return `
      <svg viewBox="0 0 240 240" class="donut-chart-svg" role="img" aria-label="Nenhuma despesa no período">
        <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="var(--border-color)" stroke-width="${strokeWidth}" opacity="0.3" />
        <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-center-label">Sem Gastos</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-center-val">R$ 0,00</text>
      </svg>
    `;
  }

  let accumulatedDash = 0;
  const positiveGrossTotal = items.reduce((acc, curr) => acc + curr.total, 0);
  const baseForSlices = positiveGrossTotal > 0 ? positiveGrossTotal : totalExpenses;

  const slices = items.map((item, idx) => {
    const dashLength = baseForSlices > 0 ? (item.total / baseForSlices) * circumference : 0;
    const offset = -accumulatedDash;
    accumulatedDash += dashLength;
    const remainingDash = Math.max(circumference - dashLength, 0);

    return `
      <circle 
        cx="${cx}" 
        cy="${cy}" 
        r="${radius}" 
        fill="none" 
        stroke="${item.color}" 
        stroke-width="${strokeWidth}" 
        stroke-dasharray="${dashLength.toFixed(2)} ${remainingDash.toFixed(2)}" 
        stroke-dashoffset="${offset.toFixed(2)}"
        class="donut-slice" 
        data-index="${idx}"
        data-label="${escapeHTML(item.label)}"
        data-val="${formatCurrency(item.total)}"
        data-pct="${item.percentage.toFixed(1)}%"
      />
    `;
  }).join('');

  return `
    <svg viewBox="0 0 240 240" class="donut-chart-svg" role="img" aria-label="Gráfico de distribuição de despesas">
      <g transform="rotate(-90 ${cx} ${cy})">
        ${slices}
      </g>
      <text x="${cx}" y="${cy - 12}" text-anchor="middle" id="donutCenterLabel" class="donut-center-label">Total Gasto</text>
      <text x="${cx}" y="${cy + 12}" text-anchor="middle" id="donutCenterVal" class="donut-center-val">${formatCurrency(totalExpenses)}</text>
      <text x="${cx}" y="${cy + 28}" text-anchor="middle" id="donutCenterPct" class="donut-center-pct">100%</text>
    </svg>
  `;
}

/**
 * Gera a lista de ranking de despesas com barras de progresso
 */
function renderRankingListHTML(items, totalExpenses) {
  if (!items || items.length === 0 || totalExpenses <= 0) {
    return `
      <div class="empty-state" style="padding: 24px 12px;">
        <p class="empty-title" style="font-size: 0.95rem;">Nenhuma despesa encontrada</p>
        <p class="empty-desc" style="font-size: 0.82rem;">Não há lançamentos de despesa registrados para este período.</p>
      </div>
    `;
  }

  return `
    <div class="charts-ranking-list" id="chartsRankingList">
      ${items.map((item, idx) => `
        <div class="ranking-item" data-index="${idx}" data-label="${escapeHTML(item.label)}" data-val="${formatCurrency(item.total)}" data-pct="${item.percentage.toFixed(1)}%">
          <div class="ranking-item-header">
            <div class="ranking-label-wrap">
              <span class="ranking-color-dot" style="background: ${item.color};"></span>
              <span class="ranking-label" title="${escapeHTML(item.label)}">${escapeHTML(item.label)}</span>
            </div>
            <div class="ranking-values-wrap">
              <span class="ranking-val">${formatCurrency(item.total)}</span>
              <span class="ranking-pct">${item.percentage.toFixed(1)}%</span>
            </div>
          </div>
          <div class="ranking-bar-bg">
            <div class="ranking-bar-fill" style="width: ${Math.min(Math.max(item.percentage, 0), 100).toFixed(1)}%; background: ${item.color};"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

/**
 * Gera o gráfico de barras dos 12 meses (Evolução Anual)
 */
function renderAnnualEvolutionHTML(evolutionData) {
  const { monthlyTotals, maxExpense, year } = evolutionData;
  const currentMonth = Number(AppState.selectedMonthIndex);

  return `
    <div class="charts-evolution-section">
      <div class="charts-evolution-header">
        <h4 class="charts-evolution-title">Evolução Mensal de Despesas em ${year}</h4>
        <span class="badge badge-fixa" style="font-size: 0.74rem;">Clique na coluna para alternar o mês</span>
      </div>
      <div class="charts-evolution-grid">
        ${monthlyTotals.map((m, idx) => {
          const heightPct = maxExpense > 0 ? Math.max((m.expenses / maxExpense) * 100, 4) : 4;
          const isCurrent = idx === currentMonth;
          return `
            <div class="evolution-col ${isCurrent ? 'current-month' : ''}" data-month="${idx}" title="${m.monthName}: ${formatCurrency(m.expenses)} (Clique para selecionar)">
              <div class="evolution-bar-val">${m.expenses > 0 ? formatCurrency(m.expenses) : ''}</div>
              <div class="evolution-bar-track">
                <div class="evolution-bar" style="height: ${heightPct.toFixed(1)}%;"></div>
              </div>
              <span class="evolution-month-label">${m.monthShort}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

/**
 * Atualiza o conteúdo completo do modal de gráficos
 */
function renderChartsModal() {
  if (!DOM.modalChartsOverlay) return;

  const currentMonth = currentChartMonthIndex !== null ? Number(currentChartMonthIndex) : Number(AppState.selectedMonthIndex);
  const currentYear = Number(AppState.selectedYear);
  const monthName = MONTH_NAMES[currentMonth];

  // Atualiza subtítulo do modal
  const subtitleEl = DOM.chartsModalSubtitle;
  if (subtitleEl) {
    if (currentPeriodMode === 'month') {
      subtitleEl.textContent = `Visualização: ${monthName} de ${currentYear}`;
    } else {
      subtitleEl.textContent = `Visualização: Ano Completo de ${currentYear}`;
    }
  }

  // Atualiza controles de período (Dropdown de Mês vs Ano Inteiro)
  if (DOM.chartMonthSelect) {
    DOM.chartMonthSelect.value = String(currentMonth);
    DOM.chartMonthSelect.classList.toggle('active', currentPeriodMode === 'month');
  }
  if (DOM.btnChartPeriodYear) {
    DOM.btnChartPeriodYear.textContent = `Ano Inteiro (${currentYear})`;
    DOM.btnChartPeriodYear.classList.toggle('active', currentPeriodMode === 'year');
  }

  // Atualiza botões de agrupamento
  if (DOM.btnChartGroupCategory) {
    DOM.btnChartGroupCategory.classList.toggle('active', currentGroupMode === 'category');
  }
  if (DOM.btnChartGroupType) {
    DOM.btnChartGroupType.classList.toggle('active', currentGroupMode === 'type');
  }
  if (DOM.btnChartGroupTag) {
    DOM.btnChartGroupTag.classList.toggle('active', currentGroupMode === 'tag');
  }

  // Calcula dados
  const chartData = calculateExpensesChartData(AppState.transactions, AppState.categories, {
    periodMode: currentPeriodMode,
    groupMode: currentGroupMode,
    monthIndex: currentMonth,
    year: currentYear
  });

  // Atualiza banner de resumo
  if (DOM.chartsTotalExpensesVal) {
    DOM.chartsTotalExpensesVal.textContent = formatCurrency(chartData.totalExpenses);
  }
  if (DOM.chartsCountLabel) {
    DOM.chartsCountLabel.textContent = `${chartData.count} ${chartData.count === 1 ? 'lançamento computado' : 'lançamentos computados'}`;
  }

  // Renderiza Donut SVG
  if (DOM.donutContainer) {
    DOM.donutContainer.innerHTML = renderDonutChartSVG(chartData.items, chartData.totalExpenses);
  }

  // Renderiza Ranking List
  if (DOM.rankingContainer) {
    DOM.rankingContainer.innerHTML = renderRankingListHTML(chartData.items, chartData.totalExpenses);
  }

  // Renderiza Evolução Mensal dos 12 Meses (sempre visível no modal)
  if (DOM.evolutionContainer) {
    const evoData = calculateMonthlyEvolutionData(AppState.transactions, AppState.categories, currentYear);
    DOM.evolutionContainer.innerHTML = renderAnnualEvolutionHTML(evoData);
    DOM.evolutionContainer.style.display = 'block';

    // Permite clicar diretamente em qualquer coluna de mês para navegar
    DOM.evolutionContainer.querySelectorAll('.evolution-col').forEach(col => {
      col.addEventListener('click', () => {
        const m = parseInt(col.getAttribute('data-month'), 10);
        if (!isNaN(m)) {
          onChartMonthChange(m);
        }
      });
    });
  }

  // Vincula interatividade de hover (Donut <-> Ranking)
  attachChartHoverListeners(chartData.totalExpenses);
}

/**
 * Vincula interatividade ao passar o mouse nas fatias e na lista
 */
function attachChartHoverListeners(totalExpenses) {
  const centerLabel = document.getElementById('donutCenterLabel');
  const centerVal = document.getElementById('donutCenterVal');
  const centerPct = document.getElementById('donutCenterPct');

  if (!centerLabel || !centerVal || !centerPct) return;

  const defaultLabel = 'Total Gasto';
  const defaultVal = formatCurrency(totalExpenses);
  const defaultPct = '100%';

  const setCenter = (label, val, pct) => {
    centerLabel.textContent = label;
    centerVal.textContent = val;
    centerPct.textContent = pct;
  };

  const resetCenter = () => {
    setCenter(defaultLabel, defaultVal, defaultPct);
  };

  // Hover nas fatias do SVG
  const slices = document.querySelectorAll('.donut-slice');
  slices.forEach(slice => {
    slice.addEventListener('mouseenter', () => {
      const label = slice.getAttribute('data-label') || defaultLabel;
      const val = slice.getAttribute('data-val') || defaultVal;
      const pct = slice.getAttribute('data-pct') || defaultPct;
      setCenter(label, val, pct);

      const idx = slice.getAttribute('data-index');
      document.querySelectorAll('.ranking-item').forEach(item => {
        item.classList.toggle('highlighted', item.getAttribute('data-index') === idx);
      });
    });

    slice.addEventListener('mouseleave', () => {
      resetCenter();
      document.querySelectorAll('.ranking-item').forEach(item => item.classList.remove('highlighted'));
    });
  });

  // Hover nos itens do Ranking
  const rankingItems = document.querySelectorAll('.ranking-item');
  rankingItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      const label = item.getAttribute('data-label') || defaultLabel;
      const val = item.getAttribute('data-val') || defaultVal;
      const pct = item.getAttribute('data-pct') || defaultPct;
      setCenter(label, val, pct);

      const idx = item.getAttribute('data-index');
      slices.forEach(s => {
        if (s.getAttribute('data-index') === idx) {
          s.classList.add('slice-hover');
        } else {
          s.classList.remove('slice-hover');
        }
      });
    });

    item.addEventListener('mouseleave', () => {
      resetCenter();
      slices.forEach(s => s.classList.remove('slice-hover'));
    });
  });
}

/**
 * Abre o modal de gráficos
 */
function openChartsModal() {
  if (!DOM.modalChartsOverlay) return;
  currentChartMonthIndex = AppState.selectedMonthIndex;
  document.body.style.overflow = 'hidden';
  DOM.modalChartsOverlay.style.display = 'flex';
  requestAnimationFrame(() => {
    DOM.modalChartsOverlay.classList.add('active');
  });
  renderChartsModal();
}

/**
 * Fecha o modal de gráficos
 */
function closeChartsModal() {
  if (!DOM.modalChartsOverlay) return;
  document.body.style.overflow = '';
  DOM.modalChartsOverlay.classList.remove('active');
  setTimeout(() => {
    DOM.modalChartsOverlay.style.display = 'none';
  }, 250);
}

/**
 * Altera a alternância de período (mês vs ano)
 */
function setChartPeriodMode(mode) {
  if (mode !== 'month' && mode !== 'year') return;
  currentPeriodMode = mode;
  renderChartsModal();
}

/**
 * Trata a mudança de mês via dropdown no modal
 * Mantém a navegação restrita ao modal de gráficos sem alterar o Dashboard
 */
function onChartMonthChange(newMonthIndex) {
  const m = Number(newMonthIndex);
  if (isNaN(m) || m < 0 || m > 11) return;

  currentPeriodMode = 'month';
  currentChartMonthIndex = m;

  // Re-renderiza o gráfico com o novo mês selecionado
  renderChartsModal();
}

/**
 * Altera o agrupamento (categoria vs tipo vs tag)
 */
function setChartGroupMode(group) {
  if (group !== 'category' && group !== 'type' && group !== 'tag') return;
  currentGroupMode = group;
  renderChartsModal();
}


// --- MÓDULO: js/categories.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - GERENCIAMENTO DE CATEGORIAS, BACKUPS & ZONA DE PERIGO
 * =============================================================================
 */












let isResettingData = false;

function renderCategoryTable() {
  const categories = AppState.categories;
  if (!DOM.categoryTableBody) return;
  DOM.categoryTableBody.innerHTML = '';

  if (categories.length === 0) {
    if (DOM.categoryCountLabel) DOM.categoryCountLabel.textContent = 'Nenhuma categoria cadastrada';
    if (DOM.emptyState) DOM.emptyState.style.display = 'flex';
    return;
  }

  if (DOM.emptyState) DOM.emptyState.style.display = 'none';
  if (DOM.categoryCountLabel) {
    DOM.categoryCountLabel.textContent = `${categories.length} ${categories.length === 1 ? 'categoria registrada' : 'categorias registradas'}`;
  }

  categories.forEach(cat => {
    const tr = document.createElement('tr');
    if (AppState.editingCategoryId === cat.id) {
      tr.classList.add('row-editing');
    }
    const typeConfig = CATEGORY_TYPES.find(t => t.id === cat.type) || { badgeClass: 'badge-variavel' };

    tr.innerHTML = `
      <td><strong>${escapeHTML(cat.name)}</strong></td>
      <td>
        <span class="badge ${typeConfig.badgeClass}">${escapeHTML(cat.type)}</span>
      </td>
      <td class="text-right">
        <div style="display: inline-flex; gap: 6px; justify-content: flex-end;">
          <button class="btn-edit" data-edit-category-id="${escapeHTML(cat.id)}" aria-label="Editar categoria ${escapeHTML(cat.name)}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
            <span>Editar</span>
          </button>
          <button class="btn-delete" data-delete-id="${escapeHTML(cat.id)}" aria-label="Excluir categoria ${escapeHTML(cat.name)}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            <span>Excluir</span>
          </button>
        </div>
      </td>
    `;

    tr.querySelector?.('.btn-edit')?.addEventListener('click', () => {
      startEditingCategory(cat.id);
    });

    tr.querySelector?.('.btn-delete')?.addEventListener('click', () => {
      deleteCategory(cat.id);
    });

    DOM.categoryTableBody.appendChild(tr);
  });
}

function startEditingCategory(id) {
  const cat = AppState.categories.find(c => c.id === id);
  if (!cat) return;

  AppState.editingCategoryId = cat.id;

  if (DOM.categoryNameInput) DOM.categoryNameInput.value = cat.name;
  if (DOM.categoryTypeSelect) DOM.categoryTypeSelect.value = cat.type;

  if (DOM.btnSubmitCategoryText) {
    DOM.btnSubmitCategoryText.textContent = 'Salvar';
  }
  if (DOM.btnSubmitCategoryIcon) {
    DOM.btnSubmitCategoryIcon.innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>';
  }
  if (DOM.btnCancelEditCategory) {
    DOM.btnCancelEditCategory.style.display = 'inline-flex';
  }

  if (DOM.categoryTableBody && typeof DOM.categoryTableBody.querySelectorAll === 'function') {
    DOM.categoryTableBody.querySelectorAll('tr').forEach(row => {
      row.classList?.remove('row-editing');
    });
    const targetRow = DOM.categoryTableBody.querySelector?.(`[data-edit-category-id="${cat.id}"]`)?.closest?.('tr');
    if (targetRow) targetRow.classList?.add('row-editing');
  }

  DOM.categoryNameInput?.focus?.();
  DOM.categoryForm?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  showToast(`Editando categoria "${cat.name}"...`);
}

function cancelEditingCategory() {
  AppState.editingCategoryId = null;

  if (DOM.categoryNameInput) DOM.categoryNameInput.value = '';
  if (DOM.categoryTypeSelect) DOM.categoryTypeSelect.selectedIndex = 0;

  if (DOM.btnSubmitCategoryText) {
    DOM.btnSubmitCategoryText.textContent = 'Adicionar';
  }
  if (DOM.btnSubmitCategoryIcon) {
    DOM.btnSubmitCategoryIcon.innerHTML = '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>';
  }
  if (DOM.btnCancelEditCategory) {
    DOM.btnCancelEditCategory.style.display = 'none';
  }

  if (DOM.nameError) DOM.nameError.textContent = '';
  if (DOM.typeError) DOM.typeError.textContent = '';
  if (DOM.categoryNameInput) DOM.categoryNameInput.style.borderColor = '';
  if (DOM.categoryTypeSelect) DOM.categoryTypeSelect.style.borderColor = '';

  if (DOM.categoryTableBody && typeof DOM.categoryTableBody.querySelectorAll === 'function') {
    DOM.categoryTableBody.querySelectorAll('tr').forEach(row => {
      row.classList?.remove('row-editing');
    });
  }
}

function updateCategory(id, newName, newType) {
  const cat = AppState.categories.find(c => c.id === id);
  if (!cat) return;

  const oldName = cat.name;
  const oldType = cat.type;
  const normOldType = normalizeCategoryType(oldType);

  const cleanNewName = newName.trim();
  const cleanNewType = normalizeCategoryType(newType.trim());

  cat.name = cleanNewName;
  cat.type = cleanNewType;

  // Atualiza em cascata os lançamentos vinculados a essa categoria
  AppState.transactions.forEach(t => {
    const matchesId = t.categoryId ? (t.categoryId === id) : false;
    const matchesNameAndType = !t.categoryId &&
      (t.categoryName || '').trim().toLowerCase() === oldName.trim().toLowerCase() &&
      (t.categoryType ? normalizeCategoryType(t.categoryType) === normOldType : true);

    if (matchesId || matchesNameAndType) {
      t.categoryId = id;
      t.categoryName = cleanNewName;
      t.categoryType = cleanNewType;

      if (cleanNewType === 'Receita' || cleanNewType === 'Repasse') {
        t.isRevenue = true;
      } else {
        t.isRevenue = false;
      }
    }

    // Se essa categoria for uma despesa (cartão, conta fixa etc.) que tinha lançamentos de Repasse espelhados
    // atualiza a anotação na descrição da receita do repasse: "Descrição ( Antigo )" -> "Descrição ( Novo )"
    if (normOldType !== 'Receita' && normOldType !== 'Repasse' && t.linkedId && t.description) {
      const oldSuffix = `( ${oldName} )`;
      const newSuffix = `( ${cleanNewName} )`;
      if (t.description.endsWith(oldSuffix)) {
        t.description = t.description.slice(0, t.description.length - oldSuffix.length) + newSuffix;
      }
    }
  });

  saveCategories(AppState.categories);
  saveTransactions(AppState.transactions);
  triggerCloudSync();

  cancelEditingCategory();
  renderCategoryTable();
  rebuildSidebar();
  renderDashboard();

  if (AppState.currentRoute === 'category' && AppState.activeCategoryId === id) {
    if (typeof window !== 'undefined' && typeof window.Financas?.setupCategoryDetailView === 'function') {
      window.Financas.setupCategoryDetailView(cat);
    }
  }

  showToast(`Categoria "${cleanNewName}" atualizada com sucesso!`);
}

function addCategory(name, type) {
  const newCategory = {
    id: 'cat_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    name: name.trim(),
    type: normalizeCategoryType(type.trim())
  };

  AppState.categories.push(newCategory);
  saveCategories(AppState.categories);
  triggerCloudSync();

  renderCategoryTable();
  rebuildSidebar();
  showToast(`Categoria "${newCategory.name}" salva com sucesso!`);
}

function deleteCategory(id) {
  const cat = AppState.categories.find(c => c.id === id);
  if (!cat) return;

  const targetCategoryType = normalizeCategoryType(cat.type);
  const targetCategoryName = (cat.name || '').toLowerCase();

  const directTransactionIdsToDelete = new Set();
  const linkedIdsToDelete = new Set();

  AppState.transactions.forEach(t => {
    const matchesId = t.categoryId ? (t.categoryId === id) : false;
    const matchesNameAndType = !t.categoryId && 
      (t.categoryName || '').toLowerCase() === targetCategoryName &&
      (t.categoryType ? normalizeCategoryType(t.categoryType) === targetCategoryType : true);

    if (matchesId || matchesNameAndType) {
      directTransactionIdsToDelete.add(t.id);
      if (t.linkedId) {
        linkedIdsToDelete.add(t.linkedId);
      }
    }
  });

  let otherLinkedCount = 0;
  if (linkedIdsToDelete.size > 0) {
    AppState.transactions.forEach(t => {
      if (!directTransactionIdsToDelete.has(t.id) && t.linkedId && linkedIdsToDelete.has(t.linkedId)) {
        otherLinkedCount++;
      }
    });
  }

  const isDeletingRepasse = targetCategoryType === 'Repasse';

  let confirmMsg = `Deseja realmente excluir a categoria "${cat.name}" e seus lançamentos?`;
  if (isDeletingRepasse && otherLinkedCount > 0) {
    confirmMsg += `\n\nOBSERVAÇÃO: Existem ${otherLinkedCount} despesa(s) vinculada(s) que serão mantidas e desvinculadas automaticamente.`;
  } else if (otherLinkedCount > 0) {
    confirmMsg += `\n\nATENÇÃO: Existem ${otherLinkedCount} lançamento(s) vinculado(s) em outras categorias (ex: Cartão de Crédito ou Repasse) que também serão excluídos.`;
  }

  if (!confirm(confirmMsg)) {
    return;
  }

  const hadDataBefore = AppState.categories.length > 0 || AppState.transactions.length > 0 || AppState.tags.length > 0;
  AppState.categories = AppState.categories.filter(c => c.id !== id);

  if (isDeletingRepasse) {
    AppState.transactions = AppState.transactions
      .filter(t => !directTransactionIdsToDelete.has(t.id))
      .map(t => {
        if (t.linkedId && linkedIdsToDelete.has(t.linkedId)) {
          return { ...t, linkedId: null };
        }
        return t;
      });
  } else {
    AppState.transactions = AppState.transactions.filter(t => {
      if (directTransactionIdsToDelete.has(t.id)) return false;
      if (t.linkedId && linkedIdsToDelete.has(t.linkedId)) return false;
      return true;
    });
  }

  if (AppState.editingTransactionId && (directTransactionIdsToDelete.has(AppState.editingTransactionId) || !AppState.transactions.some(t => t.id === AppState.editingTransactionId))) {
    if (typeof window !== 'undefined' && typeof window.Financas?.cancelEditingTransaction === 'function') {
      window.Financas.cancelEditingTransaction();
    }
  }

  if (AppState.editingCategoryId === id) {
    cancelEditingCategory();
  }

  const isNowCompletelyEmpty = AppState.categories.length === 0 && AppState.transactions.length === 0 && AppState.tags.length === 0;
  if (hadDataBefore && isNowCompletelyEmpty) {
    const emptyTs = Math.max(Date.now(), (Number(AppState.lastUpdated) || 0) + 1, getCachedRemoteLastUpdated() + 1);
    saveCategories(AppState.categories, true);
    saveTransactions(AppState.transactions, true);
    touchLastUpdated(emptyTs);
    markIntentionalEmptyState('delete_last_category', emptyTs);
    triggerCloudSync();
  } else {
    saveCategories(AppState.categories);
    saveTransactions(AppState.transactions);
    triggerCloudSync();
  }

  if (AppState.currentRoute === 'category') {
    if (AppState.activeCategoryId === id) {
      navigateTo('configuracoes');
    } else if (typeof window !== 'undefined' && typeof window.Financas?.renderTransactionsTable === 'function') {
      window.Financas.renderTransactionsTable();
      if (typeof window.Financas?.updateMonthTotal === 'function') {
        window.Financas.updateMonthTotal();
      }
    }
  }

  renderCategoryTable();
  rebuildSidebar();
  renderDashboard();
  showToast(`Categoria "${cat.name}" excluída.`);
}

function handleCategorySubmit(e) {
  e.preventDefault();
  if (DOM.nameError) DOM.nameError.textContent = '';
  if (DOM.typeError) DOM.typeError.textContent = '';
  if (DOM.categoryNameInput) DOM.categoryNameInput.style.borderColor = '';
  if (DOM.categoryTypeSelect) DOM.categoryTypeSelect.style.borderColor = '';

  const nameVal = DOM.categoryNameInput ? DOM.categoryNameInput.value.trim() : '';
  const typeVal = DOM.categoryTypeSelect ? DOM.categoryTypeSelect.value : '';
  let hasError = false;

  if (!nameVal) {
    if (DOM.nameError) DOM.nameError.textContent = 'Informe o nome da categoria.';
    if (DOM.categoryNameInput) DOM.categoryNameInput.style.borderColor = 'var(--danger)';
    hasError = true;
  } else if (nameVal.length < 2) {
    if (DOM.nameError) DOM.nameError.textContent = 'O nome deve ter pelo menos 2 caracteres.';
    if (DOM.categoryNameInput) DOM.categoryNameInput.style.borderColor = 'var(--danger)';
    hasError = true;
  }

  if (!typeVal) {
    if (DOM.typeError) DOM.typeError.textContent = 'Selecione um tipo válido.';
    if (DOM.categoryTypeSelect) DOM.categoryTypeSelect.style.borderColor = 'var(--danger)';
    hasError = true;
  }

  if (!hasError && nameVal && typeVal) {
    const normType = normalizeCategoryType(typeVal);
    const isDuplicate = AppState.categories.some(
      c => c.id !== AppState.editingCategoryId &&
           c.name.toLowerCase() === nameVal.toLowerCase() &&
           normalizeCategoryType(c.type).toLowerCase() === normType.toLowerCase()
    );
    if (isDuplicate) {
      if (DOM.nameError) DOM.nameError.textContent = `A categoria "${nameVal}" já existe para o tipo "${normType}".`;
      if (DOM.categoryNameInput) DOM.categoryNameInput.style.borderColor = 'var(--danger)';
      hasError = true;
    }
  }

  if (hasError) return;

  if (AppState.editingCategoryId) {
    updateCategory(AppState.editingCategoryId, nameVal, typeVal);
  } else {
    addCategory(nameVal, typeVal);
    if (DOM.categoryNameInput) DOM.categoryNameInput.value = '';
    if (DOM.categoryTypeSelect) DOM.categoryTypeSelect.selectedIndex = 0;
    if (DOM.categoryNameInput) DOM.categoryNameInput.focus();
  }
}

function exportBackup() {
  const backupData = {
    versao: '2.3',
    dataExportacao: new Date().toISOString(),
    lastUpdated: AppState.lastUpdated || Date.now(),
    categorias: AppState.categories,
    lancamentos: AppState.transactions,
    tags: AppState.tags
  };

  const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  
  const today = new Date().toISOString().split('T')[0];
  a.href = url;
  a.download = `financas_backup_${today}.json`;
  document.body.appendChild(a);
  a.click();

  setTimeout(() => {
    if (a.parentNode) {
      document.body.removeChild(a);
    }
    if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(url);
    }
  }, 1000);

  showToast('Backup baixado com sucesso!');
}

function importBackup(e) {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(event) {
    try {
      const parsed = JSON.parse(event.target.result);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        showToast('Arquivo de backup inválido.', 'error');
        return;
      }

      const rawCats = parsed.categorias !== undefined ? parsed.categorias : (parsed.categories !== undefined ? parsed.categories : []);
      const rawTrans = parsed.lancamentos !== undefined ? parsed.lancamentos : (parsed.transactions !== undefined ? parsed.transactions : []);
      const hasExplicitTags = parsed.tags !== undefined || parsed.finance_tags !== undefined;
      const rawTags = parsed.tags !== undefined ? parsed.tags : (parsed.finance_tags !== undefined ? parsed.finance_tags : []);

      if (!Array.isArray(rawCats) || !Array.isArray(rawTrans) || !Array.isArray(rawTags)) {
        showToast('Arquivo de backup inválido: categorias, lançamentos e tags devem ser listas.', 'error');
        return;
      }

      for (let i = 0; i < rawCats.length; i++) {
        if (rawCats[i] === null || rawCats[i] === undefined || (typeof rawCats[i] !== 'object' && typeof rawCats[i] !== 'string') || Array.isArray(rawCats[i])) {
          showToast(`Falha na importação: categoria na posição #${i + 1} possui formato inválido.`, 'error');
          return;
        }
      }
      for (let i = 0; i < rawTrans.length; i++) {
        if (!rawTrans[i] || typeof rawTrans[i] !== 'object' || Array.isArray(rawTrans[i])) {
          showToast(`Falha na importação: lançamento na posição #${i + 1} possui formato inválido.`, 'error');
          return;
        }
      }
      for (let i = 0; i < rawTags.length; i++) {
        if (typeof rawTags[i] !== 'string' || rawTags[i].trim().length === 0 || rawTags[i].trim().length > 200) {
          showToast(`Falha na importação: classificação na posição #${i + 1} é vazia, inválida ou excede 200 caracteres.`, 'error');
          return;
        }
      }

      const normalizedCats = rawCats.map((c, i) => normalizeCategory(c, i));
      const catNameById = new Map();
      normalizedCats.forEach(c => {
        if (c.id && c.name) catNameById.set(c.id, c.name);
      });

      const normalizedTrans = rawTrans.map((t, i) => {
        const norm = normalizeTransaction(t, i);
        if (!norm.categoryName && norm.categoryId && catNameById.has(norm.categoryId)) {
          norm.categoryName = catNameById.get(norm.categoryId);
        }
        return norm;
      });
      const normalizedTags = rawTags.map(t => t.trim());
      const tagsToValidate = hasExplicitTags ? normalizedTags : AppState.tags;

      const validation = validateStateAgainstCloudRules({
        categories: normalizedCats,
        transactions: normalizedTrans,
        tags: tagsToValidate
      });

      if (!validation.valid) {
        showToast(`Falha na importação: ${validation.reason}`, 'error');
        return;
      }

      AppState.categories = normalizedCats;
      AppState.transactions = normalizedTrans;
      if (hasExplicitTags) {
        AppState.tags = normalizedTags;
        saveTags(AppState.tags, true);
        if (typeof window !== 'undefined' && typeof window.Financas?.renderTagSelectOptions === 'function') {
          window.Financas.renderTagSelectOptions();
        }
      }

      const nowTs = touchLastUpdated(Math.max(Date.now(), (Number(AppState.lastUpdated) || 0) + 1, getCachedRemoteLastUpdated() + 1));
      saveCategories(AppState.categories, true);
      saveTransactions(AppState.transactions, true);
      if (hasExplicitTags) {
        saveTags(AppState.tags, true);
      }
      touchLastUpdated(nowTs);
      if (AppState.categories.length === 0 && AppState.transactions.length === 0 && AppState.tags.length === 0) {
        markIntentionalEmptyState('import_empty_backup', nowTs);
      }
      triggerCloudSync();

      rebuildSidebar();
      renderCategoryTable();
      renderDashboard();

      showToast(`Backup restaurado! (${AppState.categories.length} categorias, ${AppState.transactions.length} lançamentos)`);
    } catch (err) {
      console.error('Erro na restauração:', err);
      showToast('Falha ao processar arquivo JSON de backup.', 'error');
    }
  };

  reader.readAsText(file);
  e.target.value = '';
}

function clearAllLocalData(options = {}) {
  const skipReload = Boolean(options && options.skipReload === true);
  const authUser = typeof getCurrentAuthUser === 'function' ? getCurrentAuthUser() : null;
  const activeUid = typeof getActiveScopeUid === 'function' ? getActiveScopeUid() : null;
  const isAuthenticatedScope = Boolean(authUser && activeUid && authUser.uid === activeUid);

  const promptMessage = isAuthenticatedScope
    ? `Esta ação é irreversível e apagará TODOS os dados da conta conectada (${authUser.email || authUser.uid}) neste navegador E na nuvem (Firebase). Após confirmar a exclusão na nuvem, sua sessão Google neste aplicativo também será encerrada e você retornará ao modo local.\n\nPara confirmar a exclusão integral, digite a palavra APAGAR:`
    : 'Esta ação é irreversível. Para confirmar a exclusão de TODOS os dados locais do perfil ativo, digite a palavra APAGAR:';

  const userInput = window.prompt(promptMessage);

  if (userInput && userInput.trim().toUpperCase() === 'APAGAR') {
    isResettingData = true;
    const prevTs = Math.max(Number(AppState.lastUpdated) || 0, getCachedRemoteLastUpdated());

    if (debouncedAutoCloudSync && typeof debouncedAutoCloudSync.cancel === 'function') {
      debouncedAutoCloudSync.cancel();
    }

    clearActiveScopeStorage();

    AppState.categories = [];
    AppState.transactions = [];
    AppState.tags = [];

    const isTestEnv = (typeof window !== 'undefined') && (Boolean(window.__TEST_RUNNER__) || Boolean(window.__FINANCAS_TEST_ENV__));

    if (!isAuthenticatedScope) {
      AppState.lastUpdated = 0;
      updateLastUpdatedUI(0);
      rebuildSidebar();
      renderCategoryTable();
      renderDashboard();

      showToast('Dados locais do perfil ativo apagados com sucesso. O sistema será reiniciado.', 'success');

      if (!skipReload && !isTestEnv && typeof window !== 'undefined' && window.location) {
        setTimeout(() => window.location.reload(), 1200);
      } else {
        isResettingData = false;
      }
      return { status: 'cleared_local' };
    }

    // Escopo autenticado: registra exclusão intencional persistida (com logout pós-sucesso) e sincroniza imediatamente com o Firebase
    const wipeTs = Math.max(Date.now(), prevTs + 1);
    saveCategories([], true);
    saveTransactions([], true);
    saveTags([], true);
    touchLastUpdated(wipeTs);
    markIntentionalEmptyState('danger_zone', wipeTs, { logoutAfterSync: true });

    rebuildSidebar();
    renderCategoryTable();
    renderDashboard();
    if (typeof renderCloudAuthUI === 'function') {
      renderCloudAuthUI();
    }

    return executeAutoCloudSync().then((syncRes) => {
      const loggedOut = Boolean(syncRes && syncRes.loggedOut === true);
      if (!loggedOut) {
        if (syncRes && syncRes.status === 'offline') {
          showToast('Dados apagados neste navegador. A exclusão na nuvem e o encerramento da sessão ficaram pendentes até a reconexão.', 'info');
        } else if (syncRes && (syncRes.status === 'synced' || syncRes.status === 'already_equal')) {
          showToast('Todos os dados locais e na nuvem da conta conectada foram apagados com sucesso.', 'success');
        } else {
          showToast('Dados locais apagados. A sessão foi preservada porque a exclusão na nuvem não pôde ser confirmada.', 'info');
        }
      }

      isResettingData = false;
      return {
        status: 'cleared_authenticated',
        cloudStatus: syncRes ? syncRes.status : 'unknown',
        loggedOut
      };
    });
  } else {
    showToast('Ação cancelada. Seus dados estão seguros.', 'info');
    return { status: 'cancelled' };
  }
}


// --- MÓDULO: js/transactions.js ---
/**
 * =============================================================================
 * SISTEMA FINANCEIRO - DETALHE DA CATEGORIA, LANÇAMENTOS (CRUD) & TAGS
 * =============================================================================
 */











function changeYear(delta) {
  if (AppState.editingTransactionId) {
    cancelEditingTransaction();
  }
  AppState.selectedYear = Number(AppState.selectedYear) + delta;
  updateYearDisplay();
  renderTransactionsTable();
  renderDashboard();
  if (DOM.modalChartsOverlay && DOM.modalChartsOverlay.classList.contains('active')) {
    if (typeof window !== 'undefined' && typeof window.Financas?.renderChartsModal === 'function') {
      window.Financas.renderChartsModal();
    }
  }
  showToast(`Ano selecionado: ${AppState.selectedYear}`);
}

function updateYearDisplay() {
  if (DOM.yearDisplay) {
    DOM.yearDisplay.textContent = AppState.selectedYear;
  }
}

function setActiveMonth(monthIndex) {
  if (AppState.editingTransactionId) {
    cancelEditingTransaction();
  }
  AppState.selectedMonthIndex = Number(monthIndex);

  if (DOM.monthTabsBar) {
    DOM.monthTabsBar.querySelectorAll('.month-tab').forEach(tab => {
      const tabMonth = parseInt(tab.getAttribute('data-month'), 10);
      if (tabMonth === AppState.selectedMonthIndex) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
  }

  if (DOM.dashMonthTabsBar) {
    DOM.dashMonthTabsBar.querySelectorAll('.month-tab').forEach(tab => {
      const tabMonth = parseInt(tab.getAttribute('data-month'), 10);
      if (tabMonth === AppState.selectedMonthIndex) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });
  }

  renderTransactionsTable();
  if (AppState.currentRoute === 'dashboard') {
    renderDashboard();
  }
}

function setupCategoryDetailView(category) {
  cancelEditingTransaction();

  const typeConfig = CATEGORY_TYPES.find(t => t.id === category.type) || { badgeClass: 'badge-variavel' };
  
  if (DOM.catHeaderName) DOM.catHeaderName.textContent = category.name;
  if (DOM.catHeaderBadge) {
    DOM.catHeaderBadge.textContent = category.type;
    DOM.catHeaderBadge.className = `badge ${typeConfig.badgeClass}`;
  }

  if (DOM.filtroTipoCompra) {
    DOM.filtroTipoCompra.value = 'todos';
  }

  updateTransRepasseVisibility(category);
  renderTagSelectOptions();
  setActiveMonth(AppState.selectedMonthIndex);

  setTimeout(() => {
    DOM.transDescriptionInput?.focus();
  }, 60);
}

function updateTransRepasseVisibility(category) {
  if (!DOM.transRepasseGroup || !DOM.transRepasseSelect) return;

  const isCreditCard = category && normalizeCategoryType(category.type) !== 'Receita' && normalizeCategoryType(category.type) !== 'Repasse'; // despesa (qualquer tipo)
  const showRepasse = Boolean(isCreditCard && !AppState.editingTransactionId);

  if (DOM.transactionForm) {
    DOM.transactionForm.classList.toggle('has-repasse', showRepasse);
  }

  if (showRepasse) {
    DOM.transRepasseGroup.style.display = 'flex';
    DOM.transRepasseSelect.innerHTML = '<option value="">Nenhum repasse vinculado</option>';

    const repasseCats = AppState.categories.filter(c => normalizeCategoryType(c.type) === 'Repasse');
    repasseCats.forEach(rc => {
      const opt = document.createElement('option');
      opt.value = rc.id;
      opt.textContent = rc.name;
      DOM.transRepasseSelect.appendChild(opt);
    });
  } else {
    DOM.transRepasseGroup.style.display = 'none';
    DOM.transRepasseSelect.value = '';
    DOM.transRepasseSelect.innerHTML = '<option value="">Nenhum repasse vinculado</option>';
  }
}

const isParcelada = (installment) => {
  if (!installment) return false;
  const clean = String(installment).trim();
  return /^\d+\s*\/\s*\d+$/.test(clean);
};

function updateMonthTotal() {
  const activeCategory = AppState.categories.find(c => c.id === AppState.activeCategoryId);
  if (!activeCategory || !DOM.transTotalValue) return;

  const currentMonth = Number(AppState.selectedMonthIndex);
  const currentYear = Number(AppState.selectedYear);

  let filtered = AppState.transactions.filter(t => {
    const matchCat = t.categoryId 
      ? (t.categoryId === activeCategory.id) 
      : (t.categoryName.trim().toLowerCase() === activeCategory.name.trim().toLowerCase() &&
         (t.categoryType ? normalizeCategoryType(t.categoryType) === normalizeCategoryType(activeCategory.type) : true));
    return matchCat && Number(t.monthIndex) === currentMonth && Number(t.year) === currentYear;
  });

  const filtroTipo = DOM.filtroTipoCompra ? DOM.filtroTipoCompra.value : 'todos';
  if (filtroTipo === 'unicas') {
    filtered = filtered.filter(t => !isParcelada(t.installment));
  } else if (filtroTipo === 'parceladas') {
    filtered = filtered.filter(t => isParcelada(t.installment));
  }

  const totalSum = filtered.reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
  DOM.transTotalValue.textContent = formatCurrency(totalSum);
}

function startEditingTransaction(id) {
  const t = AppState.transactions.find(item => item.id === id);
  if (!t) return;

  AppState.editingTransactionId = t.id;

  if (DOM.transDescriptionInput) DOM.transDescriptionInput.value = t.description;
  if (DOM.transInstallmentInput) DOM.transInstallmentInput.value = (t.installment && t.installment !== '-') ? t.installment : '';
  if (DOM.transValueInput) DOM.transValueInput.value = formatCurrency(Number(t.value));

  if (DOM.itemTag) {
    renderTagSelectOptions(t.tag || '');
    DOM.itemTag.value = t.tag || '';
  }

  if (DOM.btnSubmitTransText) {
    DOM.btnSubmitTransText.textContent = 'Salvar';
  }
  if (DOM.btnSubmitTransIcon) {
    DOM.btnSubmitTransIcon.innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>';
  }
  if (DOM.btnCancelEdit) {
    DOM.btnCancelEdit.style.display = 'inline-flex';
  }

  DOM.transDescriptionInput?.focus();
  DOM.transactionForm?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  if (DOM.transRepasseGroup) {
    DOM.transRepasseGroup.style.display = 'none';
  }

  DOM.transactionForm?.classList.remove('has-repasse');
  DOM.transactionForm?.classList.add('edit-mode');

  if (DOM.transactionTableBody) {
    DOM.transactionTableBody.querySelectorAll('tr').forEach(row => {
      row.classList.remove('row-editing');
    });
    const targetRow = DOM.transactionTableBody.querySelector(`[data-edit-id="${t.id}"]`)?.closest('tr');
    if (targetRow) targetRow.classList.add('row-editing');
  }

  showToast(`Editando "${t.description}"...`);
}

function cancelEditingTransaction() {
  AppState.editingTransactionId = null;

  DOM.transactionForm?.classList.remove('edit-mode');

  if (DOM.transDescriptionInput) DOM.transDescriptionInput.value = '';
  if (DOM.transInstallmentInput) DOM.transInstallmentInput.value = '';
  if (DOM.transValueInput) DOM.transValueInput.value = '';
  if (DOM.itemTag) {
    DOM.itemTag.value = '';
    DOM.itemTag.style.borderColor = '';
  }

  if (DOM.btnSubmitTransText) {
    DOM.btnSubmitTransText.textContent = 'Adicionar Lançamento';
  }
  if (DOM.btnSubmitTransIcon) {
    DOM.btnSubmitTransIcon.innerHTML = '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>';
  }
  if (DOM.btnCancelEdit) {
    DOM.btnCancelEdit.style.display = 'none';
  }

  if (DOM.transDescError) DOM.transDescError.textContent = '';
  if (DOM.transInstallmentError) DOM.transInstallmentError.textContent = '';
  if (DOM.transValueError) DOM.transValueError.textContent = '';
  if (DOM.itemTagError) DOM.itemTagError.textContent = '';
  if (DOM.transRepasseError) DOM.transRepasseError.textContent = '';
  if (DOM.transDescriptionInput) DOM.transDescriptionInput.style.borderColor = '';
  if (DOM.transInstallmentInput) DOM.transInstallmentInput.style.borderColor = '';
  if (DOM.transValueInput) DOM.transValueInput.style.borderColor = '';
  if (DOM.transRepasseSelect) DOM.transRepasseSelect.style.borderColor = '';

  if (DOM.transactionTableBody) {
    DOM.transactionTableBody.querySelectorAll('.row-editing').forEach(row => {
      row.classList.remove('row-editing');
    });
  }

  renderTagSelectOptions('');

  const activeCategory = AppState.categories.find(c => c.id === AppState.activeCategoryId);
  updateTransRepasseVisibility(activeCategory);
}

function renderTransactionsTable() {
  const activeCategory = AppState.categories.find(c => c.id === AppState.activeCategoryId);
  if (!activeCategory || !DOM.transactionTableBody) return;

  const currentMonth = Number(AppState.selectedMonthIndex);
  const currentYear = Number(AppState.selectedYear);
  const categoryTypeNorm = normalizeCategoryType(activeCategory.type);
  const isFixedOrVariable = (categoryTypeNorm === 'Conta Fixa' || categoryTypeNorm === 'Variável Prevista' || categoryTypeNorm === 'Receita' || categoryTypeNorm === 'Repasse');

  const monthTransactions = AppState.transactions.filter(t => {
    const matchCat = t.categoryId 
      ? (t.categoryId === activeCategory.id) 
      : ((t.categoryName || '').trim().toLowerCase() === (activeCategory.name || '').trim().toLowerCase() &&
         (t.categoryType ? normalizeCategoryType(t.categoryType) === normalizeCategoryType(activeCategory.type) : true));
    return matchCat && Number(t.monthIndex) === currentMonth && Number(t.year) === currentYear;
  });

  const filtroTipo = DOM.filtroTipoCompra ? DOM.filtroTipoCompra.value : 'todos';

  let filteredTransactions = monthTransactions;
  if (filtroTipo === 'unicas') {
    filteredTransactions = monthTransactions.filter(t => !isParcelada(t.installment));
  } else if (filtroTipo === 'parceladas') {
    filteredTransactions = monthTransactions.filter(t => isParcelada(t.installment));
  }

  DOM.transactionTableBody.innerHTML = '';
  if (DOM.transCountLabel) {
    DOM.transCountLabel.textContent = `${filteredTransactions.length} ${filteredTransactions.length === 1 ? 'lançamento' : 'lançamentos'} em ${MONTH_NAMES[currentMonth]} de ${currentYear}`;
  }

  const tableWrapper = DOM.transactionTable 
    ? DOM.transactionTable.closest('.table-responsive') 
    : (DOM.transactionTableBody ? DOM.transactionTableBody.closest('.table-responsive') : null);

  if (filteredTransactions.length === 0) {
    if (tableWrapper) tableWrapper.style.display = 'none';

    if (DOM.emptyTransState) {
      DOM.emptyTransState.style.display = 'flex';
      const emptyTitle = DOM.emptyTransState.querySelector('.empty-title');
      const emptyDesc = DOM.emptyTransState.querySelector('.empty-desc');
      if (monthTransactions.length > 0 && filtroTipo !== 'todos') {
        if (emptyTitle) emptyTitle.textContent = filtroTipo === 'unicas' ? 'Nenhuma compra única neste mês' : 'Nenhuma compra parcelada neste mês';
        if (emptyDesc) emptyDesc.textContent = 'Altere o filtro acima para visualizar outros lançamentos.';
      } else {
        if (emptyTitle) emptyTitle.textContent = 'Nenhum lançamento registrado neste mês';
        if (emptyDesc) emptyDesc.textContent = 'Adicione um lançamento no formulário acima para esta categoria.';
      }
    }
    if (DOM.transTotalValue) DOM.transTotalValue.textContent = formatCurrency(0);
    return;
  }

  if (tableWrapper) tableWrapper.style.display = 'block';
  if (DOM.emptyTransState) DOM.emptyTransState.style.display = 'none';
  if (DOM.transactionTableFoot) DOM.transactionTableFoot.style.display = 'table-footer-group';

  let totalSum = 0;

  filteredTransactions.forEach(t => {
    totalSum += Number(t.value) || 0;

    const tr = document.createElement('tr');
    if (t.isPaid) tr.classList.add('row-paid');
    if (AppState.editingTransactionId === t.id) tr.classList.add('row-editing');

    const isCredit = Number(t.value) < 0;
    const creditClass = isCredit ? ' valor-credito' : '';

    const valueCellHtml = isFixedOrVariable
      ? `<td class="val-cell${creditClass}">
           <div class="inline-val-wrapper">
             <span class="inline-val-currency">R$</span>
             <input 
               type="number" 
               step="0.01" 
               class="inline-val-input${creditClass}" 
               value="${Number(t.value).toFixed(2)}" 
               data-id="${escapeHTML(t.id)}"
               title="Clique para editar este valor apenas neste mês"
               aria-label="Editar valor no mês"
             />
           </div>
         </td>`
      : `<td class="val-cell${creditClass}"><strong>${formatCurrency(t.value)}</strong></td>`;

    const tagHtml = t.tag ? ` <span class="badge-tag">${escapeHTML(t.tag)}</span>` : '';

    tr.innerHTML = `
      <td style="text-align: center;">
        <input 
          type="checkbox" 
          class="status-checkbox" 
          data-id="${escapeHTML(t.id)}" 
          ${t.isPaid ? 'checked' : ''} 
          aria-label="Marcar como pago"
        />
      </td>
      <td class="installment-cell">
        <span class="badge-installment">${escapeHTML(t.installment || '-')}</span>
      </td>
      <td class="desc-cell">${escapeHTML(t.description)}${tagHtml}</td>
      ${valueCellHtml}
      <td class="text-right actions-cell">
        <button class="btn-edit" data-edit-id="${escapeHTML(t.id)}" aria-label="Editar lançamento" title="Editar lançamento">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
          </svg>
          <span>Editar</span>
        </button>
        <button class="btn-delete" data-delete-id="${escapeHTML(t.id)}" aria-label="Excluir lançamento" title="Excluir lançamento">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
          <span>Excluir</span>
        </button>
      </td>
    `;

    tr.querySelector('.status-checkbox').addEventListener('change', (e) => {
      toggleTransactionPaid(t.id, e.target.checked);
    });

    tr.querySelector('.btn-edit').addEventListener('click', () => {
      startEditingTransaction(t.id);
    });

    tr.querySelector('.btn-delete').addEventListener('click', () => {
      deleteTransaction(t.id);
    });

    if (isFixedOrVariable) {
      const inlineInput = tr.querySelector('.inline-val-input');
      if (inlineInput) {
        const commitValueChange = () => {
          const newVal = parseFloat(inlineInput.value);
          if (!isNaN(newVal) && newVal !== t.value) {
            if (newVal === 0) {
              showToast('O valor deve ser diferente de zero.', 'error');
              inlineInput.value = Number(t.value).toFixed(2);
              return;
            }
            let propagateInline = false;
            if (t.groupId) {
              propagateInline = window.confirm(
                "Deseja aplicar essa alteração (Valor) também para os meses seguintes?"
              );
            }
            const res = updateTransactionCascade(
              AppState.transactions,
              t.id,
              { description: t.description, value: newVal, installment: t.installment, tag: t.tag },
              propagateInline
            );
            AppState.transactions = res.transactions;
            saveTransactions(AppState.transactions);
            triggerCloudSync();
            renderTransactionsTable();
            renderDashboard();
            showToast(propagateInline ? "Valor atualizado neste mês e nos meses seguintes!" : `Valor de "${t.description}" atualizado para ${formatCurrency(newVal)}`);
          } else {
            inlineInput.value = Number(t.value).toFixed(2);
          }
        };

        inlineInput.addEventListener('change', commitValueChange);
        inlineInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') inlineInput.blur();
        });
      }
    }

    DOM.transactionTableBody.appendChild(tr);
  });

  if (DOM.transTotalValue) DOM.transTotalValue.textContent = formatCurrency(totalSum);
}

function toggleTransactionPaid(id, isPaid) {
  const transaction = AppState.transactions.find(t => t.id === id);
  if (!transaction) return;

  transaction.isPaid = isPaid;
  saveTransactions(AppState.transactions);
  triggerCloudSync();
  renderTransactionsTable();
  showToast(isPaid ? 'Marcado como pago' : 'Marcado como pendente');
}

function deleteTransaction(id) {
  const transaction = AppState.transactions.find(t => t.id === id);
  if (!transaction) return;

  const hasGroupOccurrences = transaction.groupId && AppState.transactions.some(
    other => other.id !== transaction.id && other.groupId === transaction.groupId
  );
  const isFraction = Boolean(
    (transaction.installment && transaction.installment.includes('/')) ||
    isParcelada(transaction.installment)
  );

  let confirmMsg = `Deseja realmente excluir o lançamento "${transaction.description}"?`;

  const linkedMirror = transaction.linkedId
    ? AppState.transactions.find(o => o.linkedId === transaction.linkedId && o.id !== transaction.id)
    : null;

  if (linkedMirror) {
    const mirrorCatName = linkedMirror.categoryName || 'outra categoria';
    confirmMsg += `\n\nATENÇÃO: Este lançamento possui um vínculo com a categoria "${mirrorCatName}". Ao confirmar, o lançamento correspondente lá também será excluído.`;
  }

  if (!window.confirm(confirmMsg)) {
    return;
  }

  let deleteSubsequent = false;
  if (hasGroupOccurrences || isFraction) {
    deleteSubsequent = window.confirm(
      "Deseja excluir também as parcelas/ocorrências dos meses seguintes?\n\n[OK] = Excluir este mês e os seguintes\n[Cancelar] = Excluir apenas a ocorrência deste mês"
    );
  }

  const hadDataBefore = AppState.categories.length > 0 || AppState.transactions.length > 0 || AppState.tags.length > 0;
  const result = deleteTransactionCascade(AppState.transactions, id, deleteSubsequent);
  AppState.transactions = result.transactions;
  showToast(deleteSubsequent ? "Lançamento e ocorrências seguintes excluídos com sucesso." : "Apenas o lançamento deste mês foi excluído.");

  if (AppState.editingTransactionId === id) {
    cancelEditingTransaction();
  }

  const isNowCompletelyEmpty = AppState.categories.length === 0 && AppState.transactions.length === 0 && AppState.tags.length === 0;
  if (hadDataBefore && isNowCompletelyEmpty) {
    const emptyTs = Math.max(Date.now(), (Number(AppState.lastUpdated) || 0) + 1, getCachedRemoteLastUpdated() + 1);
    saveTransactions(AppState.transactions, true);
    touchLastUpdated(emptyTs);
    markIntentionalEmptyState('delete_last_transaction', emptyTs);
    triggerCloudSync();
  } else {
    saveTransactions(AppState.transactions);
    triggerCloudSync();
  }
  renderTransactionsTable();
  renderDashboard();
}

function handleTransactionSubmit(e) {
  e.preventDefault();

  if (DOM.transDescError) DOM.transDescError.textContent = '';
  if (DOM.transInstallmentError) DOM.transInstallmentError.textContent = '';
  if (DOM.transValueError) DOM.transValueError.textContent = '';
  if (DOM.transDescriptionInput) DOM.transDescriptionInput.style.borderColor = '';
  if (DOM.transInstallmentInput) DOM.transInstallmentInput.style.borderColor = '';
  if (DOM.transValueInput) DOM.transValueInput.style.borderColor = '';

  const activeCategory = AppState.categories.find(c => c.id === AppState.activeCategoryId);
  if (!activeCategory) return;

  const descVal = DOM.transDescriptionInput ? DOM.transDescriptionInput.value.trim() : '';
  const installmentRaw = DOM.transInstallmentInput ? DOM.transInstallmentInput.value.trim() : '';
  const valVal = DOM.transValueInput ? DOM.transValueInput.value.trim() : '';
  const valNum = parseCurrencyToFloat(valVal);
  let hasError = false;

  if (!descVal) {
    if (DOM.transDescError) DOM.transDescError.textContent = 'Informe a descrição do lançamento.';
    if (DOM.transDescriptionInput) DOM.transDescriptionInput.style.borderColor = 'var(--danger)';
    hasError = true;
  }

  if (!valVal || isNaN(valNum) || valNum === 0) {
    if (DOM.transValueError) DOM.transValueError.textContent = 'Informe um valor válido diferente de zero.';
    if (DOM.transValueInput) DOM.transValueInput.style.borderColor = 'var(--danger)';
    hasError = true;
  }

  if (hasError) return;

  const rawTagVal = DOM.itemTag ? DOM.itemTag.value.trim() : '';
  const tagToSave = (rawTagVal === 'new') ? '' : rawTagVal;

  if (AppState.editingTransactionId) {
    const existingIndex = AppState.transactions.findIndex(item => item.id === AppState.editingTransactionId);

    if (existingIndex !== -1) {
      const existing = AppState.transactions[existingIndex];
      const isFraction = Boolean(
        isParcelada(existing.installment) ||
        (existing.installment && existing.installment.includes('/')) ||
        isParcelada(installmentRaw) ||
        (installmentRaw && installmentRaw.includes('/'))
      );
      const hasGroupId = Boolean(existing.groupId);
      let propagateToFuture = false;

      if (hasGroupId || isFraction) {
        propagateToFuture = window.confirm(
          "Deseja aplicar essa alteração (Valor/Descrição/Classificação/Parcelas) também para os meses seguintes?"
        );
      }

      try {
        const result = updateTransactionCascade(
          AppState.transactions,
          AppState.editingTransactionId,
          { description: descVal, value: valNum, installment: installmentRaw || '-', tag: tagToSave },
          propagateToFuture
        );

        AppState.transactions = result.transactions;
        saveTransactions(AppState.transactions);
        triggerCloudSync();
        cancelEditingTransaction();
        renderTransactionsTable();
        renderDashboard();

        if (propagateToFuture) {
          showToast(`Alteração aplicada neste mês e nos ${result.updatedCount - 1} meses seguintes!`);
        } else {
          showToast('Alteração aplicada apenas neste mês.');
        }
        return;
      } catch (err) {
        if (DOM.transInstallmentError) DOM.transInstallmentError.textContent = err.message || 'Erro no parcelamento.';
        if (DOM.transInstallmentInput) {
          DOM.transInstallmentInput.style.borderColor = 'var(--danger)';
          DOM.transInstallmentInput.focus();
        }
        return;
      }
    } else {
      cancelEditingTransaction();
    }
  }

  const currentMonth = Number(AppState.selectedMonthIndex);
  const currentYear = Number(AppState.selectedYear);
  const typeNorm = normalizeCategoryType(activeCategory.type);
  const isFixedOrVariable = (typeNorm === 'Conta Fixa' || typeNorm === 'Variável Prevista' || typeNorm === 'Receita' || typeNorm === 'Repasse');
  const fractionMatch = installmentRaw.match(/^(\d+)\s*\/\s*(\d+)$/);
  const isFraction = Boolean(fractionMatch);

  let propagar = false;
  if (isFixedOrVariable && !isFraction) {
    propagar = window.confirm("Deseja lançar esta conta para todos os meses restantes do ano?");
  }

  try {
    const isCreditCard = typeNorm !== 'Receita' && typeNorm !== 'Repasse'; // despesa (qualquer tipo)
    const repasseTargetId = (isCreditCard && DOM.transRepasseSelect) ? DOM.transRepasseSelect.value : '';
    const repasseCategory = repasseTargetId ? AppState.categories.find(c => c.id === repasseTargetId) : null;

    const pairResult = createExpenseWithRepasseMirror({
      description: descVal,
      value: valNum,
      installment: installmentRaw,
      monthIndex: currentMonth,
      year: currentYear,
      cardCategory: activeCategory,
      repasseCategory: repasseCategory,
      shouldPropagate: propagar,
      tag: tagToSave
    });

    const generatedExpense = pairResult.expenses;
    const generatedRevenue = pairResult.revenues;

    AppState.transactions.push(...pairResult.all);
    saveTransactions(AppState.transactions);
    triggerCloudSync();

    if (DOM.transDescriptionInput) DOM.transDescriptionInput.value = '';
    if (DOM.transInstallmentInput) DOM.transInstallmentInput.value = '';
    if (DOM.transValueInput) DOM.transValueInput.value = '';
    if (DOM.itemTag) DOM.itemTag.value = '';
    if (DOM.transRepasseSelect) DOM.transRepasseSelect.value = '';
    DOM.transDescriptionInput?.focus();

    renderTransactionsTable();
    renderDashboard();

    if (repasseCategory) {
      const countMsg = generatedExpense.length > 1 ? `${generatedExpense.length} parcelas` : '1 lançamento';
      showToast(`Despesa vinculada criada e entrada registrada em "${repasseCategory.name}" (${countMsg})!`);
    } else if (generatedExpense.length > 1) {
      showToast(`Lançamento projetado com sucesso para os ${generatedExpense.length} meses seguintes!`);
    } else {
      showToast('Lançamento salvo com sucesso para o mês selecionado!');
    }
  } catch (err) {
    if (DOM.transInstallmentError) DOM.transInstallmentError.textContent = err.message || 'Erro no parcelamento.';
    if (DOM.transInstallmentInput) DOM.transInstallmentInput.style.borderColor = 'var(--danger)';
  }
}

function renderTagSelectOptions(selectedTag) {
  if (!DOM.itemTag) return;
  const current = (selectedTag !== undefined && selectedTag !== null) 
    ? String(selectedTag).trim() 
    : (DOM.itemTag.value || '').trim();
  const tags = (Array.isArray(AppState.tags)) ? AppState.tags : [];

  let html = '<option value="">Selecione uma classificação...</option>';
  tags.forEach(tag => {
    const isSelected = (current && current.toLowerCase() === tag.toLowerCase()) ? ' selected' : '';
    html += `<option value="${escapeHTML(tag)}"${isSelected}>${escapeHTML(tag)}</option>`;
  });

  if (current && !tags.some(t => t.toLowerCase() === current.toLowerCase())) {
    html += `<option value="${escapeHTML(current)}" selected>${escapeHTML(current)}</option>`;
  }

  DOM.itemTag.innerHTML = html;
  if (current) {
    DOM.itemTag.value = current;
  }
}

function openManageTagsModal() {
  if (!DOM.modalManageTagsOverlay) return;
  document.body.style.overflow = 'hidden';
  DOM.modalManageTagsOverlay.style.display = 'flex';
  requestAnimationFrame(() => {
    DOM.modalManageTagsOverlay.classList.add('active');
  });
  if (DOM.newTagNameInput) {
    DOM.newTagNameInput.value = '';
    DOM.newTagNameInput.style.borderColor = '';
  }
  if (DOM.newTagError) {
    DOM.newTagError.textContent = '';
  }
  renderManageTagsList();
  setTimeout(() => {
    DOM.newTagNameInput?.focus();
  }, 100);
}

function closeManageTagsModal() {
  if (!DOM.modalManageTagsOverlay) return;
  document.body.style.overflow = '';
  DOM.modalManageTagsOverlay.classList.remove('active');
  setTimeout(() => {
    DOM.modalManageTagsOverlay.style.display = 'none';
  }, 250);
  renderTagSelectOptions();
}

function addTagFromModal() {
  if (!DOM.newTagNameInput) return;
  const name = DOM.newTagNameInput.value.trim();
  if (!name) {
    if (DOM.newTagError) DOM.newTagError.textContent = 'Informe o nome da classificação.';
    DOM.newTagNameInput.style.borderColor = 'var(--danger)';
    DOM.newTagNameInput.focus();
    return;
  }

  const existing = AppState.tags.some(t => t.toLowerCase() === name.toLowerCase());
  if (existing) {
    if (DOM.newTagError) DOM.newTagError.textContent = `A classificação "${name}" já existe.`;
    DOM.newTagNameInput.style.borderColor = 'var(--danger)';
    DOM.newTagNameInput.focus();
    return;
  }

  AppState.tags.push(name);
  saveTags(AppState.tags);
  DOM.newTagNameInput.value = '';
  if (DOM.newTagError) DOM.newTagError.textContent = '';
  DOM.newTagNameInput.style.borderColor = '';

  renderManageTagsList();
  renderTagSelectOptions(name);
  showToast(`Classificação "${name}" adicionada com sucesso!`, 'success');
  DOM.newTagNameInput.focus();
}

function deleteTagFromModal(tagName) {
  if (!tagName) return;
  const confirmed = window.confirm(`Deseja remover a classificação "${tagName}" da lista de opções?\n\nLançamentos já criados com esta classificação manterão a tag intacta.`);
  if (!confirmed) return;

  const hadDataBefore = AppState.categories.length > 0 || AppState.transactions.length > 0 || AppState.tags.length > 0;
  AppState.tags = AppState.tags.filter(t => t.toLowerCase() !== tagName.toLowerCase());
  const isNowCompletelyEmpty = AppState.categories.length === 0 && AppState.transactions.length === 0 && AppState.tags.length === 0;
  if (hadDataBefore && isNowCompletelyEmpty) {
    const emptyTs = Math.max(Date.now(), (Number(AppState.lastUpdated) || 0) + 1, getCachedRemoteLastUpdated() + 1);
    saveTags(AppState.tags, true);
    touchLastUpdated(emptyTs);
    markIntentionalEmptyState('delete_last_tag', emptyTs);
    triggerCloudSync();
  } else {
    saveTags(AppState.tags);
  }

  if (DOM.itemTag && DOM.itemTag.value.toLowerCase() === tagName.toLowerCase()) {
    DOM.itemTag.value = '';
  }

  renderManageTagsList();
  renderTagSelectOptions(DOM.itemTag ? DOM.itemTag.value : '');
  showToast(`Classificação "${tagName}" removida da lista.`, 'info');
}

function renderManageTagsList() {
  if (!DOM.manageTagsList) return;
  DOM.manageTagsList.innerHTML = '';

  const tags = Array.isArray(AppState.tags) ? AppState.tags : [];
  if (tags.length === 0) {
    if (DOM.manageTagsEmpty) DOM.manageTagsEmpty.style.display = 'block';
    return;
  }

  if (DOM.manageTagsEmpty) DOM.manageTagsEmpty.style.display = 'none';

  tags.forEach(tag => {
    const li = document.createElement('li');
    li.className = 'manage-tag-item';
    li.innerHTML = `
      <span class="manage-tag-name">${escapeHTML(tag)}</span>
      <button type="button" class="btn-delete-tag" data-tag="${escapeHTML(tag)}" title="Excluir classificação" aria-label="Excluir classificação ${escapeHTML(tag)}">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
      </button>
    `;

    const btnDel = li.querySelector('.btn-delete-tag');
    if (btnDel) {
      btnDel.addEventListener('click', () => {
        deleteTagFromModal(tag);
      });
    }

    DOM.manageTagsList.appendChild(li);
  });
}

// --- INICIALIZAÇÃO & EVENT LISTENERS ---
function setupEventListeners() {
  if (DOM.categoryForm) DOM.categoryForm.addEventListener('submit', handleCategorySubmit);
  if (DOM.transactionForm) DOM.transactionForm.addEventListener('submit', handleTransactionSubmit);
  if (DOM.btnCancelEdit) DOM.btnCancelEdit.addEventListener('click', cancelEditingTransaction);
  if (DOM.filtroTipoCompra) DOM.filtroTipoCompra.addEventListener('change', () => renderTransactionsTable());
  if (DOM.btnPrevYear) DOM.btnPrevYear.addEventListener('click', () => changeYear(-1));
  if (DOM.btnNextYear) DOM.btnNextYear.addEventListener('click', () => changeYear(1));

  if (DOM.monthTabsBar) {
    DOM.monthTabsBar.querySelectorAll('.month-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const month = parseInt(tab.getAttribute('data-month'), 10);
        setActiveMonth(month);
      });
    });
  }

  if (DOM.dashMonthTabsBar) {
    DOM.dashMonthTabsBar.querySelectorAll('.month-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const month = parseInt(tab.getAttribute('data-month'), 10);
        setActiveMonth(month);
      });
    });
  }

  if (DOM.btnAbrirFiltros) DOM.btnAbrirFiltros.addEventListener('click', openFiltersDrawer);
  if (DOM.btnFecharFiltros) DOM.btnFecharFiltros.addEventListener('click', closeFiltersDrawer);
  if (DOM.btnConcluidoFiltros) DOM.btnConcluidoFiltros.addEventListener('click', closeFiltersDrawer);
  if (DOM.overlayFiltros) DOM.overlayFiltros.addEventListener('click', closeFiltersDrawer);
  if (DOM.btnLimparFiltros) DOM.btnLimparFiltros.addEventListener('click', clearTypeFilters);

  if (DOM.fixedNavLinks) {
    DOM.fixedNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        const route = link.getAttribute('data-route');
        navigateTo(route);
      });
    });
  }

  if (DOM.btnGoToConfig) DOM.btnGoToConfig.addEventListener('click', () => navigateTo('configuracoes'));
  if (DOM.btnExportBackup) DOM.btnExportBackup.addEventListener('click', exportBackup);
  if (DOM.importBackupInput) DOM.importBackupInput.addEventListener('change', importBackup);
  if (DOM.btnGoogleLogin) DOM.btnGoogleLogin.addEventListener('click', signInWithGoogle);
  if (DOM.btnGoogleLogout) DOM.btnGoogleLogout.addEventListener('click', signOutGoogle);
  if (DOM.btnSyncToCloud) DOM.btnSyncToCloud.addEventListener('click', syncToCloud);
  if (DOM.btnSyncFromCloud) DOM.btnSyncFromCloud.addEventListener('click', syncFromCloud);

  const toggleBtn = DOM.btnMenuToggle || DOM.mobileToggle;
  if (toggleBtn && DOM.sidebar) {
    toggleBtn.addEventListener('click', () => {
      DOM.sidebar.classList.toggle('sidebar-open');
      if (DOM.sidebarOverlay) DOM.sidebarOverlay.classList.toggle('active');
    });
  }

  if (DOM.sidebarOverlay && DOM.sidebar) {
    DOM.sidebarOverlay.addEventListener('click', () => {
      DOM.sidebar.classList.remove('sidebar-open');
      DOM.sidebarOverlay.classList.remove('active');
    });
  }

  if (DOM.categoryNameInput) {
    DOM.categoryNameInput.addEventListener('input', () => {
      if (DOM.nameError) DOM.nameError.textContent = '';
      DOM.categoryNameInput.style.borderColor = '';
    });
  }

  if (DOM.categoryTypeSelect) {
    DOM.categoryTypeSelect.addEventListener('change', () => {
      if (DOM.typeError) DOM.typeError.textContent = '';
      DOM.categoryTypeSelect.style.borderColor = '';
    });
  }

  if (DOM.btnCancelEditCategory) {
    DOM.btnCancelEditCategory.addEventListener('click', cancelEditingCategory);
  }

  if (DOM.transDescriptionInput) {
    DOM.transDescriptionInput.addEventListener('input', () => {
      if (DOM.transDescError) DOM.transDescError.textContent = '';
      DOM.transDescriptionInput.style.borderColor = '';
    });
  }

  if (DOM.transInstallmentInput) {
    DOM.transInstallmentInput.addEventListener('input', () => {
      if (DOM.transInstallmentError) DOM.transInstallmentError.textContent = '';
      DOM.transInstallmentInput.style.borderColor = '';
    });
  }

  if (DOM.transValueInput) {
    DOM.transValueInput.addEventListener('input', (e) => {
      if (DOM.transValueError) DOM.transValueError.textContent = '';
      DOM.transValueInput.style.borderColor = '';
      handleCurrencyInput(e);
    });
  }

  if (DOM.btnManageTags) DOM.btnManageTags.addEventListener('click', openManageTagsModal);
  if (DOM.btnCloseManageTags) DOM.btnCloseManageTags.addEventListener('click', closeManageTagsModal);
  if (DOM.btnDoneManageTags) DOM.btnDoneManageTags.addEventListener('click', closeManageTagsModal);
  if (DOM.modalManageTagsOverlay) {
    DOM.modalManageTagsOverlay.addEventListener('click', (e) => {
      if (e.target === DOM.modalManageTagsOverlay) closeManageTagsModal();
    });
  }
  if (DOM.btnAddTagBtn) DOM.btnAddTagBtn.addEventListener('click', addTagFromModal);
  if (DOM.newTagNameInput) {
    DOM.newTagNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTagFromModal();
      }
    });
    DOM.newTagNameInput.addEventListener('input', () => {
      if (DOM.newTagError) DOM.newTagError.textContent = '';
      DOM.newTagNameInput.style.borderColor = '';
    });
  }

  if (DOM.btnOpenChartsModal) DOM.btnOpenChartsModal.addEventListener('click', openChartsModal);
  if (DOM.btnCloseChartsModal) DOM.btnCloseChartsModal.addEventListener('click', closeChartsModal);
  if (DOM.modalChartsOverlay) {
    DOM.modalChartsOverlay.addEventListener('click', (e) => {
      if (e.target === DOM.modalChartsOverlay) closeChartsModal();
    });
  }
  if (DOM.chartMonthSelect) {
    DOM.chartMonthSelect.addEventListener('change', (e) => {
      onChartMonthChange(e.target.value);
    });
    DOM.chartMonthSelect.addEventListener('click', () => {
      if (DOM.chartMonthSelect.classList.contains('active') === false) {
        onChartMonthChange(DOM.chartMonthSelect.value);
      }
    });
  }
  if (DOM.btnChartPeriodYear) DOM.btnChartPeriodYear.addEventListener('click', () => setChartPeriodMode('year'));
  if (DOM.btnChartGroupCategory) DOM.btnChartGroupCategory.addEventListener('click', () => setChartGroupMode('category'));
  if (DOM.btnChartGroupType) DOM.btnChartGroupType.addEventListener('click', () => setChartGroupMode('type'));
  if (DOM.btnChartGroupTag) DOM.btnChartGroupTag.addEventListener('click', () => setChartGroupMode('tag'));

  if (DOM.btnClearAllData) DOM.btnClearAllData.addEventListener('click', clearAllLocalData);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (DOM.modalChartsOverlay && DOM.modalChartsOverlay.classList.contains('active')) {
        closeChartsModal();
        return;
      }
      if (DOM.modalManageTagsOverlay && DOM.modalManageTagsOverlay.classList.contains('active')) {
        closeManageTagsModal();
        return;
      }
      cancelEditingTransaction();
      cancelEditingCategory();
      resetAllForms();
      closeMobileSidebar();
      closeFiltersDrawer();
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
    }
  });

  window.addEventListener('beforeunload', () => {
    if (isResettingData) return;
    persistActiveScopeSnapshot(AppState);
  });
}

function init() {
  setupEventListeners();
  updateYearDisplay();
  loadCloudCredentials();
  renderTagSelectOptions();

  if (DOM.storageStatusBadge) {
    if (StorageEngine.isAvailable) {
      DOM.storageStatusBadge.innerHTML = '<span class="status-dot"></span><span>Storage Ativo</span>';
    } else {
      DOM.storageStatusBadge.style.color = 'var(--warning)';
      DOM.storageStatusBadge.innerHTML = '<span class="status-dot" style="background: var(--warning)"></span><span>Modo Sessão</span>';
    }
  }

  rebuildSidebar();
  navigateTo('dashboard');

  if (typeof setupCloudFocusListener === 'function') {
    setupCloudFocusListener();
  }
  if (typeof initFirebaseAuth === 'function') {
    initFirebaseAuth();
  }
}

window.Financas = {
  FIREBASE_SDK_VERSION,
  FIREBASE_CONFIG,
  LEGACY_STORAGE_KEYS,
  STORAGE_KEYS,
  DEFAULT_TAGS,
  CATEGORY_TYPES,
  MONTH_NAMES,
  MONTH_SHORT,
  DOM,
  StorageEngine,
  normalizeScopeUid,
  getActiveScopeUid,
  getStorageScope,
  setStorageScope,
  getScopedStorageKey,
  clearActiveScopeStorage,
  loadEmptyIntent,
  hasPendingIntentionalEmpty,
  markIntentionalEmptyState,
  markIntentionalEmptySynced,
  clearIntentionalEmptyState,
  persistActiveScopeSnapshot,
  setCrossTabSessionEnforced,
  isStorageTransitionLocked,
  normalizeCategoryType,
  normalizeCategory,
  normalizeTransaction,
  coerceRtdbCollection,
  normalizeCloudRecord,
  validateStateAgainstCloudRules,
  loadCategories,
  saveCategories,
  loadTransactions,
  saveTransactions,
  loadTags,
  saveTags,
  renderTagSelectOptions,
  openManageTagsModal,
  closeManageTagsModal,
  addTagFromModal,
  deleteTagFromModal,
  renderManageTagsList,
  generateTransactionsMultiYear,
  createExpenseWithRepasseMirror,
  deleteTransactionCascade,
  updateTransactionCascade,
  calculateTotalsByMonthAndYear,
  AppState,
  rebuildSidebar,
  navigateTo,
  setActiveMonth,
  changeYear,
  updateYearDisplay,
  startEditingTransaction,
  cancelEditingTransaction,
  openFiltersDrawer,
  closeFiltersDrawer,
  applyTypeFilters,
  clearTypeFilters,
  exportBackup,
  importBackup,
  clearAllLocalData,
  loadLastUpdated,
  touchLastUpdated,
  formatTimestamp,
  updateLastUpdatedUI,
  loadCloudCredentials,
  saveCloudCredentials,
  initFirebaseAuth,
  signInWithGoogle,
  signOutGoogle,
  getCurrentAuthUser,
  getAuthStateSnapshot,
  getCachedRemoteLastUpdated,
  applySessionScope,
  cancelPendingCloudOperations,
  setFirebaseSdkLoader,
  setProtocolForTests,
  resetFirebaseAuthForTests,
  handleCrossTabStorageEvent,
  renderCloudAuthUI,
  isFileProtocolEnvironment,
  syncToCloud,
  syncFromCloud,
  debounce,
  setCloudStatus,
  executeAutoCloudSync,
  debouncedAutoCloudSync,
  triggerCloudSync,
  areStatesEqual,
  refreshUI,
  checkAndSyncCloudOnStartup,
  resetStartupSyncLock,
  setupCloudFocusListener,
  handleCurrencyInput,
  parseCurrencyToFloat,
  showToast,
  setupCategoryDetailView,
  renderTransactionsTable,
  toggleTransactionPaid,
  deleteTransaction,
  handleTransactionSubmit,
  updateTransRepasseVisibility,
  updateMonthTotal,
  isParcelada,
  renderCategoryTable,
  addCategory,
  deleteCategory,
  startEditingCategory,
  cancelEditingCategory,
  updateCategory,
  handleCategorySubmit,
  renderDashboard,
  renderDashboardMetrics,
  getFilteredCategoriesForDashboard,
  renderDashboardTables,
  renderSpreadsheetBlock,
  calculateExpensesChartData,
  calculateMonthlyEvolutionData,
  renderDonutChartSVG,
  renderRankingListHTML,
  renderAnnualEvolutionHTML,
  openChartsModal,
  closeChartsModal,
  setChartPeriodMode,
  setChartGroupMode,
  renderChartsModal,
  onChartMonthChange,
  init
};

window.showToast = showToast;

if (typeof document !== 'undefined' && !window.__TEST_RUNNER__ && !window.__FINANCAS_TEST_ENV__) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

})();
