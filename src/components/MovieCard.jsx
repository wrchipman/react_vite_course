import { useState } from "react";
import WatchedBadge from "./WatchedBadge.jsx";

function MovieCard({ movie, onToggleWatched, onRename, onRate, onRemove }) {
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
          <h2>{movie.title}</h2>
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
      <button onClick={() => onRemove(movie.title)}>Remove</button>
    </li>
  );
}

export default MovieCard;
