import React, { useState } from "react";
import "./forgotPass.css";

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [input, setInput] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");

  const [userId, setUserId] = useState(""); // important

  // STEP 1: SEND OTP
  const handleSendOtp = async () => {
    if (!input) return alert("Enter email or mobile");

    const res = await fetch("http://localhost:4000/api/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input }),
    });

    const data = await res.json();

    if (!res.ok) return alert(data.msg);

    // SAVE userId from backend
    setUserId(data.userId);
    localStorage.setItem("resetUserId", data.userId);

    alert("OTP sent successfully");
    setStep(2);
  };

  // STEP 2: VERIFY OTP
  const handleVerifyOtp = async () => {
    const storedUserId = localStorage.getItem("resetUserId");

    if (!otp) return alert("Enter OTP");

    const res = await fetch("http://localhost:4000/api/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: storedUserId, otp }),
    });

    const data = await res.json();

    if (!res.ok) return alert(data.msg);

    alert("OTP Verified");
    setStep(3);
  };

  // STEP 3: RESET PASSWORD
  const handleResetPassword = async () => {
    const storedUserId = localStorage.getItem("resetUserId");

    if (!password) return alert("Enter new password");

    const res = await fetch("http://localhost:4000/api/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: storedUserId, password }),
    });

    const data = await res.json();

    if (!res.ok) return alert(data.msg);

    alert("Password reset successful!");
    window.location.href = "/user/login";
  };

  return (
    <div className="forgot-container">
      <h2 className="forgot-title">Forgot Password</h2>

      {step === 1 && (
        <>
          <input
            className="forgot-input"
            type="text"
            placeholder="Enter Email or Mobile"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="forgot-btn" onClick={handleSendOtp}>
            Send OTP
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            className="forgot-input"
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button className="forgot-btn" onClick={handleVerifyOtp}>
            Verify OTP
          </button>
        </>
      )}

      {step === 3 && (
        <>
          <input
            className="forgot-input"
            type="password"
            placeholder="Enter New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="forgot-btn" onClick={handleResetPassword}>
            Reset Password
          </button>
        </>
      )}
    </div>
  );
}

export default ForgotPassword;
