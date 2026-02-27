import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext'; 
import ProLogo from './ProLogo';

const Footer = () => {
  const { darkMode } = useContext(ThemeContext); 
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className={`sticky top-[100vh] w-full backdrop-blur-lg pt-8 pb-6
      ${darkMode ? 'bg-gray-900 border-t border-gray-700 text-white' : 'bg-white/95 border-t border-gray-100 text-gray-900'}
    `}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
         
          <ProLogo darkMode={darkMode} /> 

          {/* Quick Links */}
          <div>
            <h3 className={`text-lg font-bold mb-4 pb-2 inline-block border-b inline-block 
              ${darkMode ? 'text-white border-gray-700' : 'text-gray-800 border-gray-200'}`}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center gap-2 transition-colors duration-200 ${
                        darkMode
                          ? isActive
                            ? 'text-blue-400 font-semibold'
                            : 'text-gray-300 hover:text-blue-400'
                          : isActive
                            ? 'text-blue-600 font-semibold'
                            : 'text-gray-700 hover:text-blue-600'
                      }`
                    }
                  >
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`text-lg font-bold mb-4 pb-2 border-b inline-block
              ${darkMode ? 'text-white border-gray-700' : 'text-gray-800 border-gray-200'}`}>
              Contact
            </h3>
            <div className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} space-y-3`}>
              <p className="hover:text-blue-400 transition-colors duration-200 cursor-pointer flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                support@homeservice.com
              </p>
              <p className="hover:text-blue-400 transition-colors duration-200 cursor-pointer flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +880 1234-567890
              </p>
              <p className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Dhaka, Bangladesh
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`pt-6 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} text-sm`}>
              © {currentYear} HomeService. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm">
              <a href="#" className={`hover:text-blue-400 transition-colors duration-200 font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Privacy Policy
              </a>
              <span className={`${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>•</span>
              <a href="#" className={`hover:text-blue-400 transition-colors duration-200 font-medium ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Terms & Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
