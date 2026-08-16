import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

interface DashboardData {
  totalCustomers: number;
  activeCustomers: number;
  inactiveCustomers: number;
  totalInvoices: number;
  paidInvoices: number;
  pendingInvoices: number;
  totalRevenue: number;
}

function InvoiceStatusChart() {
  const [dashboardData, setDashboardData] =
    useState<DashboardData | null>(null);

  useEffect(() => {
    fetch("https://billing-dashboard-backend-production.up.railway.app/dashboard")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        return response.json();
      })
      .then((data) => {
        setDashboardData(data);
      })
      .catch((error) => {
        console.error(
          "Error fetching invoice status:",
          error
        );
      });
  }, []);

  if (!dashboardData) {
    return <p>Loading invoice status...</p>;
  }

  const statusData = [
    {
      name: "Paid",
      value: dashboardData.paidInvoices,
    },
    {
      name: "Pending",
      value: dashboardData.pendingInvoices,
    },
  ];

  const COLORS = [
    "#22c55e",
    "#f59e0b",
  ];

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">
        Invoice Status
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <PieChart>

          <Pie
            data={statusData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={110}
            label
          >
            {statusData.map((entry, index) => (
              <Cell
                key={entry.name}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default InvoiceStatusChart;