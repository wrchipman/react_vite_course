import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { NewMovie } from "../types";

interface MovieForm {
  title: string;
  year: string;
  genre: string;
  notes: string;
  watched: boolean;
}

interface AddMovieFormProps {
  onAddMovie: (movie: NewMovie) => void;
}

const emptyForm: MovieForm = {
  title: "",
  year: "",
  genre: "Drama",
  notes: "",
  watched: false,
};

function AddMovieForm({ onAddMovie }: AddMovieFormProps) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const field = e.target;
    const value =
      field instanceof HTMLInputElement && field.type === "checkbox"
        ? field.checked
        : field.value;
    setFormData({ ...formData, [field.name]: value });
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    titleRef.current?.focus();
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
        <input
          ref={titleRef}
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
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
