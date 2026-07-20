function RecentCustomers() {
  const customers = [
    {
      id: 1,
      name: "Ravina",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya",
      status: "Active",
    },
    {
      id: 3,
      name: "Karthik",
      status: "Inactive",
    },
  ];

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-5 text-xl font-bold">
        Recent Customers
      </h2>

      {customers.map((customer) => (
        <div
          key={customer.id}
          className="mb-4 flex items-center justify-between border-b pb-3"
        >
          <p className="font-medium">
            {customer.name}
          </p>

          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              customer.status === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {customer.status}
          </span>
        </div>
      ))}

      <button className="text-blue-600 hover:underline">
        View All →
      </button>
    </div>
  );
}

export default RecentCustomers;