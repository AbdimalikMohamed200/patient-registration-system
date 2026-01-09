const { body, param } = require("express-validator");

const idParamRule = [param("id").isInt().withMessage("id must be an integer")];

const createPatientRules = [
  body("full_name").trim().notEmpty().withMessage("full_name is required"),
  body("gender").isIn(["male", "female", "other"]).withMessage("gender must be male/female/other"),
  body("age").isInt({ min: 0, max: 130 }).withMessage("age must be a number 0-130"),
  body("phone").optional().isString(),
  body("address").optional().isString(),
  body("diagnosis").optional().isString(),
];

const updatePatientRules = [
  body("full_name").optional().trim().notEmpty(),
  body("gender").optional().isIn(["male", "female", "other"]),
  body("age").optional().isInt({ min: 0, max: 130 }),
  body("phone").optional().isString(),
  body("address").optional().isString(),
  body("diagnosis").optional().isString(),
];

module.exports = { idParamRule, createPatientRules, updatePatientRules };
