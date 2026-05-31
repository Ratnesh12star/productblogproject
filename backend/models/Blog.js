import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },

    image: {
      type: String,
      required: [true, "Image URL is required"],
    },

    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: {
        values: ["Draft", "Published"],
        message: "{VALUE} is not supported",
      },
      default: "Draft",
    },
  },
  {
    timestamps: true,
  }
);

// optional index (fast search)
blogSchema.index({ title: "text", description: "text" });

export default mongoose.model("Blog", blogSchema);