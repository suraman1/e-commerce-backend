const auth = require("./auth");

const loginSchema = auth;

const signupSchema = {
  name: {
    in: ["body"],
    notEmpty: {
      errorMessage: "Email is required",
    },
    isLength: {
      options: { max: 50 },
    },
  },
  ...auth,
};

module.exports = { loginSchema, signupSchema};