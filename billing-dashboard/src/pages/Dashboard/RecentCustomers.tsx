import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
}

function RecentCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
    const navigate = useNavigate();

  useEffect(() => {
    fetch("https://billing-dashboard-backend-production.up.railway.app/customers?page=0&size=5")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch customers");
        }

        return response.json();
      })
      .then((data) => {
        setCustomers(data.content);
      })
      .catch((error) => {
        console.error(
          "Error fetching customers:",
          error
        );
      });
  }, []);

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">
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
              customer.status === "ACTIVE"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {customer.status}
          </span>
        </div>
      ))}

     <button
  onClick={() => navigate("/customers")}
  className="text-blue-600 hover:underline"
>
  View All →
</button>
    </div>
  );
}

export default RecentCustomers;