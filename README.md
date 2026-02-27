# 🏠 Home Service Management System

A full-stack Home Service Marketplace platform where **Users**, **Providers**, and **Admins** interact securely.

Users can book home services (Plumber, Electrician, etc.), Providers can manage bookings after admin approval, and Admin controls the entire system.

---

## 🔗 Live Project Links

🌍 **Live Website:**  
👉 https://home-service-app-a4d2e.web.app

🎥 **Project Demo Video:**  
👉 https://vimeo.com/1168579186?share=copy&fl=sv&fe=ci


---

## 📌 Project Overview

This platform allows customers to book home services easily while ensuring:

- ✅ Admin approval for providers
- ✅ Secure role-based access control
- ✅ Full system monitoring
- ✅ Structured booking workflow

### 👥 Three Main Roles:

| Role | Description |
|------|-------------|
| 👤 **User** | Books services, manages bookings, leaves reviews |
| 🛠 **Provider** | Offers services, accepts/rejects bookings, completes jobs |
| 🛡 **Admin** | Manages users, approves providers, monitors platform |

---

## 👤 User Features

| Feature | Description |
|---------|-------------|
| ✅ Register / Login | Create account and login securely |
| 🔍 Browse Services | View all available services by category |
| 📄 Service Details | See service description, price, provider info |
| 📅 Book Service | Select date & time and confirm booking |
| 📜 My Bookings | View all bookings with current status |
| ❌ Cancel Booking | Cancel booking anytime (status becomes cancelled) |
| ⭐ Leave Review | Rate and review completed services |

---

## 🛠 Provider Features

> ⚠️ Providers must be approved by Admin before accessing dashboard.

| Feature | Description |
|---------|-------------|
| ✅ Create Account | Register as service provider |
| ⛔ Pending Approval | Cannot work until admin approves |
| 📥 Booking Requests | View and manage incoming bookings |
| ✔ Accept Booking | Confirm booking and start work |
| ❌ Reject Booking | Decline booking request |
| 🛠 Complete Job | Mark job as completed after finishing |
| ⭐ Customer Reviews | View feedback from customers |
| 📊 Dashboard | Track earnings, pending jobs, and completed work |

---

## 🛡 Admin Features

Admin has full system control.

| Feature | Description |
|---------|-------------|
| 👥 Manage Users | View all users, filter by role |
| ✅ Approve Providers | Approve or reject provider applications |
| 🚫 Block Users | Block/unblock any user |
| 📦 All Bookings | View all platform bookings |
| 💰 Revenue Analytics | Track total earnings and platform statistics |
| 💬 Contact Messages | Manage customer inquiries |
| 📊 Dashboard | Monitor platform health and activity |

---

## 🔄 Booking Workflow

### 👤 User Side

1. Login to account
2. Browse and select service
3. Choose date & time
4. Confirm booking
5. View booking in "My Bookings" page
6. Cancel if needed (status → cancelled)
7. Leave review after completion

### 🛠 Provider Side

1. Receive booking request
2. Accept or reject booking
3. Complete the job
4. Mark as completed
5. View customer reviews

### 🛡 Admin Side

1. Approve new providers
2. Monitor all bookings
3. Track platform revenue
4. Manage users and content

---

### 🌓 Dark & Light Mode
- Full theme switching support across the entire application
- Users can toggle between **dark mode** and **light mode** for comfortable viewing

## 📅 Smart Booking System

### ✅ Same Date & Time Conflict Prevention

- Multiple bookings cannot be made for the **same provider at the same date and time**
- Backend automatically checks for existing bookings
- If slot is booked, user sees warning message


### ✅ Booking Cancellation System

- User can cancel their booking anytime
- Booking is **NOT deleted**, status changes to **"cancelled"**
- Cancelled bookings appear with red badge


### ✅ Time Slot Availability After Cancellation

- When booking is cancelled, the time slot becomes **available again**
- Other users can now book that same date and time

