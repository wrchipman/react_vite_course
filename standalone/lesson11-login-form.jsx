// Lesson 11 — Standalone Practice: Two-Field Controlled Login Form
// Reference only — never imported into the actual Watchlist app.

import { useState } from "react";

// Single state object here, not two separate useState calls — both fields
// share identical controlled-input logic, so one handleChange can service
// both. Same justification as AddMovieForm's formData object.
const initialFormData = {
  email: "",
  password: "",
};

export default function LoginFormDemo() {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Login submitted:", formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Email
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </label>

      <label>
        Password
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </label>

      <button type="submit">Log In</button>
    </form>
  );
}
