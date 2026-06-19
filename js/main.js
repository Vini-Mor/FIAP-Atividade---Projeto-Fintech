/* =====================================================
   main.js
   Validação do formulário e controle da sidebar mobile
   VM Financeira – Trabalho Acadêmico
===================================================== */

/* ── Referências aos elementos ── */
const form        = document.getElementById('receita-form');
const sidebar     = document.getElementById('sidebar');
const overlay     = document.getElementById('overlay');
const toast       = document.getElementById('toast');

const campoValor     = document.getElementById('valor');
const campoData      = document.getElementById('data');
const campoCategoria = document.getElementById('categoria');

const erroValor     = document.getElementById('erro-valor');
const erroData      = document.getElementById('erro-data');
const erroCategoria = document.getElementById('erro-categoria');

const valorWrapper = document.getElementById('valor-wrapper');

/* ════════════════════════════════════════════
   SIDEBAR MOBILE
════════════════════════════════════════════ */

function abrirSidebar() {
  sidebar.classList.add('sidebar--open');
  overlay.classList.add('overlay--visible');
  document.body.style.overflow = 'hidden'; // impede scroll do fundo
}

function fecharSidebar() {
  sidebar.classList.remove('sidebar--open');
  overlay.classList.remove('overlay--visible');
  document.body.style.overflow = '';
}

/* Fecha a sidebar ao pressionar Esc */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') fecharSidebar();
});

/* ════════════════════════════════════════════
   VALIDAÇÃO DO FORMULÁRIO
════════════════════════════════════════════ */

form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (validarFormulario()) {
    salvarReceita();
  }
});

/**
 * Valida todos os campos obrigatórios.
 * Retorna true se tudo estiver correto.
 */
function validarFormulario() {
  let valido = true;

  /* Valor */
  if (!campoValor.value || parseFloat(campoValor.value) <= 0) {
    mostrarErro(erroValor, valorWrapper, 'wrapper');
    valido = false;
  } else {
    ocultarErro(erroValor, valorWrapper, 'wrapper');
  }

  /* Data */
  if (!campoData.value) {
    mostrarErro(erroData, campoData, 'input');
    valido = false;
  } else {
    ocultarErro(erroData, campoData, 'input');
  }

  /* Categoria */
  if (!campoCategoria.value) {
    mostrarErro(erroCategoria, campoCategoria, 'input');
    valido = false;
  } else {
    ocultarErro(erroCategoria, campoCategoria, 'input');
  }

  return valido;
}

function mostrarErro(msgEl, targetEl, tipo) {
  msgEl.classList.remove('hidden');
  if (tipo === 'wrapper') {
    targetEl.classList.add('input-prefix-wrapper--error');
  } else {
    targetEl.classList.add('input-field--error');
  }
}

function ocultarErro(msgEl, targetEl, tipo) {
  msgEl.classList.add('hidden');
  if (tipo === 'wrapper') {
    targetEl.classList.remove('input-prefix-wrapper--error');
  } else {
    targetEl.classList.remove('input-field--error');
  }
}

/* Remove erros em tempo real conforme o usuário preenche */
campoValor.addEventListener('input', () => {
  if (campoValor.value && parseFloat(campoValor.value) > 0) {
    ocultarErro(erroValor, valorWrapper, 'wrapper');
  }
});

campoData.addEventListener('change', () => {
  if (campoData.value) ocultarErro(erroData, campoData, 'input');
});

campoCategoria.addEventListener('change', () => {
  if (campoCategoria.value) ocultarErro(erroCategoria, campoCategoria, 'input');
});

/* ════════════════════════════════════════════
   AÇÕES DO FORMULÁRIO
════════════════════════════════════════════ */

function salvarReceita() {
  /* Aqui você pode adicionar integração com API/backend futuramente */
  exibirToast();
  form.reset();
}

function cancelar() {
  form.reset();
  /* Limpa todos os estados de erro */
  [erroValor, erroData, erroCategoria].forEach(el => el.classList.add('hidden'));
  valorWrapper.classList.remove('input-prefix-wrapper--error');
  [campoData, campoCategoria].forEach(el => el.classList.remove('input-field--error'));
}

/* ════════════════════════════════════════════
   TOAST DE CONFIRMAÇÃO
════════════════════════════════════════════ */

let toastTimer = null;

function exibirToast() {
  toast.classList.remove('hidden');
  /* Reinicia o timer caso seja chamado rapidamente */
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}
