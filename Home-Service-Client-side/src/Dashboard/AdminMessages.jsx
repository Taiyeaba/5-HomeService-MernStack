import React, { useEffect, useState, useContext } from "react";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { ThemeContext } from "../context/ThemeContext";
import {
  FaEnvelope,
  FaUser,
  FaClock,
  FaCheckCircle,
  FaExclamationCircle,
  FaSearch,
  FaFilter,
  FaEye,
  FaTrash,
  FaReply,
  FaPaperPlane
} from "react-icons/fa";
import Swal from "sweetalert2";

const AdminMessages = () => {
  const axiosSecure = useAxiosSecure();
  const { darkMode } = useContext(ThemeContext);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all"); // all, unread, read
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState("");

  // 🔹 Load messages
  const loadMessages = async () => {
    try {
      const res = await axiosSecure.get("/admin/contact-messages");
      setMessages(res.data);
    } catch (error) {
      console.error("Failed to load messages", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  // 🔹 Mark message as read
  const markAsRead = async (id) => {
    try {
      await axiosSecure.patch(`/admin/contact-messages/${id}/read`);
      loadMessages();
    } catch (error) {
      console.error("Failed to mark as read", error);
    }
  };

  // 🔹 Delete message
  const deleteMessage = async (id, e) => {
    e.stopPropagation();

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This message will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!"
    });

    if (result.isConfirmed) {
      try {
        await axiosSecure.delete(`/admin/contact-messages/${id}`);

        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Message has been deleted.",
          timer: 2000,
          showConfirmButton: false
        });

        loadMessages();
      } catch (error) {

        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to delete message"
        });
      }
    }
  };



  // 🔹 Send reply
  const sendReply = async (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    try {
      await axiosSecure.post(`/admin/contact-messages/${selectedMessage._id}/reply`, {
        reply: replyText
      });

      Swal.fire({
        icon: "success",
        title: "Reply Sent!",
        text: "Reply successfully sent to the user.",
        timer: 2000,
        showConfirmButton: false
      });


      setReplyText("");
      setSelectedMessage(null);
      loadMessages();
    } catch (error) {
      console.error("Failed to send reply", error);
    }
  };

  // Filter messages
  const filteredMessages = messages.filter(msg => {
    // Search filter
    const matchesSearch =
      msg.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message?.toLowerCase().includes(searchTerm.toLowerCase());

    // Status filter
    const matchesFilter =
      filter === "all" ? true :
        filter === "unread" ? msg.status === "unread" :
          filter === "read" ? msg.status === "read" : true;

    return matchesSearch && matchesFilter;
  });

  const unreadCount = messages.filter(m => m.status === "unread").length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className={`text-2xl md:text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Contact Messages
          </h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Manage all customer inquiries and feedback
          </p>
        </div>

        {unreadCount > 0 && (
          <div className={`px-4 py-2 rounded-xl flex items-center gap-2 ${darkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-700'
            }`}>
            <FaExclamationCircle />
            <span className="font-medium">{unreadCount} unread messages</span>
          </div>
        )}
      </div>

      {/* Search & Filter Bar */}
      {/* <div className={`p-4 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="flex flex-col md:flex-row gap-4">
         
          <div className="flex-1 relative">
            <FaSearch className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="Search messages by name, email or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
            />
          </div>

          
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${filter === "all"
                  ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              <FaFilter />
              All
            </button>
            <button
              onClick={() => setFilter("unread")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${filter === "unread"
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              <FaExclamationCircle />
              Unread
            </button>
            <button
              onClick={() => setFilter("read")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${filter === "read"
                  ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              <FaCheckCircle />
              Read
            </button>
          </div>
        </div>
      </div> */}


      {/* Search & Filter Bar - FIXED FOR MOBILE */}
      <div className={`p-3 sm:p-4 rounded-xl border ${darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-200'}`}>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* Search */}
          <div className="flex-1 relative min-w-0">
            <FaSearch className={`absolute left-3 top-1/2 -translate-y-1/2 text-xs sm:text-sm ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} />
            <input
              type="text"
              placeholder="Search messages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-8 sm:pl-10 pr-2 sm:pr-4 py-2 sm:py-2.5 text-xs sm:text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
            />
          </div>

          {/* Filter Buttons - Mobile Friendly */}
          <div className="flex gap-4 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 
            items-center justify-center
          ">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${filter === "all"
                  ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("unread")}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${filter === "unread"
                  ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              Unread
            </button>
            <button
              onClick={() => setFilter("read")}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${filter === "read"
                  ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white'
                  : darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              Read
            </button>
          </div>
        </div>
      </div>







      {/* Messages Grid */}
      {filteredMessages.length === 0 ? (
        <div className={`text-center py-16 rounded-2xl border ${darkMode ? 'border-gray-700 bg-gray-800/30' : 'border-gray-200 bg-white'}`}>
          <FaEnvelope className="text-5xl mx-auto mb-4 text-gray-400" />
          <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            No messages found
          </h3>
          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {searchTerm || filter !== "all" ? 'Try adjusting your filters' : 'No messages yet'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredMessages.map((msg) => (
            <div
              key={msg._id}
              className={`group relative rounded-xl border transition-all hover:shadow-lg ${msg.status === "unread"
                ? darkMode
                  ? 'bg-blue-900/20 border-blue-800/30 hover:border-blue-700'
                  : 'bg-blue-50 border-blue-200 hover:border-blue-300'
                : darkMode
                  ? 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
                  : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
            >
              {/* Status Indicator */}
              {msg.status === "unread" && (
                <div className="absolute top-4 left-4 w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              )}

              <div className="p-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className={`text-xl font-bold ${msg.status === "unread"
                        ? darkMode ? 'text-blue-400' : 'text-blue-700'
                        : darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                        {msg.subject}
                      </h3>
                      {msg.status === "unread" ? (
                        <span className={`text-xs px-2 py-1 rounded-full ${darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-600 text-white'
                          }`}>
                          New
                        </span>
                      ) : (
                        <span className={`text-xs px-2 py-1 rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                          }`}>
                          Read
                        </span>
                      )}
                    </div>

                    {/* Sender Info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <FaUser className="w-4 h-4" />
                        <span className="font-medium">{msg.name}</span>
                      </div>
                      <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <FaEnvelope className="w-4 h-4" />
                        <a href={`mailto:${msg.email}`} className="hover:text-blue-600">
                          {msg.email}
                        </a>
                      </div>
                      <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        <FaClock className="w-4 h-4" />
                        <span>{new Date(msg.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    {msg.status === "unread" && (
                      <button
                        onClick={() => markAsRead(msg._id)}
                        className={`p-2 rounded-lg transition-colors ${darkMode
                          ? 'hover:bg-gray-700 text-gray-400 hover:text-blue-400'
                          : 'hover:bg-gray-100 text-gray-600 hover:text-blue-600'
                          }`}
                        title="Mark as read"
                      >
                        <FaEye className="w-5 h-5" />
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedMessage(msg)}
                      className={`p-2 rounded-lg transition-colors ${darkMode
                        ? 'hover:bg-gray-700 text-green-200 hover:text-green-400'
                        : 'hover:bg-gray-100 text-gray-600 hover:text-green-600'
                        }`}
                      title="Reply"
                    >
                      <FaReply className="w-5 h-5" />
                    </button>
                    <button
                      onClick={(e) => deleteMessage(msg._id, e)}
                      className={`p-2 rounded-lg transition-colors ${darkMode
                        ? 'hover:bg-gray-700 text-red-300 hover:text-red-400'
                        : 'hover:bg-gray-100 text-gray-600 hover:text-red-600'
                        }`}
                      title="Delete"
                    >
                      <FaTrash className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Message */}
                <div className={`p-4 rounded-lg mt-4 ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'
                  }`}>
                  <p className={`whitespace-pre-wrap ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {msg.message}
                  </p>
                </div>


                {/* ✅ Admin Reply (if exists) */}
                {msg.reply?.text && (
                  <div className={`mt-4 p-4 rounded-lg border-l-4 ${darkMode
                    ? 'bg-green-900/20 border-green-600'
                    : 'bg-green-50 border-green-600'
                    }`}>
                    <p className={`text-sm font-semibold ${darkMode ? 'text-green-400' : 'text-green-700'
                      }`}>
                      Admin Reply
                    </p>

                    <p className={`mt-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                      {msg.reply.text}
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(msg.reply.repliedAt).toLocaleString()}
                    </p>
                  </div>
                )}




              </div>
            </div>
          ))}
        </div>
      )}

      {/* Reply Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/50" onClick={() => setSelectedMessage(null)} />

            <div className={`relative w-full max-w-2xl rounded-2xl shadow-2xl ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}>
              <div className={`p-6 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Reply to {selectedMessage.name}
                </h3>
              </div>

              <form onSubmit={sendReply} className="p-6 space-y-4">
                {/* Original Message Preview */}
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <p className={`text-sm mb-2 font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Original message:
                  </p>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {selectedMessage.message}
                  </p>
                </div>

                {/* Reply Input */}
                <div>
                  <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Your Reply
                  </label>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows="6"
                    placeholder="Type your reply here..."
                    className={`w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      }`}
                    required
                  />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedMessage(null)}
                    className={`px-6 py-2.5 rounded-lg transition-colors ${darkMode
                      ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-emerald-600 text-white rounded-lg hover:shadow-xl transition-all hover:-translate-y-0.5 flex items-center gap-2"
                  >
                    <FaPaperPlane />
                    Send Reply
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMessages;