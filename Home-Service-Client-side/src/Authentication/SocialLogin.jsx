import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { FaGoogle } from 'react-icons/fa';
import useAuth from '../hooks/useAuth';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import useAxiosSecure from '../hooks/useAxiosSecure';

const SocialLogin = () => {
  const { darkMode } = useContext(ThemeContext);
  const { signInWithGoogle } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';
  const axiosSecure = useAxiosSecure();

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithGoogle();
      const user = result.user;
        await user.getIdToken(true);
      // 🔹 Check if user already exists
      const existingRes = await axiosSecure.get(`/users?email=${user.email}`);
      const existingUser = existingRes.data[0];

      if (existingUser) {
        // ✅ User exists → login directly & update lastLogin
        await axiosSecure.patch(`/users/${existingUser._id}`, {
          lastLogin: new Date().toISOString(),
        });

        Swal.fire({
          icon: 'info',
          title: `Welcome back ${user.displayName || ''}!`,
          text: 'Logging you in...',
          timer: 1200,
          showConfirmButton: false,
        });
        navigate(from);
        return;
      }

      // 🔹 New user → ask role
      const { value: role } = await Swal.fire({
        title: 'Select your role',
        input: 'radio',
        inputOptions: {
          user: 'User',
          provider: 'Provider',
        },
        inputValidator: (value) => {
          if (!value) return 'You need to choose a role!';
        },
        confirmButtonText: 'Continue',
        allowOutsideClick: false,
        allowEscapeKey: false,
        customClass: {
          popup: darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900',
          confirmButton: 'bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700',
        },
      });

      if (!role) return;

      // 🔹 Prepare new user info
      const UserInfo = {
       
        email: user.email,
        role,
        firstName: user.displayName?.split(' ')[0] || '',
        lastName: user.displayName?.split(' ')[1] || '',
        number: '',
        created_at: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };

      // 🔹 POST new user
      await axiosSecure.post('/users', UserInfo);

      Swal.fire({
        icon: 'success',
        title: 'Registration Successful',
        text: `Registered as ${role}`,
        timer: 1500,
        showConfirmButton: false,
      });

      navigate(from);

    } catch (error) {
      console.log('Social login error:', error.response || error.message || error);

      let message = 'Sign-in Failed';
      if (error.code === 'auth/email-already-in-use') {
        message = 'Email already registered. Please login.';
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      }

      Swal.fire({
        icon: 'error',
        title: message,
      });
    }
  };

  return (
    <div className="mt-6">
      <div className="p-[2px] rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600">
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className={`w-full inline-flex justify-center items-center py-3 px-4 rounded-xl text-sm font-medium ${
            darkMode
              ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <FaGoogle className="h-5 w-5 mr-2 text-red-500" />
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
