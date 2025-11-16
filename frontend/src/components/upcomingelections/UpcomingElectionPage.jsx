import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { AuthContext } from "../../context/context";

const UpcomingElectionPage = () => {
  const { title } = useParams();
  const navigate = useNavigate();
  const { getElections } = useContext(AuthContext);

  const [election, setElection] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchElection = async () => {
      try {
        const res = await getElections();
        if (res.success && res.elections.length > 0) {
          const found = res.elections.find(
            (el) =>
              el.title.toLowerCase() === decodeURIComponent(title).toLowerCase()
          );
          setElection(found || null);
        }
      } catch (err) {
        console.error("Error loading election:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchElection();
  }, [title, getElections]);

  if (loading)
    return (
      <div className="text-center py-5">
        <h5>Loading election details...</h5>
      </div>
    );

  if (!election)
    return (
      <div className="text-center py-5">
        <h5>No election found for "{decodeURIComponent(title)}"</h5>
        <button
          className="btn btn-outline-secondary mt-3 rounded-pill"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>
    );

  const defaultParties = [
    {
      symbol: "📍",
      name: "Progressive Alliance",
      leader: "A. Verma",
      agenda: "Youth and education reforms",
    },
    {
      symbol: "👨‍💼",
      name: "People’s Reform Party",
      leader: "R. Singh",
      agenda: "Healthcare and digital transparency",
    },
    {
      symbol: "🌱",
      name: "Green Earth Movement",
      leader: "L. Patel",
      agenda: "Environmental protection and sustainability",
    },
  ];

  return (
    <motion.div
      className="container py-5"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6 }}
    >
      <button
        className="btn btn-outline-secondary mb-4 rounded-pill"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div
        className="card border-0 shadow-lg rounded-4 mb-5 p-4 text-center"
        style={{
          background: "linear-gradient(145deg, #ffffff, #f4f9ff)",
          border: "1px solid rgba(0,0,0,0.05)",
        }}
      >
        <h2 className="fw-bold text-primary mb-3">{election.title}</h2>
        <p className="text-secondary">{election.description}</p>
      </div>

      <div className="row g-4">
        <div className="col-md-6">
          <motion.div
            className="card shadow-sm rounded-4 border-0 p-4"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 180 }}
          >
            <h5 className="fw-bold text-secondary mb-3">📅 Election Details</h5>
            <ul className="list-unstyled text-muted">
              <li>
                <strong>Start Date:</strong>{" "}
                {new Date(election.start_date).toLocaleString("en-IN")}
              </li>
              <li>
                <strong>End Date:</strong>{" "}
                {new Date(election.end_date).toLocaleString("en-IN")}
              </li>
              <li>
                <strong>Status:</strong> {election.status}
              </li>
              <li>
                <strong>Voting Mode:</strong> Online via secure portal
              </li>
              <li>
                <strong>Result Announcement:</strong> Next day after voting
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="col-md-6">
          <motion.div
            className="card shadow-sm rounded-4 border-0 p-4"
            whileHover={{ scale: 1.02 }}
          >
            <h5 className="fw-bold text-secondary mb-3">✅ Eligibility</h5>
            <ul className="list-unstyled text-muted">
              <li>Registered citizens above 18 years of age.</li>
              <li>Voters must verify their identity using official ID.</li>
            </ul>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="card shadow-sm rounded-4 border-0 p-4 mt-4"
        whileHover={{ scale: 1.01 }}
      >
        <h5 className="fw-bold text-secondary mb-3">
          🏛️ Participating Parties
        </h5>
        <table className="table table-bordered align-middle text-center">
          <thead className="table-primary">
            <tr>
              <th>Symbol</th>
              <th>Party Name</th>
              <th>Leader</th>
              <th>Core Agenda</th>
            </tr>
          </thead>
          <tbody>
            {defaultParties.map((party, index) => (
              <tr key={index}>
                <td style={{ fontSize: "1.5rem" }}>{party.symbol}</td>
                <td>{party.name}</td>
                <td>{party.leader}</td>
                <td>{party.agenda}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
};

export default UpcomingElectionPage;
