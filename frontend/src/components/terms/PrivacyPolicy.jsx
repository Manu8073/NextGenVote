// src/pages/PrivacyPolicy.jsx
import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="container py-5" style={{ maxWidth: "900px" }}>
      <h1 className="mb-3 text-primary fw-bold">Privacy Policy</h1>
      <p>Last updated: 2025</p>

      <p>
        Our digital voting platform is designed to offer a secure and
        transparent voting experience. This Privacy Policy explains what
        information we collect, how we use it, and how we protect your data.
      </p>

      <h3 className="mt-4">1. Information We Collect</h3>
      <ul>
        <li>Name</li>
        <li>Voter ID</li>
        <li>Mobile Number (for OTP verification)</li>
        <li>Face Verification Image (only if enabled)</li>
        <li>Basic device information such as browser, IP and timestamp</li>
      </ul>
      <p>
        <strong>We DO NOT collect:</strong> vote choices, financial details, or
        unnecessary personal data.
      </p>

      <h3 className="mt-4">2. How We Use Your Information</h3>
      <ul>
        <li>To verify your identity before voting</li>
        <li>To prevent duplicate or unauthorized voting</li>
        <li>To maintain a list of voters who have participated</li>
        <li>To secure and monitor system activity</li>
      </ul>
      <p>We never link your vote to your identity.</p>

      <h3 className="mt-4">3. Data Storage & Protection</h3>
      <ul>
        <li>All data is encrypted</li>
        <li>Face data (if used) is processed only for verification</li>
        <li>Votes are stored anonymously</li>
        <li>No data is shared with third parties</li>
      </ul>

      <h3 className="mt-4">4. Your Rights</h3>
      <ul>
        <li>Request access to your stored data</li>
        <li>Request correction of your information</li>
        <li>Request deletion after the election</li>
      </ul>

      <h3 className="mt-4">6. Contact</h3>
      <p>
        Please contact your election administrator for any privacy concerns.
      </p>
    </div>
  );
}
