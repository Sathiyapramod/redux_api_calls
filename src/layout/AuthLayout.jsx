import React from "react";
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="flex flex-row">
      <img src="../assets/welcome.png" alt="welcome" />
      <div>
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
