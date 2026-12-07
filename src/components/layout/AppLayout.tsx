import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import MobileNavigation from "./MobileNavigation";

const AppLayout = () => {
  return (
    <div className="min-h-dvh bg-bg">
      <Sidebar />
      <div className="lg:pl-64">
        <Topbar />
        <main className="p-4 pb-24 lg:p-8 lg:pb-8">
          <Outlet />
        </main>
      </div>
      <MobileNavigation />
    </div>
  );
};

export default AppLayout;
