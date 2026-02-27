import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const Loader = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-100'
    }`}>
      {/* Spinner - colors same থাকবে */}
      <div className="w-20 h-20 border-4 border-t-blue-500 border-b-green-500 border-l-pink-500 border-r-yellow-500 rounded-full animate-spin"></div>
      
      {/* Loading text - dark mode এ color change হবে */}
      <p className={`mt-4 text-lg font-medium transition-colors duration-300 ${
        darkMode ? 'text-gray-300' : 'text-gray-700'
      }`}>
        Loading...
      </p>
    </div>
  );
};

export default Loader;