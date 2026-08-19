import { useState } from "react";
import type { NewMovieFormData } from "../types.ts";

interface AddMovieFormProps {
  onAddMovie: (formData: NewMovieFormData) => void;
}

const initialFormData: NewMovieFormData = {
  title: "",
  genre: "Action",
  watched: false,
  notes: "",
};

function AddMovieForm({ onAddMovie }: AddMovieFormProps) {
  // Initial value is a typed object, so useState infers the state's type
  // automatically — no explicit useState<NewMovieFormData> generic needed
  // yet. Explicit generics are Lesson 22's formal topic.
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    // Cast once to HTMLInputElement so .checked is available — select and
    // textarea elements don't have a "checked" property, but since this
    // branch only runs when type === "checkbox" (which only input elements
    // can be), the cast is safe in practice.
    const target = event.target as HTMLInputElement;
    const { name, value, type, checked } = target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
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
