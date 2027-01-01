import WatchedBadge from "./WatchedBadge.jsx";

function MovieCard({ movie, onMarkWatched, onRemove }) {
  const handleHover = () => {
    console.log("hovered");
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
