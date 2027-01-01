import { useState } from "react";
import { Link } from "react-router";
import WatchedBadge from "./WatchedBadge";
import type { Movie } from "../types";

interface MovieCardProps {
  movie: Movie;
  onToggleWatched: (id: number) => void;
  onRename: (id: number, title: string) => void;
  onRate: (id: number, rating: number) => void;
  onRemove: (id: number) => void;
}

function MovieCard({
  movie,
  onToggleWatched,
  onRename,
  onRate,
  onRemove,
}: MovieCardProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(movie.title);

  const startEdit = () => {
    setDraft(movie.title);
    setEditing(true);
  };

  const saveEdit = () => {
    const cleanTitle = draft.trim();
    if (cleanTitle === "") return;
    onRename(movie.id, cleanTitle);
    setEditing(false);
  };

  const handleHover = () => {
    console.log("hovered");
    // Stretch goal: console.log(movie.title) instead, wrapped the same
    // way onClick is above, since an argument needs to be passed through.
  };

  return (
    <li className="movie-card" onMouseEnter={handleHover}>
      {editing ? (
        <>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button onClick={saveEdit}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h2>
            <Link to={`/movie/${movie.id}`}>{movie.title}</Link>
          </h2>
          <button onClick={startEdit}>Edit</button>
        </>
      )}
      <>
        <span>{movie.year}</span>
        <WatchedBadge watched={movie.watched} />
      </>
      <div>
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} onClick={() => onRate(movie.id, star)}>
            {star <= movie.rating ? "★" : "☆"}
          </button>
        ))}
      </div>
      <button onClick={() => onToggleWatched(movie.id)}>
        {movie.watched ? "Mark Unwatched" : "Mark Watched"}
      </button>
      <button onClick={() => onRemove(movie.id)}>Remove</button>
    </li>
  );
}

export default MovieCard;
