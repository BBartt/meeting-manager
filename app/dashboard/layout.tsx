import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meeting Manager",
  description: "Manage meeting rooms and reservations",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Dashboard</h2>
        <div className="space-x-2">
          <a
            href="/dashboard"
            className="px-3 py-1 bg-blue-600 text-white rounded"
          >
            Overview
          </a>
          <a
            href="/dashboard/reports"
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Reports
          </a>
          <a
            href="/dashboard/analytics"
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Analytics
          </a>
        </div>
      </div>

      <div>{children}</div>
    </div>
  );
}
