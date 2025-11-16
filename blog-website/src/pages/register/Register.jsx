// src/components/Register.jsx
import React, { useState } from "react";
import "./register.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        username,
        email,
        password,
      });

      console.log("Registration Success:", res.data);
      alert("Registration Successful! Please login.");
      navigate("/login"); // Redirect to login
    } catch (err) {
      const msg = err.response?.data?.message || "Registration failed!";
      setError(msg);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register">
      <span className="registerTitle">Register</span>

      <form className="registerForm" onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          className="registerInput"
          placeholder="Enter your username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          className="registerInput"
          placeholder="Enter your email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          className="registerInput"
          placeholder="Create a password..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="errorMsg">{error}</p>}

        <button type="submit" className="registerButton" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      <Link to="/login" className="loginLink">
        <button type="button" className="registerLoginButton">
          Login
        </button>
      </Link>
    </div>
  );
};

export default Register;