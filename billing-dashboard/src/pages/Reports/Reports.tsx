import { useEffect, useState } from "react";
//import Button from "../../components/ui/Button";
import DashboardCard from "../Dashboard/DashboardCard";
import MonthlyRevenueChart from "./MonthlyRevenueChart";
import {
  IndianRupee,
  FileText,
  Users,
  Clock3,
} from "lucide-react";
import InvoiceStatusChart from "./InvoiceStatusChart";
import TopCustomers from "./TopCustomers";

interface DashboardData {
  totalCustomers: number;
  activeCustomers: number;
  inactiveCustomers: number;
  totalInvoices: number;
  paidInvoices: number;
  pendingInvoices: number;
  totalRevenue: number;
}

function Reports() {
  const [dashboardData, setDashboardData] =
    useState<DashboardData | null>(null);

  useEffect(() => {
    fetch("https://billing-dashboard-backend-production.up.railway.app/dashboard")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch report data");
        }

        return response.json();
      })
      .then((data) => {
        setDashboardData(data);
      })
      .catch((error) => {
        console.error(
          "Error fetching report data:",
          error
        );
      });
  }, []);

  if (!dashboardData) {
    return <p>Loading reports...</p>;
  }

  return (
    <div className="m-2">

      {/* Header */}

      <div className="pt-6 mb-6 flex items-center justify-between">

        <h1 className="text-3xl font-bold text-black dark:text-white">
          Reports
        </h1>

        {/* <Button title="Export Report" /> */}

      </div>


      {/* Summary Cards */}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

        <DashboardCard
          title="Total Revenue"
          value={`₹${dashboardData.totalRevenue.toLocaleString("en-IN")}`}
          icon={<IndianRupee size={28} />}
          growth="+18%"
          subtitle="Total paid revenue"
        />

        <DashboardCard
          title="Invoices"
          value={dashboardData.totalInvoices}
          icon={<FileText size={28} />}
          growth="+12%"
          subtitle="Total invoices"
        />

        <DashboardCard
          title="Customers"
          value={dashboardData.activeCustomers}
          icon={<Users size={28} />}
          growth="+8%"
          subtitle="Active customers"
        />

        <DashboardCard
          title="Pending Invoices"
          value={dashboardData.pendingInvoices}
          icon={<Clock3 size={28} />}
          growth="-5%"
          subtitle="Outstanding invoices"
        />

      </div>


      {/* Charts */}

      <MonthlyRevenueChart />

      <InvoiceStatusChart />

      <TopCustomers />

    </div>
  );
}

export default Reports;