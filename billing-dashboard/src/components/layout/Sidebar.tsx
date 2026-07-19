import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Customers", path: "/customers" },
    { name: "Invoices", path: "/invoices" },
    { name: "Reports", path: "/reports" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <div className="w-64 min-h-screen bg-slate-800 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">
        Billing Dashboard
      </h2>

    <ul className="space-y-3">
  {menuItems.map((item) => (
    <li key={item.path}>
      <NavLink
        to={item.path}
        className="block rounded-lg p-3 hover:bg-slate-700"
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