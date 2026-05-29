import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import {
  Plus,
  Edit,
  Trash2,
  BookOpen,
  Calendar,
  User,
  Eye,
  EyeOff,
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../services/api";

const BlogManagement = () => {
  const [posts, setPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    published: true,
  });

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await api.get("/posts/all_posts/");
      setPosts(response.data);
    } catch (error) {
      toast.error("Failed to fetch posts");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPost) {
        await api.put(`/posts/${editingPost.id}/`, formData);
        toast.success("Post updated successfully");
      } else {
        await api.post("/posts/", formData);
        toast.success("Post created successfully");
      }
      setShowModal(false);
      setEditingPost(null);
      setFormData({ title: "", content: "", published: true });
      fetchPosts();
    } catch (error) {
      toast.error("Failed to save post");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await api.delete(`/posts/${id}/`);
        toast.success("Post deleted");
        fetchPosts();
      } catch (error) {
        toast.error("Failed to delete post");
      }
    }
  };

  const togglePublish = async (post) => {
    try {
      if (post.published) {
        await api.post(`/posts/${post.id}/unpublish/`);
        toast.success("Post unpublished");
      } else {
        await api.post(`/posts/${post.id}/publish/`);
        toast.success("Post published");
      }
      fetchPosts();
    } catch (error) {
      toast.error("Failed to update post status");
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Blog Posts</h1>
        <button
          onClick={() => {
            setEditingPost(null);
            setFormData({ title: "", content: "", published: true });
            setShowModal(true);
          }}
          className="bg-church-primary text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-church-secondary"
        >
          <Plus className="w-4 h-4" />
          <span>Write Post</span>
        </button>
      </div>

      <div className="grid gap-4">
        {posts.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              No blog posts yet. Click "Write Post" to create one.
            </p>
          </div>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-800">
                      {post.title}
                    </h3>
                    {post.published ? (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                        Published
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                        Draft
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author_name}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(post.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-3 line-clamp-2">
                    {post.content}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => togglePublish(post)}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                  >
                    {post.published ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setEditingPost(post);
                      setFormData({
                        title: post.title,
                        content: post.content,
                        published: post.published,
                      });
                      setShowModal(true);
                    }}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">
              {editingPost ? "Edit Post" : "Write New Post"}
            </h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Post Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mb-3"
                required
              />
              <textarea
                placeholder="Content"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mb-3"
                rows="10"
                required
              />
              <label className="flex items-center space-x-2 mb-4">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) =>
                    setFormData({ ...formData, published: e.target.checked })
                  }
                  className="w-4 h-4"
                />
                <span>Publish immediately</span>
              </label>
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

export default BlogManagement;
