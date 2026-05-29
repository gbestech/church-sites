import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  Mic,
  BookOpen,
  Users,
  LogOut,
  Menu,
  X,
  Church,
  UserPlus,
  UserCircle,
} from "lucide-react";
import { toast } from "react-hot-toast";
import authService from "../services/authService";

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    toast.success("Logged out successfully");
    navigate("/admin-login");
  };

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: Calendar, label: "Events", path: "/admin/events" },
    { icon: Mic, label: "Sermons", path: "/admin/sermons" },
    { icon: BookOpen, label: "Blog Posts", path: "/admin/blog" },
    { icon: Users, label: "Users", path: "/admin/users" },
    { icon: UserCircle, label: "Team Members", path: "/admin/members" },
    { icon: UserPlus, label: "Register User", path: "/admin/register" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-20"} bg-church-navy text-white transition-all duration-300 fixed h-full z-20`}
      >
        <div className="p-4 flex items-center justify-between border-b border-white/20">
          {sidebarOpen && (
            <div className="flex items-center space-x-2">
              <Church className="h-6 w-6 text-church-gold" />
              <span className="font-bold">Admin Panel</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-white/10 rounded"
          >
            {sidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        <nav className="mt-6">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-white/10 transition-colors"
            >
              <item.icon className="h-5 w-5" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 mt-8 hover:bg-red-600 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div
        className={`${sidebarOpen ? "ml-64" : "ml-20"} flex-1 transition-all duration-300`}
      >
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
