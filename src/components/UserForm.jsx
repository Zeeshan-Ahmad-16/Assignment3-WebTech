import { useState } from "react";
import { useUsers } from "../context/UsersContext.jsx";
import { ROLES } from "../data/roles.js";

const BLANK = {
  name: "",
  username: "",
  email: "",
  phone: "",
  city: "",
  company: "",
  website: "",
  role: "Viewer",
  status: "Active",
};
const FIELDS = [
  ["name", "Full Name", true],
  ["username", "Username"],
  ["email", "Email", true, "email"],
  ["phone", "Phone", true, "tel"],
  ["city", "Location", true],
  ["company", "Company / Department"],
  ["website", "Website"],
];

export default function UserForm({ initialValues, onSubmit, submitLabel, onCancel }) {
  const [values, setValues] = useState({ ...BLANK, ...initialValues });
  const [errors, setErrors] = useState({});
  const { isAdmin } = useUsers();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Trim first so whitespace-only input counts as empty.
    const clean = { ...values };
    FIELDS.forEach(([key]) => {
      clean[key] = (values[key] ?? "").trim();
    });
    const found = {};
    FIELDS.forEach(([key, label, required]) => {
      if (required && !clean[key]) found[key] = `${label} is required.`;
    });
    if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email))
      found.email = "Enter a valid email, like name@example.com.";
    setErrors(found);
    if (Object.keys(found).length === 0) onSubmit(clean);
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      {FIELDS.map(([key, label, required, type = "text"]) => (
        <div className="field" key={key}>
          <label htmlFor={key}>
            {label}
            {required ? " *" : " (optional)"}
          </label>
          <input
            id={key}
            name={key}
            type={type}
            value={values[key]}
            onChange={handleChange}
            required={required}
            aria-invalid={Boolean(errors[key])}
            aria-describedby={errors[key] ? `${key}-error` : undefined}
          />
          {errors[key] && (
            <small id={`${key}-error`} className="error">
              {errors[key]}
            </small>
          )}
        </div>
      ))}
      {[
        ["role", "Access Role", ROLES],
        ["status", "Status", ["Active", "Inactive"]],
      ].map(([key, label, options]) => (
        <div className="field" key={key}>
          <label htmlFor={key}>{label}</label>
          <select
            id={key}
            name={key}
            value={values[key]}
            onChange={handleChange}
            disabled={key === "role" && !isAdmin}
          >
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      ))}
      {!isAdmin && <p className="muted">Sign in under Roles &amp; Access to change the access role.</p>}
      <div className="row form-actions">
        <button type="button" className="btn outline" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
