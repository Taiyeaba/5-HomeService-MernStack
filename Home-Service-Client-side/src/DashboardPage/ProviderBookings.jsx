import React, { useEffect, useState, useContext } from "react";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { ThemeContext } from "../context/ThemeContext";
import Swal from "sweetalert2";
import { 
  FaCalendarAlt, 
  FaClock, 
  FaMapMarkerAlt, 
  FaUser,
  FaEnvelope,
  FaCheckCircle,
  FaHourglassHalf,
  FaTimesCircle,
  FaMoneyBillWave,
  FaCheck,
  FaTimes
} from "react-icons/fa";
import Loader from "../Shared/Loader";

const ProviderBookings = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const userRes = await axiosSecure.get("/user/profile");
      const providerId = userRes.data._id;

      const res = await axiosSecure.get(`/bookings/provider/${providerId}`);
      setBookings(res.data);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await axiosSecure.patch(`/bookings/${id}`, { status });

      Swal.fire({
        title: "Success!",
        text: `Booking ${status}`,
        icon: "success",
        confirmButtonColor: "#10b981",
        timer: 1500,
        showConfirmButton: false
      });

      setBookings(prev =>
        prev.map(b => b._id === id ? { ...b, status } : b)
      );
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Failed to update status",
        icon: "error",
        confirmButtonColor: "#ef4444"
      });
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case "pending":
        return <span className="px-2 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 rounded-full text-xs font-medium flex items-center gap-1">
          <FaHourglassHalf className="w-3 h-3" />
          Pending
        </span>;
      case "accepted":
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 rounded-full text-xs font-medium flex items-center gap-1">
          <FaCheckCircle className="w-3 h-3" />
          Accepted
        </span>;
      case "completed":
        return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-full text-xs font-medium flex items-center gap-1">
          <FaCheckCircle className="w-3 h-3" />
          Completed
        </span>;
      case "cancelled":
        return <span className="px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-full text-xs font-medium flex items-center gap-1">
          <FaTimesCircle className="w-3 h-3" />
          Cancelled
        </span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">{status}</span>;
    }
  };

  if (loading) {
    return (
      // <div className="flex items-center justify-center min-h-[400px]">
      //   <div className="text-center">
      //     <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      //     <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Loading bookings...</p>
      //   </div>
      // </div>
      <Loader/>
    );
  }

  const pendingBookings = bookings.filter(b => b.status === "pending");
  const acceptedBookings = bookings.filter(b => b.status === "accepted");
  const completedBookings = bookings.filter(b => b.status === "completed");

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div>
        <h1 className={`text-2xl md:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Service Requests
        </h1>
        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Manage all your incoming booking requests
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Pending Requests</p>
              <p className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{pendingBookings.length}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
              <FaHourglassHalf className="text-2xl text-amber-600" />
            </div>
          </div>
        </div>

        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Active Jobs</p>
              <p className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{acceptedBookings.length}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <FaCheckCircle className="text-2xl text-blue-600" />
            </div>
          </div>
        </div>

        <div className={`p-5 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Completed</p>
              <p className={`text-3xl font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{completedBookings.length}</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
              <FaMoneyBillWave className="text-2xl text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Bookings List - NO IMAGES */}
      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <FaCalendarAlt className="text-6xl text-gray-400 mx-auto mb-4" />
          <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            No Booking Requests
          </h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            You don't have any service requests yet
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className={`p-5 rounded-xl border transition-all hover:shadow-lg ${
                darkMode 
                  ? 'bg-gray-800/50 border-gray-700' 
                  : 'bg-white border-gray-200'
              }`}
            >
              {/* Status Badge - Top Right */}
              <div className="flex justify-between items-start mb-3">
                <h3 className={`text-lg font-bold truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {booking.serviceTitle}
                </h3>
                {getStatusBadge(booking.status)}
                
              </div>

              {/* User Info - Main Focus */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                    {booking.userName?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {booking.userName || 'Customer'}
                    </p>
                    <div className="flex items-center gap-1 text-xs">
                      <FaEnvelope className="w-3 h-3 text-gray-400" />
                      <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {booking.userEmail || 'Email not available'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {booking.location}
                  </span>
                </div>
              </div>

              {/* Date & Time */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  <FaCalendarAlt className="w-3 h-3 text-blue-400" />
                  <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {new Date(booking.date).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <FaClock className="w-3 h-3 text-amber-400" />
                  <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {booking.time}
                  </span>
                </div>
              </div>

              {/* Price and Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  ৳{booking.price}
                </span>
                
                <div className="flex gap-2">
                  {booking.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(booking._id, "accepted")}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      >
                        <FaCheck className="w-3 h-3" />
                        Accept
                      </button>
                      {/* <button
                        onClick={() => updateStatus(booking._id, "cancelled")}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/30 transition"
                      >
                        <FaTimes className="w-3 h-3" />
                        Reject
                      </button> */}
                    </>
                  )}

                  {booking.status === "accepted" && (
                    <button
                      onClick={() => updateStatus(booking._id, "completed")}
                      className="flex items-center gap-1 px-4 py-1.5 text-xs bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                    >
                      <FaCheckCircle className="w-3 h-3" />
                      Mark Completed
                    </button>
                  )}

                  {booking.status === "completed" && (
                    <span className="px-3 py-1.5 text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-lg">
                      Completed
                    </span>
                  )}

                  {booking.status === "cancelled" && (
                    <span className="px-3 py-1.5 text-xs bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-lg">
                      Cancelled
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProviderBookings;