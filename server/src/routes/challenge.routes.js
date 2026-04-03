const express = require("express");
const router = express.Router();

const authorize = require("../middlewares/auth.middleware");

const {
  createChallenge,
  getAllChallenges,
  getChallengeById,
  getCategories,
} = require("../controllers/challenge.controller");

const {
  validateChallengeCreation,
} = require("../middlewares/validators/challenge.validator");

router.post(
  "/",
  authorize("manager"),
  validateChallengeCreation,
  createChallenge,
);
router.get("/", getAllChallenges);
router.get("/categories", getCategories);
router.get("/:id", getChallengeById);

module.exports = router;
