import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Services from "./components/Services";
import About from "./components/About";
import Dashboard from "./components/Dashboard";
import Register from "./components/Register";
import WeatherFeature from "./components/WeatherFeature";
import AuthModal from "./components/AuthModal";

function ProtectedRoute({ children }) {
  const raw = localStorage.getItem("user");
  if (!raw) return <Navigate to="/" replace />;
  return children;
}

function App() {
  const [modalType, setModalType] = useState(null); // controls login popup modal

  return (
    <>
      {/* Header always visible and can trigger modal */}
      <Header setModalType={setModalType} />

      <Routes>
        {/* Home needs modal for login popup */}
        <Route path="/" element={<Home setModalType={setModalType} />} />

        <Route path="/Contact" element={<Contact />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/About" element={<About />} />
        <Route path="/WeatherFeature" element={<WeatherFeature />} />

        {/* Dashboard is protected */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Register also receives modal control to open Login popup */}
        <Route path="/Register" element={<Register setModalType={setModalType} />} />
      </Routes>

      {/* Global Login Modal */}
      <AuthModal type={modalType} onClose={() => setModalType(null)} />

      <Footer />
    </>
  );
}

export default App;
