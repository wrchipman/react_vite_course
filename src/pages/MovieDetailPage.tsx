import { Link, useNavigate, useParams } from "react-router";
import type { LoadStatus, Movie } from "../types";

interface MovieDetailPageProps {
  movies: Movie[];
  loadStatus: LoadStatus;
  onRemove: (id: number) => void;
}

function MovieDetailPage({
  movies,
  loadStatus,
  onRemove,
}: MovieDetailPageProps) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((item) => item.id === Number(id));

  if (!movie) {
    if (loadStatus === "loading") return <p>Loading movie...</p>;
    return (
      <>
        <h1>Movie not found</h1>
        <Link to="/">Back to the watchlist</Link>
      </>
    );
  }

  const handleRemove = () => {
    onRemove(movie.id);
    navigate("/", { replace: true });
  };

  return (
    <>
      <h1>{movie.title}</h1>
      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre || "Not given"}</p>
      <p>Notes: {movie.notes || "None"}</p>
      <p>Rating: {movie.rating} of 5</p>
      <p>{movie.watched ? "Watched" : "Unwatched"}</p>
      <button onClick={() => navigate("/")}>Back to list</button>
      <button onClick={handleRemove}>Remove</button>
    </>
  );
}

export default MovieDetailPage;
