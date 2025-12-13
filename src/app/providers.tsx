import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import ThemeProvider from "./theme-provider";
import { Toaster } from "@/components/ui/sonner";

const queryClient = new QueryClient();

export function Providers() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RouterProvider router={router} />
        <Toaster richColors closeButton />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
