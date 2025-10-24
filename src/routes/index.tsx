// src/routes/index.tsx
import { createBrowserRouter } from "react-router";
import LandingPage from "../pages/LandingPage";
import DashboardPage from "../pages/Dashboard";
import Condition from "../pages/Condition";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/dashboard",
    element: <DashboardPage />,
  },
  {
    path: "/condition",
    element: <Condition />,
  },
]);

export default router;
