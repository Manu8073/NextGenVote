import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Userregister.css";
import axios from "axios";

function Userregister() {
  const [mobile, setmobile] = useState("");
  const [password, setpassword] = useState("");
  const [name, setname] = useState("");
  const [email, setEmail] = useState("");
  const [message, setmessage] = useState("");
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setmessage("");

    // 🔹 Mobile validation
    if (!/^\d{10}$/.test(mobile)) {
      setIsError(true);
      setmessage(" Please enter a valid 10-digit mobile number");
      return;
    }

    // 🔹 Email validation
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setIsError(true);
      setmessage(" Please enter a valid email address");
      return;
    }

    // 🔹 Password validation
    if (password.length < 4) {
      setIsError(true);
      setmessage(" Password must be at least 4 characters long");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/auth/register", {
        name,
        email,
        mobile,
        password,
      });

      if (res.data.success) {
        setIsError(false);
        setmessage(" Registered successfully!");
        setTimeout(() => navigate("/user/login"), 1500);
      } else {
        setIsError(true);
        setmessage(res.data.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      setIsError(true);
      setmessage(err.response?.data?.message || "Error connecting to server");
    }

    setmobile("");
    setpassword("");
    setname("");
    setEmail("");
  };

  return (
    <div className="logincontainer">
      <div className="box">
        <form onSubmit={handle}>
          <h1>User Register</h1>

          {message && (
            <div
              style={{
                backgroundColor: isError ? "#ffcccc" : "#ccffcc",
                color: isError ? "red" : "green",
                padding: "10px",
                borderRadius: "8px",
                textAlign: "center",
                marginBottom: "10px",
                fontWeight: "500",
                transition: "all 0.3s ease",
              }}
            >
              {message}
            </div>
          )}

          {/* FULL NAME */}
          <div className="inputgroup">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Full name"
              value={name}
              required
              onChange={(e) => setname(e.target.value)}
            />
          </div>

          {/* EMAIL */}
          <div className="inputgroup">
            <label>Email</label>
            <input
              type="email"
              placeholder="email address"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* MOBILE */}
          <div className="inputgroup">
            <label>Mobile number</label>
            <input
              type="tel"
              placeholder="mobile number"
              value={mobile}
              maxLength="10"
              required
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setmobile(value);
              }}
            />
          </div>

          {/* PASSWORD */}
          <div className="inputgroup">
            <label>Password</label>
            <input
              type="password"
              placeholder="password"
              value={password}
              required
              onChange={(e) => setpassword(e.target.value)}
            />
          </div>

          <button type="submit">Register</button>

          <div className="footer">
            <Link to="/user/login">Already have an account? Login</Link>
            <Link to="#">Forgot Password</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Userregister;
