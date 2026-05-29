import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Plus, Edit, Trash2, Users, X } from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../services/api";

const MembersManagement = () => {
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    role: "staff",
    title: "",
    bio: "",
    email: "",
    phone: "",
    facebook: "",
    twitter: "",
    instagram: "",
    order: 0,
    is_active: true,
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await api.get("/members/");
      setMembers(response.data);
    } catch (error) {
      toast.error("Failed to fetch members");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      role: "staff",
      title: "",
      bio: "",
      email: "",
      phone: "",
      facebook: "",
      twitter: "",
      instagram: "",
      order: 0,
      is_active: true,
    });
    setImageFile(null);
    setImagePreview(null);
  };

 const handleSubmit = async (e) => {
   e.preventDefault();
   setLoading(true);

   try {
     const data = new FormData();

     // Append all text fields
     Object.entries(formData).forEach(([key, value]) => {
       data.append(key, value);
     });

     // Append image file directly if selected
     if (imageFile) {
       data.append("image", imageFile);
     }

     if (editingMember) {
       await api.put(`/members/${editingMember.id}/`, data, {
         headers: { "Content-Type": "multipart/form-data" },
       });
       toast.success("Member updated successfully");
     } else {
       await api.post("/members/", data, {
         headers: { "Content-Type": "multipart/form-data" },
       });
       toast.success("Member created successfully");
     }

     setShowModal(false);
     setEditingMember(null);
     resetForm();
     fetchMembers();
   } catch (error) {
     console.error(error);
     toast.error(error.response?.data?.message || "Failed to save member");
   } finally {
     setLoading(false);
   }
 };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this member?")) {
      try {
        await api.delete(`/members/${id}/`);
        toast.success("Member deleted");
        fetchMembers();
      } catch (error) {
        toast.error("Failed to delete member");
      }
    }
  };

  const handleEdit = (member) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      role: member.role,
      title: member.title || "",
      bio: member.bio,
      email: member.email || "",
      phone: member.phone || "",
      facebook: member.facebook || "",
      twitter: member.twitter || "",
      instagram: member.instagram || "",
      order: member.order || 0,
      is_active: member.is_active,
    });
    setImagePreview(member.image);
    setShowModal(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      pastor: "bg-purple-100 text-purple-700",
      elder: "bg-blue-100 text-blue-700",
      deacon: "bg-green-100 text-green-700",
      staff: "bg-orange-100 text-orange-700",
      volunteer: "bg-gray-100 text-gray-700",
    };
    return colors[role] || colors.staff;
  };

  const getRoleDisplay = (role) => {
    const roles = {
      pastor: "Pastor",
      elder: "Elder",
      deacon: "Deacon",
      staff: "Staff",
      volunteer: "Volunteer",
    };
    return roles[role] || role;
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Manage Team Members
        </h1>
        <button
          onClick={() => {
            setEditingMember(null);
            resetForm();
            setShowModal(true);
          }}
          className="bg-church-primary text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-church-secondary transition"
        >
          <Plus className="w-4 h-4" />
          <span>Add Member</span>
        </button>
      </div>

      <div className="grid gap-4">
        {members.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              No team members yet. Click "Add Member" to create one.
            </p>
          </div>
        ) : (
          members.map((member) => (
            <div key={member.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1 flex items-start space-x-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    {member.image ? (
                      <img
                        src={
                          member.image.startsWith("http")
                            ? member.image
                            : `http://localhost:8000${member.image}`
                        }
                        alt={member.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.parentElement.innerHTML = `<div class="w-full h-full bg-church-primary flex items-center justify-center text-white text-xl font-bold">${member.name.charAt(0)}</div>`;
                        }}
                      />
                    ) : (
                      <div className="w-full h-full bg-church-primary flex items-center justify-center text-white text-xl font-bold">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">
                        {member.name}
                      </h3>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${getRoleBadgeColor(member.role)}`}
                      >
                        {getRoleDisplay(member.role)}
                      </span>
                      {!member.is_active && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                          Inactive
                        </span>
                      )}
                    </div>
                    {member.title && (
                      <p className="text-church-primary font-semibold text-sm mb-2">
                        {member.title}
                      </p>
                    )}
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {member.bio}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(member)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(member.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">
                {editingMember ? "Edit Member" : "Add New Member"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Role *
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                  >
                    <option value="pastor">Pastor</option>
                    <option value="elder">Elder</option>
                    <option value="deacon">Deacon</option>
                    <option value="staff">Staff</option>
                    <option value="volunteer">Volunteer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Biography *
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData({ ...formData, bio: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                  rows="4"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Facebook URL
                  </label>
                  <input
                    type="url"
                    value={formData.facebook}
                    onChange={(e) =>
                      setFormData({ ...formData, facebook: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Twitter URL
                  </label>
                  <input
                    type="url"
                    value={formData.twitter}
                    onChange={(e) =>
                      setFormData({ ...formData, twitter: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={formData.instagram}
                    onChange={(e) =>
                      setFormData({ ...formData, instagram: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Profile Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  {imagePreview && (
                    <div className="mt-2">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        order: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-4 py-2 border rounded-lg focus:ring-church-primary focus:border-church-primary"
                  />
                </div>
              </div>

              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={formData.is_active}
                  onChange={(e) =>
                    setFormData({ ...formData, is_active: e.target.checked })
                  }
                  className="w-4 h-4"
                />
                <span className="text-sm">Active (show on website)</span>
              </label>

              <div className="flex space-x-2 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-church-primary text-white py-2 rounded-lg font-semibold hover:bg-church-secondary transition disabled:opacity-50"
                >
                  {loading
                    ? "Saving..."
                    : editingMember
                      ? "Update Member"
                      : "Create Member"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default MembersManagement;
