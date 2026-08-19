import { useState } from "react";
import WatchedBadge from "./WatchedBadge.jsx";

function MovieCard({ movie, onToggleWatched, onRemove, onEditTitle }) {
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
      <>
        <span>{movie.year}</span>
        <WatchedBadge watched={movie.watched} />
      </>
      <button onClick={() => onToggleWatched(movie.id)}>
        {movie.watched ? "Mark Unwatched" : "Mark Watched"}
      </button>
      <button onClick={() => onRemove(movie.title)}>Remove</button>
    </li>
  );
}

export default MovieCard;
