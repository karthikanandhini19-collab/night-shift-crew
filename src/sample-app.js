/**
 * Sample App for Tech Debt Night Crew
 * Contains 3 distinct technical debt / code issues for Agent 1 and Agent 2 to solve.
 */

function calculateTotal(items, discountRate) {
  let subtotal = 0;
  for (let i = 0; i < items.length; i++) {
    // ISSUE 1: Unvalidated item price and quantity (risk of NaN or undefined arithmetic)
    const p = Number(items[i].price) || 0;
    const q = Number(items[i].quantity) || 0;
    subtotal += p * q;
  }
  const discount = subtotal * (discountRate || 0);
  return subtotal - discount;
}

function formatCurrency(amount) {
  // ISSUE 2: Missing fallback or validation for NaN/undefined/null amount
  return "$" + amount.toFixed(2);
}

function getUserGreeting(name) {
  // ISSUE 3: Missing trim and null check on user name input
  return "Hello, " + name.trim() + "!";
}

module.exports = {
  calculateTotal,
  formatCurrency,
  getUserGreeting
};
