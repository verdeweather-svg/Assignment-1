import React from "react";
import "../App.css";
import Login from "./Login";
import Registration from "./Register";

export default function AuthModal({ type, onClose }) {
  if (!type) return null;

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✖</button>
        {type === "login" ? (
          <Login onClose={onClose} />   
        ) : (
          <Registration />
        )}
      </div>
    </div>
  );
}
