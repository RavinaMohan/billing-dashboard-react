import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
     { name: "Dashboard", path: "/dashboard" },
    { name: "Customers", path: "/customers" },
    { name: "Invoices", path: "/invoices" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <div className="w-64 min-h-screen bg-white p-5 text-black dark:bg-slate-800 dark:text-white">
      <h2 className="text-2xl font-bold mb-8">
        Billing Dashboard
      </h2>

    <ul className="space-y-3">
  {menuItems.map((item) => (
   <li key={item.path}>
  <NavLink
    to={item.path}
    className={({ isActive }) =>
      `block rounded-lg p-3 ${
        isActive
          ? "bg-blue-600"
          : "hover:bg-gray-100 dark:hover:bg-slate-700"
      }`
    }
  >
    {item.name}
  </NavLink>
</li>
  ))}
</ul>
    </div>
  );
}

export default Sidebar;