import React, { useEffect, useState } from "react";

function Result() {

  const [data, setData] = useState(null);
  const [showTop, setShowTop] = useState(false);

  // Feedback
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);


  useEffect(() => {

    const stored = localStorage.getItem("careerResult");

    if (!stored) {
      window.location.href = "/test";
      return;
    }

    setData(JSON.parse(stored));

    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);


  // Normalize roadmap
  const normalizeRoadmap = (roadmap) => {

    if (!roadmap) return [];

    if (Array.isArray(roadmap)) return roadmap;

    let arr = [];

    Object.keys(roadmap).forEach(k => {
      roadmap[k].forEach(step => {
        arr.push({
          ...step,
          level: k
        });
      });
    });

    return arr;
  };


  // Career Section
  const Section = ({ item, rank, color }) => {

    if (!item) return null;

    const steps = normalizeRoadmap(item.roadmap);

    return (
      <section
        className="result-section"
        style={{ borderColor: color }}
      >

        <div className="section-inner">

          <span
            className="rank-tag"
            style={{ background: color }}
          >
            {rank}
          </span>

          <h1>{item.title}</h1>

          <p className="main-desc">
            {item.description}
          </p>


          {/* Roadmap */}
          <div className="roadmap-full">

            <h3>🚀 Career Roadmap</h3>

            {steps.map((s, i) => (
              <div key={i} className="road-step">

                <h5>{s.stage}</h5>

                <p>{s.description}</p>

                <ul>
                  {s.action?.map((a, j) => (
                    <li key={j}>{a}</li>
                  ))}
                </ul>

              </div>
            ))}

          </div>


          {/* YouTube */}
          <a
            href={item.youtube}
            target="_blank"
            rel="noreferrer"
            className="video-btn"
          >
            ▶ Watch Learning Video
          </a>

        </div>

      </section>
    );
  };


  // Submit Feedback
  const submitFeedback = async () => {

    if (rating === 0) {
      alert("Please select rating");
      return;
    }

    const token = localStorage.getItem("token");

    try {

      const res = await fetch(
        "http://localhost:5000/api/feedback",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            "x-auth-token": token,
          },

          body: JSON.stringify({
            rating,
            comment,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Failed");
      } else {
        setSubmitted(true);
      }

    } catch (err) {
      alert("Server error");
    }
  };


  if (!data) return <div>Loading...</div>;


  return (
    <div className="full-result">


      {/* Results */}
      <Section
        rank="🥇 GOLD"
        item={data.gold}
        color="#FFD700"
      />

      <Section
        rank="🥈 SILVER"
        item={data.silver}
        color="#C0C0C0"
      />

      <Section
        rank="🥉 BRONZE"
        item={data.bronze}
        color="#CD7F32"
      />


      {/* FEEDBACK */}
      <div className="feedback-card">

        <h2>💬 Give Your Feedback</h2>

        {submitted ? (

          <div className="feedback-result">

            <p className="thanks-text">
              ✅ Thank you for your feedback!
            </p>

            <p>
              <strong>Your Rating:</strong> {rating} ⭐
            </p>

            {comment && (
              <p className="user-comment">
                <strong>Your Message:</strong> {comment}
              </p>
            )}

          </div>

        ) : (

          <>

            {/* Rating */}
            <div className="star-box">

              {[1,2,3,4,5].map(num => (
                <span
                  key={num}
                  className={
                    num <= rating
                      ? "star active"
                      : "star"
                  }
                  onClick={() => setRating(num)}
                >
                  ⭐
                </span>
              ))}

            </div>


            {/* Comment */}
            <textarea
              placeholder="Write your feedback..."
              value={comment}
              onChange={(e) =>
                setComment(e.target.value)
              }
            />


            <button
              className="feedback-btn"
              onClick={submitFeedback}
            >
              Submit Feedback
            </button>

          </>

        )}

      </div>


      {/* Back Button */}
      <button
        className="dashboard-btn"
        onClick={() =>
          window.location.href = "/dashboard"
        }
      >
        ← Back to Dashboard
      </button>


      {/* Scroll Top */}
      {showTop && (
        <button
          className="top-btn"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          ⬆
        </button>
      )}

    </div>
  );
}

export default Result;