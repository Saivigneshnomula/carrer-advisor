import React, { useEffect, useState } from "react";

function Dashboard() {

  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {

    const stored = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!stored || !token) {
      window.location.href = "/";
      return;
    }

    const parsed = JSON.parse(stored);
    setUser(parsed);

    // Load theme
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.body.className = savedTheme;

  }, []);

  /* Greeting */
  const hour = new Date().getHours();

  const greet =
    hour < 12 ? "Good Morning" :
    hour < 18 ? "Good Afternoon" :
    "Good Evening";

  /* Logout */
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  /* Theme Toggle */
  const toggleTheme = () => {

    const newTheme = theme === "light" ? "dark" : "light";

    setTheme(newTheme);
    document.body.className = newTheme;
    localStorage.setItem("theme", newTheme);
  };

  if (!user) return null;

  return (
    <div className="dash-bg">

      {/* NAVBAR */}
      <div className="dash-nav">

        {/* Logo */}
        <div className="dash-logo d-flex align-items-center gap-2">
          <i className="bi bi-person-circle fs-4"></i>
          CareerConsult
        </div>

        {/* Buttons */}
        <div>

          {/* Previous Results */}
          <a
            href="/history"
            className="btn btn-outline-light me-2"
          >
            📊 Previous Results
          </a>

          {/* Admin (Only Admin) */}
          {user.role === "admin" && (
            <a
              href="/admin"
              className="btn btn-outline-warning me-2"
            >
              🛠 Admin
            </a>
          )}

          {/* Theme */}
          <button
            onClick={toggleTheme}
            className="btn btn-outline-light me-2"
          >
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            className="btn btn-danger me-2"
          >
            Logout
          </button>

          {/* Profile */}
          <a
            href="/profile"
            className="btn btn-outline-light"
          >
            👤 Profile
          </a>

        </div>

      </div>

      {/* MAIN CONTENT */}
      <div className="dash-main">

        {/* CENTER CARD */}
        <div className="dash-card">

          <h2 className="fw-bold text-primary">
            CareerConsult
          </h2>

          <p className="text-muted mb-3">
            Your personal career guidance platform to discover
            your strengths and achieve success.
          </p>

          <h4 className="mt-4">
            {greet}, {user.name} 👋
          </h4>

          <p className="text-muted mb-4">
            Start your journey towards a brighter future today
          </p>

          {/* About Box */}
          <div className="info-box">

            <h6 className="fw-bold text-primary">
              About the Career Test
            </h6>

            <p className="mb-0">
              This assessment analyzes your interests,
              skills, and personality to recommend
              suitable career paths.
            </p>

          </div>

          {/* CTA */}
          <button
            className="dash-btn"
            onClick={() => window.location.href = "/test"}
          >
            Take Career Test
          </button>

        </div>

        {/* FEATURES */}
        <div className="feature-row">

          <div className="feature-card">
            🧠
            <h6 className="mt-2">Discover Your Strengths</h6>
            <p className="small text-muted">
              Understand your abilities and interests.
            </p>
          </div>

          <div className="feature-card">
            🎯
            <h6 className="mt-2">Set Clear Goals</h6>
            <p className="small text-muted">
              Plan your education and career path.
            </p>
          </div>

          <div className="feature-card">
            🏅
            <h6 className="mt-2">Track Your Progress</h6>
            <p className="small text-muted">
              Monitor your improvement over time.
            </p>
          </div>

        </div>

      </div>

      {/* FOOTER */}
      <div className="dash-footer">

        <div className="mb-1">
          © {new Date().getFullYear()} CareerConsult Inc.
          All Rights Reserved
        </div>

        <div className="social-icons">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-twitter-x"></i>
          <i className="bi bi-linkedin"></i>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;