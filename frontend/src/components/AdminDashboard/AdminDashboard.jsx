import React, { useState, useContext, useEffect, useRef } from "react";
import "./AdminDashboard.css";
import { FaPlusCircle, FaUsers, FaUserPlus } from "react-icons/fa";
import { AuthContext } from "../../context/context";
import * as faceapi from "face-api.js";
import * as tf from "@tensorflow/tfjs";
import axios from "axios";

function AdminDashboard() {
  const { addElection } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("add");

  // ================= ADD ELECTION =================
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [recentElections, setRecentElections] = useState([]);

  const handleAddElection = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!title.trim() || !startDate || !endDate) {
      setMessage("⚠️ Please fill all required fields (Title, Start, End).");
      return;
    }

    const formattedStart = new Date(startDate)
      .toISOString()
      .slice(0, 19)
      .replace("T", " ");
    const formattedEnd = new Date(endDate)
      .toISOString()
      .slice(0, 19)
      .replace("T", " ");

    const res = await addElection(
      title,
      description,
      formattedStart,
      formattedEnd
    );

    if (res.success) {
      setMessage("✅ Election added successfully!");
      setRecentElections((prev) => [
        ...prev,
        { title, start_date: formattedStart, end_date: formattedEnd },
      ]);
      setTitle("");
      setDescription("");
      setStartDate("");
      setEndDate("");
    } else {
      setMessage(res.message || "❌ Failed to add election.");
    }
  };

  // ================= VOTER LIST (Dynamic from DB) =================
  const [voters, setVoters] = useState([]);
  const [loadingVoters, setLoadingVoters] = useState(false);
  const [voterError, setVoterError] = useState("");

  useEffect(() => {
    const fetchVoters = async () => {
      try {
        setLoadingVoters(true);
        const res = await axios.get("http://localhost:4000/api/voter/all");
        if (res.data.success) {
          setVoters(res.data.voters || []);
        } else {
          setVoterError("Failed to fetch voters.");
        }
      } catch (err) {
        console.error("Error fetching voters:", err);
        setVoterError("Server error while loading voters.");
      } finally {
        setLoadingVoters(false);
      }
    };

    if (activeTab === "voters") {
      fetchVoters();
    }
  }, [activeTab]);

  // ================= ADD VOTER =================
  const [vid, setVid] = useState("");
  const [voterName, setVoterName] = useState("");
  const [dob, setDob] = useState("");
  const [mobile, setMobile] = useState("");
  const [status, setStatus] = useState("active");
  const [faceDescriptor, setFaceDescriptor] = useState(null);
  const [faceMessage, setFaceMessage] = useState("");
  const videoRef = useRef(null);
  const streamRef = useRef(null); // ✅ for camera stop
  const MODEL_URL = "/models";

  useEffect(() => {
    (async () => {
      await tf.setBackend("cpu");
      await tf.ready();
      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);
      console.log("✅ Face API models loaded.");
    })();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setFaceMessage("Failed to access camera.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    if (activeTab !== "addvoter") {
      stopCamera();
    }
  }, [activeTab]);

  const captureFace = async () => {
    setFaceMessage("Detecting face...");
    const det = await faceapi
      .detectSingleFace(videoRef.current)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!det) {
      setFaceDescriptor(null);
      return setFaceMessage("❌ No face detected. Try again.");
    }

    setFaceDescriptor(Array.from(det.descriptor));
    setFaceMessage("✅ Face captured successfully!");
  };

  const saveVoter = async () => {
    if (!vid || !voterName || !dob || !mobile || !faceDescriptor)
      return setFaceMessage(
        "⚠️ Please fill all fields and capture face first!"
      );

    if (!/^\d{10}$/.test(mobile))
      return setFaceMessage("📱 Please enter a valid 10-digit mobile number!");

    try {
      const res = await axios.post("http://localhost:4000/api/voter/addVoter", {
        vid,
        name: voterName,
        dob,
        mobile_no: mobile,
        status,
        descriptor: faceDescriptor,
      });

      setFaceMessage(res.data.message || "✅ Voter added successfully!");
      setVoters((prev) => [
        ...prev,
        { vid, name: voterName, mobile_no: mobile, status },
      ]);

      stopCamera();

      setVid("");
      setVoterName("");
      setDob("");
      setMobile("");
      setFaceDescriptor(null);

      setTimeout(() => {
        setActiveTab("voters");
      }, 1000);
    } catch (err) {
      console.error("Save voter error:", err);
      setFaceMessage(err.response?.data?.message || "❌ Failed to add voter.");
    }
  };

  // ================= UI =================
  return (
    <div className="admin-dashboard">
      <h1 className="dashboard-title">Admin Dashboard</h1>

      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === "add" ? "active" : ""}`}
          onClick={() => setActiveTab("add")}
        >
          <FaPlusCircle /> Add Election
        </button>
        <button
          className={`tab-btn ${activeTab === "voters" ? "active" : ""}`}
          onClick={() => setActiveTab("voters")}
        >
          <FaUsers /> View Voter List
        </button>
        <button
          className={`tab-btn ${activeTab === "addvoter" ? "active" : ""}`}
          onClick={() => setActiveTab("addvoter")}
        >
          <FaUserPlus /> Add Voter
        </button>
      </div>

      <div className="dashboard-content">
        {/* ---------------- ADD ELECTION ---------------- */}
        {activeTab === "add" && (
          <div className="add-election-card">
            <h2>Add New Election</h2>
            <form className="add-election-form" onSubmit={handleAddElection}>
              <div className="form-group">
                <label>Election Title</label>
                <input
                  type="text"
                  placeholder="Enter election name"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>End Date</label>
                <input
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Enter short description"
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-submit">
                Add Election
              </button>
              {message && <p className="message">{message}</p>}
            </form>

            {/* ✅ Show recently added elections */}
            {recentElections.length > 0 && (
              <div className="recent-elections">
                <h3>Recently Added Elections</h3>
                <ul>
                  {recentElections.slice(-3).map((e, i) => (
                    <li key={i}>
                      <strong>{e.title}</strong> —{" "}
                      <span style={{ color: "#004aad" }}>
                        {e.start_date.split(" ")[0]}
                      </span>{" "}
                      to{" "}
                      <span style={{ color: "#004aad" }}>
                        {e.end_date.split(" ")[0]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* ---------------- VOTER LIST ---------------- */}
        {activeTab === "voters" && (
          <div className="voter-list-card">
            <h2>Registered Voters</h2>

            {loadingVoters ? (
              <p>Loading voters...</p>
            ) : voterError ? (
              <p style={{ color: "red" }}>{voterError}</p>
            ) : voters.length === 0 ? (
              <p>No voters found.</p>
            ) : (
              <table className="voter-table">
                <thead>
                  <tr>
                    <th>Voter ID</th>
                    <th>Name</th>
                    <th>Mobile No</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {voters.map((v, i) => (
                    <tr key={i}>
                      <td>{v.vid}</td>
                      <td>{v.name}</td>
                      <td>{v.mobile_no}</td>
                      <td>{v.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ---------------- ADD VOTER ---------------- */}
        {activeTab === "addvoter" && (
          <div className="add-voter-card">
            <h2>
              <FaUserPlus /> Add New Voter
            </h2>

            <div className="form-group">
              <label>Voter ID</label>
              <input
                type="text"
                value={vid}
                onChange={(e) => setVid(e.target.value)}
                placeholder="Enter voter ID"
              />
            </div>

            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={voterName}
                onChange={(e) => setVoterName(e.target.value)}
                placeholder="Enter voter name"
              />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter 10-digit mobile number"
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>

            <h3>Face Data</h3>
            <video
              ref={videoRef}
              autoPlay
              muted
              width="320"
              height="260"
              style={{ borderRadius: 10, border: "2px solid #004aad" }}
            />
            <div style={{ marginTop: 15 }}>
              <button onClick={startCamera}> Start Camera</button>{" "}
              <button onClick={captureFace}> Capture Face</button>{" "}
              <button onClick={saveVoter}> Save Voter</button>
            </div>

            {faceMessage && (
              <p
                style={{
                  marginTop: 10,
                  color: faceMessage.includes("✅") ? "green" : "red",
                  fontWeight: "500",
                }}
              >
                {faceMessage}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
