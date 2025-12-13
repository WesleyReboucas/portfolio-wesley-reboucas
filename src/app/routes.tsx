import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "@/pages/error";
import { HomePage } from "@/pages/home";

// Rotas públicas: não usam layout
export const router = createBrowserRouter([
  // ---------- ROTAS PÚBLICAS ----------
  {
    path: "/",
    element: <HomePage />,
  },

  // fallback
  {
    path: "*",
    element: <ErrorPage />,
  },
]);
