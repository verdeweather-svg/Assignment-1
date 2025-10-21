import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const ADMIN_EMAIL = "admin@example.com";
const ADMIN_PASSWORD = "admin123";

function prettifyNameFromEmail(email) {
  if (!email) return "";
  const before = email.split("@")[0];
  return before
    .replace(/[._-]+/g, " ")
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function Login({ onClose }) { // ✅ receive onClose from AuthModal
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Determine role
    const role =
      email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      password === ADMIN_PASSWORD
        ? "admin"
        : "user";

    const user = {
      email: email.trim(),
      name: prettifyNameFromEmail(email.trim()),
      role,
    };

    // Save to localStorage
    localStorage.setItem("user", JSON.stringify(user));

    // ✅ Close modal first
    if (onClose) onClose();

    // ✅ Redirect to dashboard (after modal closes)
    setTimeout(() => {
      navigate("/dashboard");
    }, 300);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Enter your email"
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Enter your password"
        />

        <div className="form-options">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#">Forgot password?</a>
        </div>

        <button type="submit">Login</button>

        <p className="signup-link">
          Don’t have an account? <a href="/Register">Sign up</a>
        </p>

        <div style={{ marginTop: 12, fontSize: 12, color: "#555" }}>
          <strong>Note:</strong> For admin access use:
          <div>email: <code>{ADMIN_EMAIL}</code></div>
          <div>password: <code>{ADMIN_PASSWORD}</code></div>
        </div>
      </form>
    </div>
  );
}
