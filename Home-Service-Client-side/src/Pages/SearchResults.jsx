import React, { useEffect, useState, useContext } from "react";
import { useParams, NavLink } from "react-router-dom";
import useAxiosSecure from "../hooks/useAxiosSecure";
import Loader from "../Shared/Loader";
import { ThemeContext } from "../context/ThemeContext";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

const SearchResults = () => {
  const { keyword } = useParams();
  const { darkMode } = useContext(ThemeContext);
  const [categories, setCategories] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const axiosSecure = useAxiosSecure();

  // 1️⃣ Sob categories fetch
  useEffect(() => {
    axiosSecure
      .get("/service")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  // 2️⃣ Keyword match kore filter
  useEffect(() => {
    if (categories.length > 0) {
      const allServices = categories.flatMap((cat) =>
        cat.services?.map((service) => ({
          ...service,
          categoryName: cat.categoryName,
          categorySlug: cat.slug,
        })) || []
      );

      const filtered = allServices.filter(
        (service) =>
          service.title.toLowerCase().includes(keyword.toLowerCase()) ||
          service.providerName.toLowerCase().includes(keyword.toLowerCase())
      );

      setFilteredServices(filtered);
    }
  }, [categories, keyword]);

  if (!categories.length) return <Loader />;

  return (
    <div className={`min-h-screen ${darkMode ? "bg-gray-900" : "bg-gray-50"} py-8`}>
      <div className="container mx-auto px-4">
        <h2 className={`text-2xl font-bold mb-6 ${darkMode ? "text-white" : "text-gray-900"}`}>
          Search Results for "{keyword}"
        </h2>

        {filteredServices.length === 0 ? (
          <p className={`${darkMode ? "text-gray-300" : "text-gray-700"}`}>
            No services found.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <NavLink
                key={service._id}
                to={`/category/${service.categorySlug}/${service.number}`}
                className={`rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300
                  ${darkMode ? "bg-gray-800" : "bg-white"} flex flex-col h-full`}
              >
                {/* Image */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://via.placeholder.com/400x300?text=${encodeURIComponent(
                        service.title
                      )}`;
                    }}
                  />
                  <div
                    className={`absolute top-2 left-2 px-2 py-1 text-xs font-bold rounded-full ${
                      darkMode
                        ? "bg-gradient-to-r from-blue-900/90 to-emerald-900/90 text-blue-300"
                        : "bg-gradient-to-r from-blue-600 to-emerald-600 text-white"
                    }`}
                  >
                    {service.categoryName}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className={`font-bold text-lg mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {service.title}
                  </h3>
                  <p className={`text-sm mb-2 ${darkMode ? "text-blue-400" : "text-blue-600"}`}>
                    {service.providerName}
                  </p>

                  {/* Location */}
                  {service.location && (
                    <div className={`flex items-center gap-1 mb-2 text-sm ${darkMode ? "text-gray-400" : "text-gray-700"}`}>
                      <FaMapMarkerAlt className="mt-0.5" />
                      <span>{service.location}</span>
                    </div>
                  )}

                  {/* Rating */}
                  {service.rating && (
                    <div className="flex items-center gap-1 mb-2">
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

                  <span className={`text-xl font-bold mt-auto ${darkMode ? "text-white" : "text-gray-900"}`}>
                    {service.price ? `$${service.price}` : "Contact"}
                  </span>
                </div>
              </NavLink>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
