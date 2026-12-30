import {
  Package,
  Layers,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  MoreHorizontal,
  CalendarDays,
  Plus,
  Download,
  Activity,
  LogIn,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Products",
    value: "1,248",
    change: "+12.5%",
    positive: true,
    icon: Package,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    title: "Categories",
    value: "24",
    change: "+4.2%",
    positive: true,
    icon: Layers,
    iconColor: "text-violet-600",
    iconBg: "bg-violet-50",
  },
  {
    title: "Customers",
    value: "856",
    change: "+8.2%",
    positive: true,
    icon: Users,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
  },
  {
    title: "Total Orders",
    value: "2,420",
    change: "-2.4%",
    positive: false,
    icon: ShoppingCart,
    iconColor: "text-orange-600",
    iconBg: "bg-orange-50",
  },
];

const sales = [
  { month: "Jan", value: 45 },
  { month: "Feb", value: 65 },
  { month: "Mar", value: 50 },
  { month: "Apr", value: 80 },
  { month: "May", value: 60 },
  { month: "Jun", value: 90 },
  { month: "Jul", value: 70 },
  { month: "Aug", value: 85 },
  { month: "Sep", value: 55 },
  { month: "Oct", value: 75 },
  { month: "Nov", value: 65 },
  { month: "Dec", value: 95 },
];

const orders = [
  {
    id: "#ORD-001",
    customer: "John Smith",
    product: "MacBook Pro",
    date: "Dec 28, 2026",
    amount: "$2,499",
    status: "Completed",
  },
  {
    id: "#ORD-002",
    customer: "Sarah Johnson",
    product: "iPhone 16 Pro",
    date: "Dec 27, 2026",
    amount: "$999",
    status: "Pending",
  },
  {
    id: "#ORD-003",
    customer: "Michael Brown",
    product: "Samsung S24",
    date: "Dec 26, 2026",
    amount: "$749",
    status: "Processing",
  },
  {
    id: "#ORD-004",
    customer: "Emily Davis",
    product: "Canon EOS R6",
    date: "Dec 25, 2026",
    amount: "$2,299",
    status: "Completed",
  },
  {
    id: "#ORD-005",
    customer: "David Wilson",
    product: "Sony Headphones",
    date: "Dec 24, 2026",
    amount: "$299",
    status: "Cancelled",
  },
];

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back! Here's what's happening with your business.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm hover:bg-slate-50">
            
            Logout
          </button>

          {/* <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
            <Download size={16} />
            Login
          </button> */}
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
          >
            <LogIn size={16} />
            Login
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.iconBg}`}>
                  <Icon size={22} className={stat.iconColor} />
                </div>

                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="mt-5">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </h2>

                  <span
                    className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
                      stat.positive
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {stat.positive ? (
                      <TrendingUp size={13} />
                    ) : (
                      <TrendingDown size={13} />
                    )}
                    {stat.change}
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Compared to last month
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue and Activity */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Sales Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Revenue Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Monthly revenue performance
              </p>
            </div>

            <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600">
              2026
            </button>
          </div>

          <div className="mt-6 flex items-end gap-2">
            <h2 className="text-3xl font-bold text-slate-900">$48,294</h2>
            <span className="mb-1 flex items-center gap-1 text-xs font-medium text-emerald-600">
              <TrendingUp size={14} />
              12.8%
            </span>
          </div>

          {/* CSS Bar Chart */}
          <div className="mt-8 flex h-56 items-end justify-between gap-2 border-b border-slate-100 pb-2">
            {sales.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <div
                  className="w-full max-w-10 rounded-t-md bg-blue-500 transition-all hover:bg-blue-700"
                  style={{ height: `${item.value}%` }}
                  title={`${item.value}%`}
                />

                <span className="text-xs text-slate-400">{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Overview */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">
            Quick Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">Your business summary</p>

          <div className="mt-6 space-y-6">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-500">Completed Orders</span>
                <span className="font-semibold text-slate-900">75%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-3/4 rounded-full bg-emerald-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-500">Pending Orders</span>
                <span className="font-semibold text-slate-900">15%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[15%] rounded-full bg-orange-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-500">Cancelled Orders</span>
                <span className="font-semibold text-slate-900">10%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 w-[10%] rounded-full bg-red-500" />
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-700">
              <Activity size={18} />
              <span className="text-sm font-semibold">Business Activity</span>
            </div>
            <p className="mt-2 text-sm text-blue-600">
              Your business overview is ready. Check your latest orders and
              sales performance.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Orders
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest transactions from your store
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100">
            View All
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Order ID</th>
                <th className="px-5 py-4 font-semibold">Customer</th>
                <th className="px-5 py-4 font-semibold">Product</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-blue-600">
                    {order.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700">
                    {order.customer}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                    {order.product}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                    {order.date}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">
                    {order.amount}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        order.status === "Completed"
                          ? "bg-emerald-50 text-emerald-600"
                          : order.status === "Pending"
                            ? "bg-orange-50 text-orange-600"
                            : order.status === "Processing"
                              ? "bg-blue-50 text-blue-600"
                              : "bg-red-50 text-red-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <button className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm hover:border-blue-300 hover:bg-blue-50">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Plus size={20} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Add Product</p>
              <p className="text-xs text-slate-500">Create a new product</p>
            </div>
          </button>

          <button className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm hover:border-violet-300 hover:bg-violet-50">
            <div className="rounded-lg bg-violet-50 p-3 text-violet-600">
              <Users size={20} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Add Customer</p>
              <p className="text-xs text-slate-500">Register a customer</p>
            </div>
          </button>

          <button className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm hover:border-emerald-300 hover:bg-emerald-50">
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
              <DollarSign size={20} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">View Reports</p>
              <p className="text-xs text-slate-500">Check business reports</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
