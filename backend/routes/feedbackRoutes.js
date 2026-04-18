const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const { saveFeedback } = require("../controllers/feedbackController");

router.post("/", auth, saveFeedback);

module.exports = router;