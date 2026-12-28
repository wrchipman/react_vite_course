import { useState } from "react";

const emptyForm = {
  title: "",
  year: "",
  genre: "Drama",
  notes: "",
  watched: false,
};

function AddMovieForm({ onAddMovie }) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = formData.title.trim();
    if (cleanTitle === "" || formData.year.trim() === "") {
      setError("Title and year are required.");
      return;
    }
    onAddMovie({
      ...formData,
      title: cleanTitle,
      year: Number(formData.year),
      notes: formData.notes.trim(),
    });
    setFormData(emptyForm);
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Title
        <input name="title" value={formData.title} onChange={handleChange} />
      </label>
      <label>
        Year
        <input
          type="number"
          name="year"
          value={formData.year}
          onChange={handleChange}
        />
      </label>
      <label>
        Genre
        <select name="genre" value={formData.genre} onChange={handleChange}>
          <option value="Drama">Drama</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Comedy">Comedy</option>
          <option value="Other">Other</option>
        </select>
      </label>
      <label>
        Notes
        <textarea name="notes" value={formData.notes} onChange={handleChange} />
      </label>
      <label>
        <input
          type="checkbox"
          name="watched"
          checked={formData.watched}
          onChange={handleChange}
        />
        Watched
      </label>
      <button type="submit">Add movie</button>
      {error && <p>{error}</p>}
    </form>
  );
}

export default AddMovieForm;
