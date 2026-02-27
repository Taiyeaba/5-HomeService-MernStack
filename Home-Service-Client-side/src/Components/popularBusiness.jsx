import React, { useEffect, useState, useContext } from "react";
import { NavLink } from "react-router-dom";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";

const PopularBusiness = () => {
  const { darkMode } = useContext(ThemeContext);
  const axiosSecure = useAxiosSecure();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axiosSecure.get("/service")
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  
  const allServices = categories.flatMap(cat =>
    (cat.services || []).map(service => ({
      ...service,
      categoryName: cat.categoryName,
      categorySlug: cat.slug,
    }))
  );

  /* 🔹 top 4 services */
  const bestServices = allServices
    .filter(s => s.rating)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div className={`${darkMode ? "bg-gray-900" : ""} py-12`}>
      <div className="container mx-auto px-4">

        <h2 className={`text-2xl md:text-3xl font-bold mb-8 text-center
          ${darkMode ? "text-white" : "text-gray-900"}`}>
          Popular Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bestServices.map(service => (
            <NavLink
              key={service.number}
              to={`/category/${service.categorySlug}/${service.number}`}
              className={`rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300
                ${darkMode ? "bg-gray-800" : "bg-white"} flex flex-col h-full`}
            >
              {/* IMAGE */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 text-xs font-bold rounded-full
                    ${darkMode
                      ? "bg-gradient-to-r from-blue-900/90 to-emerald-900/90 text-blue-300"
                      : "bg-gradient-to-r from-blue-600 to-emerald-600 text-white"}`}>
                    {service.categoryName}
                  </span>
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-4 flex flex-col flex-grow">
                <h3 className={`font-bold text-lg mb-2 line-clamp-2
                  ${darkMode ? "text-white" : "text-gray-900"}`}>
                  {service.title}
                </h3>

                <p className={`text-sm mb-3
                  ${darkMode ? "text-blue-400" : "text-blue-600"}`}>
                  {service.providerName}
                </p>

                {/* LOCATION */}
                <div className="mb-4 flex-grow flex items-start gap-1 text-sm">
                  <FaMapMarkerAlt />
                  <span>{service.location}</span>
                </div>

                {/* RATING */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(service.rating)
                          ? "text-yellow-500"
                          : "text-gray-400"
                      }`}
                    />
                  ))}
                  <span className="text-sm">({service.rating})</span>
                </div>

                {/* PRICE */}
                <div className="flex items-center justify-between mt-auto pt-3 border-t">
                  <span className="text-xl font-bold">
                    ${service.price}
                  </span>
                  <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-600 text-white">
                    Book Now
                  </button>
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularBusiness;
