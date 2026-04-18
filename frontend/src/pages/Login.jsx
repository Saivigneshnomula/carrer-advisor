import React, { useState } from "react";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      window.location.href = "/dashboard";

    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-bg">

      <div className="auth-box">

        <h3 className="text-center auth-title mb-2">
          Welcome Back ✨
        </h3>

        <p className="text-center text-muted mb-4">
          Login to continue your journey
        </p>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="mb-3 input-group">

            <span className="input-group-text">
              <i className="bi bi-envelope"></i>
            </span>

            <input
              type="email"
              className="form-control"
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          {/* Password */}
          <div className="mb-3 input-group">

            <span className="input-group-text">
              <i className="bi bi-lock"></i>
            </span>

            <input
              type={show ? "text" : "password"}
              className="form-control"
              placeholder="Enter password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <span
              className="input-group-text"
              style={{ cursor: "pointer" }}
              onClick={() => setShow(!show)}
            >
              <i className={`bi ${show ? "bi-eye-slash" : "bi-eye"}`}></i>
            </span>

          </div>

          {/* Options */}
          <div className="d-flex justify-content-between mb-3 small">

            <div>
              <input type="checkbox" /> Remember me
            </div>

            <a href="#" className="auth-link">
              Forgot Password?
            </a>

          </div>

          {/* Button */}
          <button className="auth-btn w-100 mb-3">
            Sign In
          </button>

        </form>

        <p className="text-center small">
          Don’t have an account?{" "}
          <a href="/register" className="auth-link">
            Sign Up
          </a>
        </p>

      </div>

    </div>
  );
}

export default Login;