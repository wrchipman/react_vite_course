// Lesson 6 — Barrel File
// Re-exports every named export from ../utils.js through one import path.
// (The default export, summarize, isn't re-exported here — barrels
// conventionally handle named exports; index.js imports the default
// straight from utils.js instead.)

export { getUnwatched, getTitles, updateMovie, getTopRated } from "../utils.js";
