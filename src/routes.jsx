import { Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutUsPage from "./pages/AboutUsPage";
import ServicesPage from "./pages/ServicesPage";
import SingleService from "./pages/SingleServicePage";
import DoctorsPage from "./pages/DoctorsPage";
import ContactPage from "./pages/ContactPage";
import AppointmentPage from "./pages/AppointmentPage";
import SingleNewsPage from "./pages/SingleNewsPage";
import News from "./pages/NewsPage";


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
    path: "/doctors",
    element: <DoctorsPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
  {
    path: "/appointment",
    element: <AppointmentPage />,
  },
  {
    path: "/news",
    element: <News/>,
  },
  {
    path: "/news/:id",
    element: <SingleNewsPage/>
  }
];
