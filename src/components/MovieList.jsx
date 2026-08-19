import MovieCard from "./MovieCard.jsx";

function MovieList({ movies, onToggleWatched, onRemove, onEditTitle }) {
  return (
    <ul className="movie-list">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatched={onToggleWatched}
          onRemove={onRemove}
          onEditTitle={onEditTitle}
        />
      ))}
    </ul>
  );
}

export default MovieList;
