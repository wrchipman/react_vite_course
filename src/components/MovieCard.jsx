import WatchedBadge from "./WatchedBadge.jsx";

function MovieCard({ movie, onToggleWatched, onRemove }) {
  return (
    <li className="movie-card">
      <h2>{movie.title}</h2>
      <>
        <span>{movie.year}</span>
        <WatchedBadge watched={movie.watched} />
      </>
      <button onClick={() => onToggleWatched(movie.id)}>
        {movie.watched ? "Mark Unwatched" : "Mark Watched"}
      </button>
      <button onClick={() => onRemove(movie.title)}>Remove</button>
    </li>
  );
}

export default MovieCard;
