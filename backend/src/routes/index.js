const express = require("express");
const router = express.Router();
const dbTestRoutes = require("./dbTest");

const postsRoutes = require("./posts");
const usersRoutes = require("./users");
const authRoutes = require("./auth");

// Authentication routes
router.use("/auth", authRoutes);

// Other routes
router.use("/posts", postsRoutes);
router.use("/users", usersRoutes);
router.use("/db-test", dbTestRoutes);
router.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

module.exports = router;
