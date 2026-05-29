// import React, { useEffect, useState } from "react";
// import {
//   Play,
//   Music,
//   Calendar,
//   User,
//   Download,
//   Heart,
//   Headphones,
//   BookOpen,
// } from "lucide-react";
// import api from "../services/api";

// const Sermons = () => {
//   const [sermons, setSermons] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [playingAudio, setPlayingAudio] = useState(null);

//   useEffect(() => {
//     fetchSermons();
//   }, []);

//   const fetchSermons = async () => {
//     try {
//       const response = await api.get("/sermons/");
//       setSermons(response.data);
//     } catch (err) {
//       console.error("Failed to fetch sermons", err);
//       setError("Failed to load sermons. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handlePlayAudio = (sermonId) => {
//     if (playingAudio === sermonId) {
//       setPlayingAudio(null);
//     } else {
//       setPlayingAudio(sermonId);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16">
//         <div className="container-custom px-4 md:px-8 lg:px-16 text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-church-primary mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading sermons...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16">
//         <div className="container-custom px-4 md:px-8 lg:px-16 text-center">
//           <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 max-w-md mx-auto">
//             <p className="text-red-500 mb-4">{error}</p>
//             <button
//               onClick={fetchSermons}
//               className="bg-church-primary text-white px-6 py-2 rounded-lg hover:bg-church-secondary transition"
//             >
//               Try Again
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
//       {/* Hero Section */}
//       <div className="relative bg-gradient-to-r from-church-primary to-church-secondary text-white overflow-hidden">
//         <div className="absolute inset-0 bg-black/20"></div>
//         <div className="relative container-custom px-4 md:px-8 lg:px-16 py-20 text-center">
//           <BookOpen className="w-16 h-16 mx-auto mb-6 text-white/90" />
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4">
//             Our Sermons
//           </h1>
//           <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">
//             Listen to inspiring messages and teachings from our pastors and
//             guest ministers. Stay connected with God's word wherever you are.
//           </p>
//         </div>
//         {/* Wave SVG at bottom */}
//         <svg
//           className="absolute bottom-0 left-0 w-full"
//           viewBox="0 0 1440 120"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             d="M0 64L60 69.3C120 75 240 85 360 80C480 75 600 53 720 48C840 43 960 53 1080 58.7C1200 64 1320 64 1380 64L1440 64V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V64Z"
//             fill="#f3f4f6"
//           />
//         </svg>
//       </div>

//       {/* Main Content */}
//       <div className="container-custom px-4 md:px-8 lg:px-16 py-16">
//         {sermons.length === 0 ? (
//           <div className="text-center py-12">
//             <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
//               <BookOpen className="w-16 h-16 text-church-primary mx-auto mb-4" />
//               <p className="text-gray-600 text-lg">No sermons available yet.</p>
//               <p className="text-gray-400 text-sm mt-2">
//                 Check back soon for inspiring messages!
//               </p>
//             </div>
//           </div>
//         ) : (
//           <>
//             {/* Sermons Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {sermons.map((sermon) => (
//                 <div
//                   key={sermon.id}
//                   className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col group"
//                 >
//                   {/* Featured Image */}
//                   {sermon.featured_image ? (
//                     <div className="relative h-56 overflow-hidden">
//                       <img
//                         src={sermon.featured_image}
//                         alt={sermon.title}
//                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
//                       {sermon.scripture && (
//                         <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg">
//                           <p className="text-white text-xs font-semibold">
//                             <BookOpen className="inline-block w-3 h-3 mr-1" />
//                             {sermon.scripture}
//                           </p>
//                         </div>
//                       )}
//                       {sermon.audio_file && (
//                         <div className="absolute top-3 right-3 bg-church-primary rounded-full p-2 shadow-lg">
//                           <Headphones className="w-4 h-4 text-white" />
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <div className="bg-gradient-to-br from-church-primary to-church-secondary h-40 flex items-center justify-center relative overflow-hidden">
//                       <div className="absolute inset-0 bg-black/20"></div>
//                       <BookOpen className="w-16 h-16 text-white/80 relative z-10" />
//                       {sermon.scripture && (
//                         <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg z-10">
//                           <p className="text-white text-xs">
//                             {sermon.scripture}
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   <div className="p-6 flex flex-col flex-1">
//                     {/* Title */}
//                     <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-church-primary transition-colors">
//                       {sermon.title}
//                     </h2>

