import { useState } from "react";
import MovieHeader from "./components/MovieHeader.jsx";
import MovieList from "./components/MovieList.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";

const initialMovies = [
  { id: 1, title: "Arrival", year: 2016, watched: true },
  { id: 2, title: "Dune", year: 2021, watched: false },
  { id: 3, title: "Parasite", year: 2019, watched: true },
];

function App() {
  const [movies, setMovies] = useState(initialMovies);

  const handleMarkWatched = (title) => {
    console.log(`Marked watched: ${title}`);
  };

  const handleRemove = (title) => {
    console.log(`Remove requested: ${title}`);
  };

  // Temporary: replaced by the add-movie form.
  const handleAddSample = () => {
    const sample = {
      id: Date.now(),
      title: "Inception",
      year: 2010,
      watched: false,
    };
    setMovies([...movies, sample]);
  };

  return (
    <div className="app">
      <MovieHeader title="My Watchlist" count={movies.length} />
      <AddMovieForm />
      <button onClick={handleAddSample}>Add sample movie</button>
      <MovieList
        movies={movies}
        onMarkWatched={handleMarkWatched}
        onRemove={handleRemove}
      />
    </div>
  );
}

export default App;
