import React, { useState, useEffect } from "react";
import { X, Mail, Phone, User } from "lucide-react";
import api from "../services/api";

const Team = () => {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState({});

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await api.get("/members/");
      setMembers(response.data);
    } catch (error) {
      console.error("Failed to fetch members", error);
    } finally {
      setLoading(false);
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "pastor":
        return "bg-purple-100 text-purple-700";
      case "elder":
        return "bg-blue-100 text-blue-700";
      case "deacon":
        return "bg-green-100 text-green-700";
      case "staff":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Function to get full image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    if (imagePath.startsWith("/media/"))
      return `http://localhost:8000${imagePath}`;
    if (imagePath.startsWith("members/"))
      return `http://localhost:8000/media/${imagePath}`;
    return `http://localhost:8000/media/members/${imagePath.split("/").pop()}`;
  };

  const handleImageError = (memberId) => {
    setImageErrors((prev) => ({ ...prev, [memberId]: true }));
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-church-navy text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Our Leadership Team
          </h1>
          <p className="text-base md:text-xl">
            Meet the dedicated team serving our church community
          </p>
        </div>
      </div>

      {/* Members Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-church-primary"></div>
          </div>
        ) : members.length === 0 ? (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No team members added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {members.map((member) => (
              <div
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-2xl"
              >
                <div className="relative h-72 md:h-80 bg-gray-200">
                  {member.image && !imageErrors[member.id] ? (
                    <img
                      src={getImageUrl(member.image)}
                      alt={member.name}
                      className="w-full h-full object-cover object-center"
                      onError={() => handleImageError(member.id)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-church-primary to-church-secondary flex items-center justify-center">
                      <span className="text-6xl text-white font-bold">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${getRoleColor(member.role)}`}
                  >
                    {member.role_display}
                  </span>
                  {member.title && (
                    <p className="text-church-primary text-sm font-semibold mt-2">
                      {member.title}
                    </p>
                  )}
                  <p className="text-gray-600 text-sm mt-3 line-clamp-2">
                    {member.bio.substring(0, 100)}...
                  </p>
                  <button className="mt-4 text-church-primary hover:text-church-secondary font-semibold text-sm">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute right-4 top-4 z-10 bg-white rounded-full p-2 hover:bg-gray-100 shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col md:flex-row">
                {/* Image */}
                <div className="w-full md:w-1/2 h-80 md:h-auto bg-gradient-to-br from-church-primary to-church-secondary">
                  {selectedMember.image && !imageErrors[selectedMember.id] ? (
                    <img
                      src={getImageUrl(selectedMember.image)}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
                      onError={() => handleImageError(selectedMember.id)}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-8xl text-white font-bold">
                        {selectedMember.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="w-full md:w-1/2 p-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                    {selectedMember.name}
                  </h2>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getRoleColor(selectedMember.role)}`}
                    >
                      {selectedMember.role_display}
                    </span>
                    {selectedMember.title && (
                      <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-sm font-semibold text-church-primary">
                        {selectedMember.title}
                      </span>
                    )}
                  </div>

                  <div className="border-t border-gray-200 my-4"></div>

                  <h3 className="text-lg font-semibold mb-2">Biography</h3>
                  <p className="text-gray-600 leading-relaxed mb-4 text-sm md:text-base text-justify">
                    {selectedMember.bio}
                  </p>

                  {selectedMember.email && (
                    <div className="flex items-center space-x-2 text-gray-600 mb-2 text-sm">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <a
                        href={`mailto:${selectedMember.email}`}
                        className="hover:text-church-primary break-all"
                      >
                        {selectedMember.email}
                      </a>
                    </div>
                  )}

                  {selectedMember.phone && (
                    <div className="flex items-center space-x-2 text-gray-600 mb-4 text-sm">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      <a
                        href={`tel:${selectedMember.phone}`}
                        className="hover:text-church-primary"
                      >
                        {selectedMember.phone}
                      </a>
                    </div>
                  )}

                  {/* Social Links */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {selectedMember.facebook && (
                      <a
                        href={selectedMember.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-gray-100 rounded-lg hover:bg-blue-600 hover:text-white transition text-gray-600 text-sm"
                      >
                        Facebook
                      </a>
                    )}
                    {selectedMember.twitter && (
                      <a
                        href={selectedMember.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-gray-100 rounded-lg hover:bg-blue-400 hover:text-white transition text-gray-600 text-sm"
                      >
                        Twitter
                      </a>
                    )}
                    {selectedMember.instagram && (
                      <a
                        href={selectedMember.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-gray-100 rounded-lg hover:bg-pink-600 hover:text-white transition text-gray-600 text-sm"
                      >
                        Instagram
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;
