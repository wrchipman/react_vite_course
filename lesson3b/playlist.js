const set = ["Intro", "Tide"];

const withEncore = (list, song) => [...list, song];

const joinSets = (...lists) => {
  let all = [];
  for (const list of lists) {
    all = [...all, ...list];
  }
  return all;
};

console.log(withEncore(set, "Home"));
console.log(set);
console.log(joinSets(set, ["Dawn"]));
console.log(joinSets());
