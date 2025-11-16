import React, { useState } from "react";
import "./settings.css";
import Sidebar from "../../components/sidebar/Sidebar";
import axios from "axios";

const Settings = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [file, setFile] = useState(null);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    let fileName = user.profilePic;

    if (file) {
      const data = new FormData();
      fileName = Date.now() + "-" + file.name;
      data.append("name", fileName);
      data.append("file", file);

      try {
        await axios.post("http://localhost:5000/api/upload", data);
      } catch (err) {
        console.log("Upload Error:", err);
        return;
      }
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/api/users/${user._id}`,
        {
          userId: user._id,
          username,
          email,
          password,
          profilePic: fileName, // save only filename
        }
      );

      localStorage.setItem("user", JSON.stringify(res.data));
      alert("Profile Updated Successfully!");
      window.location.reload();
    } catch (err) {
      console.log("Update Error:", err);
    }
  };

  return (
    <div className="settings">
      <div className="settingsWrapper">
        <div className="settingsTitle">
          <span className="settingsUpdateTitle">Update Your Account</span>
        </div>

        <form className="settingsForm" onSubmit={handleSubmit}>
          <label>Profile Picture</label>

          <div className="settingsPP">
            <img
              className="settingsPPImg"
              src={
                file
                  ? URL.createObjectURL(file)
                  : user.profilePic
                  ? `http://localhost:5000/uploads/${user.profilePic}`
                  : "https://via.placeholder.com/150"
              }
              alt="profile"
            />

            <label htmlFor="fileInput">
              <i className="settingsPPIcon far fa-user-circle"></i>
            </label>

            <input
              type="file"
              id="fileInput"
              style={{ display: "none" }}
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="settingsSubmit" type="submit">
            Update
          </button>
        </form>
      </div>

      <Sidebar />
    </div>
  );
};

export default Settings;
