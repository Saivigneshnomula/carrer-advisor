import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function History() {

  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    fetch("http://localhost:5000/api/test/history", {
      headers: {
        "x-auth-token": token,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setHistory(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

  }, [navigate]);


  const clearHistory = async () => {

    const token = localStorage.getItem("token");

    if (!window.confirm("Clear all history?")) return;

    await fetch("http://localhost:5000/api/test/clear", {
      method: "DELETE",
      headers: {
        "x-auth-token": token,
      },
    });

    setHistory([]);
  };


  return (
    <div className="history-bg">

      <div className="history-container">

        <h1 className="history-title">📊 Previous Results</h1>


        <button
          className="clear-btn"
          onClick={clearHistory}
        >
          🗑 Clear History
        </button>


        {loading ? (
          <p className="loading-text">Loading...</p>
        ) : history.length === 0 ? (
          <div className="empty-box">
            <h3>No Results Found</h3>
            <p>Take the career test first</p>
          </div>
        ) : (

          <div className="history-list">

            {history.map((item, i) => (

              <div key={i} className="history-card">

                <h3>
                  Attempt #{history.length - i}
                </h3>

                <p className="date-text">
                  {new Date(item.createdAt)
                    .toLocaleString()}
                </p>


                {/* GOLD */}
                <div className="career-row gold">
                  <span>🥇 {item.gold?.title}</span>

                  <div>
                    <a
                      href={item.gold?.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="yt-btn"
                    >
                      ▶
                    </a>

                    <button className="road-btn">
                      Roadmap
                    </button>
                  </div>
                </div>


                {/* SILVER */}
                <div className="career-row silver">
                  <span>🥈 {item.silver?.title}</span>

                  <div>
                    <a
                      href={item.silver?.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="yt-btn"
                    >
                      ▶
                    </a>

                    <button className="road-btn">
                      Roadmap
                    </button>
                  </div>
                </div>


                {/* BRONZE */}
                <div className="career-row bronze">
                  <span>🥉 {item.bronze?.title}</span>

                  <div>
                    <a
                      href={item.bronze?.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="yt-btn"
                    >
                      ▶
                    </a>

                    <button className="road-btn">
                      Roadmap
                    </button>
                  </div>
                </div>

              </div>

            ))}

          </div>

        )}


        {/* BACK BUTTON AT BOTTOM */}
        <div className="back-container">

          <button
            className="back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ⬅ Back to Dashboard
          </button>

        </div>


      </div>

    </div>
  );
}

export default History;