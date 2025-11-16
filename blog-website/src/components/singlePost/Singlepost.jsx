import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./singlePost.css";

const SinglePost = () => {
  const { postId } = useParams(); // FIXED
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  // Fetch single post
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/posts/${postId}`);
        setPost(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPost();
  }, [postId]);

  // Delete post
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/posts/${postId}`);
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  // Update post
  const handleUpdate = async () => {
    const newTitle = prompt("Enter new title", post.title);
    if (newTitle) {
      try {
        await axios.put(`http://localhost:5000/api/posts/${postId}`, {
          title: newTitle,
        });

        setPost(prev => ({ ...prev, title: newTitle }));
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (!post) return <div>Loading...</div>;

  return (
    <div className="singlePost">
      <h2>{post.title}</h2>
      <div>
        <span>By {post.author}</span> |{" "}
        <span>{new Date(post.createdAt).toDateString()}</span>
      </div>

      <img
        src={post.img || "https://via.placeholder.com/600x300"}
        alt=""
        className="singlePostImg"
      />

      <p>{post.desc}</p>

      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default SinglePost;
