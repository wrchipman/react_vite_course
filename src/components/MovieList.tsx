import MovieCard from "./MovieCard.tsx";
import type { Movie } from "../types.ts";

interface MovieListProps {
  movies: Movie[];
  onToggleWatched: (id: string | number) => void;
  onRemove: (id: string | number) => void;
  onEditTitle: (id: string | number, newTitle: string) => void;
  onRate: (id: string | number, rating: number) => void;
}

function MovieList({
  movies,
  onToggleWatched,
  onRemove,
  onEditTitle,
  onRate,
}: MovieListProps) {
  return (
    <ul className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatched={onToggleWatched}
          onRemove={onRemove}
          onEditTitle={onEditTitle}
          onRate={onRate}
        />
      ))}
    </ul>
  );
}

export default MovieList;
