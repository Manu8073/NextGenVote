// src/ViewVotersPage.jsx
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion, AnimatePresence } from "framer-motion";

function Votedvoters() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedVoter, setSelectedVoter] = useState(null);
  const [reportReason, setReportReason] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  // NEW STATE FOR VOTED LIST POPUP
  const [showVotedModal, setShowVotedModal] = useState(false);

  const voters = [
    { id: 1, name: "Jeevan Naik", voterId: "VTR1001", status: "Voted" },
    { id: 2, name: "Aditi Sharma", voterId: "VTR1002", status: "Voted" },
    { id: 3, name: "Rahul Verma", voterId: "VTR1003", status: "Voted" },
    { id: 4, name: "Meena K", voterId: "VTR1004", status: "Voted" },
    { id: 5, name: "Arjun R", voterId: "VTR1005", status: "Voted" },
  ];

  // STATIC DATA for voters who actually voted
  const votedVoters = [
    { id: 101, name: "Suresh Kumar", voterId: "ELEC2001" },
    { id: 102, name: "Priya R", voterId: "ELEC2002" },
    { id: 103, name: "Manoj S", voterId: "ELEC2003" },
  ];

  const filteredVoters = voters.filter(
    (voter) =>
      voter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      voter.voterId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleReport = (voter) => {
    setSelectedVoter(voter);
    setShowReportModal(true);
  };

  const submitReport = () => {
    if (!reportReason) return;
    setShowReportModal(false);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #eef2ff 0%, #ffffff 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <motion.h1
        className="fw-bold mb-2 text-primary"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        🗳️ Verified Voters Registry
      </motion.h1>

      <motion.p className="text-secondary mb-4">
        Explore verified citizens who have exercised their digital voting
        rights.
      </motion.p>

      {/* Search Box */}
      <div className="mb-4" style={{ width: "100%", maxWidth: "600px" }}>
        <input
          type="text"
          className="form-control form-control-lg shadow-sm"
          placeholder="🔍 Search voter by name or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            borderRadius: "14px",
            border: "1px solid #a4b9ff",
            fontSize: "1rem",
          }}
        />
      </div>

      {/* NEW BUTTON - SHOW VOTED VOTERS */}

      {/* Alert */}
      {showAlert && (
        <motion.div className="alert alert-success text-center shadow-sm">
          ✅ Report received! Our verification team will review this entry.
        </motion.div>
      )}

      {/* Table */}
      <div
        className="shadow-lg rounded-4 p-4"
        style={{
          backgroundColor: "white",
          width: "100%",
          maxWidth: "1100px",
        }}
      >
        <table className="table table-hover align-middle">
          <thead style={{ backgroundColor: "#0033a0", color: "white" }}>
            <tr>
              <th>Sl. No</th>
              <th>Voter Name</th>
              <th>Voter ID</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredVoters.map((voter, index) => (
              <motion.tr
                key={voter.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <td>{index + 1}</td>
                <td className="fw-semibold">{voter.name}</td>
                <td>{voter.voterId}</td>
                <td>
                  <span className="badge bg-success px-3 py-2 shadow-sm">
                    {voter.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* NEW MODAL - VOTERS WHO VOTED */}
      <AnimatePresence>
        {showVotedModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0,0,0,0.75)",
              zIndex: 999,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <motion.div
              className="bg-white rounded-4 p-4 shadow-lg"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              style={{ width: "90%", maxWidth: "600px" }}
            >
              <h4 className="fw-bold text-primary mb-3 text-center">
                🗳️ Voters Who Actually Voted
              </h4>

              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Sl. No</th>
                    <th>Name</th>
                    <th>Voter ID</th>
                  </tr>
                </thead>
                <tbody>
                  {votedVoters.map((v, i) => (
                    <tr key={v.id}>
                      <td>{i + 1}</td>
                      <td>{v.name}</td>
                      <td>{v.voterId}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="text-end">
                <button
                  className="btn btn-secondary mt-3"
                  onClick={() => setShowVotedModal(false)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Styles */}
      <style>
        {`
          .modern-report-btn {
            background: linear-gradient(135deg, #ff4d4d, #ff0000);
            color: white;
            border: none;
            border-radius: 10px;
            padding: 6px 14px;
            font-weight: 600;
            transition: 0.25s;
          }
        `}
      </style>
    </div>
  );
}

export default Votedvoters;
