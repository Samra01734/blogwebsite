import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./header.css";

const Header = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleProfileClick = () => {
    navigate("/settings"); // profile pic click → settings
  };

  return (
    <div className="header">
      <div className="headerLeft">
        <Link to="/" className="logo">MyBlog</Link>
      </div>

      <div className="headerCenter">
        <ul className="headerList">
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/write">WRITE</Link></li>

          {!user && (
            <>
              <li><Link to="/register">REGISTER</Link></li>
              <li><Link to="/login">LOGIN</Link></li>
            </>
          )}

          {user && (
            <li onClick={handleLogout} style={{ cursor: "pointer" }}>
              LOGOUT
            </li>
          )}
        </ul>
      </div>

      {/* RIGHT SIDE PROFILE PICTURE */}
      <div className="headerRight">
        {user && (
          <img
            src={
              user.profilePic
                ? `http://localhost:5000/uploads/${user.profilePic}` // 👈 FIXED
                : "https://via.placeholder.com/40"
            }
            alt="profile"
            className="headerImg"
            onClick={handleProfileClick}
            style={{ cursor: "pointer" }}
          />
        )}
      </div>
    </div>
  );
};

export default Header;
