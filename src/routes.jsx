import { Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutUsPage from "./pages/AboutUsPage";
import ServicesPage from "./pages/ServicesPage";
import SingleService from "./pages/SingleServicePage";
// import { path } from "framer-motion/client";

export const appRoutes = [
  {
    index: true,
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutUsPage />,
  },
  {
    path: "/services",
    element: <ServicesPage />,
  },
  {
    path: "/single-service",
    element: <SingleService />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
];
