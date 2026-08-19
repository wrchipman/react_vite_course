import MovieCard from "./MovieCard.jsx";

function MovieList({ movies, onMarkWatched, onRemove }) {
  return (
    <ul className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onMarkWatched={onMarkWatched}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}

export default MovieList;
