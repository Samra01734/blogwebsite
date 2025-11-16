const router = require("express").Router();
const Post = require("../models/Post");
const multer = require("multer");
const path = require("path");

// Multer Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|gif/;
    const extOk = filetypes.test(
      path.extname(file.originalname).toLowerCase()
    );
    const mimeOk = filetypes.test(file.mimetype);
    if (extOk && mimeOk) cb(null, true);
    else cb(new Error("Only images allowed"));
  },
});

// CREATE POST
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const newPost = new Post({
      title: req.body.title,
      desc: req.body.desc,
      photo: req.file ? req.file.filename : "",
      userId: req.body.userId,
      username: req.body.username,
      categories: req.body.categories
        ? req.body.categories.split(",").map((c) => c.trim())
        : [],
    });

    const savedPost = await newPost.save();
    res.status(200).json(savedPost);
  } catch (error) {
    console.error("Create Post Error:", error.message);
    res
      .status(500)
      .json({ message: "Failed to create post", error: error.message });
  }
});

// GET ALL POSTS
router.get("/", async (req, res) => {
  const { user, cat } = req.query;
  try {
    let posts;
    if (user) posts = await Post.find({ username: user });
    else if (cat) posts = await Post.find({ categories: { $in: [cat] } });
    else posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch posts", error: error.message });
  }
});

// GET SINGLE POST
router.get("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// UPDATE POST
router.put("/:id", upload.single("file"), async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const updateData = {
      title: req.body.title || post.title,
      desc: req.body.desc || post.desc,
      categories: req.body.categories
        ? req.body.categories.split(",").map((c) => c.trim())
        : post.categories,
    };

    if (req.file) updateData.photo = req.file.filename;

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    );

    res.status(200).json(updatedPost);
  } catch (error) {
    console.error("Update Error:", error.message);
    res
      .status(500)
      .json({ message: "Update failed", error: error.message });
  }
});

// DELETE POST (FIXED)
router.delete("/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    await Post.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error.message);
    res
      .status(500)
      .json({ message: "Delete failed", error: error.message });
  }
});

module.exports = router;
