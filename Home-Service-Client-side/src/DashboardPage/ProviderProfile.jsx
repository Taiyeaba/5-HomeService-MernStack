import React, { useEffect, useState, useContext } from "react";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { ThemeContext } from "../context/ThemeContext";
import Loader from "../Shared/Loader";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaTools,
  FaInfoCircle,
  FaStar,
  FaCheckCircle,
  FaUserCircle,
  FaBriefcase,
  FaMapMarkerAlt
} from "react-icons/fa";

const ProviderProfile = () => {
  const { user, loading: authLoading } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);

  const [provider, setProvider] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;

    const fetchProfile = async () => {
      try {
        const res = await axiosSecure.get("/provider/profile");
        setProvider(res.data);
      } catch (error) {
        console.error("Profile load error:", error);
      } finally {
        setPageLoading(false);
      }
    };

    fetchProfile();
  }, [user, axiosSecure]);

  if (authLoading || pageLoading) {
    return <Loader />;
  }

  if (!provider) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-blue-50 to-emerald-50'
      }`}>
        <div className="text-center max-w-sm w-full">
          <FaInfoCircle className="text-4xl sm:text-5xl text-red-500 mx-auto mb-3 sm:mb-4" />
          <h3 className={`text-lg sm:text-xl font-bold mb-2 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Provider Data Not Found
          </h3>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Unable to load provider information
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-b from-blue-50 to-emerald-50'
    }`}>
      <div className="max-w-5xl mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-12">
        
        {/* Profile Card */}
        <div className={`rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        }`}>
          
          {/* Header with Gradient */}
          <div className={`h-24 sm:h-32 lg:h-40 bg-gradient-to-r from-blue-600 to-emerald-600 relative`}>
            {/* Profile Image */}
            <div className="absolute -bottom-10 sm:-bottom-12 lg:-bottom-16 left-4 sm:left-6 lg:left-10">
              <div className="relative">
                <img
                  src={provider.profileImage || "https://i.ibb.co/4pDNDk1/avatar.png"}
                  alt="profile"
                  className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full border-4 border-white object-cover shadow-xl"
                />
                <div className="absolute bottom-0.5 sm:bottom-1 right-0.5 sm:right-1 w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
            </div>
          </div>

          {/* Profile Info Section */}
          <div className="pt-12 sm:pt-14 lg:pt-16 px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 lg:pb-10">
            
            {/* Name and Role */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6">
              <div>
                <h1 className={`text-xl sm:text-2xl lg:text-3xl font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {provider.firstName} {provider.lastName}
                </h1>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 text-white`}>
                    {provider.role || 'Service Provider'}
                  </span>
                  <span className={`text-xs sm:text-sm ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    <FaCalendarAlt className="inline mr-1 text-xs" />
                    Joined {new Date(provider.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              {/* Rating (if available) */}
              {provider.rating && (
                <div className="flex items-center gap-1 mt-2 sm:mt-0">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        star <= provider.rating
                          ? 'text-amber-500'
                          : darkMode ? 'text-gray-600' : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className={`ml-1 sm:ml-2 font-semibold text-sm sm:text-base ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {provider.rating}
                  </span>
                </div>
              )}
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mt-6 sm:mt-8">
              
              {/* Email */}
              <div className={`p-3 sm:p-4 rounded-lg sm:rounded-xl ${
                darkMode ? 'bg-gray-700/30' : 'bg-gradient-to-r from-blue-50 to-emerald-50'
              }`}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600 flex items-center justify-center">
                    <FaEnvelope className="text-white text-sm sm:text-base lg:text-lg" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Email</p>
                    <p className={`font-medium text-sm sm:text-base truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {provider.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className={`p-3 sm:p-4 rounded-lg sm:rounded-xl ${
                darkMode ? 'bg-gray-700/30' : 'bg-gradient-to-r from-blue-50 to-emerald-50'
              }`}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600 flex items-center justify-center">
                    <FaPhone className="text-white text-sm sm:text-base lg:text-lg" />
                  </div>
                  <div>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Phone</p>
                    <p className={`font-medium text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {provider.number || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Service Category */}
              <div className={`p-3 sm:p-4 rounded-lg sm:rounded-xl ${
                darkMode ? 'bg-gray-700/30' : 'bg-gradient-to-r from-blue-50 to-emerald-50'
              }`}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600 flex items-center justify-center">
                    <FaTools className="text-white text-sm sm:text-base lg:text-lg" />
                  </div>
                  <div>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Service Category</p>
                    <p className={`font-medium text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {provider.service || 'Not Assigned'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Joined Date */}
              <div className={`p-3 sm:p-4 rounded-lg sm:rounded-xl ${
                darkMode ? 'bg-gray-700/30' : 'bg-gradient-to-r from-blue-50 to-emerald-50'
              }`}>
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600 flex items-center justify-center">
                    <FaCalendarAlt className="text-white text-sm sm:text-base lg:text-lg" />
                  </div>
                  <div>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Joined</p>
                    <p className={`font-medium text-sm sm:text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {new Date(provider.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* About Provider Section */}
            <div className={`mt-6 sm:mt-8 p-4 sm:p-6 rounded-lg sm:rounded-xl ${
              darkMode ? 'bg-gray-700/30' : 'bg-gradient-to-r from-blue-50 to-emerald-50'
            }`}>
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <FaInfoCircle className="text-blue-600 dark:text-emerald-400 text-lg sm:text-xl" />
                <h3 className={`text-base sm:text-lg font-semibold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  About Provider
                </h3>
              </div>
              <p className={`text-sm sm:text-base leading-relaxed ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                {provider.description ||
                  "This provider is experienced and dedicated to delivering high-quality home services. Customer satisfaction and professional work are always the top priorities."}
              </p>
            </div>

            {/* Verification Badge */}
            <div className="mt-4 sm:mt-6 flex items-center gap-2">
              <FaCheckCircle className="text-base sm:text-lg text-emerald-600" />
              <span className={`text-xs sm:text-sm font-medium ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Verified Service Provider
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderProfile;