import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);

  const login = async (mobileOrEmail, password) => {
    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        mobileOrEmail,
        password,
      });

      if (res.data.success) {
        setUser(res.data.user);
      }

      return res.data;
    } catch (err) {
      console.error("Login error:", err);
      return { success: false, message: "Server error. Please try again." };
    }
  };

  const adminLogin = async (email, password) => {
    try {
      const res = await axios.post(
        "http://localhost:4000/api/auth/admin/login",
        { email, password }
      );
      if (res.data.success) setAdmin(res.data.admin);
      return res.data;
    } catch (err) {
      console.error("Admin login error:", err);
      return { success: false, message: "Server error. Please try again." };
    }
  };

  const addElection = async (title, description, startDate, endDate) => {
    try {
      const res = await axios.post("http://localhost:4000/api/elections", {
        title,
        description,
        start_date: startDate,
        end_date: endDate,
      });
      return res.data;
    } catch (err) {
      console.error("Add election error:", err);
      return { success: false, message: "Server error. Please try again." };
    }
  };

  const getElections = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/elections");
      return res.data;
    } catch (err) {
      console.error("Fetch elections error:", err);
      return { success: false, message: "Failed to fetch elections" };
    }
  };

  const logout = () => {
    setUser(null);
    setAdmin(null);
    localStorage.clear();
    sessionStorage.clear();
  };

  const updateProfile = async ({ fullname, mobile }) => {
    try {
      const res = await axios.post("http://localhost:4000/api/user/update", {
        id: user.id, // 🔥 IMPORTANT
        fullname,
        mobile,
      });

      if (res.data.success) {
        // Update context after saving
        setUser((prev) => ({
          ...prev,
          fullname,
          mobile,
        }));
      }

      return res.data;
    } catch (err) {
      console.error("Update error:", err);
      return { success: false, message: "Update failed" };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        admin,
        adminLogin,
        updateProfile,
        login,
        logout,
        addElection,
        getElections,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
