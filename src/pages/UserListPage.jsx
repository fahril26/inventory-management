import { useState, useMemo, useEffect } from "react";
import { Plus, Search, Edit2, Shield, ShieldAlert } from "lucide-react";
import { toast } from "react-hot-toast";
import useInventoryStore from "../store/useInventoryStore";
import useAuthStore from "../store/useAuthStore";
import { Button } from "../components/atoms/Button";
import { Input } from "../components/atoms/Input";
import { Badge } from "../components/atoms/Badge";
import Modal from "../components/organisms/Modal";
import { UserForm } from "../components/organisms/UserForm";
import { FeedbackInfo } from "../components/molecules/FeedbackInfo";
import { Pagination } from "../components/molecules/Pagination";

const UserListPage = () => {
  const { user: currentUser } = useAuthStore();
  const { users, addUser, updateUser } = useInventoryStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    title: "",
    message: "",
    type: "success",
  });

  const allFilteredUsers = useMemo(() => {
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [users, searchTerm]);

  const totalPages = Math.ceil(allFilteredUsers.length / itemsPerPage);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return allFilteredUsers.slice(start, start + itemsPerPage);
  }, [allFilteredUsers, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const showFeedback = (title, message, type = "success") => {
    setFeedbackData({ title, message, type });
    setIsFeedbackModalOpen(true);
  };

  const handleAddEditUser = (data) => {
    try {
      if (selectedUser) {
        updateUser(selectedUser.id, data);
        toast.success("Account updated!");
        showFeedback(
          "Update Successful",
          `User permissions for ${data.name} have been updated.`,
        );
      } else {
        addUser(data);
        toast.success("User onboarded!");
        showFeedback(
          "Onboarding Complete",
          `A new account for ${data.name} has been successfully activated.`,
        );
      }
      setIsModalOpen(false);
      setSelectedUser(null);
    } catch (err) {
      toast.error("Operation failed");
      showFeedback(
        "Error",
        "Could not process user data. Please try again.",
        "error",
      );
    }
  };

  const openModal = (user = null) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  if (currentUser?.role !== "Admin") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] text-center p-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="p-6 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 mb-6 animate-pulse">
          <ShieldAlert size={64} />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3 font-['Outfit']">
          Restricted Access
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
          The User Management module is reserved for system administrators.
          Please coordinate with your IT department if you require elevated
          privileges.
        </p>
        <Button
          className="mt-8"
          variant="outline"
          onClick={() => window.history.back()}
        >
          Return to Previous
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-['Outfit']">
            Personnel Directory
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Audit and manage system access for your organization
          </p>
        </div>

        <Button leftIcon={<Plus size={18} />} onClick={() => openModal()}>
          Onboard New User
        </Button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <Input
            placeholder="Search by name, email, or role..."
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
                <th className="px-6 py-4">User Identity</th>
                <th className="px-6 py-4">Permissions</th>
                <th className="px-6 py-4">Current Status</th>
                <th className="px-6 py-4 text-right">Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paginatedUsers.map((u) => (
                <tr
                  key={u.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold border-2 border-white dark:border-slate-800 shadow-sm">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tight">
                          {u.name}
                        </p>
                        <p className="text-xs text-slate-500 font-medium">
                          {u.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg w-fit border border-slate-200 dark:border-slate-700">
                      <Shield
                        size={14}
                        className={
                          u.role === "Admin"
                            ? "text-primary-600"
                            : "text-slate-400"
                        }
                      />
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                        {u.role.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={u.status === "Active" ? "success" : "danger"}
                      className="rounded-full px-3"
                    >
                      {u.status === "Active" ? "Operational" : "Suspended"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      className="p-2.5 rounded-xl text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all border border-transparent hover:border-blue-100 dark:hover:border-blue-900/50"
                      onClick={() => openModal(u)}
                    >
                      <Edit2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {allFilteredUsers.length === 0 && (
            <div className="py-12 text-center text-slate-400 italic font-medium">
              Identity search yielded no results.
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
        title={selectedUser ? "Modify User Identity" : "Onboard Personnel"}
      >
        <UserForm
          initialData={selectedUser}
          onSubmit={handleAddEditUser}
          onCancel={closeModal}
        />
      </Modal>

      <Modal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        title="Identity Insight"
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

export default UserListPage;
