import { useState } from "react";
import { Link } from "react-router";
import type { Movie } from "../types.ts";
import WatchedBadge from "./WatchedBadge.tsx";

interface MovieCardProps {
  movie: Movie;
  onToggleWatched: (id: string | number) => void;
  onRemove: (id: string | number) => void;
  onEditTitle: (id: string | number, newTitle: string) => void;
  onRate: (id: string | number, rating: number) => void;
  // Homework — Assignment 1: separate teaching prop, deliberately distinct
  // from onEditTitle above. onEditTitle is the app's real, fully-wired
  // inline-edit feature (built in Lesson 15). onEdit is never called by
  // anything in this codebase — it exists purely to demonstrate an
  // optional callback prop with a default no-op value at destructuring.
  onEdit?: (id: string, newTitle: string) => void;
}

function MovieCard({
  movie,
  onToggleWatched,
  onRemove,
  onEditTitle,
  onRate,
  onEdit = () => {},
}: MovieCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(movie.title);

  const handleTitleClick = () => {
    setDraftTitle(movie.title);
    setIsEditing(true);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (draftTitle.trim() !== "" && draftTitle !== movie.title) {
      onEditTitle(movie.id, draftTitle);
      // Demonstrates onEdit is wired and callable — has no visible effect,
      // since nothing in App reads from it. onEditTitle above is what
      // actually updates state.
      onEdit(String(movie.id), draftTitle);
    }
  };

  return (
    <li className="movie-card">
      {isEditing ? (
        <input
          type="text"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
          onBlur={handleBlur}
          autoFocus
        />
      ) : (
        <h2 onClick={handleTitleClick}>{movie.title}</h2>
      )}
      <Link to={`/movie/${movie.id}`}>View Details</Link>
      <>
        <span>{movie.year}</span>
        <WatchedBadge watched={movie.watched} />
      </>

      <div className="star-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            onClick={() => onRate(movie.id, star)}
            style={{ cursor: "pointer" }}
          >
            {star <= movie.rating ? "★" : "☆"}
          </span>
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
