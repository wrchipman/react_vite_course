const guests = [
  { name: "Ann", age: 22, paid: true },
  { name: "Raj", age: 17, paid: true },
];

const isListed = (names, name) => names.includes(name);
const anyUnder = (list, limit) => list.some((g) => g.age < limit);
// every is true for an empty list, so the length is checked too.
const allPaid = (list) => list.length > 0 && list.every((g) => g.paid);

console.log(isListed(["Ann", "Raj"], "Raj"));
console.log(isListed(["Ann", "Raj"], "raj"));
console.log(anyUnder(guests, 18));
console.log(allPaid(guests));
console.log(allPaid([]));
