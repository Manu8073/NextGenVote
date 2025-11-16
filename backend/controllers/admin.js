import { pool } from "../db.js";
import bcrypt from "bcrypt";

export async function adminLogin(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    const [rows] = await pool.query(
      "SELECT * FROM register WHERE email = ? AND role = 'admin' LIMIT 1",
      [email]
    );

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Admin not found" });
    }

    const admin = rows[0];
    const match = await bcrypt.compare(password, admin.password);

    if (!match) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    delete admin.password;
    return res
      .status(200)
      .json({ success: true, message: "Login successful", admin });
  } catch (err) {
    console.error("Admin login error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error occurred" });
  }
}
