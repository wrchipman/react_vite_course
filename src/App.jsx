import { useState, useEffect, useRef } from "react";
import MovieHeader from "./components/MovieHeader.jsx";
import MovieList from "./components/MovieList.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";

const DEFAULT_TITLES = ["Arrival", "Dune", "Parasite"];

function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [titleSortDirection, setTitleSortDirection] = useState("asc");
  const [ratingSortDirection, setRatingSortDirection] = useState("asc");

  const sessionAddCountRef = useRef(0);
  const topRef = useRef(null);

  useEffect(() => {
    let ignore = false;

    const fetchDefaultMovies = async () => {
      try {
        const responses = await Promise.all(
          DEFAULT_TITLES.map((title) =>
            fetch(
              `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&t=${encodeURIComponent(title)}`,
            ).then((res) => res.json()),
          ),
        );

        if (!ignore) {
          const fetchedMovies = responses.map((data) => ({
            id: data.imdbID,
            title: data.Title,
            year: data.Year,
            poster: data.Poster,
            watched: false,
            rating: 0,
          }));
          setMovies(fetchedMovies);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            "We couldn't load your watchlist right now. Please try again later.",
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchDefaultMovies();

    return () => {
      ignore = true;
    };
  }, []);

  const handleAddMovie = (formData) => {
    const newMovie = {
      id: Date.now(),
      title: formData.title,
      genre: formData.genre,
      watched: formData.watched,
      notes: formData.notes,
      rating: 0,
    };
    // Ref increments immediately, but doesn't cause its own re-render.
    // It safely shows up on screen because setMovies below triggers a
    // render right after, and that render simply reads current .current.
    sessionAddCountRef.current += 1;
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

  const handleRemove = (id) => {
    setMovies((prev) => prev.filter((movie) => movie.id !== id));
  };

  const handleSortByTitle = () => {
    const nextDirection = titleSortDirection === "asc" ? "desc" : "asc";
    const sorted = [...movies].sort((a, b) =>
      nextDirection === "asc"
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title),
    );
    setMovies(sorted);
    setTitleSortDirection(nextDirection);
  };

  const handleSortByRating = () => {
    const nextDirection = ratingSortDirection === "asc" ? "desc" : "asc";
    const sorted = [...movies].sort((a, b) =>
      nextDirection === "asc" ? a.rating - b.rating : b.rating - a.rating,
    );
    setMovies(sorted);
    setRatingSortDirection(nextDirection);
  };

  // Homework — Assignment 1: Scroll to Top
  const handleScrollToTop = () => {
    topRef.current.scrollIntoView({ behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <div className="app">
        <h1>My Watchlist</h1>
        <p>Loading movies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <h1>My Watchlist</h1>
        <p className="error-message">{error}</p>
      </div>
    );
  }

  return (
    <div className="app">
      <div ref={topRef} />
      <MovieHeader title="My Watchlist" count={movies.length} />
      <p className="session-count">
        You added {sessionAddCountRef.current} movies this session.
      </p>
      <AddMovieForm onAddMovie={handleAddMovie} />
      <div className="bulk-actions">
        <button onClick={handleMarkAllWatched}>Mark All Watched</button>
        <button onClick={handleMarkAllUnwatched}>Mark All Unwatched</button>
      </div>
      <div className="sort-actions">
        <button onClick={handleSortByTitle}>
          Sort by Title ({titleSortDirection === "asc" ? "A→Z" : "Z→A"})
        </button>
        <button onClick={handleSortByRating}>
          Sort by Rating (
          {ratingSortDirection === "asc" ? "Low→High" : "High→Low"})
        </button>
      </div>
      <MovieList
        movies={movies}
        onToggleWatched={handleToggleWatched}
        onRemove={handleRemove}
        onEditTitle={handleEditTitle}
        onRate={handleRateMovie}
      />
      <button onClick={handleScrollToTop}>Scroll to Top</button>
    </div>
  );
}

export default App;
