const Product = require("../models/Product");

const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    if (!product) {
      return res.status(404).json({
        status: "Success",
        message: "No products found",
      });
    }
    return res.status(200).json({
      status: "Success",
      message: "All products retrived",
      data: products,
    });
  } catch (e) {
    return res.status(500).json({
      status: "Error",
      message: e.message,
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        status: "Success",
        message: "Product not found",
      });
    }
        return res.status(200).json({
          status: "Success",
          message: "Product is retrived",
          data: products,
        });
  } catch (e) {
    return res.status(500).json({
      status: "Error",
      message: e.message,
    });
  }
};

const createProduct = async (req, res) => {
    try {
        const {name, description, price, stock, category, imageUrl} = req.body;
        const product = Product.create({
            name, description, price, stock, category, imageUrl,
            createdBy: req.user._id
        });

        return res.status(201).json({
            status: "Success", 
            message: "Product added successfully",
            data: product
        });
    } catch (e) {
        return res.status(500).json({
          status: "Error",
          message: e.message,
        });
    }
}

const updateProduct = async (req, res) => {
  try {
    const product = Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

        if (!product) {
          return res.status(404).json({
            status: "Success",
            message: "Product not found",
          });
        }
    return res.status(200).json({
      status: "Success",
      message: "Product updated successfully",
      data: product,
    });
  } catch (e) {
    return res.status(500).json({
      status: "Error",
      message: e.message,
    });
  }
};


const deleteProduct = async (req, res) => {
  try {
    const product = Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: "Success",
        message: "Product not found",
      });
    }
    return res.status(200).json({
      status: "Success",
      message: "Product deleted successfully",
      data: product,
    });
  } catch (e) {
    return res.status(500).json({
      status: "Error",
      message: e.message,
    });
  }
};


module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };