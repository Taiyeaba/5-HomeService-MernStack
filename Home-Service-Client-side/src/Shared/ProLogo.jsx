import React, { useContext } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

const ProLogo = () => {
  const { darkMode } = useContext(ThemeContext); 

  const socialLinks = [
    { 
      icon: <FaFacebookF />, 
      brand: 'Facebook',
      color: '#1877F2',
     
    },
    { 
      icon: <FaTwitter />, 
      brand: 'Twitter',
      color: '#1DA1F2',
   
    },
    { 
      icon: <FaInstagram />, 
      brand: 'Instagram',
      color: '#E4405F',
    
    },
    { 
      icon: <FaLinkedinIn />, 
      brand: 'LinkedIn',
      color: '#0A66C2',
    
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
          <Link to="/">
            <span className="text-white font-bold text-xl">HS</span>
          </Link>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
            HomeService
          </span>
          <span className={`text-xs ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
            Professional Solutions
          </span>
        </div>
      </div>
      
      <p className={`text-sm mb-4 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        Your trusted partner for all home service needs.
      </p>

      <div className="flex gap-3">
        {socialLinks.map((social, index) => (
          <a
            key={index}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ backgroundColor: social.color }}
            className={`
              w-9 h-9 rounded-full flex items-center justify-center 
              text-white transition-all duration-300 
              shadow-md hover:shadow-lg hover:-translate-y-0.5
              hover:brightness-110
            `}
            aria-label={`Follow us on ${social.brand}`}
            title={`Follow on ${social.brand}`}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default ProLogo;