import { pool } from "../../db.js";

export const getAllVoters = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      "SELECT vid, name, dob, mobile_no, status FROM voters ORDER BY vid ASC"
    );
    res.json({ success: true, voters: rows });
  } catch (err) {
    console.error("getAllVoters error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
