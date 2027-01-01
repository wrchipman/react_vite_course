const players = [
  { name: "Al", age: 12, paid: true },
  { name: "Bo", age: 11, paid: false },
];

// map gave back true and false values; filter keeps the players.
const paid = players.filter((p) => p.paid === true);
// The block body had no return, so each name was undefined.
const names = paid.map((p) => p.name);
// filter gave back an array, which has no age; find gives the player.
const bo = players.find((p) => p.name === "Bo");

console.log(names);
console.log(bo.age);
