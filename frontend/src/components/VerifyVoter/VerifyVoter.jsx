import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./VerifyVoter.css";

function VerifyVoter() {
  const [vid, setVid] = useState("");
  const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  // ⭐ election_id coming from ElectionList.jsx
  const election_id = location.state?.election_id;

  const handleCheckVoter = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!election_id) {
      setMessage("Election not selected!");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/api/voter/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },

        // ⭐ Send election_id in the request
        body: JSON.stringify({ vid, dob, election_id }),
      });

      const data = await res.json();

      if (!data.success) {
        setMessage(data.message);
      } else {
        localStorage.setItem("vid", vid);
        navigate("/CameraAuth", { state: { vid, election_id } });
      }
    } catch (err) {
      console.error(err);
      setMessage("Server error.");
    }

    setLoading(false);
  };

  return (
    <div className="verify-container">
      <div className="verify-box">
        <h2>Voter Verification</h2>

        <form onSubmit={handleCheckVoter}>
          <label>Voter ID</label>
          <input
            type="text"
            value={vid}
            onChange={(e) => setVid(e.target.value)}
            required
          />

          <label>Date of Birth</label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Checking..." : "Verify Voter"}
          </button>
        </form>

        {message && <p className="msg">{message}</p>}
      </div>
    </div>
  );
}

export default VerifyVoter;
