import WatchedBadge from "./WatchedBadge.jsx";

function MovieCard({ movie, onMarkWatched, onRemove }) {
  const handleHover = () => {
    console.log("hovered");
    // Stretch goal: console.log(movie.title) instead, wrapped the same
    // way onClick is above, since an argument needs to be passed through.
  };

  return (
    <li className="movie-card" onMouseEnter={handleHover}>
      <h2>{movie.title}</h2>
      <>
        <span>{movie.year}</span>
        <WatchedBadge watched={movie.watched} />
      </>
      <button onClick={() => onMarkWatched(movie.title)}>Mark Watched</button>
      <button onClick={() => onRemove(movie.title)}>Remove</button>
    </li>
  );
}

export default MovieCard;
