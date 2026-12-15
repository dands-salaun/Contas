/**
 * =============================================================================
 * SISTEMA FINANCEIRO - NORMALIZAÇÃO ROBUSTA DE DADOS
 * =============================================================================
 */

export function normalizeCategoryType(rawType) {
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

export function normalizeCategory(item, idx = 0) {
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

export function normalizeTransaction(item, idx = 0) {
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
export function coerceRtdbCollection(rawCollection) {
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
export function normalizeCloudRecord(rawRecord) {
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
export function validateStateAgainstCloudRules({ categories = [], transactions = [], tags = [] } = {}) {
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
