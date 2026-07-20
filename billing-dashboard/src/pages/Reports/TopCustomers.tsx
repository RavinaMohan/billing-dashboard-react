function TopCustomers() {
  const customers = [
    {
      name: "TCS",
      revenue: "₹3,20,000",
      invoices: 45,
    },
    {
      name: "Infosys",
      revenue: "₹2,85,000",
      invoices: 38,
    },
    {
      name: "Wipro",
      revenue: "₹2,10,000",
      invoices: 29,
    },
    {
      name: "HCL",
      revenue: "₹1,95,000",
      invoices: 24,
    },
    {
      name: "Tech Mahindra",
      revenue: "₹1,65,000",
      invoices: 20,
    },
  ];

  return (
    <div className="mt-8 rounded-lg bg-white p-6 shadow dark:bg-gray-800">
      <h2 className="mb-4 text-xl font-semibold text-black dark:text-white">
        Top Customers
      </h2>

      <table className="min-w-full">
        <thead>
          <tr className="border-b dark:border-gray-700">
            <th className="py-3 text-left text-black dark:text-white">
              Customer
            </th>

            <th className="py-3 text-left text-black dark:text-white">
              Revenue
            </th>

            <th className="py-3 text-left text-black dark:text-white">
              Invoices
            </th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr
              key={customer.name}
             className="border-b hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
            >
              <td className="py-3 text-black dark:text-gray-200">
                {customer.name}
              </td>

              <td className="py-3 text-black dark:text-gray-200">
                {customer.revenue}
              </td>

              <td className="py-3 text-black dark:text-gray-200">
                {customer.invoices}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TopCustomers;