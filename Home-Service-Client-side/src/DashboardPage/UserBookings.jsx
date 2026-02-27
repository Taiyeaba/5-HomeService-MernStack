import React, { useEffect, useState, useContext } from "react";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { ThemeContext } from "../context/ThemeContext";
import Loader from "../Shared/Loader";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUser,
  FaCheckCircle,
  FaHourglassHalf,
  FaTimesCircle,
  FaStar,
  FaTimes
} from "react-icons/fa";
import Swal from "sweetalert2";

const UserBookings = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("booked");
  const [reviewModal, setReviewModal] = useState({ open: false, booking: null });
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [myReviews, setMyReviews] = useState([]);

  useEffect(() => {
    fetchUserBookings();
    const interval = setInterval(() => {
      fetchUserBookings();
    }, 5000);
    return () => clearInterval(interval);
  }, [user]);

  const fetchUserBookings = async () => {
    try {
      const userRes = await axiosSecure.get('/user/profile');
      const userId = userRes.data._id;
      const bookingsRes = await axiosSecure.get(`/bookings/user/${userId}`);
      setBookings(bookingsRes.data);
      const reviewsRes = await axiosSecure.get(`/reviews/user/${userId}`);
      setMyReviews(reviewsRes.data);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const isReviewed = (bookingId) => {
    return myReviews.some(r => r.bookingId === bookingId);
  };

  const bookedBookings = bookings.filter(
    b => b.status === "pending" || b.status === "accepted" || b.status === "cancelled"
  );

  const completedBookings = bookings.filter(b => b.status === "completed");

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="px-2 py-1 bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 rounded-full text-xs font-medium">Pending</span>;
      case "accepted":
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 rounded-full text-xs font-medium">Accepted</span>;
      case "completed":
        return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-full text-xs font-medium">Completed</span>;
      case "cancelled":
        return <span className="px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-full text-xs font-medium">Cancelled</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">{status}</span>;
    }
  };

  if (loading) return <Loader />;

  const handleCancelBooking = async (bookingId) => {
    Swal.fire({
      title: "Cancel Booking?",
      text: "Are you sure you want to cancel this booking?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Yes, cancel it"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.patch(`/bookings/${bookingId}/cancel`);
          Swal.fire({
            title: "Cancelled!",
            text: "Your booking has been cancelled",
            icon: "success",
            confirmButtonColor: "#10b981"
          });
          setBookings(prevBookings =>
            prevBookings.map(b =>
              b._id === bookingId ? { ...b, status: "cancelled" } : b
            )
          );
        } catch (error) {
          Swal.fire({
            title: "Error!",
            text: "Failed to cancel booking",
            icon: "error"
          });
        }
      }
    });
  };

  const submitReview = async () => {
    if (rating === 0) {
      Swal.fire({
        title: 'Error!',
        text: 'Please select a rating',
        icon: 'error',
        confirmButtonColor: '#ef4444'
      });
      return;
    }

    try {
      const userRes = await axiosSecure.get('/user/profile');
      const currentUser = userRes.data;

      const reviewData = {
        userId: currentUser._id,
        userName: currentUser.firstName + ' ' + currentUser.lastName,
        userEmail: currentUser.email,
        providerId: reviewModal.booking.providerId,
        providerName: reviewModal.booking.providerName,
        serviceId: reviewModal.booking.serviceId,
        serviceTitle: reviewModal.booking.serviceTitle,
        bookingId: reviewModal.booking._id,
        rating: rating,
        comment: comment,
        createdAt: new Date()
      };

      await axiosSecure.post('/reviews', reviewData);

      Swal.fire({
        title: 'Thank You!',
        text: 'Your review has been submitted',
        icon: 'success',
        confirmButtonColor: '#10b981',
        timer: 2000
      });

      setReviewModal({ open: false, booking: null });
      setRating(0);
      setComment("");
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: error.response?.data?.message || 'Failed to submit review',
        icon: 'error',
        confirmButtonColor: '#ef4444'
      });
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 px-2 sm:px-4 lg:px-6">

      {/* Header */}
      <div>
        <h1 className={`text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          My Bookings
        </h1>
        <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Manage all your service bookings
        </p>
      </div>

      {/* Tab Buttons */}
      {/* <div className="flex gap-4 sm:gap-6 border-b border-gray-200 dark:border-gray-700 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("booked")}
          className={`pb-2 sm:pb-3 px-1 text-sm sm:text-base font-medium whitespace-nowrap transition-colors relative ${
            activeTab === "booked"
              ? 'text-blue-600  border-b-2 border-blue-600 '
              : 'text-gray-600  hover:text-gray-900  '
          }`}
        >
          Booked ({bookedBookings.length})
        </button>
        <button
          onClick={() => setActiveTab("completed")}
          className={`pb-2 sm:pb-3 px-1 text-sm sm:text-base font-medium whitespace-nowrap transition-colors relative ${
            activeTab === "completed"
              ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          Completed ({completedBookings.length})
        </button>
      </div> */}

      {/* Tab Buttons */}
      <div className="flex gap-4 sm:gap-6 border-b border-gray-200 dark:border-gray-700 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("booked")}
          className={`pb-2 sm:pb-3 px-1 text-sm sm:text-base font-medium whitespace-nowrap transition-colors relative ${activeTab === "booked"
              ? `text-blue-600 ${darkMode ? 'text-blue-400' : ''} border-b-2 border-blue-600 ${darkMode ? 'border-blue-400' : ''}`
              : `text-gray-600 ${darkMode ? 'text-gray-400' : ''} hover:text-gray-900 ${darkMode ? 'hover:text-white' : ''}`
            }`}
        >
          Booked ({bookedBookings.length})
        </button>
        <button
          onClick={() => setActiveTab("completed")}
          className={`pb-2 sm:pb-3 px-1 text-sm sm:text-base font-medium whitespace-nowrap transition-colors relative ${activeTab === "completed"
              ? `text-blue-600 ${darkMode ? 'text-blue-400' : ''} border-b-2 border-blue-600 ${darkMode ? 'border-blue-400' : ''}`
              : `text-gray-600 ${darkMode ? 'text-gray-400' : ''} hover:text-gray-900 ${darkMode ? 'hover:text-white' : ''}`
            }`}
        >
          Completed ({completedBookings.length})
        </button>
      </div>








      {/* Bookings Grid */}
      {activeTab === "booked" ? (
        bookedBookings.length === 0 ? (
          <div className="text-center py-8 sm:py-12 lg:py-16">
            <FaCalendarAlt className="text-4xl sm:text-5xl lg:text-6xl text-gray-400 mx-auto mb-2 sm:mb-3 lg:mb-4" />
            <h3 className={`text-base sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              No Booked Services
            </h3>
            <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              You haven't booked any services yet
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {bookedBookings.map((booking) => (
              <div
                key={booking._id}
                className={`flex gap-2 sm:gap-3 lg:gap-4 p-3 sm:p-4 rounded-xl border transition-all hover:shadow-lg ${darkMode
                    ? 'bg-gray-800/50 border-gray-700'
                    : 'bg-white border-gray-200'
                  }`}
              >
                {/* Image */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
                  {booking.image ? (
                    <img
                      src={booking.image}
                      alt={booking.serviceTitle}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-[10px] sm:text-xs">
                      No Image
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1 mb-1 sm:mb-2">
                    <h3 className={`text-sm sm:text-base lg:text-lg font-bold truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {booking.serviceTitle || booking.service}
                    </h3>
                    {getStatusBadge(booking.status)}
                  </div>

                  <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                    <FaUser className="w-2 h-2 sm:w-3 sm:h-3 text-gray-400 flex-shrink-0" />
                    <span className={`text-[10px] sm:text-xs truncate ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {booking.providerName}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                    <FaMapMarkerAlt className="w-2 h-2 sm:w-3 sm:h-3 text-red-400 flex-shrink-0" />
                    <span className={`text-[10px] sm:text-xs truncate ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {booking.location}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 lg:gap-3 mb-1 sm:mb-2">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <FaCalendarAlt className="w-2 h-2 sm:w-3 sm:h-3 text-blue-400" />
                      <span className={`text-[10px] sm:text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {new Date(booking.date).toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: 'short'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <FaClock className="w-2 h-2 sm:w-3 sm:h-3 text-amber-400" />
                      <span className={`text-[10px] sm:text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {booking.time}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 sm:pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-sm sm:text-base lg:text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      ৳{booking.price}
                    </span>

                    {booking.status === "pending" && (
                      <button
                        onClick={() => handleCancelBooking(booking._id)}
                        className="px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 rounded-lg hover:bg-red-200 transition"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        // Completed Tab
        completedBookings.length === 0 ? (
          <div className="text-center py-8 sm:py-12 lg:py-16">
            <FaCheckCircle className="text-4xl sm:text-5xl lg:text-6xl text-gray-400 mx-auto mb-2 sm:mb-3 lg:mb-4" />
            <h3 className={`text-base sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              No Completed Services
            </h3>
            <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Your completed bookings will appear here
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {completedBookings.map((booking) => (
              <div
                key={booking._id}
                className={`flex gap-2 sm:gap-3 lg:gap-4 p-3 sm:p-4 rounded-xl border transition-all hover:shadow-lg ${darkMode
                    ? 'bg-gray-800/50 border-gray-700'
                    : 'bg-white border-gray-200'
                  }`}
              >
                {/* Image */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
                  {booking.image ? (
                    <img
                      src={booking.image}
                      alt={booking.serviceTitle}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-[10px] sm:text-xs">
                      No Image
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1 mb-1 sm:mb-2">
                    <h3 className={`text-sm sm:text-base lg:text-lg font-bold truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {booking.serviceTitle || booking.service}
                    </h3>
                    {getStatusBadge(booking.status)}
                  </div>

                  <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                    <FaUser className="w-2 h-2 sm:w-3 sm:h-3 text-gray-400 flex-shrink-0" />
                    <span className={`text-[10px] sm:text-xs truncate ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {booking.providerName}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                    <FaMapMarkerAlt className="w-2 h-2 sm:w-3 sm:h-3 text-red-400 flex-shrink-0" />
                    <span className={`text-[10px] sm:text-xs truncate ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {booking.location}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 lg:gap-3 mb-1 sm:mb-2">
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <FaCalendarAlt className="w-2 h-2 sm:w-3 sm:h-3 text-blue-400" />
                      <span className={`text-[10px] sm:text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {new Date(booking.date).toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: 'short'
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 sm:gap-1">
                      <FaClock className="w-2 h-2 sm:w-3 sm:h-3 text-amber-400" />
                      <span className={`text-[10px] sm:text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {booking.time}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 sm:pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-sm sm:text-base lg:text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      ৳{booking.price}
                    </span>

                    {isReviewed(booking._id) ? (
                      <span className="px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 rounded-lg">
                        Reviewed
                      </span>
                    ) : (
                      <button
                        onClick={() => setReviewModal({ open: true, booking })}
                        className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
                      >
                        <FaStar className="w-2 h-2 sm:w-3 sm:h-3" />
                        Review
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* Review Modal */}
      {reviewModal.open && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/50"
              onClick={() => {
                setReviewModal({ open: false, booking: null });
                setRating(0);
                setComment("");
              }}
            />

            <div className={`relative w-full max-w-[90%] sm:max-w-md rounded-2xl shadow-2xl p-4 sm:p-6 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}>
              {/* Header */}
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <h2 className={`text-lg sm:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Write a Review
                </h2>
                <button
                  onClick={() => {
                    setReviewModal({ open: false, booking: null });
                    setRating(0);
                    setComment("");
                  }}
                  className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <FaTimes className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Service Info */}
              <div className={`mb-3 sm:mb-4 p-2 sm:p-3 rounded-lg ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                <p className={`text-sm sm:text-base font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {reviewModal.booking?.serviceTitle}
                </p>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  by {reviewModal.booking?.providerName}
                </p>
              </div>

              {/* Rating Stars */}
              <div className="flex justify-center gap-1 sm:gap-2 mb-4 sm:mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="text-2xl sm:text-3xl focus:outline-none"
                  >
                    <FaStar
                      className={`${(hoverRating || rating) >= star
                          ? 'text-amber-500'
                          : darkMode ? 'text-gray-600' : 'text-gray-300'
                        }`}
                    />
                  </button>
                ))}
              </div>

              {/* Comment */}
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience (optional)"
                rows="4"
                className={`w-full px-3 sm:px-4 py-2 sm:py-3 text-sm rounded-lg border mb-4 sm:mb-6 ${darkMode
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
              />

              {/* Actions */}
              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={() => {
                    setReviewModal({ open: false, booking: null });
                    setRating(0);
                    setComment("");
                  }}
                  className={`flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm rounded-lg transition-colors ${darkMode
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                  Cancel
                </button>
                <button
                  onClick={submitReview}
                  className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserBookings;