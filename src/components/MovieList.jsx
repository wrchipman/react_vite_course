import MovieCard from "./MovieCard.jsx";

function MovieList({ movies, onToggleWatched, onRename, onRate, onRemove }) {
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
