
import RevenueChart from "./RevenueChart";
import StatisticsCards from "./StatisticsCards";
import RecentCustomers from "./RecentCustomers";
import RecentInvoices from "./RecentInvoices";



function Dashboard() {
  return (
    <div className="p-6">

      <h1 className="mb-6 text-3xl font-bold">
        Dashboard
      </h1>

      <StatisticsCards />

      <RevenueChart />
      {/* <RecentCustomers /> */}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentCustomers />
        <RecentInvoices />
      </div>


    </div>
  );
}

export default Dashboard;