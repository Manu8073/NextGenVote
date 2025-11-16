import { pool } from "../../db.js";
import { mailTransporter } from "../../mail.js";

export const sendOtp = async (req, res) => {
  try {
    const input = req.body.input.trim();

    const isEmail = input.includes("@");
    const column = isEmail ? "email" : "mobile";

    const searchValue = isEmail ? input : Number(input);

    // Fetch user details
    const [rows] = await pool.query(
      `SELECT id, email FROM register WHERE ${column} = ?`,
      [searchValue]
    );

    if (rows.length === 0) {
      return res.status(404).json({ msg: "User not found" });
    }

    const userId = rows[0].id;
    const userEmail = rows[0].email; // IMPORTANT

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = Date.now() + 5 * 60 * 1000;

    // Save OTP
    await pool.query(
      "UPDATE register SET otp = ?, otp_expiry = ? WHERE id = ?",
      [otp, expiry, userId]
    );

    // Always send OTP to email
    await mailTransporter.sendMail({
      from: process.env.SMTP_FROM,
      to: userEmail,
      subject: "Your Password Reset OTP",
      text: `Your OTP is ${otp}. It expires in 5 minutes.`,
    });

    res.json({
      msg: "OTP sent successfully to your registered email",
      userId,
    });
  } catch (err) {
    console.error("FORGOT PASSWORD ERROR:", err);
    res.status(500).json({ msg: "Server Error" });
  }
};
