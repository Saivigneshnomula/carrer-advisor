const mongoose = require("mongoose");

const TestResultSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  education: String,
  interest: String,
  skill: String,
  goal: String,

  gold: Object,
  silver: Object,
  bronze: Object,

}, { timestamps: true });


module.exports = mongoose.model("TestResult", TestResultSchema);