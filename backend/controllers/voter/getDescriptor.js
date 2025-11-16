// backend/controllers/voter/getDescriptor.js
import { pool } from "../../db.js";

export const getDescriptor = async (req, res) => {
  try {
    console.log("🟢 [getDescriptor] Route hit!"); // ✅ test log to confirm route reached

    const { vid } = req.query;
    console.log("📩 Received voter ID:", vid); // ✅ check what comes from frontend

    if (!vid) {
      console.log("❌ No voter ID provided in query");
      return res.status(400).json({ message: "Missing voter ID" });
    }

    // 🧠 Run the SQL query
    const [rows] = await pool.execute(
      "SELECT face_data FROM voters WHERE vid = ?",
      [vid]
    );

    console.log("🧾 Query executed for VID:", vid);
    console.log("📊 Raw DB result:", rows); // ✅ log rows to inspect

    if (!rows.length) {
      console.log("⚠️ No voter found in DB for VID:", vid);
      return res.status(404).json({ message: "Voter not found" });
    }

    console.log("✅ Voter found — returning descriptor");
    res.json({ descriptor: JSON.parse(rows[0].face_data) });
  } catch (err) {
    console.error("💥 getDescriptor error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
