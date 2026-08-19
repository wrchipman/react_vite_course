import MovieCard from "./MovieCard.jsx";

function MovieList({ movies, onToggleWatched, onRemove, onEditTitle, onRate }) {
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
