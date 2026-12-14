import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MobileNavigation from "./MobileNavigation";
import Toaster from "../ui/Toaster";
import { useEffect, useRef } from "react";
import { ErrorBoundary } from "../ui/ErrorBoundary";

const AppLayout = () => {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    mainRef.current?.focus();
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-bg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70]  focus:rounded-xl focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Sidebar />
      <div className="lg:pl-64">
        <Topbar />
        <main
          id="#main"
          ref={mainRef}
          tabIndex={-1}
          className="p-4 pb-24 outline-none lg:p-8 lg:pb-8"
        >
          <ErrorBoundary key={pathname}>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
      <MobileNavigation />
      <Toaster />
    </div>
  );
};

export default AppLayout;
