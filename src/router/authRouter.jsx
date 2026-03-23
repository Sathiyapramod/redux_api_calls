/**
 * mainLayout -> Landing Page content
 *
 *
 * / -> login
 * /register -> register component rendered
 */
import { lazy } from "react";
import AuthLayout from "../layout/authLayout";

const Login = lazy(() => import("../components/Login.jsx"));
const Register = lazy(() => import("../components/Register.jsx"));

const authRouter = {
  path: "/",
  element: <AuthLayout />,
  children: [
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/forgot-password",
      element: <div>forgot password</div>,
    },
  ],
};

export default authRouter;
