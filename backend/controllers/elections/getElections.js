import { pool } from "../../db.js";

export async function getElections(req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM elections ORDER BY start_date DESC"
    );

    const now = new Date();
    const updated = rows.map((e) => {
      let status = e.status;
      const start = new Date(e.start_date);
      const end = new Date(e.end_date);
      if (start <= now && end >= now) status = "Active";
      else if (end < now) status = "Closed";
      else status = "Upcoming";
      return { ...e, status };
    });

    res.json({ success: true, elections: updated });
  } catch (err) {
    console.error("Error fetching elections:", err);
    res
      .status(500)
      .json({ success: false, message: "Error fetching elections" });
  }
}
