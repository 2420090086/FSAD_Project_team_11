const express = require("express");
const router = express.Router();

const {
  createGoal,
  deleteGoal
} = require("../controllers/goalController");

// Create goal
router.post("/", createGoal);

// Delete goal
router.delete("/:id", deleteGoal);

module.exports = router;