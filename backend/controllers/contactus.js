// contactController.js
import nodemailer from "nodemailer";

export async function submitContact(req, res) {
  try {
    const { organization, name, phone, email, department, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields." });
    }

    // Ensure SMTP is configured
    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.CONTACT_TO
    ) {
      return res.status(500).json({
        success: false,
        message: "Email service not configured.",
      });
    }

    // Configure mail transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
      secure: process.env.SMTP_SECURE === "true", // true only for port 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailHtml = `
      <h3>New Contact Message</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Organization:</strong> ${organization || "-"}</p>
      <p><strong>Department:</strong> ${department || "-"}</p>
      <p><strong>Message:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
    `;

    await transporter.sendMail({
      from: `"Contact Form" <${
        process.env.SMTP_FROM || process.env.SMTP_USER
      }>`,
      to: process.env.CONTACT_TO,
      subject: `New Contact from ${name}`,
      html: mailHtml,
    });

    return res.json({
      success: true,
      message: "Message sent successfully.",
    });
  } catch (err) {
    console.error("Contact submit error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error, unable to send message.",
    });
  }
}
