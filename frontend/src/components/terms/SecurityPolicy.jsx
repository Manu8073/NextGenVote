// src/pages/SecurityPolicy.jsx
import React from "react";

export default function SecurityPolicy() {
  return (
    <div className="container py-5" style={{ maxWidth: "900px" }}>
      <h1 className="mb-3 text-primary fw-bold">Security Policy</h1>
      <p>Last updated: 2025</p>

      <p>
        The security of your data and the integrity of the voting system are our
        highest priorities. This policy describes the measures we take to ensure
        a secure election process.
      </p>

      <h3 className="mt-4">1. Data Encryption</h3>
      <ul>
        <li>All stored data is encrypted</li>
        <li>All API communication uses HTTPS</li>
        <li>Face data (if used) is encrypted and never stored permanently</li>
      </ul>

      <h3 className="mt-4">2. Authentication Security</h3>
      <ul>
        <li>OTP-based login</li>
        <li>Face verification (optional)</li>
        <li>One-vote-per-user enforcement</li>
        <li>Session timeout for inactive users</li>
      </ul>

      <h3 className="mt-4">3. Vote Privacy</h3>
      <ul>
        <li>Votes are stored anonymously</li>
        <li>No personal identity is linked to any vote</li>
      </ul>

      <h3 className="mt-4">4. Fraud Prevention</h3>
      <ul>
        <li>Duplicate vote detection</li>
        <li>Suspicious activity monitoring</li>
        <li>Login rate limiting</li>
      </ul>

      <h3 className="mt-4">5. Server Protection</h3>
      <ul>
        <li>Encrypted database</li>
        <li>SQL injection protection</li>
        <li>Regular backups</li>
        <li>Firewall and secure API validation</li>
      </ul>

      <h3 className="mt-4">6. Data Access</h3>
      <p>
        Only authorized administrators can access required data. No information
        is shared with external services.
      </p>

      <h3 className="mt-4">7. Incident Response</h3>
      <p>
        In case of a suspected security incident, access may be temporarily
        restricted and the administrator will be notified immediately.
      </p>
    </div>
  );
}
