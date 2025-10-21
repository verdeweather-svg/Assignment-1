import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Register({ setModalType }) {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.fullname.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();
    const confirmPassword = e.target["confirm-password"].value.trim();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const newUser = { name, email, password, role: "user" };
    localStorage.setItem("user", JSON.stringify(newUser));

    alert("Registration successful!");
    navigate("/dashboard");
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <div className="form-group">
          <label htmlFor="fullname">Full Name</label>
          <input type="text" id="fullname" name="fullname" required />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required />
        </div>

        <div className="form-group">
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            type="password"
            id="confirm-password"
            name="confirm-password"
            required
          />
        </div>

        <div className="form-terms">
          <label>
            <input type="checkbox" required /> I agree to the{" "}
            <a href="#">terms & conditions</a>
          </label>
        </div>

        <button type="submit">Register</button>

        <p className="login-link">
          Already have an account?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setModalType("login"); // 🔥 open login modal (same as Home button)
            }}
          >
            Login Now
          </a>
        </p>
      </form>
    </div>
  );
}

export default Register;
