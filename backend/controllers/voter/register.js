import { pool } from "../../db.js";
import bcrypt from "bcrypt";

export async function register(req, res) {
  try {
    const { name, mobile, password, email } = req.body;

    if (!mobile || !password || !email || !name) {
      return res.status(400).json({
        success: false,
        message: "Name, Email, Mobile, Password are required",
      });
    }

    // Check if mobile exists
    const [mobileExists] = await pool.query(
      "SELECT id FROM register WHERE mobile = ?",
      [mobile]
    );

    if (mobileExists.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Mobile number already registered",
      });
    }

    // Check if email exists
    const [emailExists] = await pool.query(
      "SELECT id FROM register WHERE email = ?",
      [email]
    );

    if (emailExists.length > 0) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 11);

    // Insert new user
    const [result] = await pool.query(
      "INSERT INTO register (fullname, mobile, email, password) VALUES (?, ?, ?, ?)",
      [name, mobile, email, hashed]
    );

    return res.json({ success: true, userId: result.insertId });
  } catch (err) {
    console.error("Registration error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
}
