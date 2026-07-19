import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div>
      <Sidebar />

      <div>
        <Navbar />

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;