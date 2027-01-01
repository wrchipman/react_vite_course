const shelf = [
  { name: "Rye", price: 5, left: 0 },
  { name: "Bagel", price: 2, left: 8 },
  { name: "Focaccia", price: 6, left: 3 },
];

const names = shelf.map((item) => item.name);
const inStock = shelf.filter((item) => item.left > 0);
const tags = shelf.map((item) => item.name + ": $" + item.price);

console.log(names);
console.log(inStock);
console.log(tags);
console.log(shelf.length);
