import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

const SingleProLogo = () => {

  const { darkMode } = useContext(ThemeContext); 




  return (
    <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-300">
                <Link to="/">
                <span className="text-white font-bold text-xl">HS</span>
                </Link>
              </div>
              <div className="flex flex-col">
                
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  HomeService
                </span>
                <span className={`text-xs text-gray-500
                  ${darkMode ? 'text-white' : 'text-gray-700'}`}>Professional Solutions</span>
              </div>
            </div>
           
          </div>
  );
};

export default SingleProLogo;


