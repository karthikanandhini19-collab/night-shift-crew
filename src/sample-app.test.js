const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal, formatCurrency, getUserGreeting } = require('./sample-app');

test('calculateTotal computes basic order total', () => {
  const items = [
    { price: 10, quantity: 2 },
    { price: 5, quantity: 4 }
  ];
  const total = calculateTotal(items, 0.1);
  assert.strictEqual(total, 36);
});

test('formatCurrency formats number correctly', () => {
  assert.strictEqual(formatCurrency(36), '$36.00');
});

test('getUserGreeting greets user correctly', () => {
  assert.strictEqual(getUserGreeting(' Alice '), 'Hello, Alice!');
});
