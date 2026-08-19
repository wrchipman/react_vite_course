import WatchedBadge from "./WatchedBadge.jsx";

function MovieCard({ movie }) {
  return (
    <li className="movie-card">
      <h2>{movie.title}</h2>
      <>
        <span>{movie.year}</span>
        <WatchedBadge watched={movie.watched} />
      </>
    </li>
  );
}

export default MovieCard;