//                     {/* Preacher */}
//                     <div className="flex items-center text-church-primary mb-2">
//                       <User className="w-4 h-4 mr-1" />
//                       <p className="text-sm font-semibold">{sermon.preacher}</p>
//                     </div>

//                     {/* Date */}
//                     <div className="flex items-center text-gray-400 text-xs mb-3">
//                       <Calendar className="w-3 h-3 mr-1" />
//                       <p>
//                         {new Date(sermon.date).toLocaleDateString("en-NG", {
//                           year: "numeric",
//                           month: "long",
//                           day: "numeric",
//                         })}
//                       </p>
//                     </div>

//                     {/* Description */}
//                     {sermon.description && (
//                       <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
//                         {sermon.description}
//                       </p>
//                     )}

//                     {/* Audio Player */}
//                     {sermon.audio_file && (
//                       <div className="mb-3">
//                         <button
//                           onClick={() => handlePlayAudio(sermon.id)}
//                           className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 text-gray-700 text-sm px-4 py-2.5 rounded-lg transition-all duration-200 border border-gray-200"
//                         >
//                           {playingAudio === sermon.id ? (
//                             <>
//                               <Headphones className="w-4 h-4 text-church-primary animate-pulse" />
//                               <span className="font-medium">
//                                 Now Playing...
//                               </span>
//                             </>
//                           ) : (
//                             <>
//                               <Play className="w-4 h-4 text-church-primary" />
//                               <span className="font-medium">Listen Now</span>
//                             </>
//                           )}
//                         </button>

//                         {playingAudio === sermon.id && (
//                           <div className="mt-3 p-3 bg-gray-50 rounded-lg">
//                             <audio controls autoPlay className="w-full">
//                               <source
//                                 src={sermon.audio_file}
//                                 type="audio/mpeg"
//                               />
//                               Your browser does not support the audio element.
//                             </audio>
//                           </div>
//                         )}
//                       </div>
//                     )}

//                     {/* Action Buttons */}
//                     <div className="flex gap-2 mt-auto pt-2">
//                       {sermon.video_url && (
//                         <a
//                           href={sermon.video_url}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           className="flex-1 flex items-center justify-center space-x-1 bg-gradient-to-r from-red-600 to-red-700 text-white text-sm px-3 py-2 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-md hover:shadow-lg"
//                         >
//                           <Play className="w-4 h-4" />
//                           <span>Watch</span>
//                         </a>
//                       )}

//                       {sermon.audio_file && (
//                         <a
//                           href={sermon.audio_file}
//                           download
//                           className="flex-1 flex items-center justify-center space-x-1 bg-gradient-to-r from-church-primary to-church-secondary text-white text-sm px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-200 shadow-md"
//                         >
//                           <Download className="w-4 h-4" />
//                           <span>Download</span>
//                         </a>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Stats Section */}
//             <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-gray-100">
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
//                 <div className="bg-white rounded-xl p-4 shadow-sm">
//                   <BookOpen className="w-8 h-8 text-church-primary mx-auto mb-2" />
//                   <p className="text-2xl font-bold text-gray-800">
//                     {sermons.length}
//                   </p>
//                   <p className="text-sm text-gray-500">Total Sermons</p>
//                 </div>
//                 <div className="bg-white rounded-xl p-4 shadow-sm">
//                   <Headphones className="w-8 h-8 text-church-primary mx-auto mb-2" />
//                   <p className="text-2xl font-bold text-gray-800">
//                     {sermons.filter((s) => s.audio_file).length}
//                   </p>
//                   <p className="text-sm text-gray-500">Audio Sermons</p>
//                 </div>
//                 <div className="bg-white rounded-xl p-4 shadow-sm">
//                   <Play className="w-8 h-8 text-church-primary mx-auto mb-2" />
//                   <p className="text-2xl font-bold text-gray-800">
//                     {sermons.filter((s) => s.video_url).length}
//                   </p>
//                   <p className="text-sm text-gray-500">Video Sermons</p>
//                 </div>
//               </div>
//             </div>

