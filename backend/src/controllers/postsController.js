
const Post = require("../models/post");

// GET all posts
// Supports author filtering, search, sorting, and pagination
const getAllPosts = async (req, res) => {
  try {
    const filter = {};

    if (req.query.author) {
      filter.author = req.query.author;
    }

    if (req.query.search) {
      const searchTerm = req.query.search;
      filter.$or = [
        { title: { $regex: searchTerm, $options: "i" } },
        { content: { $regex: searchTerm, $options: "i" } },
      ];
    }

    let query = Post.find(filter).populate("author", "name email");

    if (req.query.sort === "popular") {
      query = query.sort({ likes: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    if (req.query.page || req.query.limit) {
      const page = Math.max(1, parseInt(req.query.page) || 1);
      const limit = Math.max(1, parseInt(req.query.limit) || 10);
      const totalPosts = await Post.countDocuments(filter);

      const posts = await query
        .skip((page - 1) * limit)
        .limit(limit);

      return res.status(200).json({
        data: posts,
        pagination: {
          totalPosts,
          currentPage: page,
          totalPages: Math.ceil(totalPosts / limit),
          limit,
        },
      });
    }

    const posts = await query;
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve posts.",
    });
  }
};

// GET one post by ID
const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate(
      "author",
      "name email",
    );

    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    res.status(200).json(post);
  } catch (error) {
    res.status(400).json({ message: "Invalid post ID." });
  }
};

// CREATE a post
const createPost = async (req, res) => {console.log("MONGODB CREATE POST CONTROLLER REACHED");
  try {
    const { title, content } = req.body;

    const post = await Post.create({
      title,
      content,
      author: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Post created successfully.",
      data: post,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE a post
const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    const isOwner = post.author.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You are not allowed to update this post.",
      });
    }

    const { title, content } = req.body;

    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;

    await post.save();

    res.status(200).json({
      success: true,
      message: "Post updated successfully.",
      data: post,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE a post
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    const isOwner = post.author.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You are not allowed to delete this post.",
      });
    }

    await post.deleteOne();

    res.status(200).json({
      success: true,
      message: "Post deleted successfully.",
    });
  } catch (error) {
    res.status(400).json({ message: "Invalid post ID." });
  }
};

// LIKE a post
const likePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true, runValidators: true },
    );

    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    res.status(200).json({
      success: true,
      message: "Post liked successfully.",
      data: post,
    });
  } catch (error) {
    res.status(400).json({ message: "Invalid post ID." });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
};
