// Lesson 2 — Assignment 3: Sandbox Module — Variables and Arrow Functions
// These three utilities preview the filter/map/format patterns the Movie
// Watchlist app will use for real starting in Phase 3.

// 1. Mock movie data
const movies = [
  { title: "Arrival", watched: true, rating: 9 },
  { title: "Dune", watched: false, rating: 8 },
  { title: "The Room", watched: false, rating: 2 },
];

// 2. Returns only the unwatched movies
const getUnwatched = (movieList) => movieList.filter((movie) => !movie.watched);

// 3. Returns just the titles
const getTitles = (movieList) => movieList.map((movie) => movie.title);

// 4. Returns a formatted "Title (Rating)" string for one movie
const summarize = (movie) => `${movie.title} (${movie.rating})`;

// 5. Call each function and log the results
console.log("Unwatched:", getUnwatched(movies));
console.log("Titles:", getTitles(movies));
console.log("Summary:", summarize(movies[0]));
