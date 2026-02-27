import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaSignInAlt, } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import SocialLogin from './SocialLogin';
import useAuth from '../hooks/useAuth';
import Swal from 'sweetalert2';

const Login = () => {
  const { darkMode } = useContext(ThemeContext);
  const { signIn } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';

  

  const onSubmit = data => {
    signIn(data.email, data.password)
      .then(result => {
        console.log(result.user);

        Swal.fire({
          icon: 'success',
          title: 'Login Successful',
          text: `Welcome back ${result.user.displayName || 'User'}!`,
          timer: 2000,
          showConfirmButton: false
        });

        navigate(from);
      })
      .catch(error => {
        console.log(error);

        
        
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: error.message
        });
      });
  };




  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${darkMode
        ? 'bg-gradient-to-br from-gray-900 to-gray-800'
        : 'bg-gradient-to-br from-blue-50 via-white to-emerald-50'
      }`}>
      <div className="max-w-md w-full">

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
            Welcome Back
          </h1>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Sign in to your HomeService account
          </p>
        </div>

        {/* Login Form */}
        <div className={`rounded-2xl shadow-xl p-8 border transition-colors duration-300 ${darkMode
            ? 'bg-gray-800/50 border-gray-700 backdrop-blur-sm'
            : 'bg-white border-gray-200'
          }`}>
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Email Field */}
            <div className="mb-6">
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

            {/* Password Field */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className={`text-sm font-medium ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                    }`}
                >
                  Forgot password?
                </Link>
              </div>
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

            {/* Remember Me Checkbox */}
            <div className="flex items-center mb-6">
              <input
                type="checkbox"
                id="remember"
                {...register('remember')}
                className={`h-4 w-4 rounded focus:ring-2 focus:ring-offset-0 ${darkMode
                    ? 'text-blue-500 bg-gray-700 border-gray-600 focus:ring-blue-500'
                    : 'text-blue-600 border-gray-300 focus:ring-blue-500'
                  }`}
              />
              <label htmlFor="remember" className={`ml-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Remember me for 30 days
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold py-3 px-4 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <FaSignInAlt />
              Sign In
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

            {/* Google Login Button */}
            <SocialLogin />


          </div>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
              Don't have an account?{' '}
              <Link
                to="/auth/register"
                className={`font-medium ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                  }`}
              >
                Register Now
              </Link>
            </p>
            <p className={`text-xs mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'
              }`}>
              By continuing, you agree to our{' '}
              <Link
                to=""
                className={`${darkMode ? 'text-blue-400 hover:underline' : 'text-blue-500 hover:underline'}`}
              >
                Terms
              </Link>{' '}
              and{' '}
              <Link
                to=""
                className={`${darkMode ? 'text-blue-400 hover:underline' : 'text-blue-500 hover:underline'}`}
              >
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>


      </div>
    </div>
  );
};

export default Login;