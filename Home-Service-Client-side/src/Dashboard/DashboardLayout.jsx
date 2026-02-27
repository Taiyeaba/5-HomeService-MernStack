import React, { useEffect, useState, useContext } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { ThemeContext } from "../context/ThemeContext";
import {
  FaHome,
  FaBars,
  FaTimes,
  FaBell,
  FaUserCircle,
  FaChevronDown,
  FaSignOutAlt,
  FaCog
} from "react-icons/fa";
import Loader from "../Shared/Loader";

const DashboardLayout = () => {
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);
  const [userData, setUserData] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axiosSecure
      .get("/user/profile")
      .then((res) => setUserData(res.data))
      .catch(() => setUserData(null));
  }, []);

  if (!userData) {
    return (
      // <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      //   <div className="text-center">
      //     <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

      //     <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Loading dashboard...</p>

      

      //   </div>
      // </div>
      <Loader/>
    );
  }

  // Sidebar items role-wise
  const sidebarItems = {
    user: [
      { path: "/dashboard/user", label: "Dashboard" },
      { path: "/dashboard/user/bookings", label: "My Bookings" },
      // { path: "/dashboard/user/status", label: "Booking Status" },
      // { path: "/dashboard/user/profile", label: "My Profile" },
      { path: "/dashboard/user/reviews", label: "My Reviews" },
    ],
    provider: [
      { path: "/dashboard/provider", label: "Dashboard" },
      { path: "/dashboard/provider/bookings", label: "Provider Bookings" },
      // { path: "/dashboard/provider/status", label: "Provider Status" },
      { path: "/dashboard/provider/profile", label: "Provider Profile" },
      { path: "/dashboard/provider/reviews", label: "Provider Reviews" },
    ],
    admin: [
      { path: "/dashboard/admin", label: "Admin Dashboard" },
      { path: "/dashboard/admin/manage-users", label: "Manage Users" },
      { path: "/dashboard/admin/manage-providers", label: "Manage Providers" },
      // { path: "/dashboard/admin/bookings", label: "Admin Bookings" },
      // { path: "/dashboard/admin/settings", label: "Admin Settings" },
      { path: "/dashboard/admin/messages", label: "Contact Messages" },

    ],
  };

  const menu = sidebarItems[userData.role] || [];

  

  const getRoleColor = () => {
    switch (userData.role) {
      case 'admin': return 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400';
      case 'provider': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400';
      default: return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400';
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>

      {/* Mobile Header - Same as navbar style */}
      <div className={`lg:hidden fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3  ${darkMode
        ? 'bg-gray-900/95 backdrop-blur-lg border-b border-gray-700'
        : 'bg-white/95 backdrop-blur-lg border-b border-gray-100'
        }`}>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
            }`}
        >
          {sidebarOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
        </button>

       

        <div className="flex items-center gap-2 sm:gap-4">
          <h1
            className={`
      font-semibold
      text-sm        /* 📱 320px mobile */
      sm:text-lg   /* 📱 640px+ */
      md:text-lg     /* 💻 768px+ */
      ${darkMode ? "text-white" : "text-gray-900"}
    `}
          >
            Welcome back,
            <span
              className="
        ml-1
        font-bold
        bg-gradient-to-r from-blue-600 to-emerald-600
        bg-clip-text text-transparent
        text-sm        /* 📱 320px */
        sm:text-base   /* 📱 640px+ */
        md:text-lg     /* 💻 768px+ */
      "
            >
              {userData.firstName}!
            </span>
          </h1>
        </div>


        {/* mbl user info */}

        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
              {userData.firstName?.charAt(0) || 'U'}
            </div>
            <FaChevronDown className={`text-xs transition-transform ${profileOpen ? 'rotate-180' : ''} ${darkMode ? 'text-gray-400' : 'text-gray-500'
              }`} />
          </button>

          {profileOpen && (
            <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg border py-1 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
              }`}>
              <div className={`px-4 py-2 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {userData.firstName} {userData.lastName}
                </p>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {userData.email}
                </p>
              </div>
              <button
                onClick={() => {
                  navigate('/profile');
                  setProfileOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                Profile
              </button>

            </div>
          )}
        </div>

      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 w-64 h-full z-50 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl`}>

        
        <div className={`p-6 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
              <Link to='/'>
               <span className="text-white font-bold text-xl">HS</span>
              </Link>
             
            </div>
            <div>
              <h2 className={`text-lg font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent`}>
                HomeService
              </h2>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {userData.role} Dashboard
              </p>
            </div>
          </div>
        </div>



        {/* Navigation Menu */}
        <nav className="p-4 overflow-y-auto h-[calc(100%-200px)]">
          <p className={`text-xs font-semibold mb-2 px-3 ${darkMode ? 'text-white' : 'text-gray-600'}`}>
            MAIN MENU
          </p>
          <ul className="space-y-1">
            {menu.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  end
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-lg transition-colors ${isActive
                      ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-medium'
                      : darkMode
                        ? 'text-gray-300 hover:bg-gray-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom Buttons */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 border-t ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-100 bg-white'}`}>
          <button
            onClick={() => {
              navigate("/");
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-colors  ${darkMode
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            <FaHome />
            Back to Home
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`lg:ml-64 min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>

        {/* Desktop Header  */}
        <div className={`hidden lg:block sticky top-0 z-30 rounded-4xl mx-7 backdrop-blur-lg border-b ${darkMode ? 'bg-gray-900/95 border-gray-700' : 'bg-white/95 border-gray-100'
          }`}>
          <div className="flex items-center justify-between px-6 py-4 ">
            <div className="flex items-center gap-4  ">
              <h1 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Welcome back,
                <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent ml-1">
                  {userData.firstName}!
                </span>
              </h1>
              <span className={`text-xs px-2 py-1 rounded-full ${getRoleColor()}`}>
                {userData.role}
              </span>
            </div>

            <div className="flex items-center gap-3">


              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                    {userData.firstName?.charAt(0) || 'U'}
                  </div>
                  <FaChevronDown className={`text-xs transition-transform ${profileOpen ? 'rotate-180' : ''} ${darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`} />
                </button>

                {profileOpen && (
                  <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg border py-1 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                    }`}>
                    <div className={`px-4 py-2 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                      <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {userData.firstName} {userData.lastName}
                      </p>
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {userData.email}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        navigate('/profile');
                        setProfileOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                      Profile
                    </button>

                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Spacer */}
        <div className="lg:hidden h-16"></div>

        {/* Page Content - Outlet */}
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;