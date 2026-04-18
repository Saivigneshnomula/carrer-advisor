import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

function Profile() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      navigate("/");
      return;
    }

    setName(user.name);
    setLoading(false);

  }, [navigate]);


  const updateProfile = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    setLoading(true);

    try {

      const res = await fetch("http://localhost:5000/api/auth/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify({
          name,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Update Failed");
      } else {

        // Update localStorage
        const user = JSON.parse(localStorage.getItem("user"));
        user.name = data.name;

        localStorage.setItem("user", JSON.stringify(user));

        alert("Profile Updated Successfully");
        setPassword("");
      }

    } catch (err) {

      alert("Server error");

    }

    setLoading(false);
  };


  if (loading) return <Loader />;


  return (
    <div className="profile-bg">

      <div className="profile-card">

        <h2 className="profile-title">
          👤 My Profile
        </h2>

        <p className="profile-sub">
          Update your personal information
        </p>


        <form onSubmit={updateProfile}>


          {/* Name */}
          <div className="profile-group">

            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

          </div>


          {/* Password */}
          <div className="profile-group">

            <label>New Password (optional)</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Leave blank to keep same"
            />

          </div>


          <button className="profile-btn">
            Update Profile
          </button>

        </form>


        <button
          className="profile-back"
          onClick={() => navigate("/dashboard")}
        >
          ⬅ Back to Dashboard
        </button>

      </div>

    </div>
  );
}

export default Profile;