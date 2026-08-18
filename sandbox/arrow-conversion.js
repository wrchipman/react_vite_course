// Lesson 2 — Assignment 1: Arrow Function Conversion Practice

// 1. Concise body — single expression, implicit return
const isWatched = (movie) => movie.watched === true;

// 2. Concise body — string concatenation is a single expression
const formatEntry = (title, year) => title + " (" + year + ")";

// 3. Block body — multiple statements and early returns require braces + explicit return
const clamp = (val, min, max) => {
  if (val < min) return min;
  if (val > max) return max;
  return val;
};

// 4. Concise body — the nested callback is also converted to an arrow function
const getIds = (items) => items.map((item) => item.id);

// 5. Concise body returning an object literal — wrap the object in parentheses
//    so JS doesn't mistake the curly braces for a function block
const buildMovie = (title) => ({ title: title, watched: false, rating: null });

// Quick manual checks
console.log(isWatched({ watched: true })); // true
console.log(formatEntry("Arrival", 2016)); // "Arrival (2016)"
console.log(clamp(15, 0, 10)); // 10
console.log(getIds([{ id: 1 }, { id: 2 }])); // [1, 2]
console.log(buildMovie("Dune")); // { title: "Dune", watched: false, rating: null }
