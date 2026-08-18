// Lesson 3 — Assignment 1: Nested Movie Object Destructuring

const movie = {
  id: 7,
  title: "Interstellar",
  year: 2014,
  meta: {
    director: "Christopher Nolan",
    studio: "Paramount",
  },
  rating: 8.6,
  watched: true,
};

const {
  title: movieTitle,
  year = 2000,
  meta: { director, studio: productionStudio },
} = movie;

console.log(movieTitle); // "Interstellar"
console.log(year); // 2014 — default not applied, year was present
console.log(director); // "Christopher Nolan"
console.log(productionStudio); // "Paramount"
