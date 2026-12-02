const commentsRoutes = require("./comments");
const express = require("express");
const router = express.Router();
const commentsRoutes = require("./comments");
router.use("/:postId/comments", commentsRoutes);

const { protect } = require("../middleware/auth");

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

// Protected routes
router.post("/", protect, createPost);
router.put("/:id", protect, updatePost);
router.delete("/:id", protect, deletePost);

// Like a post (authentication required)
router.patch("/:id/like", protect, likePost);
// Comments for a specific post
router.use("/:postId/comments", commentsRoutes);
module.exports = router;
