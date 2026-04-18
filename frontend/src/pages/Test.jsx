import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Test() {
  const navigate = useNavigate();

  const [education, setEducation] = useState("");
  const [interest, setInterest] = useState("");
  const [skill, setSkill] = useState("");
  const [goal, setGoal] = useState("");
  const [resume, setResume] = useState(null);

  // Show-off questions
  const [dreamJob, setDreamJob] = useState("");
  const [strength, setStrength] = useState("");
  const [challenge, setChallenge] = useState("");

  const [loading, setLoading] = useState(false);


  const submitTest = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again");
      return;
    }

    const form = new FormData();

    form.append("education", education);
    form.append("interest", interest);
    form.append("skill", skill);
    form.append("goal", goal);

    if (resume) form.append("resume", resume);

    try {

      setLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/test/analyze",
        {
          method: "POST",
          headers: {
            "x-auth-token": token,
          },
          body: form,
        }
      );

      const data = await res.json();

      if (!data || !data.gold) {
        alert("Analysis failed. Try again.");
        setLoading(false);
        return;
      }

      localStorage.setItem(
        "careerResult",
        JSON.stringify(data)
      );

      window.location.href = "/result";

    } catch (err) {

      console.error(err);
      alert("Server error");
      setLoading(false);
    }
  };


  return (
    <div className="test-bg">

      <div className="test-box">

        <h1 className="test-title">
          🎓 Career Intelligence Test
        </h1>

        <p className="test-sub">
          Our AI analyzes your profile to build your future.
        </p>


        <form onSubmit={submitTest}>


          {/* BASIC QUESTIONS */}

          <div className="form-group">
            <label>Education Level</label>

            <select required onChange={e => setEducation(e.target.value)}>
              <option value="">Select</option>
              <option value="10th">10th</option>
              <option value="intermediate">Intermediate</option>
              <option value="graduate">Graduate</option>
              <option value="pg">Post Graduate</option>
            </select>
          </div>


          <div className="form-group">
            <label>Main Interest</label>

            <select required onChange={e => setInterest(e.target.value)}>
              <option value="">Select</option>
              <option value="technology">Technology</option>
              <option value="medical">Medical</option>
              <option value="business">Business</option>
              <option value="design">Design</option>
              <option value="govt">Government</option>
            </select>
          </div>


          <div className="form-group">
            <label>Strongest Skill</label>

            <select required onChange={e => setSkill(e.target.value)}>
              <option value="">Select</option>
              <option value="coding">Coding</option>
              <option value="analysis">Analysis</option>
              <option value="communication">Communication</option>
              <option value="creative">Creative</option>
            </select>
          </div>


          <div className="form-group">
            <label>Career Goal</label>

            <select required onChange={e => setGoal(e.target.value)}>
              <option value="">Select</option>
              <option value="job">Private Job</option>
              <option value="govt">Government</option>
              <option value="startup">Startup</option>
              <option value="study">Higher Studies</option>
            </select>
          </div>


          {/* SHOW-OFF QUESTIONS */}

          <div className="form-group">
            <label>Your Dream Career</label>

            <textarea
              placeholder="Describe your ideal future..."
              value={dreamJob}
              onChange={e => setDreamJob(e.target.value)}
            />
          </div>


          <div className="form-group">
            <label>Your Biggest Strength</label>

            <textarea
              placeholder="What are you best at?"
              value={strength}
              onChange={e => setStrength(e.target.value)}
            />
          </div>


          <div className="form-group">
            <label>Your Biggest Challenge</label>

            <textarea
              placeholder="What do you want to improve?"
              value={challenge}
              onChange={e => setChallenge(e.target.value)}
            />
          </div>


          {/* RESUME */}

          <div className="form-group">
            <label>Upload Resume (Optional PDF)</label>

            <input
              type="file"
              accept="application/pdf"
              onChange={e => setResume(e.target.files[0])}
            />
          </div>


          <button
            className="test-btn"
            disabled={loading}
          >
            {loading ? "AI Analyzing..." : "Generate Report"}
          </button>

          <div className="back-container">
  <button
    className="back-btn"
    onClick={() => navigate("/dashboard")}
  >
    ⬅ Back to Dashboard
  </button>
</div>


        </form>

      </div>

    </div>
  );
}

export default Test;