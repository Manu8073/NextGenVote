import React, { useState, useEffect } from "react";
import "./VotingBooth.css";
import { partyData } from "./partyData";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function VotingBooth() {
  const [selectedParty, setSelectedParty] = useState(null);
  const [voted, setVoted] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [vid, setVid] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const election_id = location.state?.election_id;

  // ✅ Get voter ID from VerifyVoter (stored in localStorage)
  useEffect(() => {
    const storedVid = localStorage.getItem("vid");
    if (storedVid) {
      setVid(storedVid);
    } else {
      setMessage("⚠️ Please verify voter first. Redirecting...");
      setTimeout(() => navigate("/voting/verification"), 1500);
    }
  }, [navigate]);

  const handleVoteClick = (party) => {
    setSelectedParty(party);
    setShowPopup(true);
  };

  const confirmVote = async () => {
    if (!vid) {
      setMessage("⚠️ No voter ID found. Please verify again.");
      return;
    }

    try {
      if (!election_id) {
        setMessage("❌ Election ID missing. Please start again.");
        return;
      }

      const payload = {
        voter_id: vid,
        election_id: election_id, // ⭐ dynamic election ID
        party_name: selectedParty.name,
      };

      const res = await axios.post(
        "http://localhost:4000/api/vote/add",
        payload
      );

      if (res.data.success) {
        setMessage("✅ Your vote has been recorded successfully!");
        setVoted(true);
        setShowPopup(false);

        // ✅ Redirect to elections list after success
        setTimeout(() => navigate("/dashboard"), 2000);
      } else {
        setMessage(res.data.message || "❌ Failed to record your vote.");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Server error while submitting your vote.");
    }
  };

  const cancelVote = () => {
    setSelectedParty(null);
    setShowPopup(false);
  };

  return (
    <div className="booth-container">
      <h1 className="booth-title">E-Voting Booth</h1>
      <p className="booth-subtitle">
        Please review the parties and cast your vote responsibly.
      </p>

      <table className="booth-table">
        <thead>
          <tr>
            <th>Sl. No.</th>
            <th>Symbol</th>
            <th>Party Name</th>
            <th>Manifesto Highlights</th>
            <th>Vote</th>
          </tr>
        </thead>
        <tbody>
          {partyData.map((party, index) => (
            <tr
              key={party.id}
              className={
                voted && selectedParty?.name === party.name
                  ? "selected-row"
                  : ""
              }
            >
              <td className="serial-no">{index + 1}</td>
              <td>
                <img
                  src={party.logo}
                  alt={party.name}
                  className="party-symbol"
                />
              </td>
              <td className="party-name">{party.name}</td>
              <td className="party-info">
                <strong>Promises:</strong> {party.promises}
                <br />
                <strong>Achievements:</strong> {party.achievements}
              </td>
              <td>
                <button
                  onClick={() => handleVoteClick(party)}
                  className="vote-btn"
                  disabled={voted}
                >
                  {voted && selectedParty?.name === party.name
                    ? "Voted ✔️"
                    : "Vote"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showPopup && selectedParty && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h3>Confirm Your Vote</h3>
            <img
              src={selectedParty.logo}
              alt={selectedParty.name}
              className="popup-symbol"
            />
            <h4>{selectedParty.name}</h4>
            <p>
              <em>{selectedParty.slogan}</em>
            </p>
            <p>
              <strong>Leader:</strong> {selectedParty.leader}
            </p>
            <p>
              <strong>Founded:</strong> {selectedParty.foundedYear}
            </p>
            <p>
              <strong>Promises:</strong> {selectedParty.promises}
              <br />
              <strong>Achievements:</strong> {selectedParty.achievements}
            </p>

            <div className="popup-actions">
              <button className="confirm-btn" onClick={confirmVote}>
                Confirm ✅
              </button>
              <button className="cancel-btn" onClick={cancelVote}>
                Cancel ❌
              </button>
            </div>
          </div>
        </div>
      )}

      {message && (
        <div
          className="voted-message"
          style={{
            color: message.includes("✅") ? "green" : "red",
            marginTop: "20px",
            fontWeight: "bold",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}
