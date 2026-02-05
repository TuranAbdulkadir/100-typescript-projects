// TypeScript Calculator
let expression: string = '';
const exprEl = document.getElementById('expr') as HTMLElement;
const resultEl = document.getElementById('result') as HTMLElement;

function input(val: string): void {
  expression += val;
  exprEl.textContent = expression;
  try {
    const result = eval(expression);
    if (!isNaN(result) && isFinite(result)) {
      resultEl.textContent = result.toString();
    }
  } catch {}
}

function clear_(): void {
  expression = '';
  exprEl.textContent = '';
  resultEl.textContent = '0';
}

function del(): void {
  expression = expression.slice(0, -1);
  exprEl.textContent = expression;
  if (expression) {
    try {
      const result = eval(expression);
      if (!isNaN(result) && isFinite(result)) {
        resultEl.textContent = result.toString();
      }
    } catch {}
  } else {
    resultEl.textContent = '0';
  }
}

function calc(): void {
  try {
    const result = eval(expression);
    expression = result.toString();
    exprEl.textContent = '';
    resultEl.textContent = result.toString();
  } catch {
    resultEl.textContent = 'Error';
  }
}

// Keyboard support
document.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key >= '0' && e.key <= '9' || '+-*/.()'.includes(e.key)) input(e.key);
  else if (e.key === 'Enter') calc();
  else if (e.key === 'Escape') clear_();
  else if (e.key === 'Backspace') del();
});
