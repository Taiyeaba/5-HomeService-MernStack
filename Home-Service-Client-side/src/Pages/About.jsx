import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { 
  FaUsers, 
  FaTrophy, 
  FaClock, 
  FaShieldAlt,
  FaStar,
  FaHandshake,
  FaRocket,
  FaCheckCircle
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const About = () => {
  const { darkMode } = useContext(ThemeContext);

 

 

  const team = [
    {
      name: 'Rahul Ahmed',
      role: 'Founder & CEO',
      image: 'https://i.ibb.co.com/chSzD1Jf/istockphoto-2161765195-612x612.jpg',
      desc: '10+ years in home service industry'
    },
    {
      name: 'Sadia Khan',
      role: 'Operations Head',
      image: 'https://i.ibb.co.com/r27KH3d3/portrait-elegant-professional-businesswoman.jpg',
      desc: 'Ensuring quality service delivery'
    },
    {
      name: 'Tanvir Hasan',
      role: 'Technical Lead',
      image: 'https://i.ibb.co.com/4n5mMyc8/young-man-working-on-laptop-boy-freelancer-or-student-with-computer-in-cafe-at-table-looking-in-came.jpg',
      desc: 'Expert in service technology'
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      
      {/* Hero Section */}
      <div className={`py-16 md:py-24 ${darkMode ? 'bg-gray-800/50' : 'bg-gradient-to-br from-blue-50 to-emerald-50'}`}>
        <div className="container mx-auto px-4 text-center">
          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            About <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">HomeService</span>
          </h1>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            We're on a mission to make home services reliable, affordable, and hassle-free for every household.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Our <span className="text-blue-600">Story</span>
            </h2>
            <div className={`space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              <p>
                Founded in 2024, HomeService started with a simple idea: connecting homeowners with trusted professionals. 
                We saw how hard it was to find reliable plumbers, electricians, and other service providers.
              </p>
              <p>
                Today, we've grown into Bangladesh's most trusted home service platform with over 10,000 happy customers 
                and 500+ verified professionals across 6 major cities.
              </p>
              <p>
                Our team works tirelessly to ensure every service meets our quality standards. We verify every professional, 
                guarantee on-time arrival, and stand behind our work with a 100% satisfaction promise.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className={`p-4 rounded-xl border ${darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-white'}`}>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">2024</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Founded</div>
              </div>
              <div className={`p-4 rounded-xl border ${darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-white'}`}>
                <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">6</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Cities</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className={`relative rounded-2xl overflow-hidden shadow-xl ${darkMode ? 'border border-gray-700' : ''}`}>
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" 
              alt="Our team"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </div>

   

    

      {/* Team Section */}
      <div className={`py-16 ${darkMode ? 'bg-gray-800/30' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-4">
          <h2 className={`text-3xl font-bold text-center mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Meet Our <span className="text-blue-600">Team</span>
          </h2>
          <p className={`text-center max-w-2xl mx-auto mb-12 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            The passionate people behind HomeService working to make your life easier
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className={`rounded-xl overflow-hidden shadow-lg border ${darkMode ? 'border-gray-700 bg-gray-800/50' : 'border-gray-200 bg-white'}`}>
                <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{member.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">{member.role}</p>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{member.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 py-16">
        <div className={`rounded-2xl p-12 text-center bg-gradient-to-r from-blue-600 to-emerald-600 text-white`}>
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">Join thousands of happy customers who trust HomeService</p>
          <Link 
            to="/services" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:shadow-xl transition-all hover:-translate-y-1"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;