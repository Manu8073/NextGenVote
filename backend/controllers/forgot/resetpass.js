import bcrypt from "bcryptjs";
import { pool } from "../../db.js";

export const resetPassword = async (req, res) => {
  try {
    const { userId, password } = req.body;

    console.log("RESET BODY:", req.body);

    if (!userId || !password) {
      return res.status(400).json({ msg: "Missing fields" });
    }

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      "UPDATE register SET password = ?, otp = NULL, otp_expiry = NULL WHERE id = ?",
      [hash, userId]
    );

    res.json({ msg: "Password reset successful" });
  } catch (err) {
    console.error("RESET PASSWORD ERROR:", err);
    res.status(500).json({ msg: "Server Error", err });
  }
};
