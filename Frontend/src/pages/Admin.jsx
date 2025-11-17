import React, { useEffect, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import {
  Users,
  Store,
  DollarSign,
  LayoutDashboard,
  Loader2,
  Trash2,
  Eye,
  CheckCircle,
} from "lucide-react";

import {
  getAllUsers,
  getAllOwners,
  getAllPayments,
  getAdminDashboardStats,
  deleteUser,
  deleteAllUsers,
  verifyCompany,
  getSingleUser,
  getSingleOwner,
} from "../services/admin";

const Admin = () => {
  const location = useLocation();
  const currentTab = useMemo(() => {
    const pathParts = location.pathname.split("/");
    return pathParts[pathParts.length - 1] || "admin";
  }, [location.pathname]);

  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [owners, setOwners] = useState([]);
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState("");

  // Modal states
  const [modalData, setModalData] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (data) => {
    setModalData(data);
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  // ========================================
  // LOAD DATA BASED ON TAB
  // ========================================
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError("");

      try {
        if (currentTab === "admin" || currentTab === "dashboard") {
          const data = await getAdminDashboardStats();
          setDashboard(data);
        } else if (currentTab === "users") {
          const data = await getAllUsers();
          setUsers(data);
        } else if (currentTab === "owners") {
          const data = await getAllOwners();
          setOwners(data);
        } else if (currentTab === "payments") {
          const data = await getAllPayments();
          setPayments(data);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch data.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentTab]);

  // ========================================
  // ACTION HANDLERS
  // ========================================
  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await deleteUser(id);
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      console.log(err);
      alert("Failed to delete user");
    }
  };

  const handleDeleteAllUsers = async () => {
    if (!window.confirm("Delete ALL users? This cannot be undone.")) return;

    try {
      await deleteAllUsers();
      setUsers([]);
    } catch (err) {
      console.error(err);
      alert("Failed to delete users");
    }
  };

  const handleVerifyCompany = async (id) => {
    try {
      await verifyCompany(id);
      setOwners(
        owners.map((o) =>
          o._id === id ? { ...o, companyVerified: true } : o
        )
      );
    } catch (err) {
      console.log(err);
      alert("Failed to verify company");
    }
  };

  const handleViewUser = async (id) => {
    const data = await getSingleUser(id);
    openModal(data);
  };

  const handleViewOwner = async (id) => {
    const data = await getSingleOwner(id);
    openModal(data);
  };

  // ========================================
  // LOADING
  // ========================================
  if (loading)
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Loader2 className="animate-spin text-orange-500 w-10 h-10" />
      </div>
    );

  // ========================================
  // ERROR
  // ========================================
  if (error)
    return (
      <div className="text-center text-red-500 font-semibold mt-10">{error}</div>
    );

  // ========================================
  // SECTIONS
  // ========================================

  // DASHBOARD -----------------
  const DashboardSection = () => (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Users */}
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <div className="flex items-center gap-4">
          <Users className="text-orange-500 w-8 h-8" />
          <div>
            <h3 className="text-gray-600 dark:text-gray-300 font-medium">
              Total Users
            </h3>
            <p className="text-2xl font-bold">
              {dashboard?.stats?.totalUsers || 0}
            </p>
          </div>
        </div>
      </div>

      {/* Owners */}
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <div className="flex items-center gap-4">
          <Store className="text-orange-500 w-8 h-8" />
          <div>
            <h3 className="text-gray-600 dark:text-gray-300 font-medium">
              Total Owners
            </h3>
            <p className="text-2xl font-bold">
              {dashboard?.stats?.totalOwners || 0}
            </p>
          </div>
        </div>
      </div>

      {/* Revenue */}
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <div className="flex items-center gap-4">
          <DollarSign className="text-orange-500 w-8 h-8" />
          <div>
            <h3 className="text-gray-600 dark:text-gray-300 font-medium">
              Revenue
            </h3>
            <p className="text-2xl font-bold">
              Br {dashboard?.stats?.totalRevenue || 0}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // USERS -----------------
  const UsersSection = () => (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold text-orange-500 flex items-center gap-2">
          <Users className="w-5 h-5" /> Registered Users
        </h2>
        <button
          onClick={handleDeleteAllUsers}
          className="bg-red-600 text-white px-4 py-2 text-sm rounded-lg"
        >
          Delete All Users
        </button>
      </div>

      <table className="min-w-full text-sm text-left">
        <thead>
          <tr className="border-b text-gray-700 dark:text-gray-300">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
            <th className="p-3">Verified</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u._id} className="border-b hover:bg-orange-50">
              <td className="p-3">{u.name}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3 capitalize">{u.role}</td>
              <td className="p-3">{u.isAccountVerified ? "✅" : "❌"}</td>
              <td className="p-3 flex gap-3">
                <Eye
                  className="text-blue-500 cursor-pointer"
                  onClick={() => handleViewUser(u._id)}
                />
                <Trash2
                  className="text-red-500 cursor-pointer"
                  onClick={() => handleDeleteUser(u._id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // OWNERS -----------------
  const OwnersSection = () => (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-orange-500 flex items-center gap-2">
        <Store className="w-5 h-5" /> Bakery Owners
      </h2>

      <table className="min-w-full text-sm text-left">
        <thead>
          <tr className="border-b text-gray-700 dark:text-gray-300">
            <th className="p-3">Company</th>
            <th className="p-3">Owner</th>
            <th className="p-3">Location</th>
            <th className="p-3">Verified</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {owners.map((o) => (
            <tr key={o._id} className="border-b hover:bg-orange-50">
              <td className="p-3">{o.companyName}</td>
              <td className="p-3">{o.user?.name}</td>
              <td className="p-3">{o.location || "N/A"}</td>
              <td className="p-3">{o.companyVerified ? "✅" : "❌"}</td>

              <td className="p-3 flex gap-3">
                <Eye
                  className="text-blue-500 cursor-pointer"
                  onClick={() => handleViewOwner(o._id)}
                />

                {!o.companyVerified && (
                  <CheckCircle
                    className="text-green-500 cursor-pointer"
                    onClick={() => handleVerifyCompany(o._id)}
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // PAYMENTS -----------------
  const PaymentsSection = () => (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-orange-500 flex items-center gap-2">
        <DollarSign className="w-5 h-5" /> Payments
      </h2>
      <table className="min-w-full text-sm text-left">
        <thead>
          <tr className="border-b text-gray-700 dark:text-gray-300">
            <th className="p-3">Customer</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Status</th>
            <th className="p-3">Paid At</th>
          </tr>
        </thead>

        <tbody>
          {payments?.payments.map((p) => (
            <tr key={p._id} className="border-b hover:bg-orange-50">
              <td className="p-3">{p.customer?.name || "—"}</td>
              <td className="p-3">Br {p.amount}</td>
              <td className="p-3">
                {p.payment?.isPaid ? (
                  <span className="text-green-500">Paid</span>
                ) : (
                  <span className="text-red-500">Unpaid</span>
                )}
              </td>
              <td className="p-3">
                {p.payment?.paidAt
                  ? new Date(p.payment.paidAt).toLocaleDateString()
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // ========================================
  // MODAL VIEW DETAILS
  // ========================================
  const DetailsModal = () =>
    modalOpen && (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-[90%] max-w-md shadow-xl">
          <h2 className="text-xl font-bold text-orange-500 mb-4">Details</h2>

          <pre className="text-sm bg-gray-100 dark:bg-gray-900 p-3 rounded-lg overflow-auto max-h-80">
            {JSON.stringify(modalData, null, 2)}
          </pre>

          <button
            onClick={closeModal}
            className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg w-full"
          >
            Close
          </button>
        </div>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-8">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 ">
          {currentTab === "admin" && "Admin Dashboard"}
          {currentTab === "users" && "Users"}
          {currentTab === "owners" && "Owners"}
          {currentTab === "payments" && "Payments"}
        </h1>
      </div>

      {/* Sections */}
      {currentTab === "admin" && <DashboardSection />}
      {currentTab === "users" && <UsersSection />}
      {currentTab === "owners" && <OwnersSection />}
      {currentTab === "payments" && <PaymentsSection />}

      {/* Details Modal */}
      <DetailsModal />
    </div>
  );
};

export default Admin;