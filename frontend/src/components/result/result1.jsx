import React, { useEffect, useState } from "react";
import "./Result.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

// 🗳️ Dummy poll data
const pollResults = [
  { name: "Progressive Alliance", votes: 320 },
  { name: "People’s Reform Party", votes: 450 },
  { name: "National Unity Front", votes: 150 },
  { name: "Democratic Vision Party", votes: 290 },
  { name: "Green Earth Movement", votes: 220 },
  { name: "Labour Welfare Congress", votes: 180 },
  { name: "Farmers’ Justice League", votes: 350 },
  { name: "Tech Nation Party", votes: 410 },
  { name: "Social Harmony Front", votes: 280 },
  { name: "National People’s Choice", votes: 500 },
];

const COLORS = [
  "#003399",
  "#0073e6",
  "#009933",
  "#ff6600",
  "#cc0000",
  "#9933ff",
  "#ffcc00",
  "#00b3b3",
  "#ff3399",
  "#6666ff",
];

export default function VotingResult() {
  const navigate = useNavigate();

  const totalVotes = pollResults.reduce((acc, p) => acc + p.votes, 0);
  const sortedParties = [...pollResults].sort((a, b) => b.votes - a.votes);
  const [showCharts, setShowCharts] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowCharts(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="result-container">
        <h1 className="result-title">Election Results 2025</h1>
        <p className="result-subtitle">Official Vote Reveal</p>

        {/* 👉 Added Button Here */}

        {/* 🏆 Winner Reveal Animation */}
        <AnimatePresence>
          <motion.div
            className="winner-card"
            initial={{ opacity: 0, scale: 0.5, y: -100 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              boxShadow: "0 0 30px rgba(0, 51, 153, 0.3)",
            }}
            transition={{
              duration: 0.8,
              type: "spring",
              stiffness: 100,
              damping: 10,
            }}
          >
            <motion.div
              className="trophy-container"
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
            >
              <div className="trophy">🏆</div>
            </motion.div>

            <div className="winner-details">
              <motion.h2
                className="winner-name"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                {sortedParties[0].name}
              </motion.h2>
              <motion.p
                className="winner-votes"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                {sortedParties[0].votes.toLocaleString()} votes
              </motion.p>
              <motion.p
                className="winner-share"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3, duration: 0.6 }}
              >
                {((sortedParties[0].votes / totalVotes) * 100).toFixed(1)} %
                vote share
              </motion.p>
              <motion.p
                className="winner-tagline"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6, duration: 0.5 }}
              >
                The People’s Choice!
              </motion.p>
              <button
                className="view-voters-btn"
                onClick={() => {
                  console.log("clicked"); // test
                  navigate("/voted-voters");
                }}
              >
                View Voted Voters
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ✨ Reveal Charts after Winner */}
        {showCharts && (
          <motion.div
            className="fade-in"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* 🥧 Pie Chart */}
            <div className="chart-section">
              <h3>Vote Share Distribution</h3>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={pollResults}
                    dataKey="votes"
                    nameKey="name"
                    outerRadius={130}
                    label
                  >
                    {pollResults.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* 📊 Bar Chart */}
            <div className="chart-section">
              <h3>Party Vote Comparison</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart
                  data={pollResults}
                  margin={{ top: 20, right: 30, left: 20, bottom: 25 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    interval={0}
                    angle={-20}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis />
                  <Tooltip cursor={{ fill: "transparent" }} />
                  <Bar
                    dataKey="votes"
                    animationDuration={1800}
                    radius={[6, 6, 0, 0]}
                  >
                    {pollResults.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* 📋 Detailed Table */}
            <h3>Detailed Results</h3>
            <table className="result-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Party</th>
                  <th>Votes</th>
                  <th>Share</th>
                </tr>
              </thead>
              <tbody>
                {sortedParties.map((p, i) => (
                  <tr key={p.name}>
                    <td>{i + 1}</td>
                    <td>{p.name}</td>
                    <td>{p.votes}</td>
                    <td>{((p.votes / totalVotes) * 100).toFixed(1)} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>
    </>
  );
}
