import { useParams, useNavigate, Link } from "react-router";

function MovieDetailPage({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // useParams() always returns a string. Movie ids here are mixed types —
  // OMDB-fetched movies use a string imdbID, form-added movies use a
  // numeric Date.now() id — so we convert the movie's id to a string for
  // comparison rather than converting id to a number, which would fail to
  // match any OMDB movie.
  const movie = movies.find((m) => String(m.id) === id);

  if (!movie) {
    return (
      <div>
        <p>Movie not found.</p>
        <Link to="/">Back to Watchlist</Link>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>
      <h1>{movie.title}</h1>
      {movie.poster && <img src={movie.poster} alt={`${movie.title} poster`} />}
      <p>Year: {movie.year}</p>
      <p>Rating: {movie.rating} / 5</p>
      <p>{movie.watched ? "Watched" : "Unwatched"}</p>
    </div>
  );
}

export default MovieDetailPage;
