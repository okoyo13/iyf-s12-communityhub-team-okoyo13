const express = require("express");
const logger = require("./middleware/logger");
const requestTime = require("./middleware/requestTime");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const routes = require("./routes");

const app = express();

// Middleware
app.use(express.json());
app.use(requestTime);
app.use(logger);

// API routes
app.use("/api", routes);

// Root route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to CommunityHub API",
    status: "running",
  });
});

// About route
app.get("/about", (req, res) => {
  res.send("CommunityHub API - A platform for connecting communities.");
});

// Time route
app.get("/api/time", (req, res) => {
  res.json({
    currentTime: new Date().toISOString(),
  });
});

// 404 handler
app.use(notFound);

// Error handler (must be last)
app.use(errorHandler);

module.exports = app;