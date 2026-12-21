const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal, formatCurrency, getUserGreeting } = require('./sample-app');

test('calculateTotal handles missing item price and quantity safely', () => {
  const items = [
    { price: 10 }, // missing quantity
    { quantity: 3 }  // missing price
  ];
  const total = calculateTotal(items, 0);
  assert.strictEqual(total, 0);
});

test('formatCurrency handles null or undefined amount safely', () => {
  assert.strictEqual(formatCurrency(null), '$0.00');
});

test('getUserGreeting handles null or undefined name safely', () => {
  assert.strictEqual(getUserGreeting(null), 'Hello, Guest!');
});
