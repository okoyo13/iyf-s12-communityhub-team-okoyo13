
const users = require("../data/users");
const User = require("../models/user");
const Post = require("../models/post");
const mongoose = require("mongoose");
// GET logged-in user's profile
exports.getMyProfile = async (req, res) => {
  try {
    const user = req.user;

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not retrieve profile",
    });
  }
};
// UPDATE logged-in user's profile
exports.updateMyProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }

      user.name = name.trim();
    }

    if (email !== undefined) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Valid email is required",
        });
      }

      user.email = email.trim().toLowerCase();
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    res.status(400).json({
      success: false,
      message: "Could not update profile",
    });
  }
};

// GET posts belonging to a specific user
exports.getUserPosts = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const posts = await Post.find({ author: id })
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not retrieve user posts",
    });
  }
};
const emailOk = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const users = require("../data/users");

const emailOk = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Get all users
exports.getUsers = (req, res) => {
  res.status(200).json(users);
};

// Get one user by ID
exports.getUser = (req, res) => {
  const user = users.find(
    (u) => u.id === Number(req.params.id)
  );
  const user = users.find((u) => u.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  res.status(200).json(user);
};

// Create a new user
exports.createUser = (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Name is required",
    });
  }

  if (!email || !emailOk(email)) {
    return res.status(400).json({
      success: false,
      message: "Valid email is required",
    });
  }

  if (users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  )) {
    return res.status(400).json({
      success: false,
      message: "Email already exists",
    });
  }

  }

  if (!email || !emailOk(email)) {
    return res.status(400).json({
      success: false,
      message: "Valid email is required",
    });
  }

  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({
      success: false,
      message: "Email already exists",
    });
  }

  const user = {
    id: users.length
      ? Math.max(...users.map((u) => u.id)) + 1
      : 1,
    name: name.trim(),
    email: email.trim(),
    createdAt: new Date().toISOString(),
  };

  users.push(user);

  res.status(201).json(user);
};
