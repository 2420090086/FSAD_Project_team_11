const express = require("express");
const router = express.Router();
const { logSession } = require("../controllers/sessionController");

router.post("/", logSession);

module.exports = router;