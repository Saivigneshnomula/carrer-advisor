const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const User = require("../models/User");
const TestResult = require("../models/TestResult");
const Feedback = require("../models/Feedback");

// All Users
router.get("/users", auth, admin, async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

// All Results
router.get("/results", auth, admin, async (req, res) => {
  const results = await TestResult.find().populate("user", "name email");
  res.json(results);
});

// All Feedback
router.get("/feedback", auth, admin, async (req, res) => {
  const feedback = await Feedback.find().populate("user", "name email");
  res.json(feedback);
});

// Delete User
router.delete("/user/:id", auth, admin, async (req, res) => {
  try {

    const userId = req.params.id;

    // Remove user
    await User.findByIdAndDelete(userId);

    // Remove user's results
    await TestResult.deleteMany({ user: userId });

    // Remove user's feedback
    await Feedback.deleteMany({ user: userId });

    res.json({ message: "User deleted" });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});
module.exports = router;