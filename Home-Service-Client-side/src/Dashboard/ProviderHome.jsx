import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import {
  FaCalendarAlt,
  FaMoneyBillWave,
  FaStar,
  FaUsers,
  FaArrowUp,
  FaArrowDown,
  FaCheckCircle,
  FaClock,
  FaUserCheck
} from 'react-icons/fa';
import useAxiosSecure from '../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const ProviderHome = () => {
  const { darkMode } = useContext(ThemeContext);
  const [recentBookings, setRecentBookings] = useState([]);

  const [statsData, setStatsData] = useState({
    totalBookings: 0,
    totalEarnings: 0,
    pendingCount: 0,
    acceptedCount: 0
  });

  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    fetchDashboard();
    fetchRecentBookings();
  }, []);

 
const fetchDashboard = async () => {
  try {
    const res = await axiosSecure.get("/provider/dashboard-summary");
    setStatsData(res.data);
  } catch (error) {
    if (error.response?.status === 403) {
      Swal.fire({
        icon: "warning",
        title: "Account not approved",
        text: "Admin approval required"
      });
    } else {
      console.error("Dashboard fetch failed", error);
    }
  }
};







  const stats = [
    {
      icon: <FaCalendarAlt />,
      label: 'Total Bookings',
      value: statsData.totalBookings,
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: <FaMoneyBillWave />,
      label: 'Total Earnings',
      value: `৳${statsData.totalEarnings}`,
      color: 'from-emerald-600 to-green-600'
    },
    {
      icon: <FaClock />,
      label: 'Pending',
      value: statsData.pendingCount,
      color: 'from-amber-600 to-orange-600'
    },
    {
      icon: <FaCheckCircle />,
      label: 'Active Jobs',
      value: statsData.acceptedCount,
      color: 'from-purple-600 to-pink-600'
    }
  ];

  

const fetchRecentBookings = async () => {
  try {
    const profileRes = await axiosSecure.get("/provider/profile");
    const providerId = profileRes.data._id;

    const res = await axiosSecure.get(`/bookings/provider/${providerId}`);
    setRecentBookings(res.data.slice(0, 5));
  } catch (error) {
    if (error.response?.status === 403) {
      Swal.fire({
        icon: "warning",
        title: "Account not approved",
        text: "Admin approval required"
      });
    } else {
      console.error("Recent booking fetch failed", error);
    }
  }
};










  const earnings = [
    { month: 'Jan', amount: 12500 },
    { month: 'Feb', amount: 15200 },
    { month: 'Mar', amount: 18400 },
    { month: 'Apr', amount: 16800 },
    { month: 'May', amount: 21200 },
    { month: 'Jun', amount: 24500 },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400';
      case 'accepted': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'completed': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <div>
        <h1 className={`text-2xl md:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Provider Dashboard
        </h1>
        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Manage your services and track your performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className={`group relative overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1 ${darkMode
            ? 'bg-gray-800/50 border border-gray-700 hover:border-gray-600'
            : 'bg-white border border-gray-200 hover:border-gray-300 shadow-lg'
            }`}>
            <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} opacity-10 rounded-bl-full`}></div>

            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-xl mb-4`}>
              {stat.icon}
            </div>

            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
            <div className="flex items-center justify-between mt-1">
              <span className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</span>
              <span className={`flex items-center gap-1 text-sm ${stat.up ? 'text-emerald-600' : 'text-red-600'
                }`}>
                {stat.up ? <FaArrowUp className="w-3 h-3" /> : <FaArrowDown className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Bookings & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">



        {/* Recent Bookings Table */}
        {/* <div className={`lg:col-span-2 rounded-2xl p-6 ${darkMode
          ? 'bg-gray-800/50 border border-gray-700'
          : 'bg-white border border-gray-200 shadow-lg'
          }`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Recent Bookings
            </h2>
            <button className="text-sm text-blue-600">View All</button>
          </div>

        
          <div className="space-y-4">
            {recentBookings.length === 0 ? (
              <p className="text-center text-gray-500">No accepted bookings</p>
            ) : (
              recentBookings.map((booking) => (
                <div
                  key={booking._id}
                  className={`p-4 rounded-xl transition-all hover:scale-[1.01] ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'
                    }`}
                >
                 
                  <div className="flex items-center justify-between mb-3">
                    <span className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                      {booking.serviceName}
                    </span>

                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor('accepted')}`}>
                      Accepted
                    </span>
                  </div>

                 
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <FaUserCheck className="text-blue-500" />
                      <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                        {booking.userName}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <FaClock className="text-amber-500" />
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                        {booking.date} • {booking.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 font-bold text-emerald-600">
                      <FaMoneyBillWave />
                      ৳{booking.price}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div> */}

       {/* Recent Bookings Table */}
