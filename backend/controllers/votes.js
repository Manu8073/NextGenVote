import { pool } from "../db.js";

export const addVote = async (req, res) => {
  try {
    const { voter_id, election_id, party_name } = req.body;

    if (!voter_id || !election_id || !party_name) {
      return res
        .status(400)
        .json({ success: false, message: "Missing fields" });
    }

    const [exists] = await pool.query(
      "SELECT * FROM votes WHERE voter_id = ? AND election_id = ?",
      [voter_id, election_id]
    );

    if (exists.length > 0) {
      return res.json({
        success: false,
        message: "You already voted in this election!",
      });
    }

    await pool.query(
      "INSERT INTO votes (voter_id, election_id, party_name) VALUES (?, ?, ?)",
      [voter_id, election_id, party_name]
    );

    res.json({ success: true, message: "Vote recorded" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
