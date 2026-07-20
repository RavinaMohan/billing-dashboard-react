function RecentInvoices() {
  const invoices = [
    {
      id: "INV001",
      customer: "Ravina",
      amount: "₹12,000",
      status: "Paid",
    },
    {
      id: "INV002",
      customer: "Priya",
      amount: "₹8,500",
      status: "Pending",
    },
    {
      id: "INV003",
      customer: "Karthik",
      amount: "₹15,000",
      status: "Paid",
    },
  ];

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-5 text-xl font-bold">
        Recent Invoices
      </h2>

      {invoices.map((invoice) => (
        <div
          key={invoice.id}
          className="mb-4 flex items-center justify-between border-b pb-3"
        >
          <div>
            <p className="font-medium">{invoice.id}</p>
            <p className="text-sm text-gray-500">
              {invoice.customer}
            </p>
          </div>

          <div className="text-right">
            <p className="font-medium">
              {invoice.amount}
            </p>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                invoice.status === "Paid"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {invoice.status}
            </span>
          </div>
        </div>
      ))}

      <button className="text-blue-600 hover:underline">
        View All →
      </button>
    </div>
  );
}

export default RecentInvoices;