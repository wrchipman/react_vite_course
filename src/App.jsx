import { useState } from "react";
import MovieHeader from "./components/MovieHeader.jsx";
import MovieList from "./components/MovieList.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";

const initialMovies = [
  { id: 1, title: "Arrival", year: 2016, watched: true, rating: 0 },
  { id: 2, title: "Dune", year: 2021, watched: false, rating: 0 },
  { id: 3, title: "Parasite", year: 2019, watched: true, rating: 0 },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);

  const handleToggleWatched = (id) => {
    setMovies(
      movies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  };

  const handleRenameMovie = (id, title) => {
    setMovies(
      movies.map((movie) => (movie.id === id ? { ...movie, title } : movie)),
    );
  };

  const handleRateMovie = (id, rating) => {
    setMovies(
      movies.map((movie) => (movie.id === id ? { ...movie, rating } : movie)),
    );
  };

  const handleRemoveMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };

  const handleAddMovie = (formData) => {
    const newMovie = { ...formData, id: Date.now(), rating: 0 };
    setMovies([...movies, newMovie]);
  };

  return (
    <div className="app">
      <MovieHeader title="My Watchlist" count={movies.length} />
      <AddMovieForm onAddMovie={handleAddMovie} />
      <MovieList
        movies={movies}
        onToggleWatched={handleToggleWatched}
        onRename={handleRenameMovie}
        onRate={handleRateMovie}
        onRemove={handleRemoveMovie}
      />
    </div>
  );
}

export default App;
