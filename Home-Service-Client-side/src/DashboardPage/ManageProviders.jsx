// ManageProviders.js
import React, { useEffect, useState, useContext } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { ThemeContext } from "../context/ThemeContext";
import Loader from "../Shared/Loader";
import {
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaSearch,
  FaFilter,
  FaTools,
  FaStar,
  FaMapMarkerAlt,
  FaPhone
} from "react-icons/fa";
import Swal from "sweetalert2";

const ManageProviders = () => {
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);
  const [providers, setProviders] = useState([]);
  const [filteredProviders, setFilteredProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [approvalFilter, setApprovalFilter] = useState("all"); // all, approved, pending

  useEffect(() => {
    fetchProviders();
  }, []);

  useEffect(() => {
    filterProviders();
  }, [providers, searchTerm, approvalFilter]);

  const fetchProviders = async () => {
    try {
      const res = await axiosSecure.get("/admin/users");
      // Only get providers
      const providerList = res.data.filter(user => user.role === 'provider');
      setProviders(providerList);
      setFilteredProviders(providerList);
    } catch (error) {
      console.error("Failed to fetch providers:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to load providers",
        icon: "error",
        confirmButtonColor: "#ef4444"
      });
    } finally {
      setLoading(false);
    }
  };

  const filterProviders = () => {
    let filtered = [...providers];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(provider =>
        provider.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.skills?.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Approval filter
    if (approvalFilter !== "all") {
      filtered = filtered.filter(provider => 
        approvalFilter === "approved" ? provider.isApproved : !provider.isApproved
      );
    }

    setFilteredProviders(filtered);
  };

  const handleApproveProvider = async (providerId) => {
    const result = await Swal.fire({
      title: "Approve Provider?",
      text: "This provider will be able to offer services",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#10b981",
      confirmButtonText: "Yes, approve"
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.patch(`/admin/approve-provider/${providerId}`);

        setProviders(prevProviders =>
          prevProviders.map(provider =>
            provider._id === providerId ? { ...provider, isApproved: true } : provider
          )
        );

        Swal.fire({
          title: "Success!",
          text: "Provider has been approved",
          icon: "success",
          confirmButtonColor: "#10b981",
          timer: 2000
        });
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Failed to approve provider",
          icon: "error",
          confirmButtonColor: "#ef4444"
        });
      }
    }
  };

  const handleRejectProvider = async (providerId) => {
    const result = await Swal.fire({
      title: "Reject Provider?",
      text: "This provider will not be able to offer services",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Yes, reject"
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.patch(`/admin/reject-provider/${providerId}`);

        setProviders(prevProviders =>
          prevProviders.map(provider =>
            provider._id === providerId ? { ...provider, isApproved: false } : provider
          )
        );

        Swal.fire({
          title: "Success!",
          text: "Provider has been rejected",
          icon: "success",
          confirmButtonColor: "#10b981",
          timer: 2000
        });
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Failed to reject provider",
          icon: "error",
          confirmButtonColor: "#ef4444"
        });
      }
    }
  };

  if (loading) return <Loader />;

  const pendingCount = providers.filter(p => !p.isApproved).length;
  const approvedCount = providers.filter(p => p.isApproved).length;

  return (
    <div className="space-y-4 sm:space-y-6 px-2 sm:px-4 lg:px-6">
      
      {/* Header */}
      <div>
        <h1 className={`text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Manage Providers
        </h1>
        <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Approve or reject service provider applications
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
        <div className={`p-3 sm:p-4 lg:p-5 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Providers</p>
              <p className={`text-xl sm:text-2xl lg:text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{providers.length}</p>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <FaUser className="text-lg sm:text-xl lg:text-2xl text-blue-600" />
            </div>
          </div>
        </div>

        <div className={`p-3 sm:p-4 lg:p-5 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Approved</p>
              <p className={`text-xl sm:text-2xl lg:text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{approvedCount}</p>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-emerald-100 flex items-center justify-center">
              <FaCheckCircle className="text-lg sm:text-xl lg:text-2xl text-emerald-600" />
            </div>
          </div>
        </div>

        <div className={`p-3 sm:p-4 lg:p-5 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Pending</p>
              <p className={`text-xl sm:text-2xl lg:text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{pendingCount}</p>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-amber-100 flex items-center justify-center">
              <FaTimesCircle className="text-lg sm:text-xl lg:text-2xl text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className={`p-3 sm:p-4 lg:p-5 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="flex flex-col sm:flex-row gap-3">
          
          {/* Search */}
          <div className="flex-1 relative">
            <FaSearch className={`absolute left-3 top-1/2 -translate-y-1/2 text-xs sm:text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="Search by name, email or skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 sm:py-2.5 text-xs sm:text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          </div>

          {/* Approval Filter */}
          <div className="flex items-center gap-2">
            <FaFilter className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
            <select
              value={approvalFilter}
              onChange={(e) => setApprovalFilter(e.target.value)}
              className={`px-2 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="all">All Providers</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Providers Grid - FULLY RESPONSIVE */}
      {filteredProviders.length === 0 ? (
        <div className="text-center py-8 sm:py-12 lg:py-16">
          <FaUser className="text-4xl sm:text-5xl lg:text-6xl text-gray-400 mx-auto mb-2 sm:mb-3 lg:mb-4" />
          <h3 className={`text-base sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            No Providers Found
          </h3>
          <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {searchTerm ? 'Try adjusting your search' : 'No providers registered yet'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {filteredProviders.map((provider) => (
            <div
              key={provider._id}
              className={`p-3 sm:p-4 lg:p-5 rounded-xl border transition-all hover:shadow-lg ${
                darkMode 
                  ? 'bg-gray-800/50 border-gray-700' 
                  : 'bg-white border-gray-200'
              }`}
            >
              {/* Header with Avatar and Status */}
              <div className="flex items-start justify-between gap-2 mb-3 sm:mb-4">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-bold text-base sm:text-lg flex-shrink-0">
                    {provider.firstName?.charAt(0) || provider.email?.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className={`font-bold text-sm sm:text-base lg:text-lg truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {provider.firstName} {provider.lastName}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5 sm:mt-1">
                      <FaEnvelope className="text-gray-400 text-xs flex-shrink-0" />
                      <span className={`text-xs truncate ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {provider.email}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Approval Status Badge */}
                <div className="flex-shrink-0">
                  {provider.isApproved ? (
                    <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-full text-[10px] sm:text-xs font-medium flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                      <FaCheckCircle className="w-2 h-2 sm:w-3 sm:h-3 flex-shrink-0" />
                      <span className="hidden xs:inline">Approved</span>
                    </span>
                  ) : (
                    <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 rounded-full text-[10px] sm:text-xs font-medium flex items-center gap-0.5 sm:gap-1 whitespace-nowrap">
                      <FaTimesCircle className="w-2 h-2 sm:w-3 sm:h-3 flex-shrink-0" />
                      <span className="hidden xs:inline">Pending</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Provider Details */}
              <div className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
                {provider.phone && (
                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                    <FaPhone className="text-gray-400 w-3 h-3 flex-shrink-0" />
                    <span className={`truncate ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{provider.phone}</span>
                  </div>
                )}

                {provider.location && (
                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                    <FaMapMarkerAlt className="text-gray-400 w-3 h-3 flex-shrink-0" />
                    <span className={`truncate ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{provider.location}</span>
                  </div>
                )}

                {/* Skills */}
                {provider.skills && provider.skills.length > 0 && (
                  <div className="flex items-start gap-1.5 sm:gap-2 text-xs sm:text-sm">
                    <FaTools className="text-gray-400 w-3 h-3 mt-0.5 flex-shrink-0" />
                    <div className="flex flex-wrap gap-1">
                      {provider.skills.slice(0, 2).map((skill, idx) => (
                        <span key={idx} className="px-1.5 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 rounded-full text-[10px] sm:text-xs">
                          {skill}
                        </span>
                      ))}
                      {provider.skills.length > 2 && (
                        <span className="text-gray-500 text-[10px] sm:text-xs">+{provider.skills.length - 2}</span>
                      )}
                    </div>
                  </div>
                )}

                {/* Joined Date */}
                <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                  <FaCalendarAlt className="text-gray-400 w-3 h-3 flex-shrink-0" />
                  <span className={`truncate ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Joined {new Date(provider.created_at).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-1.5 sm:gap-2 pt-2 sm:pt-3 border-t border-gray-200 dark:border-gray-700">
                {!provider.isApproved ? (
                  <>
                    <button
                      onClick={() => handleApproveProvider(provider._id)}
                      className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-emerald-600 text-white text-xs sm:text-sm rounded-lg hover:bg-emerald-700 transition whitespace-nowrap overflow-hidden text-ellipsis"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleRejectProvider(provider._id)}
                      className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 bg-red-600 text-white text-xs sm:text-sm rounded-lg hover:bg-red-700 transition whitespace-nowrap overflow-hidden text-ellipsis"
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => handleRejectProvider(provider._id)}
                    className="w-full px-2 sm:px-3 py-1.5 sm:py-2 bg-red-600 text-white text-xs sm:text-sm rounded-lg hover:bg-red-700 transition whitespace-nowrap overflow-hidden text-ellipsis"
                  >
                    Revoke Approval
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageProviders;