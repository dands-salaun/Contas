/**
 * =============================================================================
 * SISTEMA FINANCEIRO - GERENCIAMENTO DE CATEGORIAS, BACKUPS & ZONA DE PERIGO
 * =============================================================================
 */

import { DOM } from './dom.js';
import { AppState } from './state.js';
import { CATEGORY_TYPES, STORAGE_KEYS } from './constants.js';
import { normalizeCategoryType, normalizeCategory, normalizeTransaction, validateStateAgainstCloudRules } from './normalization.js';
import {
  saveCategories,
  saveTransactions,
  saveTags,
  touchLastUpdated,
  clearActiveScopeStorage,
  updateLastUpdatedUI,
  getActiveScopeUid,
  markIntentionalEmptyState
} from './storage.js';
import { showToast, escapeHTML, setCloudStatus } from './utils.js';
import {
  triggerCloudSync,
  getCurrentAuthUser,
  getCachedRemoteLastUpdated,
  debouncedAutoCloudSync,
  executeAutoCloudSync,
  renderCloudAuthUI
} from './cloud.js';
import { rebuildSidebar } from './sidebar.js';
import { renderDashboard } from './dashboard.js';
import { navigateTo } from './router.js';

export let isResettingData = false;

export function renderCategoryTable() {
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

export function startEditingCategory(id) {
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

export function cancelEditingCategory() {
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

export function updateCategory(id, newName, newType) {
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

export function addCategory(name, type) {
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

export function deleteCategory(id) {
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

export function handleCategorySubmit(e) {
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

export function exportBackup() {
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

export function importBackup(e) {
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

export function clearAllLocalData(options = {}) {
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

