import { Link } from "react-router-dom";
import {
  Package,
  Tags,
  ArrowLeftRight,
  Users,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  History,
} from "lucide-react";
import { motion } from "framer-motion";
import useInventoryStore from "../store/useInventoryStore";
import { Badge } from "../components/atoms/Badge";
import { twMerge } from "tailwind-merge";

const StatCard = ({ title, value, icon: Icon, color, trend, trendValue }) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
      <div className="flex justify-between items-start mb-4">
        <div className={twMerge("p-3 rounded-xl", color)}>
          <Icon size={24} className="text-white" />
        </div>
        {trend && (
          <div
            className={twMerge(
              "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
              trend === "up"
                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20"
                : "bg-red-50 text-red-600 dark:bg-red-900/20",
            )}
          >
            {trend === "up" ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}
            {trendValue}
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1 font-['Outfit']">
          {value}
        </h3>
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const { products, categories, stockMovements, users } = useInventoryStore();

  const lowStockProducts = products.filter((p) => p.stock > 0 && p.stock <= 15);
  const outOfStockProducts = products.filter((p) => p.stock === 0);
  const recentMovements = stockMovements.slice(0, 5);

  const totalStock = products.reduce((acc, curr) => acc + curr.stock, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-['Outfit']">
            Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Overview of your inventory and activities
          </p>
        </div>
        <div className="flex gap-3">
          <Badge variant="primary" className="py-1 px-3">
            Last update: {new Date().toLocaleTimeString()}
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Products"
          value={products.length}
          icon={Package}
          color="bg-blue-600"
          trend="up"
          trendValue="+12%"
        />
        <StatCard
          title="Total Categories"
          value={categories.length}
          icon={Tags}
          color="bg-purple-600"
        />
        <StatCard
          title="Total Stock Count"
          value={totalStock.toLocaleString()}
          icon={TrendingUp}
          color="bg-emerald-600"
          trend="up"
          trendValue="+5.4%"
        />
        <StatCard
          title="Active Users"
          value={users.filter((u) => u.status === "Active").length}
          icon={Users}
          color="bg-amber-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent History */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-lg dark:text-white flex items-center gap-2">
              <History size={20} className="text-primary-600" />
              Recent Stock Movements
            </h3>
            <Link
              to="/stock"
              className="text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Qty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentMovements.map((m) => {
                  const product = products.find((p) => p.id === m.productId);
                  return (
                    <tr
                      key={m.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {new Date(m.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">
                        {product?.name || "Unknown"}
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                          variant={m.type === "Stock In" ? "success" : "danger"}
                        >
                          {m.type === "Stock In" ? "Incoming" : "Outgoing"}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-slate-900 dark:text-white">
                        {m.type === "Stock In" ? "+" : "-"}
                        {m.quantity}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts / Low Stock */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-bold text-lg dark:text-white flex items-center gap-2 mb-4">
              <AlertTriangle size={20} className="text-amber-500" />
              Critical Alerts
            </h3>
            <div className="space-y-4">
              {outOfStockProducts.length > 0 && (
                <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/50">
                  <p className="text-sm font-bold text-red-600 dark:text-red-400">
                    {outOfStockProducts.length} Products Out of Stock
                  </p>
                  <p className="text-xs text-red-500 mt-1">
                    Needs immediate restock
                  </p>
                </div>
              )}
              {lowStockProducts.length > 0 && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/50">
                  <p className="text-sm font-bold text-amber-600 dark:text-amber-400">
                    {lowStockProducts.length} Products Low Stock
                  </p>
                  <ul className="mt-2 space-y-1">
                    {lowStockProducts.slice(0, 3).map((p) => (
                      <li
                        key={p.id}
                        className="text-[10px] text-amber-600 flex justify-between"
                      >
                        <span>{p.name}</span>
                        <span className="font-bold">{p.stock} left</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {outOfStockProducts.length === 0 &&
                lowStockProducts.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-sm text-slate-400">
                      All stock levels are healthy
                    </p>
                  </div>
                )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
            <h4 className="font-bold text-lg mb-2">Need Help?</h4>
            <p className="text-primary-100 text-sm mb-4">
              Check our documentation or contact the administrator for support.
            </p>
            <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold backdrop-blur-md transition-colors border border-white/20">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
