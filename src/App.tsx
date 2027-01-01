import { useEffect, useRef, useState } from "react";
import { Route, Routes } from "react-router";
import MovieHeader from "./components/MovieHeader";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import MovieControls from "./components/MovieControls";
import Layout from "./components/Layout";
import AboutPage from "./pages/AboutPage";
import MovieDetailPage from "./pages/MovieDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import { fetchMovie } from "./omdb";
import type {
  LoadStatus,
  Movie,
  NewMovie,
  SortOption,
  WatchlistFilter,
} from "./types";

const starterTitles = ["Arrival", "Dune", "Parasite"];

const comparers = {
  title: (a: Movie, b: Movie) => a.title.localeCompare(b.title),
  "rating-high": (a: Movie, b: Movie) => b.rating - a.rating,
  "rating-low": (a: Movie, b: Movie) => a.rating - b.rating,
};

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>("loading");
  const [filter, setFilter] = useState<WatchlistFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("added");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const topRef = useRef<HTMLHeadingElement>(null);

  const searchText = search.trim().toLowerCase();

  const visibleMovies = movies.filter((movie) => {
    if (!movie.title.toLowerCase().includes(searchText)) return false;
    if (filter === "watched") return movie.watched;
    if (filter === "unwatched") return !movie.watched;
    return true;
  });

  if (sortBy !== "added") {
    visibleMovies.sort(comparers[sortBy]);
  }

  const unwatchedCount = movies.filter((movie) => !movie.watched).length;

  useEffect(() => {
    document.title = `My Watchlist (${unwatchedCount} unwatched)`;
  }, [unwatchedCount]);

  useEffect(() => {
    if (message === "") return;
    const id = setTimeout(() => setMessage(""), 4000);
    return () => clearTimeout(id);
  }, [message]);

  useEffect(() => {
    let ignore = false;

    Promise.all(starterTitles.map(fetchMovie))
      .then((loaded) => {
        if (ignore) return;
        setMovies((added) => [...loaded, ...added]);
        setLoadStatus("ready");
      })
      .catch((error: unknown) => {
        if (ignore) return;
        console.error(error);
        setLoadStatus("failed");
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleToggleWatched = (id: number) => {
    setMovies((list) =>
      list.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  };

  const handleRenameMovie = (id: number, title: string) => {
    setMovies((list) =>
      list.map((movie) => (movie.id === id ? { ...movie, title } : movie)),
    );
  };

  const handleRateMovie = (id: number, rating: number) => {
    setMovies((list) =>
      list.map((movie) => (movie.id === id ? { ...movie, rating } : movie)),
    );
  };

  const handleMarkAll = (watched: boolean) => {
    setMovies((list) => list.map((movie) => ({ ...movie, watched })));
  };

  const handleRemoveMovie = (id: number) => {
    setMovies((list) => list.filter((movie) => movie.id !== id));
  };

  const handleAddMovie = (formData: NewMovie) => {
    const newMovie = { ...formData, id: Date.now(), rating: 0 };
    const nextCount = movies.length + 1;
    setMovies((list) => [...list, newMovie]);
    setTimeout(() => {
      setMessage(`Added ${newMovie.title}. That made ${nextCount} movies.`);
    }, 1500);
  };

  const homePage = (
    <>
      <MovieHeader title="My Watchlist" count={movies.length} ref={topRef} />
      <AddMovieForm onAddMovie={handleAddMovie} />
      {message && <p>{message}</p>}
      <MovieControls
        filter={filter}
        onFilterChange={setFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onMarkAll={handleMarkAll}
        search={search}
        onSearchChange={setSearch}
      />
      {loadStatus === "loading" && <p>Loading movies...</p>}
      {loadStatus === "failed" && <p>Could not load the starting movies.</p>}
      {loadStatus === "ready" && movies.length === 0 && <p>No movies yet.</p>}
      {movies.length > 0 && visibleMovies.length === 0 && <p>No movies match.</p>}
      <p>
        Showing {visibleMovies.length} of {movies.length}
      </p>
      <MovieList
        movies={visibleMovies}
        onToggleWatched={handleToggleWatched}
        onRename={handleRenameMovie}
        onRate={handleRateMovie}
        onRemove={handleRemoveMovie}
      />
      <button
        onClick={() => topRef.current?.scrollIntoView({ behavior: "smooth" })}
      >
        Back to top
      </button>
    </>
  );

  return (
    <div className="app">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={homePage} />
          <Route
            path="movie/:id"
            element={
              <MovieDetailPage
                movies={movies}
                loadStatus={loadStatus}
                onRemove={handleRemoveMovie}
              />
            }
          />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