### 📊 Booking Status Flow

👤 User Side Flow

┌─────────┐     ┌──────────┐     ┌───────────┐     ┌───────────┐
│  Book   │ ──► │ Pending  │ ──► │ Accepted  │ ──► │ Completed │
└─────────┘     └──────────┘     └───────────┘     └───────────┘
                      │                  │
                      ▼                  ▼
                ┌──────────┐     ┌───────────┐
                │Cancelled │     │ Cancelled │
                └──────────┘     └───────────┘


🛠 Provider Side Flow

┌──────────┐     ┌───────────┐     ┌───────────┐
│ Pending  │ ──► │ Accepted  │ ──► │ Completed │
└──────────┘     └───────────┘     └───────────┘
      │                  │
      ▼                  ▼
┌──────────┐     ┌───────────┐
│ Rejected │     │ Cancelled │
└──────────┘     └───────────┘


## 📋 Project Summary

### 🏠 Home Page Features
- **6 main service categories** available (Cleaning, Repair, Painting, Shifting, Plumbing, Electrical)
- Users can browse **category-wise** and view detailed information about each service
- Full **Dark Mode** and **Light Mode** support throughout the entire application
- Smooth theme toggle with persistent user preference

### 📧 Contact System
- Anyone can send inquiries through the contact page
- Users can submit questions via email
- **Admin can reply** to all customer messages directly from admin panel
- Messages show read/unread status for easy management

### 👤 User Dashboard
- After login, users access their personalized dashboard
- View complete profile details and account information
- **My Bookings** page shows all bookings with real-time status
- Users can leave reviews for completed services
- **Smart Booking System:** When booking, system checks for same provider, same date, and same time
- If slot is already booked → Shows **"This time slot is already booked"** (real-life experience)
- Users can cancel bookings anytime (status becomes cancelled)

### 🛠 Provider Dashboard
- Providers must register and wait for **Admin Approval**
- After approval, providers can access their dashboard
- View all incoming booking requests
- **Accept** or **Reject** bookings
- Mark jobs as **Completed** after finishing work
- View all customer reviews and ratings

### 🛡 Admin Dashboard
- Admin has **full control** over the entire platform


# 🧩 Tech Stack

## 🌐 Frontend
| Technology | Purpose |
|------------|---------|
| ⚛️ **React.js** | UI Library for building components |
| 🎨 **Tailwind CSS** | Utility-first CSS framework for styling |
| 🚦 **React Router** | Navigation and routing management |
| 🔗 **Axios** | HTTP client for API requests |
| 🧠 **Context API** | State management across components |
| 🎯 **SweetAlert2** | Beautiful alert and modal dialogs |
| 🎭 **React Icons** | Icon library for UI elements |

## 🖥 Backend
| Technology | Purpose |
|------------|---------|
| 🟢 **Node.js** | JavaScript runtime environment |
| 🚂 **Express.js** | Web framework for building REST APIs |
| 🍃 **MongoDB** | NoSQL database for data storage |
| 🔑 **JWT** | JSON Web Tokens for authentication |
| 🔥 **Firebase Auth** | Authentication and user management |
| 📦 **CORS** | Cross-origin resource sharing |

---

# 🔐 Security Features

| Feature | Description |
|---------|-------------|
| 🔑 **JWT Authentication** | Secure token-based authentication system |
| 👥 **Role-based Route Protection** | Different access levels for User/Provider/Admin |
| ✅ **Provider Approval Middleware** | Unapproved providers cannot access dashboard |
| 🔒 **Secure Axios Instance** | Automatic token attachment for all requests |
| 🛡️ **Admin Protected APIs** | Special middleware for admin-only routes |
| 🚫 **Block System** | Blocked users cannot login or access platform |
| ⏱️ **Token Expiration** | JWTs expire after set time for security |
| 📝 **Input Validation** | Server-side validation for all requests |
| 🔐 **Environment Variables** | Sensitive data stored in .env files |
