
const express = require("express");
const c = require("../controllers/commentsController");
const { protect } = require("../middleware/auth");

const router = express.Router({ mergeParams: true });

// Viewing comments is public
router.get("/", c.getComments);

// Creating and deleting comments requires login
router.post("/", protect, c.addComment);
router.delete("/:commentId", protect, c.deleteComment);

module.exports = router;
