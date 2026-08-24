const { checkJWT } = require("../middlewares/checkJWT");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const express = require("express");
const router = express.Router();

// router.get("/:id", checkJWT, getProductById);
// router.get("/", checkJWT, getProducts);
// router.post("/", checkJWT, admin, createProduct);
// router.patch("/:id", checkJWT, admin, updateProduct);
// router.delete("/:id", checkJWT, admin, deleteProduct);


module.exports = router;