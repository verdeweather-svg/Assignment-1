import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaCloudSun } from "react-icons/fa";
import AuthModal from "./AuthModal";
import "../App.css";

function Header() {
  const [modalType, setModalType] = useState(null); // Controls login popup

  return (
    <>
      <header className="main-header">
        <div className="logo-container">
          <img src="/images/logo.jpg" alt="VerdeWeather Logo" />
          <h1 className="logo-text">
            <Link to="/">Verde Weather</Link>
            <p>Bringing Nature To Your Day</p>
          </h1>
        </div>

        <nav className="nav-menu">
          <Link to="/">Home</Link>
          <Link to="/About">About</Link>
          <Link to="/Services">Services</Link>
          <Link to="/Contact">Contact</Link>
          <Link to="/Register">Register</Link>

          {/* Login Popup Button */}
          <button className="auth-btn" onClick={() => setModalType("login")}>
            Login
          </button>
        </nav>
      </header>

      {/* Login Modal */}
      <AuthModal type={modalType} onClose={() => setModalType(null)} />
    </>
  );
}

export default Header;
