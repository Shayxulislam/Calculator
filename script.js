let currentInput = '0';
let previousInput = '';
let operation = null;
let resetScreen = false;

const resultDisplay = document.getElementById('result');
const expressionDisplay = document.getElementById('expression');

function appendNumber(number) {
  if (currentInput === '0' || resetScreen) {
    currentInput = number;
    resetScreen = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function appendDecimal() {
  if (resetScreen) {
    currentInput = '0.';
    resetScreen = false;
    updateDisplay();
    return;
  }
  if (!currentInput.includes('.')) {
    currentInput += '.';
    updateDisplay();
  }
}

function appendOperator(op) {
  if (operation !== null && !resetScreen) calculate();
  previousInput = currentInput;
  operation = op;
  resetScreen = true;
  updateDisplay();
}

function calculate() {
  const prev = parseFloat(previousInput);
  const current = parseFloat(currentInput);
  if (isNaN(prev) || isNaN(current)) return;

  let result;
  switch (operation) {
    case '+': result = prev + current; break;
    case '-': result = prev - current; break;
    case '*': result = prev * current; break;
    case '/': result = prev / current; break;
    default: return;
  }

  currentInput = result.toString();
  operation = null;
  resetScreen = true;
  updateDisplay();
}

function clearAll() {
  currentInput = '0';
  previousInput = '';
  operation = null;
  updateDisplay();
}

function toggleSign() {
  currentInput = (parseFloat(currentInput) * -1).toString();
  updateDisplay();
}

function percentage() {
  currentInput = (parseFloat(currentInput) / 100).toString();
  updateDisplay();
}

function updateDisplay() {
  resultDisplay.textContent = currentInput;
  expressionDisplay.textContent = operation
    ? `${previousInput} ${operation} ${resetScreen ? '' : currentInput}`
    : '';
}

/* Keyboard support */
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') appendNumber(e.key);
  else if (e.key === '.') appendDecimal();
  else if (['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
  else if (e.key === '%') percentage();
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    currentInput = currentInput.length <= 1 ? '0' : currentInput.slice(0, -1);
    updateDisplay();
  }
});
