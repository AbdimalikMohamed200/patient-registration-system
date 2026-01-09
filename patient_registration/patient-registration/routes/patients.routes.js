const express = require("express");
const { validationResult } = require("express-validator");
const { authRequired } = require("../middleware/auth");
const { idParamRule, createPatientRules, updatePatientRules } = require("../validators/patient.validators");
const ctrl = require("../controllers/patients.controller");

const router = express.Router();

function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map(e => ({ field: e.path, message: e.msg })) });
  }
  next();
}

router.use(authRequired);

router.post("/", createPatientRules, handleValidation, ctrl.createPatient);
router.get("/", ctrl.listPatients);
router.get("/:id", idParamRule, handleValidation, ctrl.getPatient);
router.put("/:id", idParamRule, updatePatientRules, handleValidation, ctrl.updatePatient);
router.delete("/:id", idParamRule, handleValidation, ctrl.deletePatient);

module.exports = router;
