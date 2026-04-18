import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

function Admin() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [results, setResults] = useState([]);
  const [feedback, setFeedback] = useState([]);

  const [tab, setTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    Promise.all([

      fetch("http://localhost:5000/api/admin/users", {
        headers: { "x-auth-token": token },
      }),

      fetch("http://localhost:5000/api/admin/results", {
        headers: { "x-auth-token": token },
      }),

      fetch("http://localhost:5000/api/admin/feedback", {
        headers: { "x-auth-token": token },
      }),

    ])
      .then(res => Promise.all(res.map(r => r.json())))
      .then(data => {

        setUsers(data[0]);
        setResults(data[1]);
        setFeedback(data[2]);

        setLoading(false);
      });

  }, [navigate]);


  const deleteUser = async (id, role) => {

    if (role === "admin") return;

    if (!window.confirm("Delete user?")) return;

    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/admin/user/${id}`, {
      method: "DELETE",
      headers: { "x-auth-token": token },
    });

    setUsers(users.filter(u => u._id !== id));
  };


  // Stats
  const totalUsers = users.length;
  const totalTests = results.length;
  const totalFeedback = feedback.length;

  const avgRating =
    feedback.length === 0
      ? 0
      : (
          feedback.reduce((a, b) => a + b.rating, 0) /
          feedback.length
        ).toFixed(1);


  if (loading) return <Loader />;


  return (
    <div className="admin-bg">

      <div className="admin-card">


        <h2 className="admin-title">
          🛠 Admin Panel
        </h2>


        {/* Tabs */}
        <div className="admin-tabs">

          <button
            className={tab === "dashboard" ? "active" : ""}
            onClick={() => setTab("dashboard")}
          >
            📈 Dashboard
          </button>

          <button
            className={tab === "users" ? "active" : ""}
            onClick={() => setTab("users")}
          >
            👥 Users
          </button>

          <button
            className={tab === "results" ? "active" : ""}
            onClick={() => setTab("results")}
          >
            📊 Results
          </button>

          <button
            className={tab === "feedback" ? "active" : ""}
            onClick={() => setTab("feedback")}
          >
            ⭐ Feedback
          </button>

        </div>


        {/* DASHBOARD */}
        {tab === "dashboard" && (

          <div className="stats-grid">

            <div className="stat-card">
              <h3>{totalUsers}</h3>
              <p>Total Users</p>
            </div>

            <div className="stat-card">
              <h3>{totalTests}</h3>
              <p>Total Tests</p>
            </div>

            <div className="stat-card">
              <h3>{totalFeedback}</h3>
              <p>Feedback</p>
            </div>

            <div className="stat-card">
              <h3>{avgRating} ⭐</h3>
              <p>Avg Rating</p>
            </div>

          </div>
        )}


        {/* USERS */}
        {tab === "users" && (

          <div className="admin-table-wrapper">

            {users.map(u => (

              <div key={u._id} className="admin-row">

                <div>
                  <strong>{u.name}</strong>
                  <p>{u.email}</p>
                  <span className="role-tag">{u.role}</span>
                </div>

                <button
                  className="delete-btn"
                  disabled={u.role === "admin"}
                  onClick={() =>
                    deleteUser(u._id, u.role)
                  }
                >
                  Delete
                </button>

              </div>

            ))}

          </div>
        )}


        {/* RESULTS */}
        {tab === "results" && (

          <div className="admin-table-wrapper">

            {results.map(r => (

              <div key={r._id} className="admin-row">

                <div>
                  <strong>{r.user?.name}</strong>
                  <p>{r.gold?.title}</p>

                  <span className="date-tag">
                    {new Date(r.createdAt)
                      .toLocaleDateString()}
                  </span>
                </div>

              </div>

            ))}

          </div>
        )}


        {/* FEEDBACK */}
        {tab === "feedback" && (

          <div className="admin-table-wrapper">

            {feedback.map(f => (

              <div key={f._id} className="admin-row">

                <div>
                  <strong>{f.user?.name}</strong>
                  <p>⭐ {f.rating}</p>

                  <p className="feedback-text">
                    {f.comment}
                  </p>
                </div>

              </div>

            ))}

          </div>
        )}


        {/* BACK */}
        <div className="admin-back">

          <button
            onClick={() => navigate("/dashboard")}
          >
            ⬅ Back to Dashboard
          </button>

        </div>


      </div>

    </div>
  );
}

export default Admin;