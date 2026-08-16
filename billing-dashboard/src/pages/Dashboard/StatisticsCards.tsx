import { useEffect, useState } from "react";
import DashboardCard from "./DashboardCard";
import {
  Users,
  FileText,
  IndianRupee,
  Clock,
} from "lucide-react";

interface DashboardData {
  totalCustomers: number;
  activeCustomers: number;
  inactiveCustomers: number;
  totalInvoices: number;
  paidInvoices: number;
  pendingInvoices: number;
  totalRevenue: number;
}

function StatisticsCards() {
  const [dashboardData, setDashboardData] =
    useState<DashboardData | null>(null);

  useEffect(() => {
    fetch("https://billing-dashboard-backend-production.up.railway.app/dashboard")
      .then((response) => response.json())
      .then((data) => {
        setDashboardData(data);
      })
      .catch((error) => {
        console.error("Error fetching dashboard data:", error);
      });
  }, []);

  if (!dashboardData) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <DashboardCard
        title="Total Customers"
        value={dashboardData.totalCustomers}
        icon={<Users size={30} />}
        growth="+12%"
        subtitle="Compared to last month"
      />

      <DashboardCard
        title="Total Invoices"
        value={dashboardData.totalInvoices}
        icon={<FileText size={30} />}
        growth="+5%"
        subtitle="Compared to last month"
      />

      <DashboardCard
        title="Revenue"
        value={`₹${dashboardData.totalRevenue.toLocaleString("en-IN")}`}
        icon={<IndianRupee size={30} />}
        growth="+18%"
        subtitle="Total paid revenue"
      />

      <DashboardCard
        title="Pending Payments"
        value={dashboardData.pendingInvoices}
        icon={<Clock size={30} />}
        growth="-2%"
        subtitle="Pending invoices"
      />

    </div>
  );
}

export default StatisticsCards;