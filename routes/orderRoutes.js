const { createOrder, getMyOrders, getAllOrders, updateOrderStatus } = require("../controllers/orderController");
const { checkJWT } = require("../middlewares/checkJWT");
const { admin } = require("../middlewares/admin");


const express = require("express");
const router = express.Router();

// router.get("/", checkJWT , admin , getAllOrders);
// router.get("/my", checkJWT ,getMyOrders);
// router.post("/", checkJWT, createOrder);
// router.get("/:id/status", checkJWT, admin , updateOrderStatus);


module.exports = router;