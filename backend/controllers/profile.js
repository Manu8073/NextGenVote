// controllers/updateVoter.js
import { pool } from "../db.js";
import bcrypt from "bcrypt";

export async function updateUser(req, res) {
  try {
    const { id, fullname, mobile } = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }

    let fields = [];
    let values = [];

    if (fullname) {
      fields.push("fullname = ?");
      values.push(fullname);
    }

    if (mobile) {
      if (!/^\d{10}$/.test(mobile)) {
        return res.status(400).json({
          success: false,
          message: "Mobile number must be 10 digits",
        });
      }
      fields.push("mobile = ?");
      values.push(mobile);
    }

    if (fields.length === 0) {
      return res.json({
        success: false,
        message: "No changes submitted",
      });
    }

    values.push(id);

    const sql = `UPDATE register SET ${fields.join(", ")} WHERE id = ?`;
    await pool.query(sql, values);

    return res.json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (err) {
    console.error("Update Voter Error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error while updating profile",
    });
  }
}
