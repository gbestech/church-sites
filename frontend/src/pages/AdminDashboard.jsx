import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  Plus,
  Calendar,
  Mic,
  BookOpen,
  Users,
  UserPlus,
  Eye,
  Download,
  FileSpreadsheet,
  Heart,
  Upload,
  X,
  RefreshCw,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import authService from "../services/authService";
import AdminLayout from "../components/AdminLayout";
import api from "../services/api";

const AdminDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    events: 0,
    sermons: 0,
    blog: 0,
    users: 0,
    members: 0,
    donations: 0,
    totalDonations: 0,
  });
  const [downloading, setDownloading] = useState(false);
  const [donationDownloading, setDonationDownloading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [donationError, setDonationError] = useState(null);

  // New state for donations modal
  const [showDonationsModal, setShowDonationsModal] = useState(false);
  const [donationsList, setDonationsList] = useState([]);
  const [loadingDonations, setLoadingDonations] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [donationsPerPage] = useState(10);
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [showDonationDetail, setShowDonationDetail] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
    fetchStats();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await authService.getProfile();
      setProfile(data);
      localStorage.setItem("user_profile", JSON.stringify(data));
    } catch (error) {
      toast.error("Failed to load profile");
    }
  };

  const fetchStats = async () => {
    setRefreshing(true);
    setDonationError(null);

    try {
      const [
        eventsRes,
        sermonsRes,
        blogRes,
        usersRes,
        membersRes,
        donationsRes,
      ] = await Promise.allSettled([
        api.get("/events/"),
        api.get("/sermons/"),
        api.get("/posts/all_posts/"),
        api.get("/auth/users/"),
        api.get("/members/"),
        api.get("/donations/"),
      ]);

      const eventsCount =
        eventsRes.status === "fulfilled" ? eventsRes.value.data.length : 0;
      const sermonsCount =
        sermonsRes.status === "fulfilled" ? sermonsRes.value.data.length : 0;
      const blogCount =
        blogRes.status === "fulfilled" ? blogRes.value.data.length : 0;
      const usersCount =
        usersRes.status === "fulfilled" ? usersRes.value.data.length : 0;
      const membersCount =
        membersRes.status === "fulfilled" ? membersRes.value.data.length : 0;

      let donationsCount = 0;
      let totalDonationsAmount = 0;

      if (donationsRes.status === "fulfilled") {
        const donationsData = donationsRes.value.data;

        if (Array.isArray(donationsData)) {
          donationsCount = donationsData.length;
          setDonationsList(donationsData);

          totalDonationsAmount = donationsData.reduce((sum, donation) => {
            let amount = 0;
            if (donation.amount) {
              amount = parseFloat(donation.amount) || 0;
            } else if (donation.donation_amount) {
              amount = parseFloat(donation.donation_amount) || 0;
            }
            return sum + amount;
          }, 0);
        }
      } else {
        console.error("Failed to fetch donations:", donationsRes.reason);
        setDonationError("Could not load donation data");
      }

      setStats({
        events: eventsCount,
        sermons: sermonsCount,
        blog: blogCount,
        users: usersCount,
        members: membersCount,
        donations: donationsCount,
        totalDonations: totalDonationsAmount,
      });
    } catch (error) {
      console.error("Failed to fetch stats", error);
      toast.error("Failed to load dashboard statistics");
    } finally {
      setRefreshing(false);
    }
  };

  const fetchDonationsDetails = async () => {
    setLoadingDonations(true);
    try {
      const response = await api.get("/donations/");
      let donations = [];

      if (Array.isArray(response.data)) {
        donations = response.data;
      } else if (response.data.results) {
        donations = response.data.results;
      } else if (response.data.data) {
        donations = response.data.data;
      }

      setDonationsList(donations);
      setShowDonationsModal(true);
    } catch (error) {
      console.error("Failed to fetch donations:", error);
      toast.error("Failed to load donations");
    } finally {
      setLoadingDonations(false);
    }
  };

  const viewDonationDetail = (donation) => {
    setSelectedDonation(donation);
    setShowDonationDetail(true);
  };

  // Filter donations based on search
  const filteredDonations = donationsList.filter((donation) => {
    const searchLower = searchTerm.toLowerCase();
    const donorName = donation.is_anonymous
      ? "anonymous"
      : (donation.full_name || donation.name || "").toLowerCase();
    const email = (donation.email || "").toLowerCase();
    const transactionId = (donation.transaction_id || "").toLowerCase();

    return (
      donorName.includes(searchLower) ||
      email.includes(searchLower) ||
      transactionId.includes(searchLower)
    );
  });

  // Pagination
  const indexOfLastDonation = currentPage * donationsPerPage;
  const indexOfFirstDonation = indexOfLastDonation - donationsPerPage;
  const currentDonations = filteredDonations.slice(
    indexOfFirstDonation,
    indexOfLastDonation,
  );
  const totalPages = Math.ceil(filteredDonations.length / donationsPerPage);

  const downloadTeamMembersExcel = async () => {
    setDownloading(true);
    try {
      const response = await api.get("/members/");
      const members = response.data;

      const headers = [
        "S/N",
        "Full Name",
        "Role",
        "Title",
        "Email",
        "Phone",
        "Facebook",
        "Twitter",
        "Instagram",
        "Status",
        "Date Added",
      ];

      const rows = members.map((member, index) => [
        index + 1,
        member.name,
        member.role_display || member.role,
        member.title || "-",
        member.email || "-",
        member.phone || "-",
        member.facebook || "-",
        member.twitter || "-",
        member.instagram || "-",
        member.is_active ? "Active" : "Inactive",
        new Date(member.created_at).toLocaleDateString(),
      ]);

      const csvContent = [
        headers.join(","),
        ...rows.map((row) =>
          row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
        ),
      ].join("\n");

      const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.setAttribute(
        "download",
        `church_team_members_${new Date().toISOString().split("T")[0]}.csv`,
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success(`Downloaded ${members.length} team members successfully!`);
    } catch (error) {
      console.error("Download failed", error);
      toast.error("Failed to download team members");
    } finally {
      setDownloading(false);
    }
  };

  const downloadDonationsExcel = async () => {
    setDonationDownloading(true);
    try {
      const response = await api.get("/donations/");
      let donations = [];

      if (Array.isArray(response.data)) {
        donations = response.data;
      } else if (response.data.results) {
        donations = response.data.results;
      } else if (response.data.data) {
        donations = response.data.data;
      } else {
        donations = [];
      }

      if (donations.length === 0) {
        toast.error("No donations to export");
        setDonationDownloading(false);
        return;
      }

      const headers = [
        "S/N",
        "Donor Name",
        "Email",
        "Phone",
        "Amount (₦)",
        "Donation Type",
        "Payment Method",
        "Is Anonymous",
        "Dedicated To",
        "Message",
        "Status",
        "Transaction ID",
        "Date",
      ];

      const rows = donations.map((donation, index) => [
        index + 1,
        donation.is_anonymous
          ? "Anonymous"
          : donation.full_name || donation.name || "N/A",
        donation.email || "-",
        donation.phone || "-",
        donation.amount || donation.donation_amount || 0,
        donation.donation_type === "one-time"
          ? "One-time"
          : donation.donation_type || "Monthly",
        donation.payment_method || "-",
        donation.is_anonymous ? "Yes" : "No",
        donation.dedicate_to || "-",
        donation.message || "-",
        donation.status || "completed",
        donation.transaction_id || "-",
        new Date(
          donation.created_at || donation.createdAt,
        ).toLocaleDateString(),
      ]);

      const csvContent = [
        headers.join(","),
        ...rows.map((row) =>
          row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","),
        ),
      ].join("\n");

      const blob = new Blob(["\uFEFF" + csvContent], {
        type: "text/csv;charset=utf-8;",
      });

      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.setAttribute(
        "download",
        `church_donations_${new Date().toISOString().split("T")[0]}.csv`,
      );
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success(`Downloaded ${donations.length} donations successfully!`);
    } catch (error) {
      console.error("Download failed", error);
      toast.error("Failed to download donations");
    } finally {
      setDonationDownloading(false);
    }
  };

  const downloadTemplate = () => {
    const headers = [
      "Name*",
      "Role*",
      "Title",
      "Email",
      "Phone",
      "Facebook",
      "Twitter",
      "Instagram",
      "Bio",
      "Order",
    ];

    const sampleRow = [
      "John Doe",
      "pastor",
      "Senior Pastor",
      "john@gracechurch.com",
      "+2348012345678",
      "https://facebook.com/johndoe",
      "https://twitter.com/johndoe",
      "https://instagram.com/johndoe",
      "Leading our congregation with love and faith",
      "1",
    ];

    const csvContent = [
      headers.join(","),
      sampleRow.map((cell) => `"${cell}"`).join(","),
      "",
      "# Role Options: pastor, staff, volunteer",
      "# Name is required, Role is required",
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute("download", "team_members_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success("Template downloaded successfully!");
  };

  const handleFileUpload = async () => {
    if (!uploadFile) {
      toast.error("Please select a file to upload");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append("file", uploadFile);

    try {
      const response = await api.post("/members/upload/", formData, {
        headers: {
          "Content-Type": undefined,
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          setUploadProgress(percentCompleted);
        },
      });

      const { created, updated, errors } = response.data;

      if (errors && errors.length > 0) {
        toast.error(`Uploaded with errors: ${errors.length} issues found`);
        console.error("Upload errors:", errors);
      } else {
        toast.success(
          `Successfully uploaded ${created} members${updated ? `, updated ${updated}` : ""}`,
        );
      }

      await fetchStats();
      setShowUploadModal(false);
      setUploadFile(null);
      setUploadProgress(0);
    } catch (error) {
      console.error("Upload failed", error);
      toast.error(
        error.response?.data?.error ||
          error.response?.data?.message ||
          "Failed to upload members",
      );
    } finally {
      setUploading(false);
    }
  };

  const formatNaira = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const statCards = [
    {
      icon: Calendar,
      label: "Total Events",
      value: stats.events,
      color: "bg-blue-500",
      path: "/admin/events",
    },
    {
      icon: Mic,
      label: "Total Sermons",
      value: stats.sermons,
      color: "bg-purple-500",
      path: "/admin/sermons",
    },
    {
      icon: BookOpen,
      label: "Blog Posts",
      value: stats.blog,
      color: "bg-green-500",
      path: "/admin/blog",
    },
    {
      icon: Users,
      label: "Team Members",
      value: stats.members,
      color: "bg-indigo-500",
      path: "/admin/members",
    },
    {
      icon: Heart,
      label: "Total Donations",
      value: `₦${stats.totalDonations.toLocaleString()}`,
      color: "bg-red-500",
      onClick: () => fetchDonationsDetails(),
    },
    {
      icon: Users,
      label: "System Users",
      value: stats.users,
      color: "bg-orange-500",
      path: "/admin/users",
    },
  ];

  const quickActions = [
    {
      icon: Calendar,
      label: "Create New Event",
      color: "bg-blue-500",
      path: "/admin/events",
      description: "Add upcoming church events",
    },
    {
      icon: Mic,
      label: "Upload Sermon",
      color: "bg-purple-500",
      path: "/admin/sermons",
      description: "Share weekly messages",
    },
    {
      icon: BookOpen,
      label: "Write Blog Post",
      color: "bg-green-500",
      path: "/admin/blog",
      description: "Share church news and devotionals",
    },
    {
      icon: UserPlus,
      label: "Register New User",
      color: "bg-pink-500",
      path: "/admin/register",
      description: "Add staff or pastor accounts",
    },
    {
      icon: Heart,
      label: "View Donations",
      color: "bg-red-500",
      onClick: () => fetchDonationsDetails(),
      description: "View all donations",
    },
    {
      icon: Upload,
      label: "Upload Members",
      color: "bg-cyan-500",
      onClick: () => setShowUploadModal(true),
      description: "Bulk upload team members",
    },
    {
      icon: FileSpreadsheet,
      label: "Export Team Members",
      color: "bg-emerald-500",
      onClick: downloadTeamMembersExcel,
      description: "Download team members to Excel",
    },
  ];

  return (
    <AdminLayout>
      {/* Welcome Section with Refresh Button */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Welcome back,{" "}
              {profile?.user?.first_name || profile?.user?.username}
              {profile && (
                <span className="ml-2 inline-block px-2 py-1 bg-church-gold text-church-navy rounded-full text-xs font-semibold">
                  {profile.role_display}
                </span>
              )}
            </p>
          </div>
          <button
            onClick={fetchStats}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
          >
            <RefreshCw
              className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* Donation Error Alert */}
      {donationError && (
        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">{donationError}</p>
          <button
            onClick={fetchStats}
            className="mt-2 text-sm text-yellow-600 hover:text-yellow-800 font-medium"
          >
            Click to retry
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div
            key={index}
            onClick={() => {
              if (stat.onClick) {
                stat.onClick();
              } else if (stat.path) {
                navigate(stat.path);
              }
            }}
            className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl transition transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">
                  {stat.value}
                </p>
                {stat.label === "Total Donations" && stats.donations > 0 && (
                  <p className="text-xs text-gray-500 mt-1">
                    {stats.donations} donation{stats.donations !== 1 ? "s" : ""}
                  </p>
                )}
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold mb-4 flex items-center">
          <Plus className="w-5 h-5 mr-2 text-church-primary" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-4">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => {
                if (action.onClick) {
                  action.onClick();
                } else if (action.path) {
                  navigate(action.path);
                }
              }}
              disabled={
                (action.label === "Export Team Members" && downloading) ||
                (action.label === "Upload Members" && uploading)
              }
              className="text-left p-4 bg-gray-50 rounded-lg hover:shadow-lg transition group"
            >
              <div
                className={`${action.color} w-10 h-10 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition`}
              >
                {action.label === "Export Team Members" && downloading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : action.label === "Upload Members" && uploading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <action.icon className="w-5 h-5 text-white" />
                )}
              </div>
              <h3 className="font-semibold text-gray-800">{action.label}</h3>
              <p className="text-xs text-gray-500 mt-1">{action.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Eye className="w-5 h-5 mr-2 text-church-primary" />
            Recent Activity
          </h2>
          <div className="space-y-4">
            {stats.events === 0 &&
            stats.sermons === 0 &&
            stats.blog === 0 &&
            stats.donations === 0 ? (
              <div className="border-l-4 border-church-primary pl-4 py-2">
                <p className="text-gray-600">No recent activity yet</p>
                <p className="text-sm text-gray-400">
                  Start by creating your first event or sermon
                </p>
              </div>
            ) : (
              <>
                {stats.events > 0 && (
                  <div className="border-l-4 border-blue-500 pl-4 py-2">
                    <p className="text-gray-600 font-medium">
                      {stats.events} Events created
                    </p>
                    <p className="text-sm text-gray-400">
                      Keep your congregation informed
                    </p>
                  </div>
                )}
                {stats.sermons > 0 && (
                  <div className="border-l-4 border-purple-500 pl-4 py-2">
                    <p className="text-gray-600 font-medium">
                      {stats.sermons} Sermons uploaded
                    </p>
                    <p className="text-sm text-gray-400">
                      Share God's word with the world
                    </p>
                  </div>
                )}
                {stats.blog > 0 && (
                  <div className="border-l-4 border-green-500 pl-4 py-2">
                    <p className="text-gray-600 font-medium">
                      {stats.blog} Blog posts published
                    </p>
                    <p className="text-sm text-gray-400">
                      Share devotionals and church news
                    </p>
                  </div>
                )}
                {stats.donations > 0 && (
                  <div className="border-l-4 border-red-500 pl-4 py-2">
                    <p className="text-gray-600 font-medium">
                      ₦{stats.totalDonations.toLocaleString()} raised from{" "}
                      {stats.donations} donation
                      {stats.donations !== 1 ? "s" : ""}
                    </p>
                    <p className="text-sm text-gray-400">
                      Thank you to all our generous donors
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Export Section */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Download className="w-5 h-5 mr-2 text-church-primary" />
            Export Data
          </h2>
          <div className="space-y-3">
            <button
              onClick={downloadTeamMembersExcel}
              disabled={downloading || stats.members === 0}
              className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-emerald-50 transition group"
            >
              <div className="flex items-center space-x-3">
                <div className="bg-emerald-500 p-2 rounded-lg">
                  <FileSpreadsheet className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800">
                    Export Team Members
                  </p>
                  <p className="text-xs text-gray-500">
                    Download {stats.members} team members to Excel
                  </p>
                </div>
              </div>
              {downloading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-emerald-500"></div>
              ) : (
                <Download className="w-4 h-4 text-gray-400 group-hover:text-emerald-500" />
              )}
            </button>

            <button
              onClick={downloadDonationsExcel}
              disabled={donationDownloading || stats.donations === 0}
              className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-red-50 transition group"
            >
              <div className="flex items-center space-x-3">
                <div className="bg-red-500 p-2 rounded-lg">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-800">
                    Export Donations
                  </p>
                  <p className="text-xs text-gray-500">
                    Download {stats.donations} donations to Excel
                  </p>
                </div>
              </div>
              {donationDownloading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-500"></div>
              ) : (
                <Download className="w-4 h-4 text-gray-400 group-hover:text-red-500" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Donations List Modal */}
      {showDonationsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center p-6 border-b">
              <div>
                <h3 className="text-2xl font-bold text-church-navy flex items-center">
                  <Heart className="w-6 h-6 mr-2 text-red-500" />
                  Donations List
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Total: {formatNaira(stats.totalDonations)} from{" "}
                  {stats.donations} donations
                </p>
              </div>
              <button
                onClick={() => {
                  setShowDonationsModal(false);
                  setSearchTerm("");
                  setCurrentPage(1);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Search Bar */}
            <div className="p-4 border-b bg-gray-50">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by donor name, email, or transaction ID..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                />
              </div>
            </div>

            {/* Donations Table */}
            <div className="flex-1 overflow-auto p-4">
              {loadingDonations ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-church-primary"></div>
                  <p className="mt-4 text-gray-500">Loading donations...</p>
                </div>
              ) : filteredDonations.length === 0 ? (
                <div className="text-center py-12">
                  <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No donations found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          S/N
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Donor Name
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {currentDonations.map((donation, index) => (
                        <tr
                          key={donation.id}
                          className="hover:bg-gray-50 transition"
                        >
                          <td className="px-4 py-3 text-sm text-gray-500">
                            {indexOfFirstDonation + index + 1}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                                <Heart className="w-4 h-4 text-red-500" />
                              </div>
                              <span className="font-medium text-gray-900">
                                {donation.is_anonymous
                                  ? "Anonymous"
                                  : donation.full_name ||
                                    donation.name ||
                                    "N/A"}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="font-semibold text-green-600">
                              {formatNaira(
                                donation.amount ||
                                  donation.donation_amount ||
                                  0,
                              )}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">
                            {donation.is_anonymous
                              ? "Hidden"
                              : donation.email || "-"}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex px-2 py-1 text-xs rounded-full ${
                                donation.donation_type === "monthly"
                                  ? "bg-purple-100 text-purple-700"
                                  : "bg-blue-100 text-blue-700"
                              }`}
                            >
                              {donation.donation_type === "monthly"
                                ? "Monthly"
                                : "One-time"}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">
                            {new Date(
                              donation.created_at || donation.createdAt,
                            ).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => viewDonationDetail(donation)}
                              className="text-church-primary hover:text-church-secondary text-sm font-medium"
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Pagination */}
            {filteredDonations.length > 0 && (
              <div className="border-t p-4 flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  Showing {indexOfFirstDonation + 1} to{" "}
                  {Math.min(indexOfLastDonation, filteredDonations.length)} of{" "}
                  {filteredDonations.length} donations
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={currentPage === 1}
                    className="px-3 py-1 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Donation Detail Modal */}
      {showDonationDetail && selectedDonation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b bg-gradient-to-r from-red-500 to-red-600 text-white rounded-t-xl">
              <div>
                <h3 className="text-2xl font-bold flex items-center">
                  <Heart className="w-6 h-6 mr-2" />
                  Donation Details
                </h3>
                <p className="text-sm opacity-90 mt-1">
                  Transaction ID: {selectedDonation.transaction_id || "N/A"}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowDonationDetail(false);
                  setSelectedDonation(null);
                }}
                className="text-white hover:text-gray-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Donor Information */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                  <User className="w-5 h-5 mr-2 text-church-primary" />
                  Donor Information
                </h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Full Name</p>
                      <p className="font-medium text-gray-800">
                        {selectedDonation.is_anonymous
                          ? "Anonymous"
                          : selectedDonation.full_name ||
                            selectedDonation.name ||
                            "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Email Address</p>
                      <p className="font-medium text-gray-800">
                        {selectedDonation.is_anonymous
                          ? "Hidden"
                          : selectedDonation.email || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Phone Number</p>
                      <p className="font-medium text-gray-800">
                        {selectedDonation.is_anonymous
                          ? "Hidden"
                          : selectedDonation.phone || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Donation Date</p>
                      <p className="font-medium text-gray-800">
                        {new Date(
                          selectedDonation.created_at ||
                            selectedDonation.createdAt,
                        ).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Donation Details */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-church-primary" />
                  Donation Details
                </h4>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Amount</p>
                      <p className="text-2xl font-bold text-green-600">
                        {formatNaira(
                          selectedDonation.amount ||
                            selectedDonation.donation_amount ||
                            0,
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Donation Type</p>
                      <p className="font-medium text-gray-800 capitalize">
                        {selectedDonation.donation_type || "One-time"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Payment Method</p>
                      <p className="font-medium text-gray-800 capitalize">
                        {selectedDonation.payment_method || "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Status</p>
                      <span
                        className={`inline-flex px-2 py-1 text-xs rounded-full ${
                          selectedDonation.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : selectedDonation.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-red-100 text-red-700"
                        }`}
                      >
                        {selectedDonation.status || "Completed"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              {(selectedDonation.dedicate_to || selectedDonation.message) && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">
                    Additional Information
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    {selectedDonation.dedicate_to && (
                      <div>
                        <p className="text-xs text-gray-500">Dedicated To</p>
                        <p className="text-gray-800">
                          {selectedDonation.dedicate_to}
                        </p>
                      </div>
                    )}
                    {selectedDonation.message && (
                      <div>
                        <p className="text-xs text-gray-500">Message</p>
                        <p className="text-gray-800 italic">
                          "{selectedDonation.message}"
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Anonymous Note */}
              {selectedDonation.is_anonymous && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-yellow-800 text-sm">
                    <strong>Note:</strong> This donation was made anonymously.
                    Donor information is hidden.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t p-4 flex justify-end">
              <button
                onClick={() => {
                  setShowDonationDetail(false);
                  setSelectedDonation(null);
                }}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-church-navy">
                Upload Team Members
              </h3>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadFile(null);
                  setUploadProgress(0);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-4">
              <p className="text-gray-600 text-sm mb-3">
                Upload a CSV or Excel file with team member information.
              </p>
              <button
                onClick={downloadTemplate}
                className="text-church-primary hover:text-church-secondary text-sm font-medium mb-4 flex items-center"
              >
                <Download className="w-4 h-4 mr-1" />
                Download Template CSV
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select File
              </label>
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={(e) => setUploadFile(e.target.files[0])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
              />
            </div>

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="mb-4">
                <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-church-primary h-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1 text-center">
                  Uploading... {uploadProgress}%
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadFile(null);
                  setUploadProgress(0);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleFileUpload}
                disabled={!uploadFile || uploading}
                className="flex-1 bg-church-primary text-white px-4 py-2 rounded-lg hover:bg-church-secondary transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? "Uploading..." : "Upload"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Role-Based Information */}
      {profile?.role === "admin" && (
        <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-2">Admin Privileges</h3>
          <p className="text-sm text-blue-700">
            As an admin, you have full access to all features including managing
            users, creating pastors, and deleting content.
          </p>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminDashboard;
