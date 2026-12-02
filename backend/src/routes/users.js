const express = require("express");
const c = require("../controllers/usersController");
const { protect } = require("../middleware/auth");

const router = express.Router();

// Protected profile routes
router.get("/me", protect, c.getMyProfile);
router.put("/me", protect, c.updateMyProfile);

// Public user routes
router.get("/", c.getUsers);
router.get("/:id/posts", c.getUserPosts);

const router = express.Router();

router.get("/", c.getUsers);
router.get("/:id", c.getUser);
router.post("/", c.createUser);

module.exports = router;