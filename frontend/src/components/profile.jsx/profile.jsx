import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/context";
import "./profile.css";

function Profile() {
  const { user, updateProfile } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="profile-wrapper">
        <div className="profile-card">
          <h2>You must log in first.</h2>
        </div>
      </div>
    );
  }

  const [fullname, setFullname] = useState(user.fullname || "");
  const [mobile, setMobile] = useState(String(user.mobile || "")); // 🔥 ALWAYS STRING
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleUpdate = async () => {
    if (!fullname.trim() || !String(mobile).trim()) {
      setMsg("All fields are required");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setMsg("Mobile number must be exactly 10 digits");
      return;
    }

    setLoading(true);
    const res = await updateProfile({
      id: user.id,
      fullname,
      mobile,
    });

    setLoading(false);
    setMsg(res.message);

    if (res.success) {
      setTimeout(() => setMsg(""), 2000);
    }
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h2 className="profile-title">My Profile</h2>

        {msg && <p className="profile-msg">{msg}</p>}

        <div className="profile-group">
          <label>Full Name</label>
          <input
            type="text"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
          />
        </div>

        <div className="profile-group">
          <label>Mobile Number</label>
          <input
            type="tel"
            maxLength="10"
            value={mobile}
            onChange={
              (e) => setMobile(e.target.value.replace(/\D/g, "")) // Still safe
            }
          />
        </div>

        <button
          className="profile-btn"
          onClick={handleUpdate}
          disabled={loading}
        >
          {loading ? "Updating..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

export default Profile;
