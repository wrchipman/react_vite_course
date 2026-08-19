import { useState } from "react";
import MovieHeader from "./components/MovieHeader.jsx";
import MovieList from "./components/MovieList.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";

const initialMovies = [
  { id: 1, title: "Arrival", year: 2016, watched: true, rating: 4 },
  { id: 2, title: "Dune", year: 2021, watched: false, rating: 0 },
  { id: 3, title: "Parasite", year: 2019, watched: true, rating: 5 },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);

  const handleRemove = (title) => {
    console.log(`Remove requested: ${title}`);
  };

  const handleAddMovie = (formData) => {
    const newMovie = {
      id: Date.now(),
      title: formData.title,
      genre: formData.genre,
      watched: formData.watched,
      notes: formData.notes,
      rating: 0,
    };
    setMovies([...movies, newMovie]);
  };

  const handleToggleWatched = (id) => {
    const targetMovie = movies.find((movie) => movie.id === id);
    console.log("Before update — watched:", targetMovie.watched);

    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );

    console.log("After update — watched:", targetMovie.watched);
  };

  const handleMarkAllWatched = () => {
    setMovies((prev) => prev.map((movie) => ({ ...movie, watched: true })));
  };

  const handleMarkAllUnwatched = () => {
    setMovies((prev) => prev.map((movie) => ({ ...movie, watched: false })));
  };

  const handleEditTitle = (id, newTitle) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, title: newTitle } : movie,
      ),
    );
  };

  const handleRateMovie = (id, rating) => {
    setMovies((prev) =>
      prev.map((movie) => (movie.id === id ? { ...movie, rating } : movie)),
    );
  };

  return (
    <div className="app">
      <MovieHeader title="My Watchlist" count={movies.length} />
      <AddMovieForm onAddMovie={handleAddMovie} />
      <div className="bulk-actions">
        <button onClick={handleMarkAllWatched}>Mark All Watched</button>
        <button onClick={handleMarkAllUnwatched}>Mark All Unwatched</button>
      </div>
      <MovieList
        movies={movies}
        onToggleWatched={handleToggleWatched}
        onRemove={handleRemove}
        onEditTitle={handleEditTitle}
        onRate={handleRateMovie}
      />
    </div>
  );
}

export default App;
