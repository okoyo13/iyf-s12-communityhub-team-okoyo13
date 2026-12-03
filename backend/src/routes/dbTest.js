const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

// Write a test document to MongoDB and read it back
router.post("/", async (req, res, next) => {
  try {
    const collection = mongoose.connection.collection("connection_tests");

    const testRecord = {
      message: "MongoDB connection test successful",
      createdAt: new Date(),
    };

    // Write to MongoDB
    const result = await collection.insertOne(testRecord);

    // Read the saved document
    const savedRecord = await collection.findOne({
      _id: result.insertedId,
    });

    res.status(201).json({
      message: "MongoDB write and read successful",
      data: savedRecord,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
