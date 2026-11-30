import Snack from "../models/snackproductModel.js";

// ADD SNACK
export const addSnack = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      snackName,
      category,
      weight,
      price,
      description
    } = req.body;

    if (!snackName || !category || !weight || !price || !description) {
      return res.status(400).json({
        success: false,
        message: "All required fields are required"
      });
    }

    const snack = await Snack.create({
      snackName,
      category,
      weight,
      price: Number(price),
      description,

      // Uploaded image ko images array mein save karna
      images: req.file ? [`/uploads/${req.file.filename}`] : []
    });

    res.status(201).json({
      success: true,
      message: "Snack Product Added Successfully!",
      data: snack
    });

  } catch (error) {
    console.log("Add Snack Error:", error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL SNACKS
export const getAllSnacks = async (req, res) => {
  try {
    const snacks = await Snack.find().sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      total: snacks.length,
      snacks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// GET SINGLE SNACK
export const getSingleSnack = async (req, res) => {
  try {
    const snack = await Snack.findById(req.params.id);

    if (!snack) {
      return res.status(404).json({
        success: false,
        message: "Snack not found"
      });
    }

    res.status(200).json({
      success: true,
      snack
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE SNACK
// export const updateSnack = async (req, res) => {
//   try {
//     const snack = await Snack.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       {
//         new: true,
//         runValidators: true
//       }
//     );

//     if (!snack) {
//       return res.status(404).json({
//         success: false,
//         message: "Snack not found"
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Snack updated successfully",
//       snack
//     });

//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       message: error.message
//     });
//   }
// };
// UPDATE SNACK
export const updateSnack = async (req, res) => {
  try {
    const snack = await Snack.findById(req.params.id);

    if (!snack) {
      return res.status(404).json({
        success: false,
        message: "Snack not found"
      });
    }

    const {
      snackName,
      category,
      weight,
      price,
      description,
      status
    } = req.body;

    if (snackName !== undefined) snack.snackName = snackName;
    if (category !== undefined) snack.category = category;
    if (weight !== undefined) snack.weight = weight;
    if (price !== undefined) snack.price = Number(price);
    if (description !== undefined) snack.description = description;
    if (status !== undefined) snack.status = status;

    // UPDATE IMAGE IF NEW IMAGE SELECTED
    if (req.file) {
      snack.images = [`/uploads/${req.file.filename}`];
    }

    await snack.save();

    res.status(200).json({
      success: true,
      message: "Snack updated successfully",
      snack
    });

  } catch (error) {
    console.log("Update Snack Error:", error);

    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
// DELETE SNACK
export const deleteSnack = async (req, res) => {
  try {
    const snack = await Snack.findByIdAndDelete(
      req.params.id
    );

    if (!snack) {
      return res.status(404).json({
        success: false,
        message: "Snack not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Snack deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
