import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import useAxiosSecure from '../hooks/useAxiosSecure';
import Loader from '../Shared/Loader';
import { 
  FaUsers, 
  FaUserShield, 
  FaCalendarAlt, 
  FaMoneyBillWave,
  FaArrowUp,
  FaArrowDown,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaChartLine
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const AdminHome = () => {
  const { darkMode } = useContext(ThemeContext);
  const axiosSecure = useAxiosSecure();
  
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProviders: 0,
    totalBookings: 0,
    totalRevenue: 0,
    pendingProviders: 0,
    blockedUsers: 0
  });
  
  const [pendingRequests, setPendingRequests] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [todaySummary, setTodaySummary] = useState({
    newUsers: 0,
    newBookings: 0,
    revenueToday: 0
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // all users fetch 
      const usersRes = await axiosSecure.get("/admin/users");
      const allUsers = usersRes.data;
      
      // all bookings fetch 
      const bookingsRes = await axiosSecure.get("/admin/all-bookings").catch(() => ({ data: [] }));
      const allBookings = bookingsRes.data || [];
      
      // all stats calculate 
      const totalUsers = allUsers.length;
      const totalProviders = allUsers.filter(u => u.role === 'provider').length;
      const pendingProviders = allUsers.filter(u => u.role === 'provider' && !u.isApproved).length;
      const blockedUsers = allUsers.filter(u => u.blocked).length;
      
      const totalBookings = allBookings.length;
      
      // total revenue 
      const totalRevenue = allBookings
        .filter(b => b.status === 'completed')
        .reduce((sum, b) => sum + (b.price || 0), 0);
      
      // 4️⃣ today's summary
      const today = new Date().toDateString();
      const newUsersToday = allUsers.filter(u => 
        new Date(u.created_at).toDateString() === today
      ).length;
      
      const newBookingsToday = allBookings.filter(b => 
        new Date(b.createdAt).toDateString() === today
      ).length;
      
      const revenueToday = allBookings
        .filter(b => b.status === 'completed' && new Date(b.createdAt).toDateString() === today)
        .reduce((sum, b) => sum + (b.price || 0), 0);
      
      setStats({
        totalUsers,
        totalProviders,
        totalBookings,
        totalRevenue,
        pendingProviders,
        blockedUsers
      });

      setTodaySummary({
        newUsers: newUsersToday,
        newBookings: newBookingsToday,
        revenueToday
      });

      // 5️⃣ pending requests (pending providers)
      const pendingProvs = allUsers
        .filter(u => u.role === 'provider' && !u.isApproved)
        .slice(0, 4)
        .map(p => ({
          type: 'Provider',
          name: `${p.firstName} ${p.lastName}`,
          email: p.email,
          request: 'New registration',
          time: formatTimeAgo(p.created_at),
          id: p._id
        }));
      
      setPendingRequests(pendingProvs);

      // 6️⃣ recent bookings (last 5)
      const recent = allBookings
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
        .map(b => ({
          id: b._id?.slice(-6) || 'N/A',
          user: b.userName || 'Customer',
          service: b.serviceTitle,
          amount: `৳${b.price}`,
          status: b.status
        }));
      
      setRecentBookings(recent);

    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const past = new Date(dateString);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`;
    return `${Math.floor(diffMins / 1440)} days ago`;
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400';
      case 'accepted': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400';
      case 'completed': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400';
      case 'cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };

  const statsCards = [
    { 
      icon: <FaUsers />, 
      label: 'Total Users', 
      value: stats.totalUsers.toLocaleString(), 
      change: `+${todaySummary.newUsers} today`,
      up: true,
      color: 'from-blue-600 to-cyan-600'
    },
    { 
      icon: <FaUserShield />, 
      label: 'Total Providers', 
      value: stats.totalProviders.toLocaleString(), 
      change: `${stats.pendingProviders} pending`,
      up: stats.pendingProviders > 0,
      color: 'from-emerald-600 to-green-600'
    },
    { 
      icon: <FaCalendarAlt />, 
      label: 'Total Bookings', 
      value: stats.totalBookings.toLocaleString(), 
      change: `+${todaySummary.newBookings} today`,
      up: true,
      color: 'from-amber-600 to-orange-600'
    },
    { 
      icon: <FaMoneyBillWave />, 
      label: 'Total Revenue', 
      value: `৳${(stats.totalRevenue / 100000).toFixed(1)}L`, 
      change: `৳${todaySummary.revenueToday}`,
      up: true,
      color: 'from-purple-600 to-pink-600'
    },
  ];

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      
      {/* Welcome Section */}
      <div>
        <h1 className={`text-2xl md:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Admin Dashboard
        </h1>
        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Monitor and manage your platform efficiently
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <div key={index} className={`group relative overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1 ${
            darkMode 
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
              <span className={`flex items-center gap-1 text-sm ${
                stat.up ? 'text-emerald-600' : 'text-red-600'
              }`}>
                {stat.up ? <FaArrowUp className="w-3 h-3" /> : <FaArrowDown className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pending Requests */}
        <div className={`lg:col-span-2 rounded-2xl p-6 ${
          darkMode 
            ? 'bg-gray-800/50 border border-gray-700' 
            : 'bg-white border border-gray-200 shadow-lg'
        }`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Pending Provider Approvals
            </h2>
            <Link 
              to="/dashboard/admin/manage-providers"
              className="px-3 py-1 bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400 rounded-full text-xs font-medium hover:bg-red-200 dark:hover:bg-red-900/30 transition"
            >
              {stats.pendingProviders} New
            </Link>
          </div>

          <div className="space-y-4">
            {pendingRequests.length === 0 ? (
              <p className={`text-center py-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                No pending approvals
              </p>
            ) : (
              pendingRequests.map((request, index) => (
                <div key={index} className={`p-4 rounded-xl ${
                  darkMode ? 'bg-gray-700/30' : 'bg-gray-50'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                        Provider
                      </span>
                      <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {request.name}
                      </span>
                    </div>
                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      {request.time}
                    </span>
                  </div>
                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {request.email}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        
        <div className="space-y-6">
          
       
          <div className={`rounded-2xl p-6 ${
            darkMode 
              ? 'bg-gray-800/50 border border-gray-700' 
              : 'bg-white border border-gray-200 shadow-lg'
          }`}>
            <h2 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Today's Summary
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>New Users</span>
                <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {todaySummary.newUsers}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>New Bookings</span>
                <span className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {todaySummary.newBookings}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Blocked Users</span>
                <span className={`font-bold text-red-600`}>
                  {stats.blockedUsers}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Revenue Today</span>
                <span className={`font-bold text-emerald-600`}>
                  ৳{todaySummary.revenueToday.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* System Health */}
          <div className={`rounded-2xl p-6 bg-gradient-to-r from-blue-600 to-emerald-600 text-white`}>
            <h3 className="text-xl font-bold mb-4">System Health</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Server Status</span>
                  <span className="flex items-center gap-1">
                    <FaCheckCircle className="text-green-300" />
                    Healthy
                  </span>
                </div>
                <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-green-300 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Active Users</span>
                  <span>{stats.totalUsers - stats.blockedUsers}/{stats.totalUsers}</span>
                </div>
                <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-300 rounded-full" 
                    style={{ width: `${((stats.totalUsers - stats.blockedUsers) / stats.totalUsers * 100) || 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Provider Approval</span>
                  <span>{stats.totalProviders - stats.pendingProviders}/{stats.totalProviders}</span>
                </div>
                <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-amber-300 rounded-full" 
                    style={{ width: `${((stats.totalProviders - stats.pendingProviders) / (stats.totalProviders || 1) * 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className={`rounded-2xl p-6 ${
        darkMode 
          ? 'bg-gray-800/50 border border-gray-700' 
          : 'bg-white border border-gray-200 shadow-lg'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Recent Bookings
          </h2>
          <Link 
            to="/dashboard/admin/bookings" 
            className={`text-sm font-medium ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
          >
            View All Bookings
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400">Booking ID</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400">Customer</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400">Service</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400">Amount</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 dark:text-gray-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-8">
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>No recent bookings</p>
                  </td>
                </tr>
              ) : (
                recentBookings.map((booking, index) => (
                  <tr key={index} className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                    <td className="py-3 px-4 text-sm font-mono">#{booking.id}</td>
                    <td className="py-3 px-4 text-sm">{booking.user}</td>
                    <td className="py-3 px-4 text-sm">{booking.service}</td>
                    <td className="py-3 px-4 text-sm font-bold">{booking.amount}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;