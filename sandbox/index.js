// Lesson 6 — Entry Point
// Default import comes straight from utils.js. Named imports come through
// the barrel file instead of directly from utils.js, per Assignment 2.

import summarize from "./utils.js";
import {
  getUnwatched,
  getTitles,
  updateMovie,
  getTopRated,
} from "./utils/index.js";
import { movies } from "./data.js";

// Re-run the same exercises from Lessons 2-4 to confirm identical output
// after the split.
console.log("Unwatched:", getUnwatched(movies));
console.log("Titles:", getTitles(movies));
console.log("Summary:", summarize(movies[0]));

const updated = updateMovie(movies[1], { watched: true });
console.log("Updated movie:", updated);

console.log("Top rated (rating > 5):", getTopRated(5, ...movies));
