import React, { useContext, useState } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPaperPlane,
  FaCheckCircle,
  FaHeadset,
  FaBuilding,
  FaGlobe
} from 'react-icons/fa';
import useAxios from '../hooks/useAxios';
import Swal from 'sweetalert2';

const Contact = () => {
  const axios = useAxios();
  const { darkMode } = useContext(ThemeContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("/contact", formData);

    if (res.data.success) {
      // ✅ SUCCESS SWEETALERT
      Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "Your message has been sent successfully. We will contact you soon.",
        confirmButtonColor: "#2563eb", // tailwind blue-600
      });

      // reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } else {
      // ❌ Backend success false হলে
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: "Something went wrong. Please try again.",
      });
    }
  } catch (error) {
    // ❌ ERROR SWEETALERT
    Swal.fire({
      icon: "error",
      title: "Oops!",
      text: "Message send failed. Please try again later.",
    });

    console.error("Message send failed", error);
  }
};


  const contactInfo = [
    { 
      icon: <FaPhone />, 
      title: 'Phone Number', 
      detail: '+880 1234-567890', 
      sub: '24/7 Customer Support',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      icon: <FaEnvelope />, 
      title: 'Email Address', 
      detail: 'support@homeservice.com', 
      sub: 'support@homeservice.com',
      color: 'from-emerald-500 to-emerald-600'
    },
    { 
      icon: <FaMapMarkerAlt />, 
      title: 'Main Office', 
      detail: '123 Service Road, Dhaka', 
      sub: 'Bangladesh - 1205',
      color: 'from-amber-500 to-orange-600'
    },
    { 
      icon: <FaClock />, 
      title: 'Working Hours', 
      detail: '24 hours', 
      sub: '7 days a week',
      color: 'from-purple-500 to-purple-600'
    },
  ];

  const faqs = [
    { q: 'How do I book a service?', a: 'Simply browse services, select your needed service, choose date & time, and confirm booking.' },
    { q: 'Are professionals verified?', a: 'Yes, every professional undergoes background verification and skill assessment.' },
    { q: 'What if I need to cancel?', a: 'You can cancel up to 2 hours before service without any charge.' },
    { q: 'Is payment secure?', a: 'We use encrypted payment gateways for all transactions.' },
    { q: 'Do you provide warranty?', a: 'Yes, we offer 30-day service warranty on all completed work.' },
  ];

  const offices = [
    { city: 'Dhaka', address: '123 Service Road, Gulshan', phone: '+880 1234-567890' },
    { city: 'Chittagong', address: '456 Business Avenue', phone: '+880 1234-567891' },
    { city: 'Sylhet', address: '789 Service Point', phone: '+880 1234-567892' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-gray-900' : 'bg-white'
    }`}>
      
      {/* Hero Section */}
      <div className={`py-16 md:py-20 ${
        darkMode 
          ? 'bg-gray-800/50 border-b border-gray-700' 
          : 'bg-gradient-to-br from-blue-50 to-emerald-50 border-b border-gray-200'
      }`}>
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <FaHeadset />
            <span>We're Here 24/7</span>
          </div>
          <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Get in 
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent"> Touch</span>
          </h1>
          <p className={`text-lg md:text-xl max-w-2xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Have questions? We're here to help. Reach out to us anytime.
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="container mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <div key={index} className={`group p-6 rounded-xl shadow-lg border hover:shadow-xl transition-all hover:-translate-y-1 ${
              darkMode 
                ? 'bg-gray-800 border-gray-700 hover:border-blue-500/30' 
                : 'bg-white border-gray-200 hover:border-blue-300'
            }`}>
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${info.color} flex items-center justify-center text-white text-2xl mb-4 group-hover:scale-110 transition-transform`}>
                {info.icon}
              </div>
              <h3 className={`text-lg font-bold mb-1 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>{info.title}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">{info.detail}</p>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{info.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <div className={`p-8 rounded-2xl shadow-xl border ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <div className="mb-8">
              <h2 className={`text-2xl font-bold mb-2 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Send us a <span className="text-blue-600 dark:text-blue-400">Message</span>
              </h2>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill out the form and we'll get back to you within 24 hours
              </p>
            </div>
            
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaCheckCircle className="text-4xl text-white" />
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Thank You!
                </h3>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  Your message has been sent. We'll contact you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                      className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                        darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                          : 'border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    />
                  </div>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What is this about?"
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Write your message here..."
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white font-bold py-4 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 text-lg"
                >
                  <FaPaperPlane />
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            
            {/* Map */}
            <div className={`h-72 rounded-2xl overflow-hidden shadow-xl border ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            }`}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233668.38703694747!2d90.27923991040067!3d23.78057325837292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2s!4v1647891234567!5m2!1sen!2s"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="Our Location"
                className={`w-full h-full ${darkMode ? 'filter brightness-75' : ''}`}
              ></iframe>
            </div>

            {/* Quick FAQ */}
            <div className={`p-8 rounded-2xl shadow-xl border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Frequently Asked <span className="text-blue-600 dark:text-blue-400">Questions</span>
              </h3>
              <div className="space-y-4">
                {faqs.slice(0, 3).map((faq, index) => (
                  <div key={index} className={`pb-4 ${
                    index < 2 ? `border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}` : ''
                  }`}>
                    <p className={`font-semibold mb-1 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>{faq.q}</p>
                    <p className={`text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Offices */}
            <div className={`p-8 rounded-2xl shadow-xl border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Our <span className="text-blue-600 dark:text-blue-400">Offices</span>
              </h3>
              <div className="space-y-4">
                {offices.map((office, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                      <FaBuilding />
                    </div>
                    <div>
                      <h4 className={`font-bold ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>{office.city}</h4>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{office.address}</p>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{office.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className={`p-8 rounded-2xl shadow-xl border ${
              darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            }`}>
              <h3 className={`text-xl font-bold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Follow <span className="text-blue-600 dark:text-blue-400">Us</span>
              </h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: <FaFacebookF />, color: 'bg-[#1877F2]', label: 'Facebook' },
                  { icon: <FaTwitter />, color: 'bg-[#1DA1F2]', label: 'Twitter' },
                  { icon: <FaInstagram />, color: 'bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F56040]', label: 'Instagram' },
                  { icon: <FaLinkedinIn />, color: 'bg-[#0A66C2]', label: 'LinkedIn' },
                ].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className={`w-14 h-14 ${social.color} text-white rounded-xl flex items-center justify-center hover:scale-110 transition-transform hover:shadow-xl text-xl`}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
              <p className={`mt-6 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Follow us on social media for updates and offers
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="container mx-auto px-4 pb-16">
        <div className={`p-12 rounded-3xl text-center bg-gradient-to-r from-blue-600 to-emerald-600 text-white`}>
          <FaHeadset className="text-5xl mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Need Immediate Help?</h2>
          <p className="text-lg mb-8 opacity-90">
            Our support team is available 24/7 to assist you
          </p>
          <a 
            href="" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <FaPhone />
            Call Us Now
          </a>
        </div>
      </div>

    </div>
  );
};

export default Contact;