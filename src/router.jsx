import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { appRoutes } from "./routes";
import MainLayout from "./layouts/MainLayout/MainLayout";

const router = createBrowserRouter([
  { path: "/", element: <MainLayout />, children: appRoutes },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
