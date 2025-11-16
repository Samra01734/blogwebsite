import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* Left - Brand / Logo */}
      <div className="navbar-left">
        <Link to="/" className="brand">MyApp</Link>
      </div>

      {/* Center - Links */}
      <ul className="navbar-center">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/write">Write</Link></li>
      </ul>

      {/* Right - User/Login */}
      <div className="navbar-right">
        {user ? (
          <>
            <span className="username">{user.username}</span>
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="nav-btn" to="/login">Login</Link>
            <Link className="nav-btn" to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;