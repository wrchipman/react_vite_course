// Lesson 6 — Sandbox Utilities
// Consolidates the reusable utility functions written across Lessons 2-4.

// Default export: summarize is the "main character" of this file — every
// other function here produces data that eventually needs to be shown to
// a user, and summarize is the one that turns a movie object into the
// actual human-readable string someone reads on screen.
const summarize = (movie) => `${movie.title} (${movie.rating})`;

export const getUnwatched = (movieList) =>
  movieList.filter((movie) => !movie.watched);

export const getTitles = (movieList) => movieList.map((movie) => movie.title);

export const updateMovie = (movie, changes) => ({ ...movie, ...changes });

export const getTopRated = (threshold, ...movieArgs) =>
  movieArgs.filter((movie) => movie.rating > threshold);

export default summarize;
