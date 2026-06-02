import { Outlet, useLocation } from "react-router";
import { BottomNav } from "./BottomNav";

export function Root() {
  const location = useLocation();

  // Pages that should not show bottom navigation
  const hideNavPaths = ["/", "/login", "/signup"];
  const showBottomNav = !hideNavPaths.includes(location.pathname);

  return (
    <div className="h-screen w-full flex flex-col bg-background overflow-hidden">
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
}
