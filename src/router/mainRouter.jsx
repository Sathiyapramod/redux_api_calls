import { lazy } from "react";
import ProtectedRoute from "./ProtectedRoute.jsx";
import { Navigate } from "react-router-dom";

const Home = lazy(() => import("../pages/Home.jsx"));
const Dashboard = lazy(() => import("../pages/Dashboard.jsx"));
const MainLayout = lazy(() => import("../layout/MainLayout.jsx"));
const Content = lazy(() => import("../pages/Content.jsx"));
const Products = lazy(() => import("../pages/Products.jsx"));
const NotFound = lazy(() => import("../pages/NotFound.jsx"));

const mainRouter = {
  path: "/",
  element: <MainLayout />,
  children: [
    // {
    //   path: "/home",
    //   element: <Home />,
    // },
    {
      path: "/dashboard",
      element: (
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      ),
    },
    {
      path: "/content",
      element: (
        <ProtectedRoute>
          <Content />
        </ProtectedRoute>
      ),
    },
    {
      path: "/products",
      element: (
        <ProtectedRoute>
          <Products />
        </ProtectedRoute>
      ),
    },
    {
      path: "/error-page",
      element: <NotFound />,
    },
    {
      path: "*",
      element: <Navigate to="/error-page" />,
    },
  ],
};

export default mainRouter;
