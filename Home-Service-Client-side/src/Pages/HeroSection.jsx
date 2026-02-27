import React, { useState, useContext, useEffect } from 'react';
import { FaSearch } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';
import CategoryPage from '../Components/CategoryPage';
import useAxiosSecure from '../hooks/useAxiosSecure';

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { darkMode } = useContext(ThemeContext);
  const [filteredServices, setFilteredServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const axiosSecure = useAxiosSecure();

  // fetch categories and services
  useEffect(() => {
    axiosSecure.get('/service')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  // live search filter
  useEffect(() => {
    if (searchQuery.trim() === '' || categories.length === 0) {
      setFilteredServices([]);
      return;
    }

    const allServices = categories.flatMap(cat =>
      (cat.services || []).map(service => ({
        ...service,
        categoryName: cat.categoryName,
        categorySlug: cat.slug
      }))
    );

    const filtered = allServices.filter(service =>
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.providerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setFilteredServices(filtered);
  }, [searchQuery, categories]);

  const handleSearch = (e) => {
    e.preventDefault(); // Prevent page reload
    // এখানে আর কিছু লাগবে না, live search নিচে show হবে
  };


  return (
    <div className={`relative  ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="max-w-6xl mx-auto text-center">

          {/* Hero Title */}
          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight`}>
            Find Reliable
            <span className="block bg-gradient-to-r from-blue-600 font-light to-emerald-600 bg-clip-text text-transparent">
              Home Service Professionals
            </span>
            <span className={`block text-3xl md:text-4xl lg:text-5xl ${darkMode ? 'text-white' : 'text-gray-700'}`}>
              Near You
            </span>
          </h1>

          {/* Hero Description */}
          <p className={`mt-4 text-lg md:text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-200' : 'text-gray-600'}`}>
            Find trusted professionals for all your home service needs. Book instantly, get quality service.
          </p>

          {/* Search */}
         <div className="relative max-w-md mx-auto mt-8">
          <form
            onSubmit={handleSearch}
            className={` flex items-center gap-2 mt-8 border rounded-full h-[48px] max-w-md mx-auto px-4 overflow-hidden
              ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
          >
            <FaSearch className={`${darkMode ? 'text-gray-300' : 'text-gray-400'}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className={`flex-1 outline-none text-sm ${darkMode ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
            />

            {/* Live Search Results */}
            {filteredServices.length > 0 && (
              <div className={`absolute top-full left-0 w-full   shadow-lg rounded-lg z-50 mt-1 max-h-60 overflow-y-auto ${darkMode ? 'bg-gray-900 ' : 'bg-white'}    `}>
                {filteredServices.map(service => (
                  <a
                    key={service._id}
                    href={`/category/${service.categorySlug}/${service.number}`}
                    className={`block px-4 py-2  text-sm 
                       ${darkMode ? 'text-white hover:bg-gray-700  ' : 'text-gray-900 hover:bg-blue-100'}
                      `}
                  >
                    <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {service.title}
                    </span>
                    <span className={`ml-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      ({service.categoryName})
                    </span>
                  </a>
                ))}
              </div>
            )}
            






            <button
              type="submit"
              className="bg-gradient-to-br from-blue-600 to-emerald-600 text-white px-4 py-2 rounded-full sm:rounded-r-full text-sm"
            >
              Search
            </button>
          </form>
</div>
        </div>
      </div>



      <CategoryPage />
    </div>
  );
};

export default HeroSection;
