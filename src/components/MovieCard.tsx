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

  const handleDraftChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDraftTitle(event.target.value);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (draftTitle.trim() !== "" && draftTitle !== movie.title) {
      onEditTitle(movie.id, draftTitle);
      onEdit(String(movie.id), draftTitle);
    }
  };

  return (
    <li className="movie-card">
      {isEditing ? (
        <input
          type="text"
          value={draftTitle}
          onChange={handleDraftChange}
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
