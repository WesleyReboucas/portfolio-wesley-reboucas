import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "@/pages/error";
import { HomePage } from "@/pages/home";
import AppLayout from "./app-layout";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        errorElement: <ErrorPage />,
        children: [{ index: true, element: <HomePage /> }],
      },
    ],
  },
]);
