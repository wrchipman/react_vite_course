import { useState, useEffect, useRef } from "react";
import { Routes, Route } from "react-router";
import type { Movie, NewMovieFormData, WatchlistFilter } from "./types.ts";
import { isOmdbApiResponse } from "./types.ts";
import NavBar from "./components/NavBar.tsx";
import HomePage from "./pages/HomePage.tsx";
import MovieDetailPage from "./pages/MovieDetailPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";

const DEFAULT_TITLES = ["Arrival", "Dune", "Parasite"];

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [titleSortDirection, setTitleSortDirection] = useState("asc");
  const [ratingSortDirection, setRatingSortDirection] = useState("asc");
  const [filter, setFilter] = useState<WatchlistFilter>("all");

  const sessionAddCountRef = useRef(0);
  const [sessionCountDisplay, setSessionCountDisplay] = useState(0);

  useEffect(() => {
    let ignore = false;

    const fetchDefaultMovies = async () => {
      try {
        const responses = await Promise.all(
          DEFAULT_TITLES.map(async (title) => {
            const res = await fetch(
              `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_OMDB_API_KEY}&t=${encodeURIComponent(title)}`,
            );
            // res.json() resolves to `any` by default. Typing it as
            // `unknown` here, then narrowing with the type guard below,
            // is what actually removes that any rather than just hiding it.
            const data: unknown = await res.json();
            if (!isOmdbApiResponse(data)) {
              throw new Error(`Unexpected response shape for "${title}"`);
            }
            return data;
          }),
        );

        if (!ignore) {
          const fetchedMovies: Movie[] = responses.map((data) => ({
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
          console.error("OMDB fetch failed:", err);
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

  const handleAddMovie = (formData: NewMovieFormData) => {
    const newMovie: Movie = {
      id: Date.now(),
      title: formData.title,
      genre: formData.genre,
      watched: formData.watched,
      notes: formData.notes,
      rating: 0,
    };

    sessionAddCountRef.current += 1;
    setSessionCountDisplay(sessionAddCountRef.current);

    setMovies([...movies, newMovie]);
  };

  const handleToggleWatched = (id: string | number) => {
    const targetMovie = movies.find((movie) => movie.id === id);
    console.log("Before update — watched:", targetMovie?.watched);

    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );

    console.log("After update — watched:", targetMovie?.watched);
  };

  const handleMarkAllWatched = () => {
    setMovies((prev) => prev.map((movie) => ({ ...movie, watched: true })));
  };

  const handleMarkAllUnwatched = () => {
    setMovies((prev) => prev.map((movie) => ({ ...movie, watched: false })));
  };

  const handleEditTitle = (id: string | number, newTitle: string) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, title: newTitle } : movie,
      ),
    );
  };

  const handleRateMovie = (id: string | number, rating: number) => {
    setMovies((prev) =>
      prev.map((movie) => (movie.id === id ? { ...movie, rating } : movie)),
    );
  };

  const handleRemove = (id: string | number) => {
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

  const handleFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setFilter(event.target.value as WatchlistFilter);
  };

  return (
    <div className="app">
      <NavBar />

      <div className="filter-demo">
        <label>
          Filter (not yet applied to the list):
          <select value={filter} onChange={handleFilterChange}>
            <option value="all">All</option>
            <option value="watched">Watched</option>
            <option value="unwatched">Unwatched</option>
          </select>
        </label>
      </div>

      {isLoading && <p>Loading movies...</p>}

      {!isLoading && error && <p className="error-message">{error}</p>}

      {!isLoading && !error && (
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                movies={movies}
                sessionCountDisplay={sessionCountDisplay}
                titleSortDirection={titleSortDirection}
                ratingSortDirection={ratingSortDirection}
                onAddMovie={handleAddMovie}
                onToggleWatched={handleToggleWatched}
                onMarkAllWatched={handleMarkAllWatched}
                onMarkAllUnwatched={handleMarkAllUnwatched}
                onEditTitle={handleEditTitle}
                onRate={handleRateMovie}
                onRemove={handleRemove}
                onSortByTitle={handleSortByTitle}
                onSortByRating={handleSortByRating}
              />
            }
          />
          <Route
            path="/movie/:id"
            element={<MovieDetailPage movies={movies} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </div>
  );
}

export default App;
