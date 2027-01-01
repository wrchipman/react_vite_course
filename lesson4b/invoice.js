const bills = [
  { amount: 30, paid: false },
  { amount: 50, paid: true },
  { amount: 40, paid: false },
];

const total = bills
  // map ran first, so filter saw numbers and let every one through.
  .filter((bill) => !bill.paid)
  .map((bill) => bill.amount)
  // The body had no return, so the total was lost.
  // With no starting value, an empty list threw a TypeError.
  .reduce((sum, amount) => sum + amount, 0);

console.log(total);
