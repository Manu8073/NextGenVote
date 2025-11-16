// Contact.jsx
import React, { useState } from "react";
import axios from "axios";
import "./contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    organization: "",
    name: "",
    phone: "",
    email: "",
    department: "Sales",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success'|'error', text: '' }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const validate = () => {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim() ||
      !form.phone.trim()
    ) {
      setToast({
        type: "error",
        text: "Please fill required fields (Name, Email, Phone, Message).",
      });
      return false;
    }
    // basic email regex
    const re = /\S+@\S+\.\S+/;
    if (!re.test(form.email)) {
      setToast({ type: "error", text: "Enter a valid email address." });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setToast(null);
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:4000/api/contacts", form);
      if (res.data?.success) {
        setToast({
          type: "success",
          text: res.data.message || "Message sent. We'll contact you soon.",
        });
        setForm({
          organization: "",
          name: "",
          phone: "",
          email: "",
          department: "Sales",
          message: "",
        });
      } else {
        setToast({
          type: "error",
          text: res.data.message || "Failed to send message.",
        });
      }
    } catch (err) {
      console.error("Contact submit error:", err);
      setToast({
        type: "error",
        text: err?.response?.data?.message || "Server error. Try again later.",
      });
    } finally {
      setLoading(false);
      setTimeout(() => setToast(null), 5000);
    }
  };

  return (
    <section className="contacthero">
      <div className="col-r">
        <div className="form--container">
          <h2 className="h2">Let's chat!</h2>

          {toast && (
            <div
              className={`contact-toast ${
                toast.type === "success" ? "ok" : "err"
              }`}
            >
              {toast.text}
            </div>
          )}

          <form className="form--inner" onSubmit={handleSubmit}>
            <label className="gfield_label">Department</label>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
            >
              <option>Sales</option>
              <option>General Inquiries</option>
              <option>Support</option>
            </select>

            <label className="gfield_label">Your Organization</label>
            <input
              name="organization"
              type="text"
              className="large"
              value={form.organization}
              onChange={handleChange}
            />

            <label className="gfield_label">
              Your Name <span className="required">*</span>
            </label>
            <input
              name="name"
              type="text"
              className="large"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label className="gfield_label">
              Your Telephone <span className="required">*</span>
            </label>
            <input
              name="phone"
              type="tel"
              className="large"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <label className="gfield_label">
              Your Email <span className="required">*</span>
            </label>
            <input
              name="email"
              type="email"
              className="large"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label className="gfield_label">
              Message <span className="required">*</span>
            </label>
            <textarea
              name="message"
              className="textarea large"
              rows="8"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button className="gform_button" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
