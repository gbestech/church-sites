import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Users, User, Mail, Calendar, Shield } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../services/api";

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    fetchUsers();
    const profile = JSON.parse(localStorage.getItem("user_profile") || "{}");
    setUserRole(profile.role);
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get("/auth/users/");
      setUsers(response.data);
    } catch (error) {
      toast.error("Failed to fetch users");
    }
  };

  const updateRole = async (userId, newRole) => {
    if (userRole !== "admin") {
      toast.error("Only admin can change roles");
      return;
    }
    try {
      await api.put(`/auth/users/${userId}/update_role/`, { role: newRole });
      toast.success("User role updated");
      fetchUsers();
    } catch (error) {
      toast.error("Failed to update role");
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-700";
      case "pastor":
        return "bg-purple-100 text-purple-700";
      case "staff":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Users</h1>
        <p className="text-gray-600 mt-1">
          View and manage church staff accounts
        </p>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Joined
                </th>
                {userRole === "admin" && (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="bg-church-primary rounded-full p-2">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {user.first_name} {user.last_name}
                        </div>
                        <div className="text-sm text-gray-500">
                          @{user.username}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{user.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${getRoleBadgeColor(user.profile?.role || "staff")}`}
                    >
                      {user.profile?.role_display || "Staff"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">
                        {new Date(user.date_joined).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  {userRole === "admin" && (
                    <td className="px-6 py-4">
                      <select
                        value={user.profile?.role || "staff"}
                        onChange={(e) => updateRole(user.id, e.target.value)}
                        className="text-sm border rounded-lg px-2 py-1"
                      >
                        <option value="staff">Staff</option>
                        <option value="pastor">Pastor</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {userRole === "admin" && (
        <div className="mt-6 bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
            <Shield className="w-4 h-4 mr-2" />
            Admin Note
          </h3>
          <p className="text-sm text-blue-700">
            As admin, you can change user roles. Pastors can create staff
            members from the Register User page.
          </p>
        </div>
      )}
    </AdminLayout>
  );
};

export default UsersManagement;
