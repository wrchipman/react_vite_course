const batches = [
  { flavor: "plum", jars: 4 },
  { flavor: "fig", jars: 2 },
  { flavor: "plum", jars: 3 },
];

const totalJars = (list) => list.reduce((sum, b) => sum + b.jars, 0);

const byFlavor = (list) =>
  list.reduce((tally, b) => {
    tally[b.flavor] = (tally[b.flavor] || 0) + b.jars;
    return tally;
  }, {});

console.log(totalJars(batches));
console.log(byFlavor(batches));
console.log(totalJars([]));
console.log(byFlavor([]));
