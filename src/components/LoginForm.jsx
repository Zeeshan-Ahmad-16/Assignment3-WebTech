import { useState } from "react";
import { useUsers } from "../context/UsersContext.jsx";
export default function LoginForm() {
  const { login } = useUsers();
  const [values, setValues] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const handleChange = (e) => {
    setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!login(values.username, values.password)) setError("Wrong username or password.");
  };
  return (
    <form className="card login" onSubmit={handleSubmit}>
      <h2>Sign in to Roles &amp; Access</h2>
      {["username", "password"].map((key) => (
        <div className="field" key={key}>
          <label htmlFor={key}>{key === "username" ? "Username" : "Password"}</label>
          <input
            id={key}
            name={key}
            type={key === "password" ? "password" : "text"}
            autoComplete={key === "password" ? "current-password" : "username"}
            value={values[key]}
            onChange={handleChange}
          />
        </div>
      ))}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn primary">
        Sign In
      </button>
    </form>
  );
}
