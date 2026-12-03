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

// Allow text searches on post titles and content
postSchema.index({ title: "text", content: "text" });

module.exports = mongoose.model("Post", postSchema);
