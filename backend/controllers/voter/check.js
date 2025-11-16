import { pool } from "../../db.js";

export async function check(req, res) {
  const { vid, dob, election_id } = req.body;

  // Check if voter exists
  const [rows] = await pool.query(
    "SELECT * FROM voters WHERE vid = ? AND dob = ? AND status='active'",
    [vid, dob]
  );

  if (!rows.length) {
    return res.json({ success: false, message: "Invalid voter details" });
  }

  // Prevent double voting
  const [voted] = await pool.query(
    "SELECT * FROM votes WHERE voter_id = ? AND election_id = ?",
    [vid, election_id]
  );

  if (voted.length > 0) {
    return res.json({
      success: false,
      message: "❌ You already voted in this election!",
    });
  }

  res.json({ success: true, voter: rows[0] });
}
