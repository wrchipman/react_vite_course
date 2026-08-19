import MovieList from "./components/MovieList.jsx";

const movies = [
  { id: 1, title: "Arrival", year: 2016, watched: true },
  { id: 2, title: "Dune", year: 2021, watched: false },
  { id: 3, title: "Parasite", year: 2019, watched: true },
];

function App() {
  return (
    <div className="app">
      <h1>My Watchlist</h1>
      <MovieList movies={movies} />
    </div>
  );
}

export default App;
