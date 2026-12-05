const validatePost = (req, res, next) => {
  const { title, content } = req.body;

  // Creating a post requires both fields
  if (req.method === "POST") {
    if (!title || typeof title !== "string" || title.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: "Title is required and must be at least 3 characters long.",
      });
    }

    if (!content || typeof content !== "string" || content.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: "Content is required and must be at least 10 characters long.",
      });
    }
  }

  // Updating a post allows either field to be changed
  if (req.method === "PUT") {
    if (title === undefined && content === undefined) {
      return res.status(400).json({
        success: false,
        message: "Provide a title or content to update.",
      });
    }

    if (
      title !== undefined &&
      (typeof title !== "string" || title.trim().length < 3)
    ) {
      return res.status(400).json({
        success: false,
        message: "Title must be at least 3 characters long.",
      });
    }

    if (
      content !== undefined &&
      (typeof content !== "string" || content.trim().length < 10)
    ) {
      return res.status(400).json({
        success: false,
        message: "Content must be at least 10 characters long.",
      });
    }
  }

  next();
};

module.exports = validatePost;