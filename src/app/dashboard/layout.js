import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

const navigation = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Sales", href: "/dashboard/sales" },
  { name: "Communications", href: "/dashboard/communications" },
  { name: "Billing", href: "/dashboard/billing" },
  { name: "Field Operations", href: "/dashboard/field-operations" },
  { name: "HR", href: "/dashboard/hr" },
  { name: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 flex flex-col bg-gray-900">
        <div className="flex h-16 shrink-0 items-center px-6">
          <span className="text-xl font-bold text-white">RVM CRM</span>
        </div>
        <div className="flex flex-1 flex-col overflow-y-auto">
          <nav className="flex-1 space-y-1 px-2 py-4">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex items-center rounded-md px-2 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
          <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
          <UserButton fallbackRedirectUrl="/" />
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}
