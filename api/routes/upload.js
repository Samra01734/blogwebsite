const router = require("express").Router();
const multer = require("multer");

// Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, req.body.name);
  }
});

const upload = multer({ storage: storage });

router.post("/", upload.single("file"), (req, res) => {
  return res.status(200).json("File uploaded successfully!");
});

module.exports = router;
