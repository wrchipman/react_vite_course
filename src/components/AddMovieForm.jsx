import { useState } from "react";

const initialFormData = {
  title: "",
  watched: false,
};

function AddMovieForm({ onAddMovie }) {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("New movie submitted:", formData);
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
        Watched
        <input
          type="checkbox"
          name="watched"
          checked={formData.watched}
          onChange={handleChange}
        />
      </label>

      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;
