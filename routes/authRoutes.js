const { signupUser, loginUser } = require("../controllers/authController");
const { signupSchema, loginSchema} = require("../validators/authSchema");
const { checkSchema } = require("express-validator");
const validate = require("../helpers/validate");


const express = require("express");
const router = express.Router();

router.post("/signup", checkSchema(signupSchema), validate, signupUser);
router.post("/login", checkSchema(loginSchema), validate, loginUser);

module.exports = router;
