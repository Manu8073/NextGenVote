import express from "express";
import { pool } from "../db.js";

const router = express.Router();

// GET election results
router.get("/api/results/:election_id", async (req, res) => {
  try {
    const election_id = Number(req.params.election_id);

    if (!election_id) {
      return res.status(400).json({
        success: false,
        message: "Invalid election ID",
      });
    }

    // Query votes grouped by party
    const [rows] = await pool.query(
      `SELECT 
          party_name AS name, 
          COUNT(*) AS votes 
       FROM votes 
       WHERE election_id = ?
       GROUP BY party_name
       ORDER BY votes DESC`,
      [election_id]
    );

    return res.json({
      success: true,
      results: rows, // can be empty []
    });
  } catch (err) {
    console.error("Error fetching results:", err);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

export default router;