<div className={`lg:col-span-2 rounded-2xl p-6 ${darkMode
  ? 'bg-gray-800/50 border border-gray-700'
  : 'bg-white border border-gray-200 shadow-lg'
  }`}>
  <div className="flex items-center justify-between mb-6">
    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      Recent Bookings
    </h2>
    <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
      View All
    </button>
  </div>

  {/* Recent Bookings List */}
  <div className="space-y-4">
    {recentBookings.length === 0 ? (
      <div className="text-center py-8">
        <FaCalendarAlt className="text-4xl text-gray-400 mx-auto mb-3" />
        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          No recent bookings
        </p>
      </div>
    ) : (
      recentBookings.map((booking) => (
        <div
          key={booking._id}
          className={`p-4 rounded-xl transition-all hover:shadow-md ${
            darkMode ? 'bg-gray-700/30 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
          }`}
        >
          {/* Top Row - Service Title and Status */}
          <div className="flex items-center justify-between mb-3">
            <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {booking.serviceTitle}
            </h3>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
              {booking.status}
            </span>
          </div>

          {/* Bottom Info - এক লাইনে */}
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {/* Customer Name */}
            <div className="flex items-center gap-2">
              <FaUserCheck className="text-blue-500" />
              <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                {booking.userName || 'Customer'}
              </span>
            </div>

            {/* Date */}
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-amber-500" />
              <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                {new Date(booking.date).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short'
                })}
              </span>
            </div>

            {/* Time */}
            <div className="flex items-center gap-2">
              <FaClock className="text-amber-500" />
              <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                {booking.time}
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 ml-auto">
              <FaMoneyBillWave className="text-emerald-500" />
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                ৳{booking.price}
              </span>
            </div>
          </div>
        </div>
      ))
    )}
  </div>
</div>




        {/* Quick Actions & Earnings Chart */}
        <div className="space-y-6">

          {/* Quick Actions */}
          <div className={`rounded-2xl p-6 ${darkMode
            ? 'bg-gray-800/50 border border-gray-700'
            : 'bg-white border border-gray-200 shadow-lg'
            }`}>
            <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button className={`p-4 rounded-xl text-center transition-all ${darkMode
                ? 'bg-gray-700/30 text-gray-300 hover:bg-gray-700'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}>
                <FaCalendarAlt className="text-2xl text-blue-600 mx-auto mb-2" />
                <span className="text-sm font-medium">Add Service</span>
              </button>
              <button className={`p-4 rounded-xl text-center transition-all ${darkMode
                ? 'bg-gray-700/30 text-gray-300 hover:bg-gray-700'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}>
                <FaMoneyBillWave className="text-2xl text-emerald-600 mx-auto mb-2" />
                <span className="text-sm font-medium">Withdraw</span>
              </button>
              <button className={`p-4 rounded-xl text-center transition-all ${darkMode
                ? 'bg-gray-700/30 text-gray-300 hover:bg-gray-700'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}>
                <FaUsers className="text-2xl text-purple-600 mx-auto mb-2" />
                <span className="text-sm font-medium">Customers</span>
              </button>
              <button className={`p-4 rounded-xl text-center transition-all ${darkMode
                ? 'bg-gray-700/30 text-gray-300 hover:bg-gray-700'
                : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}>
                <FaStar className="text-2xl text-amber-600 mx-auto mb-2" />
                <span className="text-sm font-medium">Reviews</span>
              </button>
            </div>
          </div>

          {/* Earnings Summary */}
          <div className={`rounded-2xl p-6 ${darkMode
            ? 'bg-gray-800/50 border border-gray-700'
            : 'bg-white border border-gray-200 shadow-lg'
            }`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Monthly Earnings
              </h2>
              <span className="text-2xl font-bold text-emerald-600">৳24.5k</span>
            </div>

            {/* Mini Chart */}
            <div className="flex items-end justify-between h-20 gap-1 mt-4">
              {earnings.map((item, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className={`w-full rounded-t-lg transition-all hover:opacity-80 ${darkMode ? 'bg-emerald-500/30' : 'bg-emerald-500/20'
                      }`}
                    style={{ height: `${(item.amount / 25000) * 100}%` }}
                  >
                    <div
                      className="w-full bg-emerald-500 rounded-t-lg"
                      style={{ height: '40%' }}
                    ></div>
                  </div>
                  <span className={`text-xs mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between text-sm">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Available for withdrawal</span>
                <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>৳12,500</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Tips */}
      <div className={`rounded-2xl p-6 bg-gradient-to-r from-blue-600 to-emerald-600 text-white`}>
        <h3 className="text-xl font-bold mb-2">✨ Performance Tips</h3>
        <p className="opacity-90 mb-4">Complete 5 more jobs this week to unlock "Top Rated Provider" badge</p>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-2 bg-white/30 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-white rounded-full"></div>
          </div>
          <span className="font-bold">75%</span>
        </div>
      </div>

    </div>
  );
};

export default ProviderHome;