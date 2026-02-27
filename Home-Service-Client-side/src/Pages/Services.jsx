import React, { useEffect, useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import Loader from '../Shared/Loader';

const Services = () => {
  const { darkMode } = useContext(ThemeContext);
  const axiosSecure = useAxiosSecure();
  
  const [allServices, setAllServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllServices();
  }, []);

  const fetchAllServices = async () => {
    try {
      setLoading(true);
      const res = await axiosSecure.get('/service');
      
      // Combine all services from all categories
      const allServicesList = [];
      res.data.forEach(category => {
        if (category.services && category.services.length > 0) {
          category.services.forEach(service => {
            allServicesList.push({
              ...service,
              categoryName: category.categoryName,
              categorySlug: category.slug,
              _id: service.number || service._id
            });
          });
        }
      });
      
      setAllServices(allServicesList);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={`min-h-screen ${darkMode ? "bg-gray-900" : "bg-gray-50"} py-8`}>
      <div className="container mx-auto px-4">
        
        {/* Page Header - Simple */}
        <div className="mb-8 text-center">
          <h1 className={`text-3xl md:text-4xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
            All Services
          </h1>
          <p className={`text-gray-500 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
            {allServices.length} services available
          </p>
        </div>

        {/* Services Grid - Exactly like CategoryService page */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allServices.map((service) => (
            <NavLink
              to={`/category/${service.categorySlug}/${service._id}`}
              key={service._id}
              className={`rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300
                ${darkMode ? "bg-gray-800" : "bg-white"} flex flex-col h-full`}
            >
              {/* Image Container - Fixed Height */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://via.placeholder.com/400x300?text=${encodeURIComponent(service.title)}`;
                  }}
                  style={{
                    objectFit: 'cover',
                    objectPosition: 'center'
                  }}
                />
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 text-xs font-bold rounded-full
                    ${darkMode 
                      ? "bg-gradient-to-r from-blue-900/90 to-emerald-900/90 text-blue-300" 
                      : "bg-gradient-to-r from-blue-600 to-emerald-600 text-white"}`}
                  >
                    {service.categoryName}
                  </span>
                </div>
              </div>

              {/* Content - Fixed Height for Consistency */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className={`font-bold text-lg mb-2 line-clamp-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
                  {service.title}
                </h3>
                
                <p className={`text-sm mb-3 line-clamp-1 ${darkMode ? "text-blue-400" : "text-blue-600"}`}>
                  {service.providerName}
                </p>

                {/* Location */}
                <div className="mb-4 flex-grow">
                  <div className={`flex items-start gap-1 text-sm ${darkMode ? "text-shadow-white" : "text-gray-800"}`}>
                    <FaMapMarkerAlt className="mt-0.5 flex-shrink-0" />
                    <span className="line-clamp-2">{service.location}</span>
                  </div>
                </div>

                {/* Rating (if available) */}
                {service.rating && (
                  <div className="flex items-center gap-1 mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(service.rating) ? "text-yellow-500" : "text-gray-400"}`} 
                        />
                      ))}
                    </div>
                    <span className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                      ({service.rating})
                    </span>
                  </div>
                )}

                {/* Price & Button */}
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div>
                    <span className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                      {service.price ? `$${service.price}` : "Contact"}
                    </span>
                  </div>
                  <button className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300
                    ${darkMode 
                      ? "bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:shadow-lg hover:shadow-blue-900/50" 
                      : "bg-gradient-to-r from-blue-600 to-emerald-600 text-white hover:shadow-lg"}`}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </NavLink>
          ))}
        </div>

        {/* Empty State */}
        {allServices.length === 0 && (
          <div className={`text-center py-16 rounded-lg ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
            <div className={`text-4xl mb-4 ${darkMode ? "text-gray-600" : "text-gray-400"}`}>
              📭
            </div>
            <h3 className={`text-xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
              No Services Found
            </h3>
            <p className={`mb-6 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
              No services available at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;