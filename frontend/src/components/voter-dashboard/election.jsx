import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/context";
import { useNavigate } from "react-router-dom";
import "./election.css";

function ElectionList() {
  const { getElections, user } = useContext(AuthContext);
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🚀 FIX: Protect election page after logout
  useEffect(() => {
    if (!user) {
      navigate("/user/login");
    }
  }, [user, navigate]);

  // 🟦 Fetch elections + enable countdown
  useEffect(() => {
    const fetchElections = async () => {
      const res = await getElections();
      if (res.success) {
        const updated = res.elections.map((el) => ({
          ...el,
          countdown: getCountdown(el),
        }));
        setElections(updated);
      } else {
        console.error(res.message);
      }
      setLoading(false);
    };

    fetchElections();

    const interval = setInterval(() => {
      setElections((prev) =>
        prev.map((el) => ({
          ...el,
          countdown: getCountdown(el),
        }))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [getElections]);

  // 🕒 Countdown logic
  const getCountdown = (el) => {
    const now = new Date().getTime();
    const start = new Date(el.start_date).getTime();
    const end = new Date(el.end_date).getTime();

    let diff;
    let label;

    if (now < start) {
      diff = start - now;
      label = "Starts in";
    } else if (now >= start && now <= end) {
      diff = end - now;
      label = "Ends in";
    } else {
      return { label: "Election Closed", t: null };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
      label,
      t: `${days}d ${hours}h ${minutes}m ${seconds}s`,
    };
  };

  // 🟧 Loading state
  if (loading) return <p className="loading">Loading elections...</p>;

  // 🟧 Empty state
  if (elections.length === 0)
    return (
      <div className="no-elections">
        <h3>No elections available</h3>
        <p>Please check back later.</p>
      </div>
    );

  // 🟦 Navigation to pages
  const handleNavigate = (el) => {
    if (el.status === "Active") {
      navigate("/voting/verification", { state: { election_id: el.id } });
    } else if (el.status === "Closed") {
      navigate(`/election-result/${el.title}`, {
        state: { election_id: el.id },
      });
    } else {
      navigate(`/election-details/${encodeURIComponent(el.title)}`);
    }
  };

  return (
    <div className="election-page">
      <h2> Active & Upcoming Elections</h2>

      <div className="election-grid">
        {elections.map((el, index) => (
          <div
            key={index}
            className={`election-card ${el.status.toLowerCase()}`}
          >
            <h3>{el.title}</h3>

            <p className="status">Status: {el.status}</p>

            {/* 🕒 Countdown */}
            <p className="countdown">
              {el.countdown.label}:{" "}
              <span>{el.countdown.t ? el.countdown.t : "Closed"}</span>
            </p>

            <p className="desc">
              {el.description || "No description provided."}
            </p>

            <div className="dates">
              <p>
                <strong>Start:</strong>{" "}
                {new Date(el.start_date).toLocaleString("en-IN")}
              </p>
              <p>
                <strong>End:</strong>{" "}
                {new Date(el.end_date).toLocaleString("en-IN")}
              </p>
            </div>

            <button
              onClick={() => handleNavigate(el)}
              className={el.status.toLowerCase()}
            >
              {el.status === "Active" ? "Vote Now" : "View Details"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ElectionList;
