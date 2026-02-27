import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { 
  FaCalendarAlt, 
  FaMoneyBillWave, 
  FaStar, 
  FaTools,
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaUserCheck,
  FaSearch
} from 'react-icons/fa';
import useAxiosSecure from '../hooks/useAxiosSecure';

const UserHome = () => {
  const { darkMode } = useContext(ThemeContext);
  const axiosSecure = useAxiosSecure();

   const [summary, setSummary] = useState({
    totalBookings: 0,
    totalSpent: 0

  });

  const stats = [
    { 
      icon: <FaCalendarAlt />, 
      label: 'Total Bookings', 
      value: summary.totalBookings,  
      color: 'from-blue-600 to-cyan-600'
    },
    { 
      icon: <FaMoneyBillWave />, 
      label: 'Total Spent', 
      value: `৳${summary.totalSpent}`,
      color: 'from-emerald-600 to-green-600'
    },
    { 
      icon: <FaStar />, 
      label: 'Reviews Given', 
      value: summary.reviewsGiven,  
      color: 'from-amber-600 to-orange-600'
    },
    { 
      icon: <FaTools />, 
      label: 'Services Used', 
      value: summary.servicesUsed, 
      color: 'from-purple-600 to-pink-600'
    },
  ];

  

  const recentServices = [
    { name: 'Plumbing', used: 4, icon: '🚰' },
    { name: 'Electrical', used: 3, icon: '⚡' },
    { name: 'Cleaning', used: 3, icon: '🧹' },
    { name: 'AC Repair', used: 2, icon: '❄️' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400';
      case 'pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
    }
  };


   


 useEffect(() => {
    axiosSecure.get("/user/dashboard-summary")
      .then(res => {
        setSummary(res.data);
      })
      .catch(err => {
        console.error("Summary load failed", err);
      });
  }, []);





  return (
    <div className="space-y-8">
      
      {/* Welcome Section */}
      <div>
        <h1 className={`text-2xl md:text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          My Dashboard
        </h1>
        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Manage your bookings and track your service history
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, index) => (
          <div key={index} className={`group relative overflow-hidden rounded-2xl p-5 md:p-6 transition-all hover:-translate-y-1 ${
            darkMode 
              ? 'bg-gray-800/50 border border-gray-700 hover:border-gray-600' 
              : 'bg-white border border-gray-200 hover:border-gray-300 shadow-lg'
          }`}>
            <div className={`absolute top-0 right-0 w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br ${stat.color} opacity-10 rounded-bl-full`}></div>
            
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-lg md:text-xl mb-3 md:mb-4`}>
              {stat.icon}
            </div>
            
            <p className={`text-xs md:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
            <span className={`text-lg md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
       

        {/* Quick Actions & Stats */}
        <div className="space-y-4 md:space-y-6">
          
          {/* Quick Book */}
          <div className={`rounded-2xl p-5 md:p-6 bg-gradient-to-r from-blue-600 to-emerald-600 text-white`}>
            <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Need a Service?</h3>
            <p className="text-xs md:text-sm opacity-90 mb-4">Book professional services instantly</p>
            <button className="w-full bg-white text-blue-600 font-bold py-2.5 md:py-3 rounded-xl hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm md:text-base">
              <FaSearch />
              Browse Services
            </button>
          </div>

          {/* Favorite Services */}
          <div className={`rounded-2xl p-5 md:p-6 ${
            darkMode 
              ? 'bg-gray-800/50 border border-gray-700' 
              : 'bg-white border border-gray-200 shadow-lg'
          }`}>
            <h3 className={`text-lg md:text-xl font-bold mb-3 md:mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Favorite Services
            </h3>
            <div className="space-y-3">
              {recentServices.map((service, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl md:text-2xl">{service.icon}</span>
                    <span className={`text-sm md:text-base ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {service.name}
                    </span>
                  </div>
                  <span className={`text-xs md:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {service.used} times
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

     

    </div>
  );
};

export default UserHome;