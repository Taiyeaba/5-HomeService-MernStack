import React, { useContext, useEffect, useState } from 'react';
import { NavLink, } from 'react-router-dom';
import {
  FaHome,
  FaTools,
  FaInfoCircle,
  FaEnvelope,
  FaUser,
  FaBell,
  FaCog,
  FaSignOutAlt,
  FaSun,
  FaMoon,
  FaChevronDown,
  FaBars,
  FaTimes
} from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';
import useAuth from '../hooks/useAuth';
import Swal from 'sweetalert2';
import { MdManageAccounts } from 'react-icons/md';
import useAxiosSecure from '../hooks/useAxiosSecure';

const Navbar = () => {
  const { user, logOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  const axiosSecure = useAxiosSecure();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (user?.email) {
      axiosSecure.get('/user/profile')
        .then(res => {
          setUserData(res.data);
        })
        .catch(err => {
          console.log(err);
          setUserData(null);
        });
    }
  }, [user]);



  const navItems = [
    { path: '/', label: 'Home', icon: <FaHome /> },
    { path: '/services', label: 'Services', icon: <FaTools /> },
    { path: '/about', label: 'About', icon: <FaInfoCircle /> },
    { path: '/contact', label: 'Contact', icon: <FaEnvelope /> },
  ];

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };



  const handleLogout = () => {
    logOut()
      .then(() => {
        setIsProfileOpen(false);
        Swal.fire({
          icon: 'success',
          title: 'Logged Out',
          text: 'You have successfully logged out',
          timer: 1500,
          showConfirmButton: false
        });
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          icon: 'error',
          title: 'Logout Failed',
          text: error.message
        });
      });
  };


  // role wise dashboard config
  let dashboardPath = "";
  let dashboardLabel = "Dashboard";

  if (userData?.role === "admin") {
    dashboardPath = "/dashboard/admin";
    dashboardLabel = "Admin Dashboard";
  } else if (userData?.role === "provider") {
    dashboardPath = "/dashboard/provider";
    dashboardLabel = "Provider Dashboard";
  } else if (userData?.role === "user") {
    dashboardPath = "/dashboard/user";
    dashboardLabel = "User Dashboard";
  }





  return (
    <nav
      className={`sticky top-0 z-50 w-full backdrop-blur-lg transition-colors ${darkMode
        ? 'bg-gray-900/95 border-b border-gray-700 text-gray-300'
        : 'bg-white/95 border-b border-gray-100 text-gray-700'
        }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left: Logo & Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
            </button>

            <NavLink to="/" className="flex items-center gap-3" onClick={handleLinkClick}>
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-md hover:shadow-lg transition-shadow">
                <span className="text-white font-bold text-xl">HS</span>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-emerald-400 transition-colors">
                  HomeService
                </span>
                <span className={`text-xs ${darkMode ? 'text-shadow-white' : 'text-gray-500'}`}>Professional Solutions</span>
              </div>
            </NavLink>
          </div>

          {/* Center: Desktop Links */}
          <div className="hidden lg:flex items-center justify-center flex-1">
            <ul className="flex items-center space-x-1">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors duration-300 ${isActive
                        ? 'text-white font-bold bg-gradient-to-r from-blue-600 to-emerald-600 shadow-lg'
                        : `hover:text-blue-600 hover:bg-gray-100 dark:hover:text-blue-400 dark:hover:bg-gray-800 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`
                      }`
                    }
                  >
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Account & Dark Mode */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FaSun className="h-5 w-5 text-amber-500" /> : <FaMoon className="h-5 w-5 text-gray-700 dark:text-gray-300" />}
            </button>

            {/* Notification */}
            {/* <button className="relative p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <FaBell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white border-2 border-white dark:border-gray-900">
                3
              </span>
            </button> */}


                 <button className="relative p-2.5 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <FaBell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
            
            </button>




            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                  <FaUser />
                </div>
                <FaChevronDown className={`hidden lg:block h-3 w-3 transition-transform ${isProfileOpen ? 'rotate-180' : ''} ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
              </button>

              {isProfileOpen && (
                <div className={`absolute right-0 top-full mt-2 w-72 rounded-xl shadow-lg border z-50 transition-colors ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-300' : 'bg-white border-gray-200 text-gray-700'
                  }`}>
                  <div className="p-3">
                    {/* User Info */}
                    <div className={`border-b pb-3 mb-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <div className="flex items-center gap-3 px-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                          <FaUser />
                        </div>
                        <div className="flex-1 min-w-0">

                          <p className={`font-bold truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>

                            {/* {user?.displayName || 'Guest user'} */}

                            {user?.displayName || (userData?.role === 'admin' ? 'Admin User' : 'Guest user')}
                          </p>

                          <p className={`text-sm truncate ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {user?.email || 'No email found'}



                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Dropdown Menu */}
                    <div className="space-y-1">

                   


                      {/* Dashboard button only show if user is logged in */}
                      {user && (
                        <NavLink
                          to={dashboardPath}
                          onClick={handleLinkClick}
                          className={`w-full text-left py-3 px-3 rounded-lg flex items-center gap-3 transition-colors ${darkMode ? 'hover:bg-blue-900/20 hover:text-blue-400' : 'hover:bg-blue-50 hover:text-blue-600'
                            }`}
                        >
                          <FaUser className="h-5 w-5" />
                          <span>{dashboardLabel}</span>
                        </NavLink>
                      )}



                      <NavLink
                        to="/profile"
                        onClick={handleLinkClick}
                        className={`w-full text-left py-3 px-3 rounded-lg flex items-center gap-3 transition-colors ${darkMode ? 'hover:bg-blue-900/20 hover:text-blue-400' : 'hover:bg-blue-50 hover:text-blue-600'
                          }`}
                      >

                        <MdManageAccounts className="h-7 w-7 " />
                        <span>My Account</span>
                      </NavLink>

                      {/* <NavLink
                        to="/notifications"
                        onClick={handleLinkClick}
                        className={`w-full text-left py-3 px-3 rounded-lg flex items-center gap-3 justify-between transition-colors ${darkMode ? 'hover:bg-blue-900/20 hover:text-blue-400' : 'hover:bg-blue-50 hover:text-blue-600'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <FaBell className="h-5 w-5" />
                          <span>Notifications</span>
                        </div>
                        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">3</span>
                      </NavLink> */}

                      {/* <NavLink
                        to="/settings"
                        onClick={handleLinkClick}
                        className={`w-full text-left py-3 px-3 rounded-lg flex items-center gap-3 transition-colors ${darkMode ? 'hover:bg-blue-900/20 hover:text-blue-400' : 'hover:bg-blue-50 hover:text-blue-600'
                          }`}
                      >
                        <FaCog className="h-5 w-5" />
                        <span>Settings</span>
                      </NavLink> */}

                      {/* Divider */}
                      <div className={`border-t my-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}></div>

                      {/* Auth Buttons */}
                      <div className="px-3 space-y-2">


                        {
                          user ? (<button
                            onClick={handleLogout}
                            className={`w-full text-left py-3 px-3 rounded-lg flex items-center gap-3 transition-colors ${darkMode ? 'bg-red-900/20 text-red-500' : 'bg-red-50 text-red-600'
                              }`}
                          >
                            <FaSignOutAlt className="h-5 w-5" />
                            <span>Logout</span>
                          </button>

                          ) : (
                            <NavLink
                              to="/auth/login"
                              onClick={handleLinkClick}
                              className={`block w-full text-center px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors ${darkMode ? 'text-blue-400 border-blue-800 hover:bg-blue-900/20' : 'text-blue-600 border-blue-200 hover:bg-blue-50'
                                }`}
                            >
                              Login
                            </NavLink>

                          )}


                        <NavLink
                          to="/auth/register"
                          onClick={handleLinkClick}
                          className="block w-full text-center px-4 py-2.5 text-sm font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all"
                        >
                          Register
                        </NavLink>
                      </div>

                      {/* Divider */}
                      <div className={`border-t my-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}></div>


                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div
          className={`lg:hidden transition-colors ${darkMode ? 'bg-gray-900 border-t border-gray-700 text-gray-300' : 'bg-white border-t border-gray-200 text-gray-700'
            }`}
        >
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                    ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white'
                    : darkMode
                      ? 'text-gray-300 hover:bg-gray-800 hover:text-blue-400'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
                  }`
                }
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
