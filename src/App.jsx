import MovieHeader from "./components/MovieHeader.jsx";
import MovieList from "./components/MovieList.jsx";

const movies = [
  { id: 1, title: "Arrival", year: 2016, watched: true },
  { id: 2, title: "Dune", year: 2021, watched: false },
  { id: 3, title: "Parasite", year: 2019, watched: true },
];

function App() {
  return (
    <div className="app">
      <MovieHeader title="My Watchlist" count={movies.length} />
      <MovieList movies={movies} />
    </div>
  );
}

export default App;
