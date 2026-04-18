import React, { useState } from "react";
import axios from "axios";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    try {

      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      alert("Registration Successful");
      window.location.href = "/";

    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="auth-bg">

      <div className="auth-box">

        <h3 className="text-center auth-title mb-2">
          Create Account ✨
        </h3>

        <p className="text-center text-muted mb-4">
          Start your journey with us
        </p>

        <form onSubmit={handleRegister}>

          {/* Name */}
          <div className="mb-3 input-group">

            <span className="input-group-text">
              <i className="bi bi-person"></i>
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Full Name"
              onChange={(e) => setName(e.target.value)}
              required
            />

          </div>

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
              placeholder="Create password"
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

          {/* Button */}
          <button className="auth-btn w-100 mb-3">
            Sign Up
          </button>

        </form>

        <p className="text-center small">
          Already have an account?{" "}
          <a href="/" className="auth-link">
            Login
          </a>
        </p>

      </div>

    </div>
  );
}

export default Register;