import React from "react";
import "./posts.css";
import Post from "../post/Post";

const Posts = ({ posts }) => {
  if (!posts || !Array.isArray(posts) || posts.length === 0) {
    return <div className="posts">No posts available</div>;
  }

  return (
    <div className="posts">
      {posts.map((p) => (
        <Post key={p._id} post={p} />
      ))}
    </div>
  );
};

export default Posts;