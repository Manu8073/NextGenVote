import { pool } from "../db.js";

export const addVoter = async (req, res) => {
  try {
    const { vid, name, dob, mobile_no, status, descriptor } = req.body;

    // Validate input
    if (
      !vid ||
      !name ||
      !dob ||
      !mobile_no ||
      !status ||
      !Array.isArray(descriptor)
    ) {
      return res
        .status(400)
        .json({ message: "All fields and face data are required." });
    }

    // Convert descriptor array to JSON
    const faceJson = JSON.stringify(descriptor);

    // Insert or update the voter record
    await pool.execute(
      `INSERT INTO voters (vid, name, dob, mobile_no, status, face_data)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE 
         name = VALUES(name),
         dob = VALUES(dob),
         mobile_no = VALUES(mobile_no),
         status = VALUES(status),
         face_data = VALUES(face_data)`,
      [vid, name, dob, mobile_no, status, faceJson]
    );

    res.json({ message: "✅ Voter added/updated successfully!" });
  } catch (error) {
    console.error("❌ addVoter error:", error);
    res.status(500).json({ message: "Server error while adding voter." });
  }
};
