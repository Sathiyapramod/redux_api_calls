import React from "react";
import { Navigate } from "react-router-dom";
// i want to read localStorage with a item name "token"

function ProtectedRoute({ children }) {
  const token = window.localStorage.getItem("token");
  console.log(token);
  return token !== null ? <div>{children}</div> : <Navigate to="/" />;
}

export default ProtectedRoute;
