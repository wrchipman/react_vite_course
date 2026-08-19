import { useState } from "react";
import { Link } from "react-router";
import WatchedBadge from "./WatchedBadge.jsx";

function MovieCard({ movie, onToggleWatched, onRemove, onEditTitle, onRate }) {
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
