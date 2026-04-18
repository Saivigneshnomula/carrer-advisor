import React, { useState } from "react";

function Feedback() {

  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  const submitFeedback = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    await fetch("http://localhost:5000/api/feedback/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": token,
      },
      body: JSON.stringify({ rating, message }),
    });

    alert("Feedback Submitted");
    setMessage("");
  };

  return (
    <div className="container text-white mt-5">

      <h3 className="mb-4">Give Feedback</h3>

      <form onSubmit={submitFeedback}>

        <div className="mb-3">
          <label>Rating (1–5)</label>
          <select
            className="form-control"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option>5</option>
            <option>4</option>
            <option>3</option>
            <option>2</option>
            <option>1</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Message</label>
          <textarea
            className="form-control"
            rows="3"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary">
          Submit
        </button>

      </form>

    </div>
  );
}

export default Feedback;