import { useParams, useNavigate, Link } from "react-router";
import type { Movie } from "../types.ts";

interface MovieDetailPageProps {
  movies: Movie[];
}

function MovieDetailPage({ movies }: MovieDetailPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();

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
