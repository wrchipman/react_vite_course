// Lesson 4 — Array Methods: map, filter, reduce & Friends
// This file is the full reference artifact per Assignment 3: it contains
// every operation from Assignment 1 and the chain from Assignment 2.

const movies = [
  {
    id: 1,
    title: "Arrival",
    genre: "Sci-Fi",
    rating: 9,
    watched: true,
    runtime: 116,
  },
  {
    id: 2,
    title: "Dune",
    genre: "Sci-Fi",
    rating: 8,
    watched: false,
    runtime: 155,
  },
  {
    id: 3,
    title: "The Room",
    genre: "Drama",
    rating: 2,
    watched: false,
    runtime: 99,
  },
  {
    id: 4,
    title: "Parasite",
    genre: "Thriller",
    rating: 9,
    watched: true,
    runtime: 132,
  },
  {
    id: 5,
    title: "Amélie",
    genre: "Romance",
    rating: 4,
    watched: true,
    runtime: 122,
  },
];

// --- filter: unwatched movies ---
const unwatched = movies.filter((movie) => !movie.watched);
console.log("Unwatched movies:", unwatched);

// --- map: title strings only ---
const titles = movies.map((movie) => movie.title);
console.log("Titles:", titles);

// --- reduce: total runtime across all five movies ---
const totalRuntime = movies.reduce((total, movie) => total + movie.runtime, 0);
console.log("Total runtime (minutes):", totalRuntime);

// --- find: movie with id === 3 ---
const movieById3 = movies.find((movie) => movie.id === 3);
console.log("Movie with id 3:", movieById3);

// --- some / every: rating checks ---
const anyBelowThree = movies.some((movie) => movie.rating < 3);
const allThreeOrAbove = movies.every((movie) => movie.rating >= 3);
console.log("Any movie rated below 3?", anyBelowThree); // true — The Room is rated 2
console.log("Are all movies rated 3 or above?", allThreeOrAbove); // false

// --- filter + map chain: watched movies rated 4+, formatted with stars ---
const watchedHighlights = movies
  .filter((movie) => movie.watched && movie.rating >= 4)
  .map((movie) => `${movie.title} — ${"★".repeat(movie.rating)}`);
console.log("Watched, rated 4+:", watchedHighlights);

// Why filter must run first: filter needs the full movie object — its
// watched and rating fields — to decide what belongs in the result. If map
// ran first, it would already have reduced every movie down to a plain
// formatted string, and by then watched and rating no longer exist on
// anything for filter to check.
