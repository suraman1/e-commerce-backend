const express = require("express");
const rateLimiter = require("express-rate-limit");
const cors = require("cors");
const mongosanitize = require("express-mongo-sanitize");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");
const productRoutes = require("./routes/productRoutes");


const app = express();

const limiter = rateLimiter({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    message: {
        message: "Too many request, please try again later",
    }
});

app.use(cors());
app.use(limiter);
app.use(cookieParser());
app.use(mongosanitize());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);


module.exports = app;