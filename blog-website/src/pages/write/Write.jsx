import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./write.css";

const Write = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !desc) return alert("Title and Story are required!");

    const newPost = {
      userId: user._id,
      username: user.username,
      title,
      desc,
    };

    if (file) {
      const data = new FormData();
      const filename = Date.now() + file.name;
      data.append("name", filename);
      data.append("file", file);
      newPost.photo = filename;

      try {
        await axios.post("http://localhost:5000/api/upload", data);
      } catch (err) {
        console.error("Image upload failed:", err);
        alert("Image upload failed!");
        return;
      }
    }

    try {
      await axios.post("http://localhost:5000/api/posts", newPost);
      alert("Post Published!");
      navigate("/");
    } catch (err) {
      console.error("Publish failed:", err.response?.data || err);
      alert("Failed to publish post!");
    }
  };

  return (
    <div className="write">
      {preview && <img className="writeImg" src={preview} alt="Preview" />}
      <form className="writeForm" onSubmit={handleSubmit}>
        <div className="writeFormGroup">
          <label htmlFor="fileInput">
            <i className="writeIcon fas fa-plus"></i>
          </label>
          <input id="fileInput" type="file" style={{ display: "none" }} onChange={handleFileChange} />
          <input
            type="text"
            placeholder="Title"
            className="writeInput"
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="writeFormGroup">
          <textarea
            placeholder="Tell your story..."
            className="writeInput writeText"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          ></textarea>
        </div>
        <button className="writeSubmit" type="submit">Publish</button>
      </form>
    </div>
  );
};

export default Write;