// MyReviews.js
import React, { useEffect, useState, useContext } from "react";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { ThemeContext } from "../context/ThemeContext";
import Loader from "../Shared/Loader";
import { 
  FaStar, 
  FaCalendarAlt, 
  FaUser, 
  FaTools,
  FaTrash,
  FaEdit
} from "react-icons/fa";
import Swal from "sweetalert2";

const MyReviews = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyReviews();
  }, [user]);

  const fetchMyReviews = async () => {
    try {
      const userRes = await axiosSecure.get('/user/profile');
      const userId = userRes.data._id;
      
      const reviewsRes = await axiosSecure.get(`/reviews/user/${userId}`);
      setReviews(reviewsRes.data);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    const result = await Swal.fire({
      title: "Delete Review?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Yes, delete it"
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.delete(`/reviews/${reviewId}`);
        setReviews(prev => prev.filter(r => r._id !== reviewId));
        
        Swal.fire({
          title: "Deleted!",
          text: "Review has been deleted",
          icon: "success",
          confirmButtonColor: "#10b981",
          timer: 2000
        });
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Failed to delete review",
          icon: "error"
        });
      }
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h1 className={`text-2xl md:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          My Reviews
        </h1>
        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          All your reviews in one place
        </p>
      </div>

      {/* Reviews Grid */}
      {reviews.length === 0 ? (
        <div className="text-center py-16">
          <FaStar className="text-6xl text-gray-400 mx-auto mb-4" />
          <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            No Reviews Yet
          </h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            You haven't reviewed any services yet
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
          {reviews.map((review) => (
            <div
              key={review._id}
              className={`p-5 rounded-xl border transition-all hover:shadow-lg ${
                darkMode 
                  ? 'bg-gray-800/50 border-gray-700' 
                  : 'bg-white border-gray-200'
              }`}
            >
              {/* Service Title and Rating */}
              <div className="flex justify-between items-start mb-3">
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {review.serviceTitle}
                </h3>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className={`w-4 h-4 ${
                        star <= review.rating 
                          ? 'text-amber-500' 
                          : darkMode ? 'text-gray-600' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Provider Info */}
              <div className="flex items-center gap-2 mb-2">
                <FaUser className="w-3 h-3 text-gray-400" />
                <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {review.providerName}
                </span>
              </div>

              {/* Review Comment */}
              <div className={`p-3 rounded-lg mb-3 ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  "{review.comment || 'No comment provided'}"
                </p>
              </div>

              {/* Date and Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-1">
                  <FaCalendarAlt className="w-3 h-3 text-gray-400" />
                  <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {new Date(review.createdAt).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteReview(review._id)}
                  className="text-red-500 hover:text-red-600 transition-colors"
                >
                  <FaTrash className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReviews;