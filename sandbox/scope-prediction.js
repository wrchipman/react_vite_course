// Lesson 2 — Assignment 2: Scope Prediction Exercise
// Prediction is written first as a comment, then the code runs so you can compare.

// --- Snippet 1 ---
// Prediction: "inner" then "outer"
// let is block-scoped. The inner `let x` only exists inside the block { }.
// Logging inside the block sees the inner x. Once the block ends, that
// binding is gone, so the outer console.log falls back to the outer x.
let x = "outer";
{
  let x = "inner";
  console.log(x); // "inner"
}
console.log(x); // "outer"

// --- Snippet 2 ---
// Prediction: 3
// var is function-scoped, NOT block-scoped like let. The for loop's { }
// does not create a new scope for var, so `i` leaks out of the loop and
// is still accessible afterward, holding the value it had when the loop
// condition finally failed.
for (var i = 0; i < 3; i++) {}
console.log(i); // 3

// --- Snippet 3 ---
// Prediction: 4, then a TypeError on the reassignment line
// const prevents REASSIGNING the variable binding, but it does not freeze
// the array's contents. arr.push(4) mutates the array in place, which is
// allowed. arr = [5, 6, 7] attempts to point `arr` at a brand-new array —
// that's a reassignment of the binding itself, which const forbids.
const arr = [1, 2, 3];
arr.push(4);
console.log(arr.length); // 4
arr = [5, 6, 7]; // throws: TypeError: Assignment to constant variable.
