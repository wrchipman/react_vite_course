import { useState, useRef, useEffect } from "react";

const initialFormData = {
  title: "",
  genre: "Action",
  watched: false,
  notes: "",
};

function AddMovieForm({ onAddMovie }) {
  const [formData, setFormData] = useState(initialFormData);
  const titleInputRef = useRef(null);

  // Mount-only — the input gets focus once, when the app first loads.
  useEffect(() => {
    titleInputRef.current.focus();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onAddMovie(formData);
    setFormData(initialFormData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Title
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          ref={titleInputRef}
        />
      </label>

      <label>
        Genre
        <select name="genre" value={formData.genre} onChange={handleChange}>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Horror">Horror</option>
        </select>
      </label>

      <label>
        Watched
        <input
          type="checkbox"
          name="watched"
          checked={formData.watched}
          onChange={handleChange}
        />
      </label>

      <label>
        Notes
        <textarea name="notes" value={formData.notes} onChange={handleChange} />
      </label>

      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;
