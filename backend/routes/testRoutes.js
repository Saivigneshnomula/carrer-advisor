const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const multer = require("multer");
const upload = multer();

const {
  saveResult,
  getResults,
  clearHistory,
  analyzeCareer,
} = require("../controllers/testController");

// Save result
router.post("/save", auth, saveResult);

// Get history
router.get("/history", auth, getResults);

// Clear history
router.delete("/clear", auth, clearHistory);

router.post(
  "/analyze",
  auth,
  upload.single("resume"),
  analyzeCareer
);

module.exports = router;