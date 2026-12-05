const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const dbTestRoutes = require("./dbTest");
const postsRoutes = require("./posts");
const usersRoutes = require("./users");
const authRoutes = require("./auth");

// API routes
router.use("/auth", authRoutes);
router.use("/posts", postsRoutes);
router.use("/users", usersRoutes);
router.use("/db-test", dbTestRoutes);

 feature/week-12-wilfred-auth-polish
// Health check
// Health check route
router.get("/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  const healthStatus = {
    status: dbConnected ? "OK" : "DEGRADED",
    backend: "running",
    database: dbConnected ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  };

  res.status(dbConnected ? 200 : 503).json(healthStatus);
});

module.exports = router;