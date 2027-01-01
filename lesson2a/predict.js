let floor = "ground";
{
  let floor = "roof";
  console.log(floor); // roof: the inner name hides the outer one
}
console.log(floor); // ground: the outer name was never changed

for (var step = 0; step < 4; step++) {}
console.log(step); // 4: var ignores the loop's braces

console.log(door); // undefined: var is set up before its line runs
var door = "open";

const keys = ["front"];
keys.push("back");
console.log(keys.length); // 2: const allows the contents to change
