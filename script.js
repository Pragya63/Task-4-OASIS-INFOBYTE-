const previousOperandText = document.getElementById('previous-operand');
const currentOperandText = document.getElementById('current-operand');
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const clearButton = document.querySelector('[data-action="clear"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const equalsButton = document.querySelector('[data-action="equals"]');

let currentOperand = '0';
let previousOperand = '';
let selectedOperator = null;
let shouldResetScreen = false;

function updateDisplay() {
  currentOperandText.textContent = currentOperand;
  if (selectedOperator !== null) {
    previousOperandText.textContent = `${previousOperand} ${selectedOperator}`;
  } else {
    previousOperandText.textContent = '';
  }
}

function clearAll() {
  currentOperand = '0';
  previousOperand = '';
  selectedOperator = null;
  shouldResetScreen = false;
  updateDisplay();
}

function deleteLast() {
  if (currentOperand === 'Cannot divide by 0') {
    clearAll();
    return;
  }
  if (shouldResetScreen) return;

  if (currentOperand.length === 1 || (currentOperand.length === 2 && currentOperand.startsWith('-'))) {
    currentOperand = '0';
  } else {
    currentOperand = currentOperand.slice(0, -1);
  }
  updateDisplay();
}

function appendNumber(number) {
  if (currentOperand === 'Cannot divide by 0') {
    currentOperand = '0';
  }

  if (shouldResetScreen) {
    currentOperand = number === '.' ? '0.' : number;
    shouldResetScreen = false;
    updateDisplay();
    return;
  }

  if (number === '.' && currentOperand.includes('.')) return;

  if (currentOperand === '0' && number !== '.') {
    currentOperand = number;
  } else {
    currentOperand += number;
  }
  updateDisplay();
}

function chooseOperator(operator) {
  if (currentOperand === 'Cannot divide by 0') {
    clearAll();
    return;
  }

  if (selectedOperator !== null && !shouldResetScreen) {
    compute();
    if (currentOperand === 'Cannot divide by 0') return;
  }

  previousOperand = currentOperand;
  selectedOperator = operator;
  shouldResetScreen = true;
  updateDisplay();
}

function compute() {
  if (selectedOperator === null || shouldResetScreen) return;

  const prev = parseFloat(previousOperand);
  const current = parseFloat(currentOperand);

  if (isNaN(prev) || isNaN(current)) return;

  if (selectedOperator === '÷' && current === 0) {
    currentOperand = 'Cannot divide by 0';
    previousOperand = '';
    selectedOperator = null;
    shouldResetScreen = true;
    updateDisplay();
    return;
  }

  let result;
  switch (selectedOperator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '×':
      result = prev * current;
      break;
    case '÷':
      result = prev / current;
      break;
    default:
      return;
  }

  currentOperand = String(Math.round(result * 100000000) / 100000000);
  selectedOperator = null;
  previousOperand = '';
  shouldResetScreen = true;
  updateDisplay();
}

numberButtons.forEach((button) => {
  button.addEventListener('click', () => appendNumber(button.dataset.number));
});

operatorButtons.forEach((button) => {
  button.addEventListener('click', () => chooseOperator(button.dataset.operator));
});

clearButton.addEventListener('click', clearAll);
deleteButton.addEventListener('click', deleteLast);
equalsButton.addEventListener('click', compute);

updateDisplay();