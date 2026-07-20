import DashboardCard from "./DashboardCard";
import {
  Users,
  FileText,
  IndianRupee,
  Clock,
} from "lucide-react";

function StatisticsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <DashboardCard
        title="Total Customers"
        value={125}
        icon={<Users size={30} />}
        growth="+12%"
        subtitle="Compared to last month"
      />

      <DashboardCard
        title="Total Invoices"
        value={80}
        icon={<FileText size={30} />}
        growth="+5%"
        subtitle="Compared to last month"
      />

      <DashboardCard
        title="Revenue"
        value="₹2,45,000"
        icon={<IndianRupee size={30} />}
        growth="+18%"
        subtitle="Compared to last month"
      />

      <DashboardCard
        title="Pending Payments"
        value={15}
        icon={<Clock size={30} />}
        growth="-2%"
        subtitle="Compared to last month"
      />

    </div>
  );
}

export default StatisticsCards;