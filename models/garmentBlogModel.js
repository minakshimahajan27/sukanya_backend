
import mongoose from "mongoose";

const garmentBlogSchema = new mongoose.Schema(
  {
    // Blog Title
    title: {
      type: String,
      required: true,
      trim: true
    },

    // Blog Category
    category: {
      type: String,
      required: true,
      trim: true
    },

    // Author Name
    author: {
      type: String,
      required: true,
      trim: true
    },

    // Blog Status
    status: {
      type: String,
      enum: ["Draft", "Published"],
      default: "Draft"
    },

    // Blog Featured Image
    image: {
      type: String,
      default: ""
    },

    // Short Description
    description: {
      type: String,
      required: true
    },

    // Full Blog Content
    content: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const GarmentBlog = mongoose.model(
  "GarmentBlog",
  garmentBlogSchema
);

export default GarmentBlog;
