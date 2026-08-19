import { useRef } from "react";
import MovieHeader from "../components/MovieHeader.tsx";
import MovieList from "../components/MovieList.tsx";
import AddMovieForm from "../components/AddMovieForm.tsx";
import type { Movie, NewMovieFormData } from "../types.ts";

interface HomePageProps {
  movies: Movie[];
  sessionCountDisplay: number;
  titleSortDirection: string;
  ratingSortDirection: string;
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

  const handleScrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div ref={topRef} />
      <MovieHeader title="My Watchlist" count={movies.length} />
      <p className="session-count">
        You added {sessionCountDisplay} movies this session.
      </p>
      <AddMovieForm onAddMovie={onAddMovie} />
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
        movies={movies}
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
