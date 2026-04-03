const express = require("express");
const router = express.Router();

const {
  registerCoder,
  registerManager,
  loginCoder,
  loginManager,
  verifyAccount,
} = require("../controllers/auth.controller");

const {
  validateCoderRegistration,
  validateManagerRegistration,
  validateLogin,
} = require("../middlewares/validators/auth.validator");

router.post("/coder/register", validateCoderRegistration, registerCoder);
router.post("/coder/login", validateLogin, loginCoder);

router.post("/manager/register", validateManagerRegistration, registerManager);
router.post("/manager/login", validateLogin, loginManager);

router.get("/verify", verifyAccount);

module.exports = router;