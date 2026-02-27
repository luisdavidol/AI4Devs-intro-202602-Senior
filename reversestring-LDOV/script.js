'use strict';

/**
 * Invierte el orden de caracteres de una cadena.
 * @param {string} str
 * @returns {string}
 */
function reverseString(str) {
  return String(str).split('').reverse().join('');
}

function setResult({ text = '', isError = false } = {}) {
  const outputEl = document.getElementById('outputText');
  const helperEl = document.getElementById('helperText');

  outputEl.className = '';
  outputEl.textContent = '';
  helperEl.textContent = '';

  if (!text) {
    helperEl.textContent = 'Resultado aparecerá aquí.';
    helperEl.className = 'muted';
    return;
  }

  if (isError) {
    outputEl.textContent = text;
    outputEl.className = 'error';
    return;
  }

  helperEl.textContent = 'Resultado:';
  helperEl.className = 'muted';
  outputEl.textContent = text;
}

function updateUIFromInput() {
  const inputEl = document.getElementById('inputText');
  const reverseBtn = document.getElementById('reverseBtn');

  const value = inputEl.value ?? '';
  const trimmed = value.trim();

  // Botón visible solo cuando hay más de 3 letras (en total de caracteres)
  // (si quieres que cuente solo letras A-Z, se puede ajustar)
  const hasEnough = trimmed.length > 3;
  reverseBtn.hidden = !hasEnough;

  if (!trimmed) {
    setResult({ text: '' });
    return;
  }

  // Resultado en tiempo real (no depende del botón)
  setResult({ text: reverseString(value) });
}

function handleReverse() {
  // Mantener el botón por compatibilidad UX:
  // al hacer click, solo forzamos un refresh (ya que es en tiempo real)
  updateUIFromInput();
}

function handleClear() {
  const inputEl = document.getElementById('inputText');
  inputEl.value = '';
  updateUIFromInput();
  inputEl.focus();
}

document.addEventListener('DOMContentLoaded', () => {
  const reverseBtn = document.getElementById('reverseBtn');
  const clearBtn = document.getElementById('clearBtn');
  const inputEl = document.getElementById('inputText');

  // Inicial
  updateUIFromInput();

  // Tiempo real
  inputEl.addEventListener('input', updateUIFromInput);

  // Botón (si está visible)
  reverseBtn.addEventListener('click', handleReverse);
  clearBtn.addEventListener('click', handleClear);

  // Teclas útiles
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') handleClear();
  });
});