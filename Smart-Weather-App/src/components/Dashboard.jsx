import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("user");
    if (!raw) {
      navigate("/");
      return;
    }
    setUser(JSON.parse(raw));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  const isAdmin = user.role === "admin";

  const handleAdminClick = () => {
    if (!isAdmin) {
      alert("⚠️ Restricted Access! Admins Only.");
    }
  };

  return (
    <section className="dashboard-section">
      <div className="dashboard-header">
        <h2 className="dashboard-title">
          {isAdmin ? "Admin Dashboard" : "User Dashboard"}
        </h2>
        <div className="user-info">
          <span className="user-name">Welcome, {user.name || user.email}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Panels Container */}
      <div className="panels-container">
        {/* Admin Panel */}
        <div
          className={`panel admin-panel ${!isAdmin ? "restricted" : ""}`}
          onClick={handleAdminClick}
        >
          {!isAdmin && (
            <div className="restricted-label">
              ⚠️ Restricted Access (Admin Only)
            </div>
          )}
          <img src="/images/Admin.avif" alt="Admin" className="dashboard-image" />
          <h3>Admin Panel</h3>
          <p>
            {isAdmin
              ? "Manage your website efficiently!"
              : "You're viewing this section in read-only mode."}
          </p>
          <ul>
            <li>Manage Users</li>
            <li>View Reports</li>
            <li>Update Weather Data</li>
          </ul>
        </div>

        {/* User Panel */}
        <div className="panel user-panel">
          <img
            src="/images/Users.avif"
            alt="User"
            className="dashboard-image"
          />
          <h3>User Panel</h3>
          <p>Welcome to your personalized dashboard, {user.name || "User"}!</p>
          <ul>
            <li>View current weather</li>
            <li>Check forecasts</li>
            <li>Save favorite locations</li>
          </ul>

         
          <div className="links-grid">
           <Link to="/WeatherFeature" className="dash-link"> 🌦 Explore live Weather</Link></div>
        </div>
      </div>

      {/* 🔗 Quick Links Section */}
      <div className="dashboard-links">
        <h3>Quick Access</h3>
        <div className="links-grid">
          <Link to="/services" className="dash-link">🌦️ Weather Tools</Link>
          <Link to="/about" className="dash-link">👩‍💻 About Us</Link>
          <Link to="/contact" className="dash-link">📞 Contact Support</Link>
          <Link to="/WeatherFeature" className="dash-link">🗓️ Weekly Forecast</Link>
          <Link to="/profile" className="dash-link">👤 My Profile</Link>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;