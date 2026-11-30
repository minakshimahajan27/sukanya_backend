import express from "express";

import {loginAdmin,} from "../controllers/adminController.js"
import { addSnack, getAllSnacks,getSingleSnack,updateSnack,deleteSnack} from "../controllers/snackproductController.js";
import {addGarmentProduct,getAllGarmentProducts,getSingleGarmentProduct,updateGarmentProduct,deleteGarmentProduct} from "../controllers/garmentproductController.js";
import {addCustomer, getAllCustomers,getSingleCustomer,updateCustomer,deleteCustomer} from "../controllers/customerController.js";
import {addSnackBlog, getAllSnackBlogs, getSnackBlogById,updateSnackBlog,deleteSnackBlog,} from"../controllers/snackBlogController.js";
import {
  addGarmentBlog,
  getAllGarmentBlogs,
  getGarmentBlogById,
  updateGarmentBlog,
  deleteGarmentBlog
} from "../controllers/garmentBlogController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
const router = express.Router();

// ADMIN APIs.........................
// router.post("/register", registerAdmin);
// router.post("/login", loginAdmin);
// ADMIN LOGIN
router.post("/login", loginAdmin);

// SNACK PRODUCT APIs
router.post("/snackproduct/add",authMiddleware,upload.single("image"),addSnack);
router.get("/snackproduct/all", getAllSnacks);
router.get("/snackproduct/:id", getSingleSnack);
router.put("/snackproduct/update/:id",authMiddleware,upload.single("image"),updateSnack);
router.delete("/snackproduct/delete/:id", authMiddleware, deleteSnack);


// GARMENT PRODUCT APIs
router.post("/garmentproduct/add",authMiddleware,addGarmentProduct);
router.get("/garmentproduct/all", getAllGarmentProducts);
router.get("/garmentproduct/:id", getSingleGarmentProduct);
router.put("/garmentproduct/update/:id",authMiddleware,updateGarmentProduct);
router.delete("/garmentproduct/delete/:id",authMiddleware,deleteGarmentProduct);


// CUSTOMER APIs
router.post("/customer/add", authMiddleware, addCustomer);
router.get("/customer/all", authMiddleware, getAllCustomers);
router.get("/customer/:id", authMiddleware, getSingleCustomer);
router.put("/customer/update/:id", authMiddleware, updateCustomer);
router.delete("/customer/delete/:id", authMiddleware, deleteCustomer);

//SNACKBLOG APIS
router.post("snackblog/add", upload.single("image"), addSnackBlog);
router.get("snackblog/all", getAllSnackBlogs);
router.get("snackblog/:id", getSnackBlogById);
router.put("snackblog/update/:id", upload.single("image"), updateSnackBlog);
router.delete("snackblog/delete/:id", deleteSnackBlog);

// GARMENT BLOG APIs
router.post(
  "/garmentblog/add",
  authMiddleware,
  upload.single("image"),
  addGarmentBlog
);

router.get(
  "/garmentblog/all",
  getAllGarmentBlogs
);

router.get(
  "/garmentblog/:id",
  getGarmentBlogById
);

router.put(
  "/garmentblog/update/:id",
  authMiddleware,
  upload.single("image"),
  updateGarmentBlog
);

router.delete(
  "/garmentblog/delete/:id",
  authMiddleware,
  deleteGarmentBlog
);



export default router;