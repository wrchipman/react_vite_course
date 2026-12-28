import { useState } from "react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (cleanEmail === "" || password === "") {
      setStatus("Fill in both fields.");
      return;
    }
    if (password.length < 8) {
      setStatus("Password is too short.");
      return;
    }
    setStatus(`Signing in as ${cleanEmail}`);
    setPassword("");
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <button>Log in</button>
      <p>{status}</p>
    </form>
  );
}

export default LoginForm;
