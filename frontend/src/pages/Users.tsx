// users.tsx

import { useState } from "react";
import Layout from "../components/Layout";

// Defines the structure for a user record.
type UserRecord = {
  UserID: string;
  Name: string;
  Email: string;
  Role: "Admin" | "Teacher" | "Staff" | "Student";
  Status: "Active" | "Inactive";
  LastLogin: string;
};

export default function Users() {
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // More detailed mock data for users
  const usersData: UserRecord[] = [
    { UserID: "U001", Name: "Admin User", Email: "admin@school.com", Role: "Admin", Status: "Active", LastLogin: "2024-07-28 10:30 AM" },
    { UserID: "U002", Name: "Priya Sharma", Email: "priya.sharma@school.com", Role: "Teacher", Status: "Active", LastLogin: "2024-07-27 09:15 AM" },
    { UserID: "U003", Name: "Rahul Verma", Email: "rahul.verma@school.com", Role: "Teacher", Status: "Inactive", LastLogin: "2024-07-10 03:00 PM" },
    { UserID: "U004", Name: "Deepak Gupta", Email: "deepak.gupta@school.com", Role: "Staff", Status: "Active", LastLogin: "2024-07-28 11:00 AM" },
    { UserID: "U005", Name: "Ananya Singh", Email: "ananya.s@school.com", Role: "Student", Status: "Active", LastLogin: "2024-07-28 08:00 AM" },
    { UserID: "U006", Name: "Vikram Yadav", Email: "vikram.y@school.com", Role: "Student", Status: "Inactive", LastLogin: "2024-06-01 10:00 AM" },
  ];

  // Filtering logic
  const filteredUsers = usersData.filter(u =>
    (!roleFilter || u.Role === roleFilter) &&
    (!statusFilter || u.Status === statusFilter) &&
    (!searchTerm || u.Name.toLowerCase().includes(searchTerm.toLowerCase()) || u.Email.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const uniqueRoles = Array.from(new Set(usersData.map(u => u.Role)));

  // User statistics
  const userStats = {
    totalUsers: usersData.length,
    activeUsers: usersData.filter(u => u.Status === "Active").length,
    admins: usersData.filter(u => u.Role === "Admin").length,
    teachers: usersData.filter(u => u.Role === "Teacher").length,
    staff: usersData.filter(u => u.Role === "Staff").length,
    students: usersData.filter(u => u.Role === "Student").length,
  };

  // Helper for status badge styling
  const getStatusBadge = (status: string) => {
    const styles = {
      Active: "bg-green-100 text-green-800",
      Inactive: "bg-red-100 text-red-800",
    };
    return styles[status as keyof typeof styles] || "bg-gray-100 text-gray-800";
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage school accounts, roles, and access permissions.
            </p>
          </div>
          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
              Add New User
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
              Export User Data
            </button>
          </div>
        </div>

        {/* User Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Total Users</p>
            <p className="text-2xl font-bold text-gray-900">{userStats.totalUsers}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Active Users</p>
            <p className="text-2xl font-bold text-green-600">{userStats.activeUsers}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Admins</p>
            <p className="text-2xl font-bold text-purple-600">{userStats.admins}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Teachers</p>
            <p className="text-2xl font-bold text-blue-600">{userStats.teachers}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Staff</p>
            <p className="text-2xl font-bold text-yellow-600">{userStats.staff}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Students</p>
            <p className="text-2xl font-bold text-indigo-600">{userStats.students}</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Roles</option>
              {uniqueRoles.map(role => <option key={role} value={role}>{role}</option>)}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <button
              onClick={() => { setRoleFilter(""); setStatusFilter(""); setSearchTerm(""); }}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Login</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map(u => (
                  <tr key={u.UserID} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{u.Name}</div>
                      <div className="text-sm text-gray-500">{u.Email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{u.Role}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(u.Status)}`}>
                          {u.Status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{u.LastLogin}</td>
                    <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <button className="text-blue-600 hover:text-blue-900">Edit</button>
                        <button className="text-red-600 hover:text-red-900">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredUsers.length === 0 && (
                <div className="text-center py-12">
                     <div className="text-gray-400 text-6xl mb-4">🚫</div>
                     <h3 className="text-lg font-semibold text-gray-900">No Users Found</h3>
                     <p className="text-gray-500">Adjust your filters or add a new user to get started.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}