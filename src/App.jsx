import { useState } from "react";
import MovieHeader from "./components/MovieHeader.jsx";
import MovieList from "./components/MovieList.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";
import MovieControls from "./components/MovieControls.jsx";

const initialMovies = [
  { id: 1, title: "Arrival", year: 2016, watched: true, rating: 0 },
  { id: 2, title: "Dune", year: 2021, watched: false, rating: 0 },
  { id: 3, title: "Parasite", year: 2019, watched: true, rating: 0 },
];

const comparers = {
  title: (a, b) => a.title.localeCompare(b.title),
  "rating-high": (a, b) => b.rating - a.rating,
  "rating-low": (a, b) => a.rating - b.rating,
};

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("added");
  const [message, setMessage] = useState("");

  const visibleMovies = movies.filter((movie) => {
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  if (sortBy !== "added") {
    visibleMovies.sort(comparers[sortBy]);
  }

  const handleToggleWatched = (id) => {
    setMovies((list) =>
      list.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  };

  const handleRenameMovie = (id, title) => {
    setMovies((list) =>
      list.map((movie) => (movie.id === id ? { ...movie, title } : movie)),
    );
  };

  const handleRateMovie = (id, rating) => {
    setMovies((list) =>
      list.map((movie) => (movie.id === id ? { ...movie, rating } : movie)),
    );
  };

  const handleMarkAll = (watched) => {
    setMovies((list) => list.map((movie) => ({ ...movie, watched })));
  };

  const handleRemoveMovie = (id) => {
    setMovies((list) => list.filter((movie) => movie.id !== id));
  };

  const handleAddMovie = (formData) => {
    const newMovie = { ...formData, id: Date.now(), rating: 0 };
    const nextCount = movies.length + 1;
    setMovies((list) => [...list, newMovie]);
    setTimeout(() => {
      setMessage(`Added ${newMovie.title}. That made ${nextCount} movies.`);
    }, 1500);
  };

  return (
    <div className="app">
      <MovieHeader title="My Watchlist" count={movies.length} />
      <AddMovieForm onAddMovie={handleAddMovie} />
      {message && <p>{message}</p>}
      <MovieControls
        filter={filter}
        onFilterChange={setFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onMarkAll={handleMarkAll}
      />
      {visibleMovies.length === 0 && <p>No movies to show.</p>}
      <MovieList
        movies={visibleMovies}
        onToggleWatched={handleToggleWatched}
        onRename={handleRenameMovie}
        onRate={handleRateMovie}
        onRemove={handleRemoveMovie}
      />
    </div>
  );
}

export default App;
