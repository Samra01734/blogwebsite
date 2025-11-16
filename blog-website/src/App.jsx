// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Topbar from "./components/topbar/Topbar";
import Home from "./pages/home/Home";
import Single from "./pages/single/Single";
import Write from "./pages/write/Write";
import Settings from "./pages/settings/Settings";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import Sidebar from "./components/sidebar/Sidebar";
import SinglePost from "./components/singlePost/SinglePost";

const App = () => {
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch (error) {
      return null;
    }
  };

  const user = getUser();

  return (
    <Router>
      <Topbar />
      <div className="app-container">
        <Routes>

          {/* Home */}
          <Route index element={<Home />} />

          {/* Single Post */}
          <Route path="/post/:postId" element={<SinglePost />} />

          {/* About */}
          <Route path="/about" element={<Sidebar />} />

          {/* Contact (example) */}
          <Route path="/contact" element={<Register />} />

          {/* Auth Pages */}
          <Route path="/login" element={user ? <Home /> : <Login />} />
          <Route path="/register" element={user ? <Home /> : <Register />} />

          {/* Write Page (Protected) */}
          <Route path="/write" element={user ? <Write /> : <Login />} />

          {/* Settings Page (Protected) */}
          <Route path="/settings" element={user ? <Settings /> : <Login />} />

        </Routes>
      </div>
    </Router>
  );
};

export default App;
