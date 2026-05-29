import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  Plus,
  Edit,
  Trash2,
  Mic,
  Calendar,
  User,
  Video,
  Music,
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../services/api";

const SermonsManagement = () => {
  const [sermons, setSermons] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingSermon, setEditingSermon] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    preacher: "",
    date: "",
    description: "",
    video_url: "",
    scripture: "",
  });

  useEffect(() => {
    fetchSermons();
  }, []);

  const fetchSermons = async () => {
    try {
      const response = await api.get("/sermons/");
      setSermons(response.data);
    } catch (error) {
      toast.error("Failed to fetch sermons");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSermon) {
        await api.put(`/sermons/${editingSermon.id}/`, formData);
        toast.success("Sermon updated successfully");
      } else {
        await api.post("/sermons/", formData);
        toast.success("Sermon created successfully");
      }
      setShowModal(false);
      setEditingSermon(null);
      setFormData({
        title: "",
        preacher: "",
        date: "",
        description: "",
        video_url: "",
        scripture: "",
      });
      fetchSermons();
    } catch (error) {
      toast.error("Failed to save sermon");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this sermon?")) {
      try {
        await api.delete(`/sermons/${id}/`);
        toast.success("Sermon deleted");
        fetchSermons();
      } catch (error) {
        toast.error("Failed to delete sermon");
      }
    }
  };

  const handleEdit = (sermon) => {
    setEditingSermon(sermon);
    setFormData({
      title: sermon.title,
      preacher: sermon.preacher,
      date: sermon.date,
      description: sermon.description,
      video_url: sermon.video_url || "",
      scripture: sermon.scripture || "",
    });
    setShowModal(true);
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Sermons</h1>
        <button
          onClick={() => {
            setEditingSermon(null);
            setFormData({
              title: "",
              preacher: "",
              date: "",
              description: "",
              video_url: "",
              scripture: "",
            });
            setShowModal(true);
          }}
          className="bg-church-primary text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-church-secondary"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Sermon</span>
        </button>
      </div>

      <div className="grid gap-4">
        {sermons.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <Mic className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              No sermons yet. Click "Upload Sermon" to add one.
            </p>
          </div>
        ) : (
          sermons.map((sermon) => (
            <div key={sermon.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800">
                    {sermon.title}
                  </h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {sermon.preacher}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(sermon.date).toLocaleDateString()}
                    </span>
                    {sermon.scripture && (
                      <span className="flex items-center">
                        <Music className="w-4 h-4 mr-1" />
                        {sermon.scripture}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mt-3">{sermon.description}</p>
                  {sermon.video_url && (
                    <a
                      href={sermon.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center mt-3 text-church-primary hover:underline"
                    >
                      <Video className="w-4 h-4 mr-1" />
                      Watch Sermon
                    </a>
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(sermon)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(sermon.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded"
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
          <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">
              {editingSermon ? "Edit Sermon" : "Upload Sermon"}
            </h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Sermon Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mb-3"
                required
              />
              <input
                type="text"
                placeholder="Preacher Name"
                value={formData.preacher}
                onChange={(e) =>
                  setFormData({ ...formData, preacher: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mb-3"
                required
              />
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mb-3"
                required
              />
              <input
                type="text"
                placeholder="Scripture (e.g., John 3:16)"
                value={formData.scripture}
                onChange={(e) =>
                  setFormData({ ...formData, scripture: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mb-3"
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mb-3"
                rows="3"
                required
              />
              <input
                type="url"
                placeholder="YouTube Video URL (optional)"
                value={formData.video_url}
                onChange={(e) =>
                  setFormData({ ...formData, video_url: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mb-4"
              />
              <div className="flex space-x-2">
                <button
                  type="submit"
                  className="flex-1 bg-church-primary text-white py-2 rounded-lg"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg"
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

export default SermonsManagement;
