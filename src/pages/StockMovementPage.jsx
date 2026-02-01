import { useState, useMemo, useEffect } from "react";
import {
  Search,
  Filter,
  ArrowDownCircle,
  ArrowUpCircle,
  Calendar,
} from "lucide-react";
import useInventoryStore from "../store/useInventoryStore";
import { Input } from "../components/atoms/Input";
import { Badge } from "../components/atoms/Badge";
import { Pagination } from "../components/molecules/Pagination";

const StockMovementPage = () => {
  const { products, categories, stockMovements } = useInventoryStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const allFilteredMovements = useMemo(() => {
    return stockMovements.filter((m) => {
      const product = products.find((p) => p.id === m.productId);
      const matchesSearch = product?.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesType = filterType === "All" || m.type === filterType;
      const matchesCategory =
        filterCategory === "All" ||
        product?.categoryId === parseInt(filterCategory);

      return matchesSearch && matchesType && matchesCategory;
    });
  }, [stockMovements, products, searchTerm, filterType, filterCategory]);

  const totalPages = Math.ceil(allFilteredMovements.length / itemsPerPage);

  const paginatedMovements = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return allFilteredMovements.slice(start, start + itemsPerPage);
  }, [allFilteredMovements, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterType, filterCategory]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-['Outfit']">
          Stock Movements
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Track all incoming and outgoing inventory changes
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              placeholder="Search by product name..."
              className="flex-1"
              leftIcon={<Search size={18} />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="flex gap-4">
              <select
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="All">All Types</option>
                <option value="Stock In">Stock In</option>
                <option value="Stock Out">Stock Out</option>
              </select>
              <select
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Date & Time</th>
                <th className="px-6 py-4 font-semibold">Product</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Quantity</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedMovements.length > 0 ? (
                paginatedMovements.map((m) => {
                  const product = products.find((p) => p.id === m.productId);
                  const category = categories.find(
                    (c) => c.id === product?.categoryId,
                  );
                  return (
                    <tr
                      key={m.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-slate-900 dark:text-white">
                            {new Date(m.date).toLocaleDateString()}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {new Date(m.date).toLocaleTimeString()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {product?.name || "Deleted Product"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {m.type === "Stock In" ? (
                            <ArrowDownCircle
                              size={16}
                              className="text-emerald-500"
                            />
                          ) : (
                            <ArrowUpCircle size={16} className="text-red-500" />
                          )}
                          <span
                            className={
                              m.type === "Stock In"
                                ? "text-emerald-600 dark:text-emerald-400 text-sm font-semibold"
                                : "text-red-600 dark:text-red-400 text-sm font-semibold"
                            }
                          >
                            {m.type}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {m.type === "Stock In" ? "+" : "-"}
                          {m.quantity}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="neutral">
                          {category?.name || "N/A"}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 italic max-w-xs truncate">
                        {m.note || "-"}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-12 text-center text-slate-400 italic"
                  >
                    No movements found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default StockMovementPage;
