import type { ReactNode } from "react";

type DashboardCardProps = {
  title: string;
  value: string | number;
  icon: ReactNode;
  growth: string;
  subtitle: string;
};

function DashboardCard({
  title,
  value,
  icon,
  growth,
  subtitle,
}: DashboardCardProps){


return (
  <div className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow transition duration-300 hover:-translate-y-1 hover:shadow-xl">
    <div className="flex items-start justify-between">

      <div>
        <h3 className="text-sm text-gray-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-2 text-3xl font-bold text-black dark:text-white">
          {value}
        </p>

      <p
  className={`mt-3 text-sm font-medium ${
    growth.startsWith("-")
      ? "text-red-500"
      : "text-green-500"
  }`}
>
  {growth}
</p>

        <p className="text-xs text-gray-500 dark:text-gray-300">
          {subtitle}
        </p>

      </div>

      <div className="rounded-full bg-blue-100 p-3 text-blue-600">
        {icon}
      </div>

    </div>
  </div>
);
}

export default DashboardCard;