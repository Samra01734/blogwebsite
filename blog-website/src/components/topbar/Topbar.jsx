// src/components/topbar/Topbar.jsx
import { Link, useNavigate } from "react-router-dom";
import './topbar.css'

const Topbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleProfileClick = () => {
    navigate("/settings");   // 👈 CLICK → SETTINGS
  };

  return (
    <div className="top">
      <div className="topLeft">
        <i className="topIcon fab fa-facebook"></i>
        <i className="topIcon fab fa-twitter"></i>
        <i className="topIcon fab fa-instagram"></i>
      </div>

      <div className="topCenter">
        <ul className="topList">
          <li className="topListItem"><Link className="link" to="/">HOME</Link></li>
          <li className="topListItem"><Link className="link" to="/about">ABOUT</Link></li>
          <li className="topListItem"><Link className="link" to="/contact">CONTACT</Link></li>
          <li className="topListItem"><Link className="link" to="/write">WRITE</Link></li>
        </ul>
      </div>

      <div className="topRight">
        {user ? (
          <div className="userInfo">
            <img
              className="topImg"
              src={user.profilePic || "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"}
              alt={user.username}
              onClick={handleProfileClick}       // 👈 FIXED
              style={{ cursor: "pointer" }}      // 👈 Hand cursor
            />
            
            <span className="username" onClick={handleProfileClick} style={{cursor:"pointer"}}>
              {user.username}
            </span>

            <button onClick={handleLogout} className="logoutBtn">
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link className="topListItem" to="/login">LOGIN</Link>
            <Link className="topListItem" to="/register">REGISTER</Link>
          </>
        )}

        <i className="topSearchIcon fas fa-search"></i>
      </div>
    </div>
  );
};

export default Topbar;
