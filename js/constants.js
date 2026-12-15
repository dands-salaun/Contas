/**
 * =============================================================================
 * SISTEMA FINANCEIRO - CONSTANTES & CONFIGURAÇÕES GLOBAIS
 * =============================================================================
 */

export const FIREBASE_SDK_VERSION = '13.5.0';

export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDZyl7Qz_oNlfC_NUXy-fVbobyXJPM0GPk',
  authDomain: 'financaspro-bd213.firebaseapp.com',
  databaseURL: 'https://financaspro-bd213-default-rtdb.firebaseio.com',
  projectId: 'financaspro-bd213',
  storageBucket: 'financaspro-bd213.firebasestorage.app',
  messagingSenderId: '546766462929',
  appId: '1:546766462929:web:eb3a9da49c616ad32a0af0'
};

export const LEGACY_STORAGE_KEYS = {
  CATEGORIES: 'financas_categorias',
  TRANSACTIONS: 'financas_lancamentos',
  TAGS: 'finance_tags',
  TAGS_ALT: 'financas_tags',
  JSONBIN_KEY: 'financas_jsonbin_key',
  JSONBIN_BIN_ID: 'financas_jsonbin_bin_id',
  LAST_UPDATED: 'financas_last_updated'
};

export const STORAGE_KEYS = {
  CATEGORIES: 'financas_local_categorias',
  TRANSACTIONS: 'financas_local_lancamentos',
  TAGS: 'financas_local_tags',
  LAST_UPDATED: 'financas_local_last_updated',
  EMPTY_INTENT: 'financas_local_empty_intent',
  ACTIVE_AUTH_UID: 'financas_active_auth_uid'
};

export const DEFAULT_TAGS = [];

export const CATEGORY_TYPES = [
  { id: 'Receita', label: 'Receitas', badgeClass: 'badge-receita', isRevenue: true },
  { id: 'Conta Fixa', label: 'Contas Fixas', badgeClass: 'badge-fixa', isRevenue: false },
  { id: 'Cartão de Crédito', label: 'Cartões de Crédito', badgeClass: 'badge-cartao', isRevenue: false },
  { id: 'Variável Prevista', label: 'Variáveis Previstas', badgeClass: 'badge-variavel', isRevenue: false },
  { id: 'Repasse', label: 'Repasses', badgeClass: 'badge-repasse', isRevenue: true }
];

export const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export const MONTH_SHORT = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
];
