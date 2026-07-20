import Button from "../../components/ui/Button";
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

function Reports() {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-black dark:text-white">
          Reports
        </h1>

        <Button title="Export Report" />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          title="Total Revenue"
          value="₹8.5L"
          icon={<IndianRupee size={28} />}
          growth="+18%"
          subtitle="Compared to last month"
        />

        <DashboardCard
          title="Invoices"
          value="320"
          icon={<FileText size={28} />}
          growth="+12%"
          subtitle="Generated this month"
        />

        <DashboardCard
          title="Customers"
          value="95"
          icon={<Users size={28} />}
          growth="+8%"
          subtitle="Active customers"
        />

        <DashboardCard
          title="Pending Amount"
          value="₹1.2L"
          icon={<Clock3 size={28} />}
          growth="-5%"
          subtitle="Outstanding payments"
        />
      </div>
      <MonthlyRevenueChart />
      <InvoiceStatusChart />
      <TopCustomers />
    </div>
  );
}

export default Reports;