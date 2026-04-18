const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  rating: {
    type: Number,
    required: true,
  },

  comment: {
    type: String,
    default: "",
  },

}, { timestamps: true });

module.exports = mongoose.model("Feedback", FeedbackSchema);