// api/models/Post.js
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    desc: {
      type: String,
      required: true,
      trim: true,
    },
    photo: {
      type: String,
      default: "",
    },
    userId: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    categories: {
      type: [String], // Array of strings
      default: [],
    },
  },
  { timestamps: true }
);

// Index for better query performance
postSchema.index({ userId: 1 });
postSchema.index({ categories: 1 });

module.exports = mongoose.model("Post", postSchema);