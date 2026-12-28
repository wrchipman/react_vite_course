import { useState } from "react";

function AddMovieForm({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("Drama");
  const [notes, setNotes] = useState("");
  const [watched, setWatched] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (cleanTitle === "" || year.trim() === "") {
      setError("Title and year are required.");
      return;
    }
    onAddMovie({
      title: cleanTitle,
      year: Number(year),
      genre,
      notes: notes.trim(),
      watched,
    });
    setTitle("");
    setYear("");
    setGenre("Drama");
    setNotes("");
    setWatched(false);
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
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
      <button type="submit">Add movie</button>
      {error && <p>{error}</p>}
    </form>
  );
}

export default AddMovieForm;
