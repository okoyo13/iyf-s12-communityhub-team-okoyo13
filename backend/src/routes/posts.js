const express = require("express");
const router = express.Router();

const commentsRoutes = require("./comments");
const { protect } = require("../middleware/auth");
const validatePost = require("../middleware/validatePost");

const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
} = require("../controllers/postsController");

// Public routes
router.get("/", getAllPosts);
router.get("/:id", getPostById);

// Protected post routes
router.post("/", protect, validatePost, createPost);
router.put("/:id", protect, validatePost, updatePost);
router.delete("/:id", protect, deletePost);
router.patch("/:id/like", protect, likePost);

// Comments for a specific post
router.use("/:postId/comments", commentsRoutes);

module.exports = router;