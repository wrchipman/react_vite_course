import { useRef, useState } from "react";
import MovieHeader from "../components/MovieHeader.tsx";
import MovieList from "../components/MovieList.tsx";
import AddMovieForm from "../components/AddMovieForm.tsx";
import type { Movie, NewMovieFormData, WatchlistFilter } from "../types.ts";

interface HomePageProps {
  movies: Movie[];
  sessionCountDisplay: number;
  titleSortDirection: string;
  ratingSortDirection: string;
  filter: WatchlistFilter;
  onFilterChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  onAddMovie: (formData: NewMovieFormData) => void;
  onToggleWatched: (id: string | number) => void;
  onMarkAllWatched: () => void;
  onMarkAllUnwatched: () => void;
  onEditTitle: (id: string | number, newTitle: string) => void;
  onRate: (id: string | number, rating: number) => void;
  onRemove: (id: string | number) => void;
  onSortByTitle: () => void;
  onSortByRating: () => void;
}

function HomePage({
  movies,
  sessionCountDisplay,
  titleSortDirection,
  ratingSortDirection,
  filter,
  onFilterChange,
  onAddMovie,
  onToggleWatched,
  onMarkAllWatched,
  onMarkAllUnwatched,
  onEditTitle,
  onRate,
  onRemove,
  onSortByTitle,
  onSortByRating,
}: HomePageProps) {
  const topRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleScrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  // Derived during render, not stored in its own state — recalculated from
  // movies, filter, and searchTerm on every render, so there's no separate
  // state to keep in sync (and no effect needed to sync it).
  const displayedMovies = movies
    .filter((movie) => {
      if (filter === "watched") return movie.watched;
      if (filter === "unwatched") return !movie.watched;
      return true;
    })
    .filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase()),
    );

  return (
    <>
      <div ref={topRef} />
      <MovieHeader title="My Watchlist" count={movies.length} />
      <p className="session-count">
        You added {sessionCountDisplay} movies this session.
      </p>
      <AddMovieForm onAddMovie={onAddMovie} />

      <div className="filter-search">
        <label>
          Search
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by title..."
          />
        </label>
        <label>
          Filter
          <select value={filter} onChange={onFilterChange}>
            <option value="all">All</option>
            <option value="watched">Watched</option>
            <option value="unwatched">Unwatched</option>
          </select>
        </label>
        <p>
          Showing {displayedMovies.length} of {movies.length}
        </p>
      </div>

      <div className="bulk-actions">
        <button onClick={onMarkAllWatched}>Mark All Watched</button>
        <button onClick={onMarkAllUnwatched}>Mark All Unwatched</button>
      </div>
      <div className="sort-actions">
        <button onClick={onSortByTitle}>
          Sort by Title ({titleSortDirection === "asc" ? "A→Z" : "Z→A"})
        </button>
        <button onClick={onSortByRating}>
          Sort by Rating (
          {ratingSortDirection === "asc" ? "Low→High" : "High→Low"})
        </button>
      </div>
      <MovieList
        movies={displayedMovies}
        onToggleWatched={onToggleWatched}
        onRemove={onRemove}
        onEditTitle={onEditTitle}
        onRate={onRate}
      />
      <button onClick={handleScrollToTop}>Scroll to Top</button>
    </>
  );
}

export default HomePage;
