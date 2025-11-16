import { pool } from "../../db.js";
import bcrypt from "bcrypt";

export async function Login(req, res) {
  try {
    const { mobileOrEmail, password } = req.body;

    if (!mobileOrEmail || !password) {
      return res.status(400).json({
        success: false,
        message: "Mobile/Email and password are required",
      });
    }

    // Search by mobile OR email
    const [rows] = await pool.query(
      "SELECT * FROM register WHERE mobile = ? OR email = ?",
      [mobileOrEmail, mobileOrEmail]
    );

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    const user = rows[0];

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }

    delete user.password;

    return res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        fullname: user.fullname,
        mobile: user.mobile,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
}
