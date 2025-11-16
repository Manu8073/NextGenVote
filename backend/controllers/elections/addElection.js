import { pool } from "../../db.js";

export async function addElection(req, res) {
  try {
    const { title, description, start_date, end_date } = req.body;
    if (!title || !start_date || !end_date) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    const start = new Date(start_date);
    const end = new Date(end_date);
    const now = new Date();

    if (end <= start) {
      return res
        .status(400)
        .json({ success: false, message: "End date must be after start date" });
    }

    let status = "Upcoming";
    if (start <= now && end >= now) status = "Active";
    else if (end < now) status = "Closed";

    const [result] = await pool.query(
      "INSERT INTO elections (title, description, start_date, end_date, status) VALUES (?, ?, ?, ?, ?)",
      [title, description, start, end, status]
    );

    const [rows] = await pool.query("SELECT * FROM elections WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json({
      success: true,
      message: "Election added successfully",
      election: rows[0],
    });
  } catch (err) {
    console.error("Error adding election:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
}
