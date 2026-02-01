import { useState, useMemo, useEffect } from "react";
import { Plus, Search, Edit2, Trash2, Tags } from "lucide-react";
import { toast } from "react-hot-toast";
import useInventoryStore from "../store/useInventoryStore";
import useAuthStore from "../store/useAuthStore";
import { Button } from "../components/atoms/Button";
import { Input } from "../components/atoms/Input";
import Modal from "../components/organisms/Modal";
import { CategoryForm } from "../components/organisms/CategoryForm";
import { FeedbackInfo } from "../components/molecules/FeedbackInfo";
import { Pagination } from "../components/molecules/Pagination";
import { ConfirmationDialog } from "../components/molecules/ConfirmationDialog";

const CategoryListPage = () => {
  const { user } = useAuthStore();
  const { categories, products, addCategory, updateCategory, deleteCategory } =
    useInventoryStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    title: "",
    message: "",
    type: "success",
  });

  const isAdmin = user?.role === "Admin";

  const allFilteredCategories = useMemo(() => {
    return categories.filter((c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [categories, searchTerm]);

  const totalPages = Math.ceil(allFilteredCategories.length / itemsPerPage);

  const paginatedCategories = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return allFilteredCategories.slice(start, start + itemsPerPage);
  }, [allFilteredCategories, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const showFeedback = (title, message, type = "success") => {
    setFeedbackData({ title, message, type });
    setIsFeedbackModalOpen(true);
  };

  const handleAddEditCategory = (data) => {
    try {
      if (selectedCategory) {
        updateCategory(selectedCategory.id, data);
        toast.success("Category updated!");
        showFeedback(
          "Update Successful",
          `The category "${data.name}" has been successfully modified.`,
        );
      } else {
        addCategory(data);
        toast.success("Category added!");
        showFeedback(
          "Category Created",
          `New classification "${data.name}" is now available for products.`,
        );
      }
      setIsModalOpen(false);
      setSelectedCategory(null);
    } catch (err) {
      toast.error("Operation failed");
      showFeedback(
        "Error",
        "Could not process category action. Please try again.",
        "error",
      );
    }
  };

  const openModal = (category = null) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  const openDeleteModal = (category) => {
    setSelectedCategory(category);

    // Safety check: is category linked to any products?
    const hasProducts = products.some((p) => p.categoryId === category.id);

    if (hasProducts) {
      showFeedback(
        "Deletion Blocked",
        `Category "${category.name}" cannot be removed because it still contains products. Please delete or reassign products first.`,
        "error",
      );
      return;
    }

    setIsDeleteModalOpen(true);
  };

  const handleDeleteCategory = () => {
    try {
      deleteCategory(selectedCategory.id);
      toast.success("Category deleted");
      showFeedback(
        "Removal Successful",
        `The category ${selectedCategory.name} has been purged.`,
      );
      setIsDeleteModalOpen(false);
      setSelectedCategory(null);
    } catch (err) {
      toast.error("Process failed");
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCategory(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-['Outfit']">
            Classifications
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Organize your product catalog into logical groups
          </p>
        </div>

        {isAdmin && (
          <Button leftIcon={<Plus size={18} />} onClick={() => openModal()}>
            New Category
          </Button>
        )}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <Input
            placeholder="Search categories..."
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
                <th className="px-6 py-4">Category Name</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Created Date</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedCategories.map((c) => (
                <tr
                  key={c.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
                        <Tags size={20} />
                      </div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {c.name}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs truncate">
                    {c.description || "No description provided."}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-500">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {isAdmin && (
                        <button
                          className="p-2 rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                          onClick={() => openModal(c)}
                          title="Edit"
                        >
                          <Edit2 size={16} />
                        </button>
                      )}
                      {isAdmin && (
                        <button
                          className="p-2 rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 transition-all"
                          onClick={() => openDeleteModal(c)}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {allFilteredCategories.length === 0 && (
            <div className="py-12 text-center text-slate-400 italic">
              No categories found.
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
        isOpen={isModalOpen}
        onClose={closeModal}
        title={selectedCategory ? "Modify Category" : "Establish New Category"}
      >
        <CategoryForm
          initialData={selectedCategory}
          onSubmit={handleAddEditCategory}
          onCancel={closeModal}
        />
      </Modal>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
        size="sm"
      >
        <ConfirmationDialog
          title="Delete Category?"
          message={`Are you sure you want to remove the category "${selectedCategory?.name}"? this action cannot be undone.`}
          onConfirm={handleDeleteCategory}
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

export default CategoryListPage;
