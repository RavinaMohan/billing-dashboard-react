import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Invoice {
  id: number;
  invoiceNumber: string;
  amount: number;
  status: string;
}

function RecentInvoices() {

  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    fetch("https://billing-dashboard-backend-production.up.railway.app/dashboard/recent-invoices")
      .then((response) => response.json())
      .then((data) => {
        setInvoices(data);
      })
      .catch((error) => {
        console.error("Error fetching recent invoices:", error);
      });
  }, []);

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">
        Recent Invoices
      </h2>

      {invoices.map((invoice) => (
        <div
          key={invoice.id}
          className="mb-4 flex items-center justify-between border-b pb-3"
        >
          <div>
            <p className="font-medium">
              {invoice.invoiceNumber}
            </p>

            <p className="text-sm text-gray-500">
              Invoice
            </p>
          </div>

          <div className="text-right">

            <p className="font-medium">
              ₹{invoice.amount.toLocaleString("en-IN")}
            </p>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                invoice.status === "PAID"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {invoice.status}
            </span>

          </div>
        </div>
      ))}

    <button
  onClick={() => navigate("/invoices")}
  className="text-blue-600 hover:underline"
>
  View All →
</button>
    </div>
  );
}

export default RecentInvoices;