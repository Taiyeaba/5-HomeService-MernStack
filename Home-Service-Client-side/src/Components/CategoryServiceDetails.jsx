import React, { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import useAxiosSecure from "../hooks/useAxiosSecure";
import Loader from "../Shared/Loader";
import { ThemeContext } from "../context/ThemeContext";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaTimes,
  FaStar,
  FaCalendarAlt,
  FaClock,
  FaCheckCircle,
  FaShieldAlt,
  FaArrowLeft,
  FaPhone,
  FaUserCheck,
  FaArrowRight
} from "react-icons/fa";
import useAuth from "../hooks/useAuth";
import Swal from "sweetalert2";

const CategoryServiceDetails = () => {
  const { slug, number } = useParams();
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);

  //1
  const { user } = useAuth();
  const navigate = useNavigate();



  const [service, setService] = useState(null);
  const [relatedServices, setRelatedServices] = useState([]);
  const [openBooking, setOpenBooking] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [averageRating, setAverageRating] = useState(0);


  // Get tomorrow's date for min date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];




  useEffect(() => {
    setLoading(true);
    axiosSecure
      .get(`/service/${slug}`)
      .then(res => {
        const categoryData = res.data;
        const services = categoryData?.services || [];
        const foundService = services.find(
          s => String(s.number) === String(number)
        );
        setService(foundService);

        
        if (foundService?.email) {
          fetchProviderReviews(foundService.email);
        }

        const related = services
          .filter(s => s.number !== number)
          .slice(0, 3); 
        setRelatedServices(related);

        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [slug, number]);


 
  const fetchProviderReviews = async (providerEmail) => {
    if (!providerEmail) return;

    setReviewsLoading(true);
    try {

      // প্রথমে provider-এর _id বের করো email দিয়ে
      const providerRes = await axiosSecure.get(`/users?email=${providerEmail}`);
      const provider = providerRes.data[0];

      if (provider && provider._id) {
        // তারপর সেই provider-এর সব reviews fetch করো
        const reviewsRes = await axiosSecure.get(`/reviews/provider/${provider._id}`);
        setReviews(reviewsRes.data);

        // Average rating calculate করো
        if (reviewsRes.data.length > 0) {
          const total = reviewsRes.data.reduce((sum, r) => sum + r.rating, 0);
          setAverageRating((total / reviewsRes.data.length).toFixed(1));
        }
      }
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setReviewsLoading(false);
    }
  };




  
  const handleBookingConfirm = async () => {
    if (!user) {
      Swal.fire({
        title: 'Login Required',
        text: 'Please login to book this service',
        icon: 'warning',
        confirmButtonText: 'Login Now',
        showCancelButton: true
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/auth/login');
        }
      });
      return;
    }

    if (!selectedDate || !selectedTime) {
      Swal.fire({
        title: 'Error!',
        text: 'Please select both date and time',
        icon: 'error',
        confirmButtonColor: '#ef4444'
      });
      return;
    }

    try {
    
      const userProfileRes = await axiosSecure.get('/user/profile');
      const currentUser = userProfileRes.data;

     

      let provider = null;

      try {
        const providerRes = await axiosSecure.get(`/users?email=${service.email}`);
        provider = providerRes.data[0];
      } catch (error) {
        if (error.response?.status === 404) {
          Swal.fire({
            title: "Provider not available",
            text: "This provider is not registered yet.",
            icon: "error"
          });
          return; 
        }
      }

      if (!provider) {
        Swal.fire({
          title: "Provider not available",
          text: "This provider is not registered yet.",
          icon: "error"
        });
        return;
      }


      // Create booking
      const bookingData = {
        userId: currentUser._id,
        userEmail: currentUser.email,
        providerId: provider._id,
        providerEmail: service.email,
        serviceId: service.number,
        serviceTitle: service.title,
        image: service.image,
        providerName: service.providerName,
        category: slug,
        date: selectedDate,
        time: selectedTime,
        price: service.price,
        location: service.location,
        status: "pending",
        paymentStatus: "unpaid"
      };

      const bookingRes = await axiosSecure.post('/bookings', bookingData);

      if (bookingRes.data.success) {
        Swal.fire({
          title: 'Success!',
          text: 'Booking confirmed successfully',
          icon: 'success',
          confirmButtonColor: '#10b981'
        });

        setOpenBooking(false);
        setSelectedDate("");
        setSelectedTime("");


        navigate('/dashboard/user/bookings');
      }
    } catch (error) {
      console.error("Booking error:", error);

      
      if (error.response?.status === 409) {
        Swal.fire({
          title: "Already Booked!",
          text: "This date and time is already booked. Please select another slot.",
          icon: "warning",
          confirmButtonColor: "#f59e0b"
        });
      }

      
      else {

        Swal.fire({
          title: 'Error!',
          text: 'Failed to create booking',
          icon: 'error',
          confirmButtonColor: '#ef4444'
        });
      }


    }
  };






  if (loading) return <Loader />;
  if (!service)
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-md w-full">
          <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">!</span>
          </div>
          <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Service not found
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            <FaArrowLeft className="text-sm" />
            Back to Services
          </Link>
        </div>
      </div>
    );

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "bg-gray-900" : "bg-gradient-to-b from-blue-50 to-emerald-50"
      }`}>

      {/* Booking Modal */}
      {openBooking && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/50 transition-opacity"
              onClick={() => setOpenBooking(false)}
            />

            {/* Modal */}
            <div className={`relative w-full max-w-md rounded-2xl shadow-2xl transform transition-all ${darkMode
              ? "bg-gray-800 border border-gray-700"
              : "bg-white border border-gray-200"
              }`}>
              {/* Header */}
              <div className={`flex items-center justify-between p-4 md:p-6 border-b ${darkMode ? "border-gray-700" : "border-gray-200"
                }`}>
                <div>
                  <h2 className={`text-lg md:text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"
                    }`}>
                    Book {service.title}
                  </h2>
                  <p className={`text-xs md:text-sm mt-1 ${darkMode ? "text-gray-400" : "text-gray-600"
                    }`}>
                    Fill in the details to confirm booking
                  </p>
                </div>
                <button
                  onClick={() => setOpenBooking(false)}
                  className={`p-1.5 md:p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors`}
                >
                  <FaTimes className={`w-4 h-4 md:w-5 md:h-5 ${darkMode ? "text-gray-400" : "text-gray-600"
                    }`} />
                </button>
              </div>

              {/* Form */}
              <div className="p-4 md:p-6 space-y-4 md:space-y-6">
                {/* Date Selection */}
                <div>
                  <label className={`block text-xs md:text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"
                    }`}>
                    <FaCalendarAlt className="inline mr-2" />
                    Select Date
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className={` w-full px-3 md:px-4 py-2.5 md:py-3 rounded-lg md:rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm md:text-base ${darkMode
                      ? "bg-gray-700 border-gray-600 text-white "
                      : "border-gray-300 text-gray-900"
                      }`}
                  />
                </div>

                {/* Time Selection */}
                <div>
                  <label className={`block text-xs md:text-sm font-medium mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"
                    }`}>
                    <FaClock className="inline mr-2" />
                    Select Time Slot
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-3 gap-1.5 md:gap-2">
                    {timeSlots.map(time => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium transition-all ${selectedTime === time
                          ? "bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-md"
                          : darkMode
                            ? "bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                          }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Summary */}
                <div className={`p-3 md:p-4 rounded-lg md:rounded-xl ${darkMode ? "bg-gray-700/50" : "bg-blue-50"
                  }`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-xs md:text-sm ${darkMode ? "text-gray-300" : "text-gray-600"
                      }`}>
                      Service Fee
                    </span>
                    <span className={`text-lg md:text-xl font-bold 
                      ${darkMode ? "text-white" : "text-gray-900"
                      }
                      `}>
                      ৳{service.price}
                    </span>
                  </div>
                  <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"
                    }`}>
                    Payment after service completion
                  </p>
                </div>

                {/* Confirm Button */}
                <button
                  onClick={handleBookingConfirm}
                  className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold py-3 md:py-4 rounded-lg md:rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 text-sm md:text-base">
                  Confirm Booking - ৳{service.price}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">

        {/* Back Button */}
        <Link
          to={`/category/${slug}`}
          className={`inline-flex items-center gap-1.5 md:gap-2 mb-4 md:mb-6 lg:mb-8 px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl transition-colors text-sm md:text-base ${darkMode
            ? "text-gray-300 hover:text-white hover:bg-gray-800"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            }`}
        >
          <FaArrowLeft className="w-3 h-3 md:w-4 md:h-4" />
          Back to {slug?.charAt(0).toUpperCase() + slug?.slice(1)} Services
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12">

          {/* Left Column - Service Details */}
          <div className="lg:col-span-2 space-y-6 md:space-y-8">

            {/* Service Header */}
            <div className={`rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg ${darkMode
              ? "bg-gray-800/50 border border-gray-700"
              : "bg-white border border-gray-200"
              }`}>
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-start sm:items-center">
                {/* Service Image */}
                <div className="relative self-center sm:self-start">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-xl md:rounded-2xl object-cover shadow-lg"
                  />
                  <div className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white text-[10px] md:text-xs px-2 md:px-3 py-0.5 md:py-1 rounded-full">
                    {slug}
                  </div>
                </div>

                {/* Service Info */}
                <div className="flex-1 text-center sm:text-left">
                  <h1 className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-3 ${darkMode ? "text-white" : "text-gray-900"
                    }`}>
                    {service.title}
                  </h1>

                  {/* Provider Info */}
                  <div className={`flex flex-wrap items-center justify-center sm:justify-start gap-2 md:gap-4 mb-3 md:mb-4 text-sm md:text-base ${darkMode ? "text-gray-300" : "text-gray-600"
                    }`}>
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <FaUserCheck className="text-emerald-500 w-4 h-4 md:w-5 md:h-5" />
                      <span className="font-medium">{service.providerName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 md:gap-2">
                      <FaStar className="text-amber-500 w-4 h-4 md:w-5 md:h-5" />
                      <span>{service.rating} Rating</span>
                    </div>

                  </div>

                  {/* Contact Info */}
                  <div className="space-y-1.5 md:space-y-2 text-sm md:text-base">
                    <div className="flex items-center gap-1.5 md:gap-2 justify-center sm:justify-start">
                      <FaMapMarkerAlt className="text-red-500 w-4 h-4 md:w-5 md:h-5" />
                      <span className="truncate">{service.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5 md:gap-2 justify-center sm:justify-start">
                      <FaEnvelope className="text-blue-500 w-4 h-4 md:w-5 md:h-5" />
                      <span className="truncate">{service.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className={`rounded-xl md:rounded-2xl p-4 md:p-6 ${darkMode
              ? "bg-gray-800/50 border border-gray-700"
              : "bg-white border border-gray-200"
              }`}>
              <h2 className={`text-lg md:text-xl lg:text-2xl font-bold mb-3 md:mb-4 ${darkMode ? "text-white" : "text-gray-900"
                }`}>
                Service Description
              </h2>
              <p className={`leading-relaxed text-sm md:text-base ${darkMode ? "text-gray-300" : "text-gray-600"
                }`}>
                {service.description}
              </p>
            </div>



            
            <div className={`rounded-xl md:rounded-2xl p-4 md:p-6 ${darkMode
              ? 'bg-gray-800/50 border border-gray-700'
              : 'bg-white border border-gray-200'
              }`}>
            
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-lg md:text-xl lg:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Customer Reviews
                </h2>
                {reviews.length > 0 && (
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={`w-4 h-4 ${star <= averageRating
                              ? 'text-amber-500'
                              : darkMode ? 'text-gray-600' : 'text-gray-300'
                            }`}
                        />
                      ))}
                    </div>
                    <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {averageRating} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
                    </span>
                  </div>
                )}
              </div>

              {/* Reviews List */}
              {reviewsLoading ? (
                <div className="text-center py-8">
                  <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                </div>
              ) : reviews.length === 0 ? (
                <div className="text-center py-8">
                  <FaStar className="text-4xl text-gray-400 mx-auto mb-3" />
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    No reviews yet for this provider
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div
                      key={review._id}
                      className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}
                    >
                      {/* User Info and Rating */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                            {review.userName?.charAt(0) || 'U'}
                          </div>
                          <div>
                            <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                              {review.userName || 'Anonymous'}
                            </p>
                            <div className="flex gap-1 mt-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <FaStar
                                  key={star}
                                  className={`w-3 h-3 ${star <= review.rating
                                      ? 'text-amber-500'
                                      : darkMode ? 'text-gray-600' : 'text-gray-300'
                                    }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                          {new Date(review.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </span>
                      </div>

                      {/* Review Comment */}
                      {review.comment && (
                        <p className={`text-sm mt-2 pl-10 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          "{review.comment}"
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>





            {/* Gallery */}
            {service.gallery && service.gallery.length > 0 && (
              <div className={`rounded-xl md:rounded-2xl p-4 md:p-6 ${darkMode
                ? "bg-gray-800/50 border border-gray-700"
                : "bg-white border border-gray-200"
                }`}>
                <h2 className={`text-lg md:text-xl lg:text-2xl font-bold mb-4 md:mb-6 ${darkMode ? "text-white" : "text-gray-900"
                  }`}>
                  Service Gallery
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                  {service.gallery.map((img, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={img}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-36 sm:h-40 md:h-48 object-cover rounded-lg md:rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Services Section */}
            {relatedServices.length > 0 && (
              <div className={`rounded-xl md:rounded-2xl p-4 md:p-6 ${darkMode
                ? "bg-gray-800/50 border border-gray-700"
                : "bg-white border border-gray-200"
                }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-6 gap-2">
                  <h2 className={`text-lg md:text-xl lg:text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"
                    }`}>
                    Related Services
                  </h2>
                  <Link
                    to={`/category/${slug}`}
                    className={`text-xs md:text-sm font-medium flex items-center gap-1 justify-end ${darkMode
                      ? "text-blue-400 hover:text-blue-300"
                      : "text-blue-600 hover:text-blue-700"
                      }`}
                  >
                    View All
                    <FaArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                  {relatedServices.map((related) => (
                    <Link
                      key={related.number}
                      to={`/category/${slug}/${related.number}`}
                      className={`group block rounded-lg md:rounded-xl border overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg ${darkMode
                        ? "bg-gray-700/30 border-gray-600 hover:border-blue-500/30"
                        : "bg-white border-gray-200 hover:border-blue-300"
                        }`}
                    >
                      {/* Service Image */}
                      <div className="relative h-32 sm:h-36 md:h-40 overflow-hidden">
                        <img
                          src={related.image}
                          alt={related.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 md:py-1 rounded-full">
                          ৳{related.price}
                        </div>
                      </div>

                      {/* Service Info */}
                      <div className="p-3 md:p-4">
                        <h3 className={`font-bold mb-1.5 md:mb-2 line-clamp-1 text-sm md:text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${darkMode ? "text-white" : "text-gray-900"
                          }`}>
                          {related.title}
                        </h3>

                        <div className="flex items-center justify-between mb-1.5 md:mb-2">
                          <div className="flex items-center gap-1">
                            <FaUserCheck className="w-2.5 h-2.5 md:w-3 md:h-3 text-emerald-500" />
                            <span className={`text-xs md:text-sm ${darkMode ? "text-gray-300" : "text-gray-500"
                              }`}>
                              {related.providerName}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <FaStar className="w-2.5 h-2.5 md:w-3 md:h-3 text-amber-500" />
                            <span className="text-xs md:text-sm font-medium">{related.rating}</span>
                          </div>
                        </div>

                        <div className={`flex items-center gap-1 text-xs md:text-sm ${darkMode ? "text-green-300" : "text-gray-500"
                          }`}>
                          <FaMapMarkerAlt className="w-2.5 h-2.5 md:w-3 md:h-3" />
                          <span className="truncate">{related.location}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Booking & Price */}
          <div className="lg:sticky lg:top-6 space-y-4 md:space-y-6">
            {/* Price Card */}
            <div className={`rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg ${darkMode
              ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700"
              : "bg-gradient-to-br from-white to-gray-50 border border-gray-200"
              }`}>
              <div className="text-center mb-4 md:mb-6">
                <div className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-1 md:mb-2 ${darkMode ? "text-white" : "text-gray-900"
                  }`}>
                  ৳{service.price}
                </div>
                <p className={`text-xs md:text-sm ${darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                  One-time service fee
                </p>
              </div>

              {/* Features */}
              <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                {[
                  { icon: <FaCheckCircle />, text: "Professional Service", color: "text-emerald-500" },
                  { icon: <FaShieldAlt />, text: "100% Satisfaction", color: "text-blue-500" },
                  { icon: <FaClock />, text: "On-time Service", color: "text-amber-500" },
                  { icon: <FaPhone />, text: "24/7 Support", color: "text-purple-500" },
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 md:gap-3">
                    <div className={`text-base md:text-lg ${feature.color}`}>
                      {feature.icon}
                    </div>
                    <span className={`text-xs md:text-sm ${darkMode ? "text-gray-300" : "text-gray-700"
                      }`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Book Button */}
              <button
                onClick={() => setOpenBooking(true)}
                className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold py-2.5 md:py-3 lg:py-4 rounded-lg md:rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 text-sm md:text-base lg:text-lg"
              >
                Book This Service
              </button>

              {/* Additional Info */}
              <div className={`mt-4 md:mt-6 pt-3 md:pt-4 lg:pt-6 border-t text-center text-xs md:text-sm ${darkMode ? "text-gray-400 border-gray-700" : "text-gray-500 border-gray-200"
                }`}>
                <p>📞 Need help? Call: +880 1234-567890</p>
                <p className="mt-0.5 md:mt-1">⏱️ Avg response: 15 mins</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryServiceDetails;