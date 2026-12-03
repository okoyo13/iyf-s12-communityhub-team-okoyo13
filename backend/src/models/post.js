const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: 1,
      maxlength: 150,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      trim: true,
      minlength: 1,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    likes: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
);

feature/week11-database-models-sql
// Text index for searching post titles and content
// Allow text searches on post titles and content

postSchema.index({ title: "text", content: "text" });

// Increment the post's like count and save it
postSchema.methods.like = function () {
  this.likes += 1;
  return this.save();
};

// Find all posts written by a specific author
postSchema.statics.findByAuthor = function (authorId) {
  return this.find({ author: authorId });
};

module.exports = mongoose.model("Post", postSchema);
