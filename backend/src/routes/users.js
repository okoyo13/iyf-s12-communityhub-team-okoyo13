
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/auth");
const c = require("../controllers/usersController");

// Protected profile routes
router.get("/me", protect, c.getMyProfile);
router.put("/me", protect, c.updateMyProfile);

// Public user routes
router.get("/", c.getUsers);
router.post("/", c.createUser);
router.get("/:id/posts", c.getUserPosts);
router.get("/:id", c.getUser);
router.get("/:id", c.getUser);
router.get("/:id/posts", c.getUserPosts);

module.exports = router;
