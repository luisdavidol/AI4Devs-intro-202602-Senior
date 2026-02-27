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

  // Reset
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

function handleReverse() {
  const inputEl = document.getElementById('inputText');
  const value = inputEl.value;

  if (!value) {
    setResult({ text: 'Ingresa un texto para invertir.', isError: true });
    return;
  }

  const reversed = reverseString(value);
  setResult({ text: reversed });
}

function handleClear() {
  const inputEl = document.getElementById('inputText');
  inputEl.value = '';
  setResult({ text: '' });
  inputEl.focus();
}

document.addEventListener('DOMContentLoaded', () => {
  const reverseBtn = document.getElementById('reverseBtn');
  const clearBtn = document.getElementById('clearBtn');
  const inputEl = document.getElementById('inputText');

  reverseBtn.addEventListener('click', handleReverse);
  clearBtn.addEventListener('click', handleClear);

  // Permite Enter para ejecutar
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleReverse();
    if (e.key === 'Escape') handleClear();
  });
});