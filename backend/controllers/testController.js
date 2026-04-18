const TestResult = require("../models/TestResult");
const careers = require("../data/careers.js");
const pdfParse = require("pdf-parse");


// ================= SAVE TEST =================
exports.saveResult = async (req, res) => {
  try {

    const data = req.body;

    const result = await TestResult.create({
      user: req.user,
      ...data,
    });

    res.json(result);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


// ================= GET HISTORY =================
exports.getResults = async (req, res) => {
  try {

    const results = await TestResult.find({ user: req.user })
      .sort({ createdAt: -1 });

    res.json(results);

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


// ================= CLEAR HISTORY =================
exports.clearHistory = async (req, res) => {
  try {

    await TestResult.deleteMany({ user: req.user });

    res.json({ message: "History cleared" });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};


// ================= ANALYZE CAREER =================
// ================= ANALYZE + SAVE =================
exports.analyzeCareer = async (req, res) => {

  try {

    const { education, interest, skill, goal } = req.body;

    let resumeText = "";

    if (req.file) {
      const data = await pdfParse(req.file.buffer);
      resumeText = data.text.toLowerCase();
    }


    // Initialize scores
    const scores = {};

    careers.forEach(c => {
      scores[c.id] = 0;
    });


    // ---------- Education ----------
    if (education === "graduate") {
      scores.software += 10;
      scores.datascience += 10;
    }

    if (education === "intermediate") {
      scores.doctor += 8;
      scores.chartered += 6;
    }

    if (education === "10th") {
      scores.designer += 5;
      scores.entrepreneur += 5;
    }


    // ---------- Interest ----------
    if (interest === "technology") {
      scores.software += 15;
      scores.datascience += 10;
    }

    if (interest === "medical") {
      scores.doctor += 15;
    }

    if (interest === "business") {
      scores.entrepreneur += 15;
      scores.chartered += 10;
    }

    if (interest === "design") {
      scores.designer += 15;
    }


    // ---------- Skill ----------
    if (skill === "coding") {
      scores.software += 15;
      scores.datascience += 10;
    }

    if (skill === "analysis") {
      scores.datascience += 15;
      scores.chartered += 10;
    }

    if (skill === "communication") {
      scores.civil += 10;
      scores.entrepreneur += 10;
    }


    // ---------- Goal ----------
    if (goal === "job") {
      scores.software += 10;
      scores.datascience += 10;
    }

    if (goal === "startup") {
      scores.entrepreneur += 20;
    }

    if (goal === "govt") {
      scores.civil += 20;
    }


    // ---------- Resume ----------
    if (resumeText) {

      careers.forEach(career => {

        career.keywords.forEach(word => {

          if (resumeText.includes(word)) {
            scores[career.id] += 5;
          }

        });

      });

    }


    // ---------- Rank ----------
    const ranked = careers
      .map(c => ({
        ...c,
        score: scores[c.id],
      }))
      .sort((a, b) => b.score - a.score);


    const result = {
      gold: ranked[0],
      silver: ranked[1],
      bronze: ranked[2],
    };


    // ✅ SAVE TO DATABASE
    const saved = await TestResult.create({
      user: req.user,

      education,
      interest,
      skill,
      goal,

      gold: result.gold,
      silver: result.silver,
      bronze: result.bronze,
    });


    // ✅ RETURN RESULT
    res.json(saved);

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: "Analysis failed" });

  }
};
