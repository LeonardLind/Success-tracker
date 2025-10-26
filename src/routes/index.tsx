// src/routes/index.tsx
import { createBrowserRouter } from "react-router";
import App from "../App";
import LandingPage from "../pages/LandingPage";
import DashboardPage from "../pages/Dashboard";
import Condition from "../pages/Condition";

const router = createBrowserRouter([
  {
    element: <App />, // ✅ Animation wrapper applied to all child pages
    children: [
      { path: "/", element: <LandingPage /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/condition", element: <Condition /> },
    ],
  },
]);

export default router;
