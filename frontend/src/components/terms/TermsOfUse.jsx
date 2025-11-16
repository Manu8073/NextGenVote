// src/pages/TermsOfUse.jsx
import React from "react";

export default function TermsOfUse() {
  return (
    <div className="container py-5" style={{ maxWidth: "900px" }}>
      <h1 className="mb-3 text-primary fw-bold">Terms of Use</h1>
      <p>Last updated: 2025</p>

      <p>
        These Terms govern your use of our digital voting system. By accessing
        this system, you agree to follow all rules mentioned below.
      </p>

      <h3 className="mt-4">1. Eligibility</h3>
      <ul>
        <li>You must be a registered voter</li>
        <li>You must verify using Voter ID and Mobile Number</li>
        <li>Face verification may be required</li>
      </ul>

      <h3 className="mt-4">2. User Responsibilities</h3>
      <ul>
        <li>Provide accurate information</li>
        <li>Do not attempt multiple voting</li>
        <li>Do not hack or misuse the system</li>
        <li>Do not impersonate others</li>
      </ul>

      <h3 className="mt-4">3. Voting Rules</h3>
      <ul>
        <li>Each user may vote only once</li>
        <li>Votes cannot be changed after submission</li>
        <li>Votes are stored anonymously</li>
      </ul>

      <h3 className="mt-4">4. System Usage</h3>
      <ul>
        <li>No bots or automated tools allowed</li>
        <li>No interference with system integrity</li>
        <li>No unauthorized access attempts</li>
      </ul>

      <h3 className="mt-4">5. Disclaimer</h3>
      <p>
        The system may experience maintenance or downtime. The platform is not
        responsible for user-side device or network issues.
      </p>

      <h3 className="mt-4">6. Governing Law</h3>
      <p>This platform follows the applicable laws of India.</p>
    </div>
  );
}
