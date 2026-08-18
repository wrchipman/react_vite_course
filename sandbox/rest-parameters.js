// Lesson 3 — Assignment 2: Rest Parameter Utility Function

const createWatchlist = (genre, ...titles) => ({
  genre,
  titles,
});

console.log(createWatchlist("Sci-Fi", "Dune", "Arrival", "Interstellar"));
// { genre: "Sci-Fi", titles: ["Dune", "Arrival", "Interstellar"] }

console.log(createWatchlist("Horror"));
// { genre: "Horror", titles: [] }
