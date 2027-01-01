import WatchedBadge from "./WatchedBadge.jsx";

function MovieCard({ movie, onMarkWatched, onRemove }) {
  return (
    <li className="movie-card">
      <h2>{movie.title}</h2>
      <>
        <span>{movie.year}</span>
        <WatchedBadge watched={movie.watched} />
      </>
      <button onClick={() => onMarkWatched(movie.title)}>Mark Watched</button>
    </li>
  );
}

export default MovieCard;
