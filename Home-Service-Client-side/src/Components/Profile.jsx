import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import useAxiosSecure from '../hooks/useAxiosSecure';
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaEdit,
  FaSave,
  FaTimes,
  FaTrash,
  FaUserCircle,
  FaShieldAlt,
  FaHistory,
  FaCheckCircle
} from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loader from '../Shared/Loader';

const Profile = () => {
  const { darkMode } = useContext(ThemeContext);
  const axiosSecure = useAxiosSecure();

  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    number: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await axiosSecure.get('/user/profile');
      setUserData(res.data);
      setFormData({
        firstName: res.data.firstName || '',
        lastName: res.data.lastName || '',
        number: res.data.number || '',
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async () => {
    try {
      const res = await axiosSecure.put('/user/profile', formData);

      if (res.data.updated) {
        toast.success('Profile updated successfully!');
        setEditing(false);
        fetchProfile();
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        const res = await axiosSecure.delete('/user/profile');

        if (res.data.deleted) {
          toast.success('Account deleted successfully');
          setTimeout(() => {
            window.location.href = '/';
          }, 2000);
        }
      } catch (error) {
        console.error('Error deleting account:', error);
        toast.error('Failed to delete account');
      }
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      // <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      //   <div className="text-center">
      //     <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      //     <p className={`mt-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Loading your profile...</p>
      //   </div>
      // </div>
      <Loader/>
    );
  }

  if (!userData) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>No profile data found</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <ToastContainer theme={darkMode ? 'dark' : 'light'} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Left side: Profile info and Edit button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-emerald-600 flex items-center justify-center shadow-lg">
                  <FaUserCircle className="text-white text-4xl" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                  <FaCheckCircle className="text-white text-xs" />
                </div>
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold">
                  {userData.firstName} {userData.lastName}
                </h1>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${userData.role === 'provider'
                      ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white'
                      : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                    }`}>
                    {userData.role === 'provider' ? 'Service Provider' : 'Premium User'}
                  </span>
                  <span className="text-sm text-gray-500">
                    Member since {formatDate(userData.created_at)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right side: Edit/Save/Cancel buttons - Always visible */}
            <div className="flex gap-3 self-start sm:self-center">
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:-translate-y-1 whitespace-nowrap"
                >
                  <FaEdit />
                  <span className="hidden sm:inline">Edit Profile</span>
                  <span className="sm:hidden">Edit</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={handleUpdate}
                    className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap"
                  >
                    <FaSave />
                    <span className="hidden sm:inline">Save Changes</span>
                    <span className="sm:hidden">Save</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditing(false);
                      setFormData({
                        firstName: userData.firstName || '',
                        lastName: userData.lastName || '',
                        number: userData.number || '',
                      });
                    }}
                    className="flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 whitespace-nowrap"
                  >
                    <FaTimes />
                    <span className="hidden sm:inline">Cancel</span>
                    <span className="sm:hidden">Cancel</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="space-y-6">
          {/* Personal Information Card */}
          <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <FaUser className="text-blue-600" />
              Personal Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div>
                <label className={`block text-sm font-semibold mb-2  
                 ${darkMode ? 'text-[#a4a7a7] ' : 'text-gray-700'}
                `}>First Name</label>


                {editing ? (
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 focus:border-blue-500 ' : 'bg-white border-gray-300 focus:border-blue-500'} transition-colors`}
                  />
                ) : (
                  <div className={`p-3 rounded-lg 
                       ${darkMode ? 'text-gray-700 bg-gray-300 ' : 'text-gray-700 bg-gradient-to-r from-blue-50 to-emerald-50'}
                  `}>
                    <p className="font-medium">{userData.firstName || 'Not set'}</p>
                  </div>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label className={`block text-sm font-semibold mb-2  
                   ${darkMode ? 'text-[#a4a7a7]' : 'text-gray-700'}
                  
                  `}>Last Name</label>
                {editing ? (
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 focus:border-blue-500' : 'bg-white border-gray-300 focus:border-blue-500'} transition-colors`}
                  />
                ) : (
                  <div className={`p-3 rounded-lg 
                         ${darkMode ? 'text-gray-700 bg-gray-300 ' : 'text-gray-700 bg-gradient-to-r from-blue-50 to-emerald-50'}
                  
                  `}>
                    <p className="font-medium">{userData.lastName || 'Not set'}</p>
                  </div>
                )}
              </div>

              {/* Email - Non-editable */}
              <div className="md:col-span-2">
                <label className={`block text-sm font-semibold mb-2 flex items-center gap-2 
                 ${darkMode ? 'text-[#a4a7a7]' : 'text-gray-700'}
                  
                  `}>


                  <FaEnvelope className="text-blue-600" />
                  Email Address
                </label>
                <div className={`p-3 rounded-lg 
                   ${darkMode ? 'text-gray-700 font-bold bg-gray-300' : 'text-gray-700 bg-gradient-to-r from-blue-50 to-emerald-50'}
                  
                  `}>


                  <p className=" font-bold">{userData.email}</p>
                  <p className="text-xs text-gray-500  mt-1">Primary email address (cannot be changed)</p>
                </div>
              </div>

              {/* Phone Number */}
              <div className="md:col-span-2">
                <label className={`block text-sm font-semibold mb-2 flex items-center gap-2 
                   ${darkMode ? 'text-[#a4a7a7]' : 'text-gray-700'}
                  `}>

                  <FaPhone className="text-emerald-600" />
                  Phone Number
                </label>
                {editing ? (
                  <input
                    type="tel"
                    name="number"
                    value={formData.number}
                    onChange={handleChange}
                    placeholder="+1 (555) 123-4567"
                    className={`w-full p-3 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 focus:border-emerald-500' : 'bg-white border-gray-300 focus:border-emerald-500'} transition-colors`}
                  />
                ) : (
                  <div className={`p-3 rounded-lg 
                       ${darkMode ? 'text-gray-700 bg-gray-300' : 'text-gray-700 bg-gradient-to-r from-blue-50 to-emerald-50'}
                  `}>
                    <p className="font-medium">{userData.number || 'Not provided'}</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Account Details Card */}
          <div className={`rounded-2xl p-6 shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <FaShieldAlt className="text-emerald-600" />
              Account Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Member Since</p>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-blue-600" />
                    <p className="font-semibold">{formatDate(userData.created_at)}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Last Login</p>
                  <div className="flex items-center gap-2">
                    <FaHistory className="text-emerald-600" />
                    <p className="font-semibold">{formatDate(userData.lastLogin)}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Account Status</p>
                  <span className="inline-flex items-center px-3 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-emerald-600 to-green-600 text-white">
                    <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                    Active
                  </span>
                </div>

                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Account Type</p>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-2 rounded-lg text-sm font-semibold ${userData.role === 'provider'
                        ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white'
                        : 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                      }`}>


                      {/* {userData.role === 'provider' ? 'Service Provider' : 'Premium User'} */}


                      {userData.role === 'admin' ? 'Administrator'
                       : userData.role === 'provider' ? 'Service Provider'
                          : 'User'}

                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Danger Zone Card */}
          <div className={`rounded-2xl p-6 shadow-lg border ${darkMode ? 'border-red-800 bg-gray-800' : 'border-red-200 bg-white'}`}>
            <h2 className="text-xl font-bold mb-6 text-red-600 dark:text-red-400 flex items-center gap-2">
              <FaTrash />
              Danger Zone
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`}>
                  <FaTrash className="text-red-500 text-xl" />
                </div>
                <div className="flex-1">

                  <h3 className={`font-semibold mb-2 
                    ${darkMode ? 'text-white' : 'text-gray-700'}
                    `}>Delete Account</h3>

                  <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Once you delete your account, all your data will be permanently removed. This action cannot be undone.
                  </p>
                </div>
              </div>

              <button
                onClick={handleDeleteAccount}
                className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-lg font-semibold transition-all duration-300 hover:shadow-lg"
              >
                <FaTrash />
                Delete My Account Permanently
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;