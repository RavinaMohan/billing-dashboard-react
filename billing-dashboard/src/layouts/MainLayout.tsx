import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <Navbar />

        <main className="flex-1 overflow-auto bg-gray-50 text-black dark:bg-gray-900 dark:text-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;