import React from "react";
import { Link } from "react-router-dom";
import "./post.css";

const Post = ({ post }) => {
  if (!post) return null;

  // correct image URL
  const PF = "http://localhost:5000/uploads/";

  return (
    <div className="post">

      {/* 🔥 Image Click → Single Post */}
      <Link to={`/post/${post._id}`}>
        <img
          className="postImg"
          src={
            post.photo 
              ? PF + post.photo 
              : "https://via.placeholder.com/600x300"
          }
          alt={post.title}
        />
      </Link>

      <div className="postInfo">

        {/* 🔥 Categories */}
        <div className="postCats">
          {post.categories?.map((cat, idx) => (
            <span className="postCat" key={idx}>
              {cat}
            </span>
          ))}
        </div>

        {/* 🔥 Title Click → Single Post */}
        <Link className="link" to={`/post/${post._id}`}>
          <span className="postTitle">{post.title}</span>
        </Link>

        <hr className="postHr" />

        <span className="postDate">
          {new Date(post.createdAt).toDateString()}
        </span>
      </div>

      <p className="postDesc">{post.desc}</p>
    </div>
  );
};

export default Post;
