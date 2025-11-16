import { pool } from "../../db.js";

export const verifyOtp = async (req, res) => {
  try {
    const { userId, otp } = req.body;

    const [rows] = await pool.query(
      "SELECT otp, otp_expiry FROM register WHERE id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ msg: "User not found" });
    }

    const dbOtp = rows[0].otp;
    const expiry = rows[0].otp_expiry;

    if (Date.now() > expiry) {
      return res.status(400).json({ msg: "OTP expired" });
    }

    if (otp !== dbOtp) {
      return res.status(400).json({ msg: "Invalid OTP" });
    }

    res.json({ msg: "OTP verified" });
  } catch (err) {
    res.status(500).json({ msg: "Server Error", err });
  }
};
