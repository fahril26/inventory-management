import { useState, useMemo, useEffect } from "react";
import {
  Plus,
  Search,
  FileDown,
  Edit2,
  Trash2,
  ArrowDownCircle,
  ArrowUpCircle,
  Package,
} from "lucide-react";
import { toast } from "react-hot-toast";
import Modal from "../components/organisms/Modal";
import useInventoryStore from "../store/useInventoryStore";
import useAuthStore from "../store/useAuthStore";
import { Button } from "../components/atoms/Button";
import { Input } from "../components/atoms/Input";
import { Badge } from "../components/atoms/Badge";
import { ProductForm } from "../components/organisms/ProductForm";
import { StockAdjustmentForm } from "../components/organisms/StockAdjustmentForm";
import { FeedbackInfo } from "../components/molecules/FeedbackInfo";
import { ConfirmationDialog } from "../components/molecules/ConfirmationDialog";

import { Pagination } from "../components/molecules/Pagination";

const ProductListPage = () => {
  const { user } = useAuthStore();
  const {
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    addStockMovement,
  } = useInventoryStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    title: "",
    message: "",
    type: "success",
  });

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [stockType, setStockType] = useState("Stock In");

  const isAdmin = user?.role === "Admin";

  const allFilteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [products, searchTerm]);

  const totalPages = Math.ceil(allFilteredProducts.length / itemsPerPage);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return allFilteredProducts.slice(start, start + itemsPerPage);
  }, [allFilteredProducts, currentPage]);

  // Reset to first page when searching
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const showFeedback = (title, message, type = "success") => {
    setFeedbackData({ title, message, type });
    setIsFeedbackModalOpen(true);
  };

  const handleAddEditProduct = (data) => {
    try {
      const productPayload = {
        ...data,
        categoryId: parseInt(data.categoryId),
        price: parseFloat(data.price),
        stock: parseInt(data.stock),
      };

      if (selectedProduct) {
        updateProduct(selectedProduct.id, productPayload);
        toast.success("Product updated successfully!");
        showFeedback(
          "Update Successful",
          `${data.name} has been updated in the inventory.`,
        );
      } else {
        addProduct({
          ...productPayload,
          status:
            productPayload.stock > 15
              ? "In Stock"
              : productPayload.stock > 0
                ? "Low Stock"
                : "Out of Stock",
        });
        toast.success("Product added successfully!");
        showFeedback(
          "Product Added",
          `New product ${data.name} is now available.`,
        );
      }
      setIsAddModalOpen(false);
      setSelectedProduct(null);
    } catch (err) {
      toast.error("Process failed");
      showFeedback(
        "Operation Failed",
        "Could not save product data. Please try again.",
        "error",
      );
    }
  };

  const handleStockAdjustment = (data) => {
    const qty = parseInt(data.quantity);

    if (stockType === "Stock Out" && qty > selectedProduct.stock) {
      showFeedback(
        "Insufficient Stock",
        `Cannot remove ${qty} units. Only ${selectedProduct.stock} units available for ${selectedProduct.name}.`,
        "error",
      );
      return;
    }

    try {
      addStockMovement({
        productId: selectedProduct.id,
        type: stockType,
        quantity: qty,
        note: data.note,
      });
      toast.success(`${stockType} recorded!`);
      showFeedback(
        "Stock Updated",
        `Stok level for ${selectedProduct.name} has been successfully modified.`,
      );
      setIsStockModalOpen(false);
      setSelectedProduct(null);
    } catch (err) {
      toast.error("Failed to update stock");
    }
  };

  const openAddModal = (product = null) => {
    setSelectedProduct(product);
    setIsAddModalOpen(true);
  };

  const openStockModal = (product, type) => {
    setSelectedProduct(product);
    setStockType(type);
    setIsStockModalOpen(true);
  };

  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteProduct = () => {
    try {
      deleteProduct(selectedProduct.id);
      toast.success("Product permanentely removed");
      showFeedback(
        "Purge Successful",
        `${selectedProduct.name} has been erased from the system catalog.`,
      );
      setIsDeleteModalOpen(false);
      setSelectedProduct(null);
    } catch (err) {
      toast.error("Deletion failed");
    }
  };

  const handleExport = () => {
    const csvContent = products
      .map((p) => `${p.name},${p.price},${p.stock},${p.status}`)
      .join("\n");
    const blob = new Blob([`Name,Price,Stock,Status\n${csvContent}`], {
      type: "text/csv",
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inventory_report.csv";
    a.click();
    toast.success("Report downloaded");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-['Outfit']">
            Inventory Management
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Real-time control over your product catalog and stock
          </p>
        </div>

        <div className="flex gap-3">
          {isAdmin && (
            <Button
              variant="outline"
              leftIcon={<FileDown size={18} />}
              onClick={handleExport}
            >
              Export CSV
            </Button>
          )}
          {isAdmin && (
            <Button
              leftIcon={<Plus size={18} />}
              onClick={() => openAddModal()}
            >
              New Product
            </Button>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <Input
            placeholder="Search products by name..."
            className="md:w-80"
            leftIcon={<Search size={18} />}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider font-bold">
                <th className="px-6 py-4">Product Details</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-center">Unit Price</th>
                <th className="px-6 py-4 text-center">In Stock</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedProducts.map((p) => {
                const category = categories.find(
                  (c) => c.id === parseInt(p.categoryId),
                );
                return (
                  <tr
                    key={p.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {p.name}
                      </p>
                      <p className="text-xs text-slate-400">
                        ID: PRD-{p.id.toString().padStart(4, "0")}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                      <Badge
                        variant="neutral"
                        className="bg-slate-100 dark:bg-slate-800 border-none"
                      >
                        {category?.name || "Uncategorized"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-center dark:text-slate-200">
                      $
                      {p.price.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-center dark:text-white">
                      {p.stock}
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          p.stock > 15
                            ? "success"
                            : p.stock > 0
                              ? "warning"
                              : "danger"
                        }
                      >
                        {p.stock > 15
                          ? "Healthy"
                          : p.stock > 0
                            ? "Low"
                            : "Stockout"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {isAdmin && (
                          <button
                            className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                            onClick={() => openAddModal(p)}
                            title="Edit"
                          >
                            <Edit2 size={16} />
                          </button>
                        )}
                        <button
                          className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all"
                          onClick={() => openStockModal(p, "Stock In")}
                          title="Stock In"
                        >
                          <ArrowDownCircle size={16} />
                        </button>
                        <button
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                          onClick={() => openStockModal(p, "Stock Out")}
                          title="Stock Out"
                        >
                          <ArrowUpCircle size={16} />
                        </button>
                        {isAdmin && (
                          <button
                            className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 transition-all"
                            onClick={() => openDeleteModal(p)}
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {allFilteredProducts.length === 0 && (
            <div className="py-12 text-center text-slate-400 italic">
              No products found matching your search.
            </div>
          )}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={
          selectedProduct ? "Update Product Details" : "Register New Product"
        }
      >
        <ProductForm
          initialData={selectedProduct}
          categories={categories}
          onSubmit={handleAddEditProduct}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isStockModalOpen}
        onClose={() => setIsStockModalOpen(false)}
        title={stockType}
      >
        <StockAdjustmentForm
          product={selectedProduct}
          type={stockType}
          onSubmit={handleStockAdjustment}
          onCancel={() => setIsStockModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
        size="sm"
      >
        <ConfirmationDialog
          title="Delete Product?"
          message={`Are you sure you want to remove ${selectedProduct?.name}? this action cannot be undone.`}
          onConfirm={handleDeleteProduct}
          onCancel={() => setIsDeleteModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        title="Operation Insight"
        size="sm"
      >
        <FeedbackInfo
          {...feedbackData}
          onConfirm={() => setIsFeedbackModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default ProductListPage;
