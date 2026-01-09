const express = require("express");
const { validationResult } = require("express-validator");
const { registerRules, loginRules } = require("../validators/auth.validators");
const { register, login, me } = require("../controllers/auth.controller");
const { authRequired } = require("../middleware/auth");

const router = express.Router();

function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map(e => ({ field: e.path, message: e.msg })) });
  }
  next();
}

router.post("/register", registerRules, handleValidation, register);
router.post("/login", loginRules, handleValidation, login);
router.get("/me", authRequired, me);

module.exports = router;
