const Feedback = require("../models/Feedback");

exports.saveFeedback = async (req, res) => {

  try {

    const { rating, comment } = req.body;

    if (!rating) {
      return res.status(400).json({
        message: "Rating required"
      });
    }

    const feedback = await Feedback.create({
      user: req.user,
      rating: rating,
      comment: comment || "",
    });

    res.json(feedback);

  } catch (err) {

    console.error(err);
    res.status(500).json({
      message: "Server Error"
    });

  }
};