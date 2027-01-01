const ticketPrice = (base, discount = 0) => Math.max(base - discount, 0);

const priceList = (prices, pricing) => {
  const result = [];
  for (const price of prices) {
    result.push(pricing(price));
  }
  return result;
};

console.log(ticketPrice(10), ticketPrice(10, 4), ticketPrice(3, 5));
console.log(priceList([10, 20], ticketPrice));
console.log(priceList([10, 20], (p) => p * 2));
