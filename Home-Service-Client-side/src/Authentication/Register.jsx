import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaUserPlus, FaPhone, FaHome } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import SocialLogin from './SocialLogin';
import useAuth from '../hooks/useAuth';
import { updateProfile } from "firebase/auth";
import Swal from 'sweetalert2';
import useAxios from '../hooks/useAxios';


const Register = () => {
  const { darkMode } = useContext(ThemeContext);
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const { createUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';


  const  axiosInstance = useAxios();

  const password = watch("password");





const onSubmit = async (data) => {
  try {
    const result = await createUser(data.email, data.password);

    const UserInfo = {
    
      email: data.email,
      role: data.userType,
      firstName: data.firstName,
      lastName: data.lastName,
      number: data.phone,
      created_at: new Date().toISOString(),
      lastLogIn: new Date().toISOString()
    };

    const userRes = await axiosInstance.post('/users', UserInfo);

    if (userRes.status === 409) {
      Swal.fire({
        icon: 'info',
        title: 'User already exists'
      });
      return;
    }

    await updateProfile(result.user, {
      displayName: `${data.firstName} ${data.lastName}`,
    });

    Swal.fire({
      icon: 'success',
      title: 'Registration Successful',
      timer: 1500,
      showConfirmButton: false
    });

   navigate(from);

  } catch (error) {
    
  if (error.response?.status === 409) {
    Swal.fire({
      icon: 'info',
      title: 'User already exists',
      text: 'Please login'
    });
    navigate('/auth/login');
    return;
  }

  
  if (error.code === 'auth/email-already-in-use') {
    Swal.fire({
      icon: 'info',
      title: 'Email already registered',
      text: 'Please login'
    });
    navigate('/auth/login');
    return;
  }

  
  Swal.fire({
    icon: 'error',
    title: 'Registration Failed',
    text: error.message
  });
  }
};


  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${darkMode
      ? 'bg-gradient-to-br from-gray-900 to-gray-800'
      : 'bg-gradient-to-br from-blue-50 via-white to-emerald-50'
      }`}>
      <div className="max-w-lg w-full">

        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Link to='/' className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${darkMode
              ? 'bg-gradient-to-br from-blue-500 to-emerald-500'
              : 'bg-gradient-to-br from-blue-600 to-emerald-600'
              }`}>
              <span className="text-white font-bold text-2xl">HS</span>
            </Link>
          </div>
          <h1 className={`text-3xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'
            }`}>
            Create Account
          </h1>

        </div>

        {/* Registration Form */}
        <div className={`rounded-2xl shadow-xl p-8 border transition-colors duration-300 ${darkMode
          ? 'bg-gray-800/50 border-gray-700 backdrop-blur-sm'
          : 'bg-white border-gray-200'
          }`}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">


            {/* Name Field */}
            {/* First Name */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                First Name
              </label>

              <input
                type="text"
                {...register('firstName', { required: 'First name is required' })}
                placeholder="enter your first name"
                className={`block w-full py-3 px-4 rounded-xl ${darkMode
                  ? 'bg-gray-700/50 text-white border border-gray-600'
                  : 'bg-white border border-gray-300'
                  }`}
              />

              {errors.firstName && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div className="mt-4">
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Last Name
              </label>

              <input
                type="text"
                {...register('lastName', { required: 'Last name is required' })}
                placeholder="enter your last name"
                className={`block w-full py-3 px-4 rounded-xl ${darkMode
                  ? 'bg-gray-700/50 text-white border border-gray-600'
                  : 'bg-white border border-gray-300'
                  }`}
              />

              {errors.lastName && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.lastName.message}
                </p>
              )}
            </div>







            {/* Email Field */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className={`h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`} />
                </div>
                <input
                  type="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className={`block w-full pl-10 pr-3 py-3 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500'
                    : 'border-gray-300 text-gray-900 focus:ring-blue-500'
                    } ${errors.email ? 'border-red-400' : 'border'}`}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-sm text-red-500 flex items-center">
                  <span className="mr-1">⚠️</span>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Phone Field */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaPhone className={`h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`} />
                </div>
                <input
                  type="tel"
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^[0-9]{10,15}$/,
                      message: 'Please enter a valid phone number'
                    }
                  })}
                  className={`block w-full pl-10 pr-3 py-3 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500'
                    : 'border-gray-300 text-gray-900 focus:ring-blue-500'
                    } ${errors.phone ? 'border-red-400' : 'border'}`}
                  placeholder="01234567890"
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-sm text-red-500 flex items-center">
                  <span className="mr-1">⚠️</span>
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className={`h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    },
                    pattern: {
                      value: /^(?=.*[A-Za-z])(?=.*\d)/,
                      message: 'Password must contain letters and numbers'
                    }
                  })}
                  className={`block w-full pl-10 pr-12 py-3 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500'
                    : 'border-gray-300 text-gray-900 focus:ring-blue-500'
                    } ${errors.password ? 'border-red-400' : 'border'}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <FaEyeSlash className={`h-5 w-5 ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                      }`} />
                  ) : (
                    <FaEye className={`h-5 w-5 ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                      }`} />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500 flex items-center">
                  <span className="mr-1">⚠️</span>
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className={`h-5 w-5 ${darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`} />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  {...register('confirmPassword', {
                    required: 'Please confirm your password',
                    validate: value => value === password || 'Passwords do not match'
                  })}
                  className={`block w-full pl-10 pr-12 py-3 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500'
                    : 'border-gray-300 text-gray-900 focus:ring-blue-500'
                    } ${errors.confirmPassword ? 'border-red-400' : 'border'}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showConfirmPassword ? (
                    <FaEyeSlash className={`h-5 w-5 ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                      }`} />
                  ) : (
                    <FaEye className={`h-5 w-5 ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
                      }`} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500 flex items-center">
                  <span className="mr-1">⚠️</span>
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* User Type Selection */}
            <div>
              <label className={`block text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                I want to register as:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`flex items-center p-4 rounded-xl border cursor-pointer transition-all ${darkMode
                  ? 'bg-gray-700/30 border-gray-600 hover:border-blue-500'
                  : 'bg-gray-50 border-gray-200 hover:border-blue-300'
                  }`}>
                  <input
                    type="radio"
                    value="user"
                    {...register('userType', { required: 'Please select user type' })}
                    className="mr-3"
                  />
                  <div>
                    <div className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'
                      }`}>User</div>

                  </div>
                </label>

                <label className={`flex items-center p-4 rounded-xl border cursor-pointer transition-all ${darkMode
                  ? 'bg-gray-700/30 border-gray-600 hover:border-emerald-500'
                  : 'bg-gray-50 border-gray-200 hover:border-emerald-300'
                  }`}>
                  <input
                    type="radio"
                    value="provider"
                    {...register('userType', { required: 'Please select user type' })}
                    className="mr-3"
                  />
                  <div>
                    <div className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-800'
                      }`}>Provider</div>

                  </div>
                </label>
              </div>
              {errors.userType && (
                <p className="mt-1 text-sm text-red-500 flex items-center">
                  <span className="mr-1">⚠️</span>
                  {errors.userType.message}
                </p>
              )}
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                {...register('terms', {
                  required: 'You must accept the terms and conditions'
                })}
                className={`h-4 w-4 mt-1 rounded focus:ring-2 focus:ring-offset-0 ${darkMode
                  ? 'text-blue-500 bg-gray-700 border-gray-600 focus:ring-blue-500'
                  : 'text-blue-600 border-gray-300 focus:ring-blue-500'
                  }`}
              />
              <label htmlFor="terms" className={`ml-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                I agree to the{' '}
                <Link to="" className={`font-medium ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                  }`}>
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="" className={`font-medium ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                  }`}>
                  Privacy Policy
                </Link>
              </label>
            </div>
            {errors.terms && (
              <p className="mt-1 text-sm text-red-500 flex items-center">
                <span className="mr-1">⚠️</span>
                {errors.terms.message}
              </p>
            )}

            {/* Submit Button */}
            <button
              state={{ from }}
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold py-3 px-4 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <FaUserPlus />
              Create Account
            </button>
          </form>

          {/* Divider */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className={`w-full border-t ${darkMode ? 'border-gray-700' : 'border-gray-300'
                  }`}></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className={`px-2 ${darkMode
                  ? 'bg-gray-800/50 text-gray-400'
                  : 'bg-white text-gray-500'
                  }`}>
                  Or continue with
                </span>
              </div>
            </div>

            {/* Social Login */}
            <SocialLogin />
          </div>

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
              Already have an account?{' '}
              <Link
                to="/auth/login"
                className={`font-medium ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                  }`}
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>


      </div>
    </div>
  );
};

export default Register;