import React, { useContext, useState } from "react";
import logo from "../../assets/logo2.png";
import "./Nav.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/context";

function Nav() {
  const { user, admin, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleProfile = () => {
    setOpen(false);
    if (location.pathname === "/user/profile") return;
    navigate("/user/profile");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav>
      <div className="nav-container">
        <img src={logo} alt="logo" className="logo-image" />

        <ul>
          {user || admin ? (
            <>
              <li>
                <Link to="/" className={isActive("/") ? "active-link" : ""}>
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className={isActive("/about") ? "active-link" : ""}
                >
                  About
                </Link>
              </li>

              {/* USER LOGGED IN MENU */}
              {user && (
                <li
                  className={`icon-container ${
                    isActive("/user/profile") ? "active-profile" : ""
                  }`}
                >
                  <div className="profile-icon" onClick={() => setOpen(!open)}>
                    {user.fullname
                      ? user.fullname.charAt(0).toUpperCase()
                      : "U"}
                  </div>

                  {open && (
                    <div className="profile-menu">
                      <p>{user.fullname}</p>
                      <p>{user.mobile}</p>
                      <button onClick={handleProfile}>My Profile</button>
                      <button onClick={handleLogout}>Logout</button>
                    </div>
                  )}
                </li>
              )}

              {/* ADMIN LOGGED IN MENU */}
              {admin && (
                <li className="icon-container">
                  <div className="profile-icon" onClick={() => setOpen(!open)}>
                    {admin.email ? admin.email.charAt(0).toUpperCase() : "A"}
                  </div>

                  {open && (
                    <div className="profile-menu">
                      <p>{admin.email}</p>
                      <button onClick={handleLogout}>Logout</button>
                    </div>
                  )}
                </li>
              )}
            </>
          ) : (
            <>
              <li>
                <Link to="/" className={isActive("/") ? "active-link" : ""}>
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className={isActive("/about") ? "active-link" : ""}
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/user/login"
                  className={isActive("/user/login") ? "active-link" : ""}
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/user/register"
                  className={isActive("/user/register") ? "active-link" : ""}
                >
                  Register
                </Link>
              </li>

              <li>
                <Link
                  to="/admin/login"
                  className={isActive("/admin/login") ? "active-link" : ""}
                >
                  Admin
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Nav;
