import React, { useEffect, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { Users, Store, DollarSign, LayoutDashboard, Loader2 } from "lucide-react";
import {
  getAllUsers,
  getAllOwners,
  getAllPayments,
  getAdminDashboardStats,
} from "../services/admin";

const Admin = () => {
  const location = useLocation();
  const currentTab = useMemo(() => {
    const pathParts = location.pathname.split("/");
    return pathParts[pathParts.length - 1] || "admin"; // 'users', 'owners', 'payments' or 'admin'
  }, [location.pathname]);

  const [loading, setLoading] = useState(true);
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [owners, setOwners] = useState([]);
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState("");

  // ✅ get data based on active tab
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
          console.log(data)
        } else if (currentTab === "owners") {
          const data = await getAllOwners();
          setOwners(data);
          console.log(data);
        } else if (currentTab === "payments") {
          const data = await getAllPayments();
          setPayments(data);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [currentTab]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Loader2 className="animate-spin text-orange-500 w-10 h-10" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 font-semibold mt-10">{error}</div>
    );
  }

  // ✅ Dashboard Section
  const DashboardSection = () => (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <div className="flex items-center gap-4">
          <Users className="text-orange-500 w-8 h-8" />
          <div>
            <h3 className="text-gray-600 dark:text-gray-900 font-medium">Total Users</h3>
            <p className="text-2xl font-bold">{dashboard?.stats?.totalUsers || 0}</p>
          </div>
        </div>
      </div>
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <div className="flex items-center gap-4">
          <Store className="text-orange-500 w-8 h-8" />
          <div>
            <h3 className="text-gray-600 dark:text-gray-300 font-medium">Total Owners</h3>
            <p className="text-2xl font-bold">{dashboard?.stats?.totalOwners || 0}</p>
          </div>
        </div>
      </div>
      <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
        <div className="flex items-center gap-4">
          <DollarSign className="text-orange-500 w-8 h-8" />
          <div>
            <h3 className="text-gray-600 dark:text-gray-300 font-medium">Total Revenue</h3>
            <p className="text-2xl font-bold">Br {dashboard?.stats?.totalRevenue || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );

  // ✅ Users Section
  const UsersSection = () => (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-orange-500 flex items-center gap-2">
        <Users className="w-5 h-5" /> Registered Users
      </h2>
      <table className="min-w-full text-sm text-left">
        <thead>
          <tr className="border-b text-gray-700 dark:text-gray-300">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
            <th className="p-3">Verified</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id} className="border-b hover:bg-orange-50 dark:hover:bg-gray-700">
              <td className="p-3">{u.name}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3 capitalize">{u.role}</td>
              <td className="p-3">{u.isAccountVerified ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // ✅ Owners Section
  const OwnersSection = () => (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4 text-orange-500 flex items-center gap-2">
        <Store className="w-5 h-5" /> Bakery Owners
      </h2>
      <table className="min-w-full text-sm text-left">
        <thead>
          <tr className="border-b text-gray-700 dark:text-gray-300">
            <th className="p-3">Company</th>
            <th className="p-3">Owner Name</th>
            <th className="p-3">Location</th>
            <th className="p-3">Verified</th>
          </tr>
        </thead>
        <tbody>
          {owners.map((o) => (
            <tr key={o._id} className="border-b hover:bg-orange-50 dark:hover:bg-gray-700">
              <td className="p-3">{o.companyName}</td>
              <td className="p-3">{o.user?.name || "—"}</td>
              <td className="p-3">{o.location || "N/A"}</td>
              <td className="p-3">{o.companyVerified ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // ✅ Payments Section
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
            <tr key={p._id} className="border-b hover:bg-orange-50 dark:hover:bg-gray-700">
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

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-900 flex items-center gap-3">
          {currentTab === "users" && <Users className="text-orange-500" />}
          {currentTab === "owners" && <Store className="text-orange-500" />}
          {currentTab === "payments" && <DollarSign className="text-orange-500" />}
          {(currentTab === "admin" || currentTab === "dashboard") && (
            <LayoutDashboard className="text-orange-500" />
          )}
          {currentTab === "admin"
            ? "Admin Dashboard"
            : currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}
        </h1>
      </div>

      {currentTab === "admin" && <DashboardSection />}
      {currentTab === "users" && <UsersSection />}
      {currentTab === "owners" && <OwnersSection />}
      {currentTab === "payments" && <PaymentsSection />}
    </div>
  );
};

export default Admin;