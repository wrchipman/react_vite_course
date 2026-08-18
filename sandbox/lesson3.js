// Lesson 3 — Assignment 3: Sandbox Module — Destructuring, Spread & Rest
// Reuses the same movie shape introduced in Lesson 2's sandbox.

const movies = [
  { title: "Arrival", year: 2016, watched: true, rating: 9 },
  { title: "Dune", year: 2021, watched: false, rating: 8 },
  { title: "The Room", year: 2003, watched: false, rating: 2 },
];

// 1. Array destructuring — pull fields off the first movie
const [{ title, year, watched }] = movies;
console.log("First movie destructured:", { title, year, watched });

// 2. updateMovie — spread-to-override, original left untouched
const updateMovie = (movie, changes) => ({ ...movie, ...changes });

const original = movies[1];
const updated = updateMovie(original, { watched: true, rating: 9 });
console.log("Original untouched:", original);
console.log("Updated copy:", updated);

// 3. getTopRated — rest parameter collects any number of movie objects
const getTopRated = (threshold, ...movieArgs) =>
  movieArgs.filter((movie) => movie.rating > threshold);

// 4. Spread the existing array into getTopRated as individual arguments
const topRated = getTopRated(5, ...movies);
console.log("Top rated (rating > 5):", topRated);

// 5. All five results are logged above with descriptive labels.
