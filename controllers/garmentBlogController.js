
import GarmentBlog from "../models/garmentBlogModel.js";

// ADD GARMENT BLOG
export const addGarmentBlog = async (req, res) => {
  try {
    const {
      title,
      category,
      author,
      status,
      description,
      content
    } = req.body;

    if (
      !title ||
      !category ||
      !author ||
      !description ||
      !content
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const image = req.file ? req.file.filename : "";

    const newBlog = new GarmentBlog({
      title,
      category,
      author,
      status: status || "Draft",
      image,
      description,
      content
    });

    await newBlog.save();

    res.status(201).json({
      success: true,
      message: "Garment Blog added successfully",
      blog: newBlog
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET ALL GARMENT BLOGS
export const getAllGarmentBlogs = async (req, res) => {
  try {
    const blogs = await GarmentBlog.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      total: blogs.length,
      blogs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// GET SINGLE GARMENT BLOG
export const getGarmentBlogById = async (req, res) => {
  try {
    const blog = await GarmentBlog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Garment Blog not found"
      });
    }

    res.status(200).json({
      success: true,
      blog
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// UPDATE GARMENT BLOG
export const updateGarmentBlog = async (req, res) => {
  try {
    const {
      title,
      category,
      author,
      status,
      description,
      content
    } = req.body;

    const updateData = {
      title,
      category,
      author,
      status,
      description,
      content
    };

    // Remove undefined fields
    Object.keys(updateData).forEach((key) => {
      if (updateData[key] === undefined) {
        delete updateData[key];
      }
    });

    // Update image only if new image is uploaded
    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updatedBlog = await GarmentBlog.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedBlog) {
      return res.status(404).json({
        success: false,
        message: "Garment Blog not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Garment Blog updated successfully",
      blog: updatedBlog
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// DELETE GARMENT BLOG
export const deleteGarmentBlog = async (req, res) => {
  try {
    const deletedBlog = await GarmentBlog.findByIdAndDelete(
      req.params.id
    );

    if (!deletedBlog) {
      return res.status(404).json({
        success: false,
        message: "Garment Blog not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Garment Blog deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
