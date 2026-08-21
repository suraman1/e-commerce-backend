const Order = require("../models/Order");
const Product = require("../models/Product");

const createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({
          status: "Success",
          message: `Product with id ${item.product}  not found`,
        });
      }

      if (product.stock < item.quanity) {
        return res.status(400).json({
          status: "Success",
          message: `Insufficent stock product with id ${item.product}`,
        });
      }

      orderItems.push({
        product: product._id,
        price: product.price,
        quanity: item.quanity,
      });

      total = product.price * item.quanity;

      product.stock -= item.quanity;

      await product.save();
    }

    const order = Order.create({
      user: req.user._id,
      items: orderItems,
      total: total,
    });

    return res.status(201).json({
      status: "Success",
      message: "Order created",
      data: order,
    });
  } catch (e) {
    console.error(`Error creating user, ${e.message}`);
    return res.status(500).json({
      status: "error",
      message: e.message,
    });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate(
      "items.product",
      "name price",
    );
    return res.status(200).json({
      status: "Success",
      message: "Your orders retrived",
      data: orders,
    });
  } catch (e) {
    console.error(`Error creating user, ${e.message}`);
    return res.status(500).json({
      status: "error",
      message: e.message,
    });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product", "name price");
    return res.status(200).json({
      status: "Success",
      message: "All orders retrived",
      data: orders,
    });
  } catch (e) {
    console.error(`Error creating user, ${e.message}`);
    return res.status(500).json({
      status: "error",
      message: e.message,
    });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({
        status: "Success",
        message: "Order not found",
      });
    }
    order.status = req.body.status;
    await order.save();
    return res.status(200).json({
      status: "Success",
      message: "Order status updated",
    });
  } catch (e) {
    console.error(`Error creating user, ${e.message}`);
    return res.status(500).json({
      status: "error",
      message: e.message,
    });
  }
};


module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };