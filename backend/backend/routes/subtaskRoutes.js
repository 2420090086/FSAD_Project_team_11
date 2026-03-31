const express = require("express");
const router = express.Router();

const {
  addSubtask,
  getSubtasks,
  toggleSubtask
} = require("../controllers/subtaskController");

router.post("/", addSubtask);
router.get("/:subjectId", getSubtasks);
router.put("/:id", toggleSubtask);

module.exports = router;