import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/context";

function Protectedroute() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/user/login" replace />;
  }

  return <Outlet />;
}

export default Protectedroute;
