import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Userlogin.css";
import { AuthContext } from "../../context/context";

function Userlogin() {
  const [mobileOrEmail, setmobileOrEmail] = useState("");
  const [password, setpassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();

    if (!mobileOrEmail.trim()) {
      setError("Enter Mobile Number or Email");
      setTimeout(() => setError(""), 3000);
      return;
    }

    if (!password.trim()) {
      setError("Password is required");
      setTimeout(() => setError(""), 3000);
      return;
    }

    const res = await login(mobileOrEmail, password);

    if (res.success) {
      navigate("/dashboard");
    } else {
      setError(res.message || "Login failed");
      setTimeout(() => setError(""), 3000);
    }
  };

  return (
    <div className="logincontainer">
      {error && <div className="error-top">{error}</div>}

      <div className="box">
        <form onSubmit={handle}>
          <h1>User Login</h1>

          <div className="inputgroup">
            <label>Mobile Number or Email</label>
            <input
              type="text"
              placeholder="Enter mobile or email"
              value={mobileOrEmail}
              onChange={(e) => setmobileOrEmail(e.target.value)}
            />
          </div>

          <div className="inputgroup">
            <label>Password</label>
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
            />
          </div>

          <button type="submit">Log In</button>

          <div className="footer">
            <Link to="/user/register">Don't have an account? Register</Link>
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Userlogin;
