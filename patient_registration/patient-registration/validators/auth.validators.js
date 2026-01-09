const { body } = require("express-validator");

const registerRules = [
  body("name").trim().notEmpty().withMessage("name is required"),
  body("email").isEmail().withMessage("valid email required"),
  body("password").isLength({ min: 6 }).withMessage("password min 6 chars"),
  body("role").optional().isIn(["admin", "staff"]).withMessage("role must be admin or staff"),
];

const loginRules = [
  body("email").isEmail().withMessage("valid email required"),
  body("password").notEmpty().withMessage("password is required"),
];

module.exports = { registerRules, loginRules };
