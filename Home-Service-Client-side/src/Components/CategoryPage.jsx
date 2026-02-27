import React, { useEffect, useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { Link } from 'react-router-dom';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { FaArrowRight, FaStar } from 'react-icons/fa';


const categoryColors = [
  {
    light: 'from-blue-100 to-blue-200',
    dark: 'from-blue-900/40 to-blue-800/40',
  },
  {
    light: 'from-emerald-100 to-emerald-200',
    dark: 'from-emerald-900/40 to-emerald-800/40',
  },
  {
    light: 'from-purple-100 to-purple-200',
    dark: 'from-purple-900/40 to-purple-800/40',
  },
  {
    light: 'from-amber-100 to-amber-200',
    dark: 'from-amber-900/40 to-amber-800/40',
  },
  {
    light: 'from-pink-100 to-pink-200',
    dark: 'from-pink-900/40 to-pink-800/40',
  },
  {
    light: 'from-cyan-100 to-cyan-200',
    dark: 'from-cyan-900/40 to-cyan-800/40',
  },
];

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const { darkMode } = useContext(ThemeContext);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    axiosSecure
      .get('/service')
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section
      className={` ${
        darkMode ? 'bg-gray-900' : 'bg-white'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((cat, index) => {
            /* ✅ index diye color pick */
            const color = categoryColors[index % categoryColors.length];

            return (
              <Link
                key={cat._id || cat.slug}
                to={`/category/${cat.slug}`}
                className={`
                  group relative overflow-hidden rounded-2xl p-5
                  transition-all duration-300 hover:-translate-y-2
                  bg-gradient-to-br
                  ${darkMode ? color.dark : color.light}
                  border
                  ${darkMode ? 'border-gray-700/50' : 'border-gray-200'}
                  hover:shadow-xl
                `}
              >
                {/* Icon */}
                <div className="mb-4 flex justify-center">
                  <div
                    className={`
                      w-16 h-16 rounded-xl flex items-center justify-center
                      text-3xl
                      ${darkMode ? 'bg-black/20' : 'bg-white/60'}
                    `}
                  >
                    <img
                      src={cat.icon}
                      alt={cat.categoryName}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                </div>

                {/* Category Name */}
                <h3
                  className={`text-center font-bold text-lg mb-2
                    ${darkMode ? 'text-white' : 'text-gray-900'}
                    
                  `}
                >
                  {cat.categoryName}
                </h3>

                {/* Service Count */}
                <div className="flex items-center justify-center gap-1 text-sm">
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                    {cat.services?.length || 0} services
                  </span>
                  <FaArrowRight
                    className={`w-3 h-3 transition-transform duration-300
                      ${darkMode ? 'text-gray-300' : 'text-gray-500'}
                      group-hover:translate-x-1
                    `}
                  />
                </div>

                {/* Rating */}
                {cat.averageRating && (
                  <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <FaStar className="w-2 h-2" />
                    <span>{cat.averageRating.toFixed(1)}</span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryPage;
