const express = require("express");
const router = express.Router();
const { getProgress } = require("../controllers/progressController");

router.get("/:studentId", getProgress);

module.exports = router;