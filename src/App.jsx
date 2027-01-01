import MovieHeader from "./components/MovieHeader.jsx";
import MovieList from "./components/MovieList.jsx";

const movies = [
  { id: 1, title: "Arrival", year: 2016, watched: true },
  { id: 2, title: "Dune", year: 2021, watched: false },
  { id: 3, title: "Parasite", year: 2019, watched: true },
];

function App() {
  const handleMarkWatched = (title) => {
    console.log(`Marked watched: ${title}`);
  };

  const handleRemove = (title) => {
    console.log(`Remove requested: ${title}`);
  };

  return (
    <div className="app">
      <MovieHeader title="My Watchlist" count={movies.length} />
      <MovieList
        movies={movies}
        onMarkWatched={handleMarkWatched}
        onRemove={handleRemove}
      />
    </div>
  );
}

export default App;
