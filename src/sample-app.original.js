/**
 * Original Buggy Sample App for Tech Debt Night Crew
 * Contains 3 bugs that cause tests to fail until fixed by Tirion agent.
 */

function calculateTotal(items, discountRate) {
    let subtotal = 0;
    for (let i = 0; i < items.length; i++) {
      // BUG 1: Unvalidated properties causing NaN when price or quantity is missing
      subtotal += items[i].price * items[i].quantity;
    }
    const discount = subtotal * (discountRate || 0);
    return subtotal - discount;
  }
  
  function formatCurrency(amount) {
    // BUG 2: Throws or returns NaN if amount is null or undefined
    return "$" + amount.toFixed(2);
  }
  
  function getUserGreeting(name) {
    // BUG 3: Throws TypeError if name is null or undefined (calling .trim() on null)
    return "Hello, " + name.trim() + "!";
  }
  
  module.exports = {
    calculateTotal,
    formatCurrency,
    getUserGreeting
  };
