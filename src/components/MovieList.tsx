import MovieCard from "./MovieCard";
import type { Movie } from "../types";

interface MovieListProps {
  movies: Movie[];
  onToggleWatched: (id: number) => void;
  onRename: (id: number, title: string) => void;
  onRate: (id: number, rating: number) => void;
  onRemove: (id: number) => void;
}

function MovieList({
  movies,
  onToggleWatched,
  onRename,
  onRate,
  onRemove,
}: MovieListProps) {
  return (
    <ul className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatched={onToggleWatched}
          onRename={onRename}
          onRate={onRate}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}

export default MovieList;
