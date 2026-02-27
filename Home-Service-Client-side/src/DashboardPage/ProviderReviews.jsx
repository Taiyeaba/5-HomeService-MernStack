// ProviderReviews.js
import React, { useEffect, useState, useContext } from "react";
import useAuth from "../hooks/useAuth";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { ThemeContext } from "../context/ThemeContext";
import Loader from "../Shared/Loader";
import { FaStar, FaCalendarAlt, FaUser } from "react-icons/fa";

const ProviderReviews = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [averageRating, setAverageRating] = useState(0);

  useEffect(() => {
    fetchProviderReviews();
  }, [user]);

  const fetchProviderReviews = async () => {
    try {
      const userRes = await axiosSecure.get('/user/profile');
      const providerId = userRes.data._id;
      
      const reviewsRes = await axiosSecure.get(`/reviews/provider/${providerId}`);
      setReviews(reviewsRes.data);
      
      if (reviewsRes.data.length > 0) {
        const total = reviewsRes.data.reduce((sum, r) => sum + r.rating, 0);
        setAverageRating((total / reviewsRes.data.length).toFixed(1));
      }
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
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
          See what customers are saying about your services
        </p>
      </div>

      {/* Average Rating Card */}
      {reviews.length > 0 && (
        <div className={`p-6 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
          <div className="flex items-center gap-4">
            <div className="text-5xl font-bold text-emerald-600 dark:text-emerald-400">
              {averageRating}
            </div>
            <div>
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className={`w-5 h-5 ${
                      star <= averageRating
                        ? 'text-amber-500'
                        : darkMode ? 'text-gray-600' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-16">
          <FaStar className="text-6xl text-gray-400 mx-auto mb-4" />
          <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            No Reviews Yet
          </h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            You haven't received any reviews yet
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review._id}
              className={`p-5 rounded-xl border transition-all hover:shadow-lg ${
                darkMode 
                  ? 'bg-gray-800/50 border-gray-700' 
                  : 'bg-white border-gray-200'
              }`}
            >
              {/* User Info and Rating */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-bold">
                    {review.userName?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {review.userName || 'Anonymous'}
                    </p>
                    <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {review.serviceTitle}
                    </p>
                  </div>
                </div>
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

              {/* Review Comment */}
              {review.comment && (
                <div className={`p-3 rounded-lg mb-3 ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    "{review.comment}"
                  </p>
                </div>
              )}

              {/* Date */}
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <FaCalendarAlt className="w-3 h-3" />
                <span>
                  {new Date(review.createdAt).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProviderReviews;