const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);
// Update profile
router.put("/update", auth, require("../controllers/authController").updateProfile);

module.exports = router;