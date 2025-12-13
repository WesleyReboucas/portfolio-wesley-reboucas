import { Navbar02 } from "@/components/layout/navbar";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <div className="flex min-h-dvh flex-1 flex-col">
        <main className="">
          <Navbar02 />
          <Outlet />
        </main>
      </div>
    </div>
  );
}
