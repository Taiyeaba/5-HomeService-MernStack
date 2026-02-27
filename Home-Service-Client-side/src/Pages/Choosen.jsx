import React, { useContext } from "react";
import { 
  FaUserCheck, 
  FaTools, 
  FaClock, 
  FaCheckCircle, 
  FaSearch, 
  FaCalendarAlt, 
  FaUserFriends,
  FaShieldAlt,
  FaStar,
  FaHandshake
} from "react-icons/fa";
import { GiReceiveMoney } from "react-icons/gi";
import { ThemeContext } from "../context/ThemeContext";

const Choosen = () => {
  const { darkMode } = useContext(ThemeContext);

  const features = [
    {
      icon: <FaUserCheck />,
      title: "Verified Professionals",
      description: "All service providers are background-checked and experienced.",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      darkBgColor: "bg-blue-900/20",
      iconColor: "text-blue-600",
      darkIconColor: "text-blue-400"
    },
  
 
    {
      icon: <FaCheckCircle />,
      title: "Quality Assured",
      description: "100% satisfaction guarantee with 30-day service warranty.",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      darkBgColor: "bg-purple-900/20",
      iconColor: "text-purple-600",
      darkIconColor: "text-purple-400"
    },
   
    {
      icon: <FaShieldAlt />,
      title: "Safe & Secure",
      description: "Your safety is our priority. All professionals insured.",
      color: "from-red-500 to-rose-500",
      bgColor: "bg-red-50",
      darkBgColor: "bg-red-900/20",
      iconColor: "text-red-600",
      darkIconColor: "text-red-400"
    }
  ];

  const steps = [
    {
      number: 1,
      title: "Search & Select",
      description: "Find your required service from 50+ categories",
      icon: <FaSearch />,
      color: "bg-gradient-to-r from-blue-600 to-blue-700",
      darkColor: "bg-gradient-to-r from-blue-500 to-blue-600"
    },
    {
      number: 2,
      title: "Book & Schedule",
      description: "Choose date, time, and confirm booking instantly",
      icon: <FaCalendarAlt />,
      color: "bg-gradient-to-r from-emerald-600 to-emerald-700",
      darkColor: "bg-gradient-to-r from-emerald-500 to-emerald-600"
    },
    {
      number: 3,
      title: "Relax & Get Service",
      description: "Verified professional arrives and completes the job",
      icon: <FaUserFriends />,
      color: "bg-gradient-to-r from-purple-600 to-purple-700",
      darkColor: "bg-gradient-to-r from-purple-500 to-purple-600"
    },
    {
      number: 4,
      title: "Rate & Review",
      description: "Share your experience and help others choose better",
      icon: <FaStar />,
      color: "bg-gradient-to-r from-amber-600 to-amber-700",
      darkColor: "bg-gradient-to-r from-amber-500 to-amber-600"
    }
  ];

  const stats = [
    { value: "10,000+", label: "Happy Customers", icon: "😊" },
    { value: "4.9/5", label: "Average Rating", icon: "⭐" },
    { value: "500+", label: "Verified Pros", icon: "👷" },
    { value: "24/7", label: "Support Available", icon: "🛡️" }
  ];

  return (
    <section className={`py-16 md:py-24 transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-b from-gray-900 to-gray-800 text-gray-100' 
        : 'bg-gradient-to-b from-white to-gray-50 text-gray-900'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
            darkMode 
              ? 'bg-gradient-to-r from-blue-900/30 to-emerald-900/30 text-blue-300 border border-blue-800/30' 
              : 'bg-gradient-to-r from-blue-100 to-emerald-100 text-blue-700'
          }`}>
            <FaHandshake className={`${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
            <span>Why Thousands Trust Us</span>
          </div>
          
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Why Choose <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              HomeService
            </span>
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Experience hassle-free home services with guaranteed quality, safety, and customer satisfaction
          </p>
        </div>

        {/* Stats Section */}
        <div className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className={`rounded-xl p-6 border transition-all duration-300 hover:shadow-lg ${
                darkMode 
                  ? 'bg-gray-800/50 border-gray-700 hover:border-blue-500/30' 
                  : 'bg-white border-2 border-gray-200  hover:border-blue-300'
              }`}>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="text-2xl">{stat.icon}</span>
                  <div className={`text-3xl font-bold ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stat.value}
                  </div>
                </div>
                <div className={`text-center font-medium ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`group rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                darkMode 
                  ? 'bg-gray-800/50 border-gray-700 hover:border-blue-500/30 hover:shadow-xl' 
                  : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-xl'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                  darkMode ? feature.darkBgColor : feature.bgColor
                }`}>
                  <div className={`text-2xl ${
                    darkMode ? feature.darkIconColor : feature.iconColor
                  }`}>
                    {feature.icon}
                  </div>
                </div>
                <div>
                  <h3 className={`text-xl font-bold mb-2 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {feature.title}
                  </h3>
                  <p className={`${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {feature.description}
                  </p>
                </div>
              </div>
              <div className={`mt-4 pt-4 border-t ${
                darkMode ? 'border-gray-700' : 'border-gray-100'
              }`}>
                <div className="h-1 w-0 group-hover:w-full transition-all duration-500 ease-out bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works Section */}
        <div className={`rounded-3xl p-8 md:p-12 border transition-colors duration-300 ${
          darkMode 
            ? 'bg-gradient-to-r from-gray-800/50 to-gray-900/50 border-gray-700' 
            : 'bg-gradient-to-r from-blue-50 to-emerald-50 border-blue-100'
        }`}>
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              How It <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                Works
              </span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Book your service in 4 simple steps. Quick, easy, and reliable.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line - Desktop Only */}
            <div className={`hidden lg:block absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 z-0 ${
              darkMode 
                ? 'bg-gradient-to-r from-blue-900/30 to-emerald-900/30' 
                : 'bg-gradient-to-r from-blue-200 to-emerald-200'
            }`}></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, index) => (
                <div key={index} className="text-center group">
                  <div className="relative mx-auto mb-6">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300 mx-auto relative z-10 ${
                      darkMode ? step.darkColor : step.color
                    }`}>
                      {step.number}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-full opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="p-4">
                    <div className={`text-2xl mb-2 ${
                      darkMode ? 'text-gray-200' : 'text-gray-900'
                    }`}>
                      {step.icon}
                    </div>
                    <h3 className={`text-xl font-bold mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          
        </div>

        {/* Trust Badges */}
        <div className="mt-16">
          <div className="flex flex-wrap justify-center gap-8">
            <div className={`flex items-center gap-2 font-medium ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <FaCheckCircle className="text-emerald-600 dark:text-emerald-400" />
              <span>Verified Professionals</span>
            </div>
            <div className={`flex items-center gap-2 font-medium ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <FaCheckCircle className="text-blue-600 dark:text-blue-400" />
              <span>Secure Payment</span>
            </div>
            <div className={`flex items-center gap-2 font-medium ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <FaCheckCircle className="text-amber-600 dark:text-amber-400" />
              <span>24/7 Support</span>
            </div>
            <div className={`flex items-center gap-2 font-medium ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <FaCheckCircle className="text-purple-600 dark:text-purple-400" />
              <span>Satisfaction Guarantee</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Choosen;