import { useState } from "react";

function AddMovieForm() {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("Drama");
  const [notes, setNotes] = useState("");
  const [watched, setWatched] = useState(false);

  return (
    <form>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label>
        Year
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </label>
      <label>
        Genre
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="Drama">Drama</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Comedy">Comedy</option>
          <option value="Other">Other</option>
        </select>
      </label>
      <label>
        Notes
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />
      </label>
      <label>
        <input
          type="checkbox"
          checked={watched}
          onChange={(e) => setWatched(e.target.checked)}
        />
        Watched
      </label>
      <p>
        Preview: {title} ({year}) - {genre} -{" "}
        {watched ? "Watched" : "Unwatched"}
      </p>
      {notes && <p>{notes}</p>}
    </form>
  );
}

export default AddMovieForm;