//             {/* Subscription Section */}
//             <div className="mt-12 text-center">
//               <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
//                 <Headphones className="w-12 h-12 text-church-primary mx-auto mb-4" />
//                 <h3 className="text-2xl font-bold text-gray-800 mb-2">
//                   Never Miss a Sermon
//                 </h3>
//                 <p className="text-gray-600 mb-6">
//                   Subscribe to our podcast to get the latest sermons delivered
//                   to your device.
//                 </p>
//                 <div className="flex flex-wrap justify-center gap-4">
//                   <a
//                     href="#"
//                     className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition flex items-center space-x-2"
//                   >
//                     <Play className="w-4 h-4" />
//                     <span>Apple Podcasts</span>
//                   </a>
//                   <a
//                     href="#"
//                     className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
//                   >
//                     <Play className="w-4 h-4" />
//                     <span>Spotify</span>
//                   </a>
//                   <a
//                     href="#"
//                     className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
//                   >
//                     <Play className="w-4 h-4" />
//                     <span>Google Podcasts</span>
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Sermons;

import React, { useEffect, useState } from "react";
import {
  Play,
  Music,
  Calendar,
  User,
  Download,
  Heart,
  Headphones,
  BookOpen,
  Upload,
  Video,
  Mic,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import api from "../services/api";
import { toast } from "react-hot-toast";

const Sermons = () => {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [playingAudio, setPlayingAudio] = useState(null);
  const [expandedDescriptions, setExpandedDescriptions] = useState({});
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadType, setUploadType] = useState("audio"); // 'audio' or 'video'
  const [uploadData, setUploadData] = useState({
    title: "",
    preacher: "",
    date: "",
    description: "",
    scripture: "",
    audio_file: null,
    video_url: "",
    featured_image: null,
  });

  useEffect(() => {
    fetchSermons();
  }, []);

  const fetchSermons = async () => {
    try {
      const response = await api.get("/sermons/");
      setSermons(response.data);
    } catch (err) {
      console.error("Failed to fetch sermons", err);
      setError("Failed to load sermons. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePlayAudio = (sermonId) => {
    if (playingAudio === sermonId) {
      setPlayingAudio(null);
    } else {
      setPlayingAudio(sermonId);
    }
  };

  const toggleDescription = (sermonId) => {
    setExpandedDescriptions((prev) => ({
      ...prev,
      [sermonId]: !prev[sermonId],
    }));
  };

  const handleUploadInputChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setUploadData({ ...uploadData, [name]: files[0] });
    } else {
      setUploadData({ ...uploadData, [name]: value });
    }
  };

  const handleUpload = async () => {
    if (!uploadData.title || !uploadData.preacher || !uploadData.date) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (uploadType === "audio" && !uploadData.audio_file) {
      toast.error("Please select an audio file");
      return;
    }

    if (uploadType === "video" && !uploadData.video_url) {
      toast.error("Please enter a video URL");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("title", uploadData.title);
    formData.append("preacher", uploadData.preacher);
    formData.append("date", uploadData.date);
    formData.append("description", uploadData.description);
    formData.append("scripture", uploadData.scripture);

    if (uploadType === "audio" && uploadData.audio_file) {
      formData.append("audio_file", uploadData.audio_file);
    }

    if (uploadType === "video" && uploadData.video_url) {
      formData.append("video_url", uploadData.video_url);
    }

    if (uploadData.featured_image) {
      formData.append("featured_image", uploadData.featured_image);
    }

    try {
      const response = await api.post("/sermons/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Sermon uploaded successfully!");
      setShowUploadModal(false);
      resetUploadForm();
      fetchSermons();
    } catch (error) {
      console.error("Upload failed", error);
      toast.error("Failed to upload sermon");
    } finally {
      setUploading(false);
    }
  };

  const resetUploadForm = () => {
    setUploadData({
      title: "",
      preacher: "",
      date: "",
      description: "",
      scripture: "",
      audio_file: null,
      video_url: "",
      featured_image: null,
    });
    setUploadType("audio");
  };

  const truncateText = (text, maxLength = 100) => {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16">
        <div className="container-custom px-4 md:px-8 lg:px-16 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-church-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading sermons...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16">
        <div className="container-custom px-4 md:px-8 lg:px-16 text-center">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 max-w-md mx-auto">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={fetchSermons}
              className="bg-church-primary text-white px-6 py-2 rounded-lg hover:bg-church-secondary transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-church-primary to-church-secondary text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container-custom px-4 md:px-8 lg:px-16 py-20 text-center">
          <BookOpen className="w-16 h-16 mx-auto mb-6 text-white/90" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4">
            Our Sermons
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90">
            Listen to inspiring messages and teachings from our pastors and
            guest ministers. Stay connected with God's word wherever you are.
          </p>

          {/* Upload Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => {
                setUploadType("audio");
                setShowUploadModal(true);
              }}
              className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-lg hover:bg-white/30 transition"
            >
              <Mic className="w-5 h-5" />
              <span>Upload Audio Sermon</span>
            </button>
            <button
              onClick={() => {
                setUploadType("video");
                setShowUploadModal(true);
              }}
              className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-lg hover:bg-white/30 transition"
            >
              <Video className="w-5 h-5" />
              <span>Upload Video Sermon</span>
            </button>
          </div>
        </div>

        {/* Wave SVG */}
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 64L60 69.3C120 75 240 85 360 80C480 75 600 53 720 48C840 43 960 53 1080 58.7C1200 64 1320 64 1380 64L1440 64V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V64Z"
            fill="#f3f4f6"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="container-custom px-4 md:px-8 lg:px-16 py-16">
        {sermons.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
              <BookOpen className="w-16 h-16 text-church-primary mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No sermons available yet.</p>
              <p className="text-gray-400 text-sm mt-2">
                Be the first to upload a sermon!
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Sermons Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sermons.map((sermon) => (
                <div
                  key={sermon.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col group"
                >
                  {/* Featured Image */}
                  {sermon.featured_image ? (
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={sermon.featured_image}
                        alt={sermon.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      {sermon.scripture && (
                        <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                          <p className="text-white text-xs font-semibold">
                            <BookOpen className="inline-block w-3 h-3 mr-1" />
                            {sermon.scripture}
                          </p>
                        </div>
                      )}
                      {sermon.audio_file && (
                        <div className="absolute top-3 right-3 bg-church-primary rounded-full p-2 shadow-lg">
                          <Headphones className="w-4 h-4 text-white" />
                        </div>
                      )}
                      {sermon.video_url && (
                        <div className="absolute top-3 right-3 bg-red-600 rounded-full p-2 shadow-lg">
                          <Video className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-gradient-to-br from-church-primary to-church-secondary h-40 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20"></div>
                      <BookOpen className="w-16 h-16 text-white/80 relative z-10" />
                      {sermon.scripture && (
                        <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-lg z-10">
                          <p className="text-white text-xs">
                            {sermon.scripture}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="p-6 flex flex-col flex-1">
                    {/* Title */}
                    <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-church-primary transition-colors">
                      {sermon.title}
                    </h2>

                    {/* Preacher */}
                    <div className="flex items-center text-church-primary mb-2">
                      <User className="w-4 h-4 mr-1" />
                      <p className="text-sm font-semibold">{sermon.preacher}</p>
                    </div>

                    {/* Date */}
                    <div className="flex items-center text-gray-400 text-xs mb-3">
                      <Calendar className="w-3 h-3 mr-1" />
                      <p>
                        {new Date(sermon.date).toLocaleDateString("en-NG", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>

                    {/* Description with Read More */}
                    {sermon.description && (
                      <div className="mb-4">
                        <p className="text-gray-600 text-sm">
                          {expandedDescriptions[sermon.id]
                            ? sermon.description
                            : truncateText(sermon.description, 100)}
                        </p>
                        {sermon.description.length > 100 && (
                          <button
                            onClick={() => toggleDescription(sermon.id)}
                            className="text-church-primary text-xs font-medium mt-1 hover:underline flex items-center"
                          >
                            {expandedDescriptions[sermon.id] ? (
                              <>
                                <ChevronUp className="w-3 h-3 mr-1" />
                                Read Less
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3 h-3 mr-1" />
                                Read More
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}

                    {/* Audio Player */}
                    {sermon.audio_file && (
                      <div className="mb-3">
                        <button
                          onClick={() => handlePlayAudio(sermon.id)}
                          className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 text-gray-700 text-sm px-4 py-2.5 rounded-lg transition-all duration-200 border border-gray-200"
                        >
                          {playingAudio === sermon.id ? (
                            <>
                              <Headphones className="w-4 h-4 text-church-primary animate-pulse" />
                              <span className="font-medium">
                                Now Playing...
                              </span>
                            </>
                          ) : (
                            <>
                              <Play className="w-4 h-4 text-church-primary" />
                              <span className="font-medium">Listen Now</span>
                            </>
                          )}
                        </button>

                        {playingAudio === sermon.id && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <audio controls autoPlay className="w-full">
                              <source
                                src={sermon.audio_file}
                                type="audio/mpeg"
                              />
                              Your browser does not support the audio element.
                            </audio>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2 mt-auto pt-2">
                      {sermon.video_url && (
                        <a
                          href={sermon.video_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center space-x-1 bg-gradient-to-r from-red-600 to-red-700 text-white text-sm px-3 py-2 rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                          <Play className="w-4 h-4" />
                          <span>Watch</span>
                        </a>
                      )}

                      {sermon.audio_file && (
                        <a
                          href={sermon.audio_file}
                          download
                          className="flex-1 flex items-center justify-center space-x-1 bg-gradient-to-r from-church-primary to-church-secondary text-white text-sm px-3 py-2 rounded-lg hover:shadow-lg transition-all duration-200 shadow-md"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <BookOpen className="w-8 h-8 text-church-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">
                    {sermons.length}
                  </p>
                  <p className="text-sm text-gray-500">Total Sermons</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <Headphones className="w-8 h-8 text-church-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">
                    {sermons.filter((s) => s.audio_file).length}
                  </p>
                  <p className="text-sm text-gray-500">Audio Sermons</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <Video className="w-8 h-8 text-church-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-gray-800">
                    {sermons.filter((s) => s.video_url).length}
                  </p>
                  <p className="text-sm text-gray-500">Video Sermons</p>
                </div>
              </div>
            </div>

            {/* Subscription Section */}
            <div className="mt-12 text-center">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <Headphones className="w-12 h-12 text-church-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  Never Miss a Sermon
                </h3>
                <p className="text-gray-600 mb-6">
                  Subscribe to our podcast to get the latest sermons delivered
                  to your device.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="#"
                    className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition flex items-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Apple Podcasts</span>
                  </a>
                  <a
                    href="#"
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Spotify</span>
                  </a>
                  <a
                    href="#"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Google Podcasts</span>
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h3 className="text-xl font-bold text-church-navy">
                Upload {uploadType === "audio" ? "Audio" : "Video"} Sermon
              </h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={uploadData.title}
                  onChange={handleUploadInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                  placeholder="Sermon title"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Preacher *
                </label>
                <input
                  type="text"
                  name="preacher"
                  value={uploadData.preacher}
                  onChange={handleUploadInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                  placeholder="Name of preacher"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={uploadData.date}
                  onChange={handleUploadInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Scripture Reference
                </label>
                <input
                  type="text"
                  name="scripture"
                  value={uploadData.scripture}
                  onChange={handleUploadInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                  placeholder="e.g., John 3:16"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={uploadData.description}
                  onChange={handleUploadInputChange}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                  placeholder="Brief description of the sermon..."
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Featured Image
                </label>
                <input
                  type="file"
                  name="featured_image"
                  accept="image/*"
                  onChange={handleUploadInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                />
              </div>

              {uploadType === "audio" ? (
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Audio File *
                  </label>
                  <input
                    type="file"
                    name="audio_file"
                    accept="audio/*"
                    onChange={handleUploadInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Supported formats: MP3, WAV, M4A
                  </p>
                </div>
              ) : (
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Video URL *
                  </label>
                  <input
                    type="url"
                    name="video_url"
                    value={uploadData.video_url}
                    onChange={handleUploadInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-church-primary"
                    placeholder="https://youtube.com/watch?v=..."
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    YouTube, Vimeo, or other video platform URL
                  </p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpload}
                  disabled={uploading}
                  className="flex-1 bg-church-primary text-white px-4 py-2 rounded-lg hover:bg-church-secondary transition disabled:opacity-50"
                >
                  {uploading ? "Uploading..." : "Upload Sermon"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sermons;