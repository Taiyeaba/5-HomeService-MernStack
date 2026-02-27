import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout";
import Error from "../Pages/Error";
import Home from "../Pages/Home";
import Services from "../Pages/Services";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Authentication/Login";
import Register from "../Authentication/Register";
import PrivateRoute from "./PrivateRoute";
import CategoryService from "../Components/CategoryService";
import CategoryServiceDetails from "../Components/CategoryServiceDetails";
import SearchResults from "../Pages/SearchResults";
import Profile from "../Components/Profile";
import DashboardLayout from "../Dashboard/DashboardLayout";
import Dashboard from "../Dashboard/Dashbosrd";
import AdminHome from "../Dashboard/AdminHome";
import ProviderHome from "../Dashboard/ProviderHome";
import UserHome from "../Dashboard/UserHome";
import UserBookings from "../DashboardPage/UserBookings";
import BookingStatus from "../DashboardPage/BookingStatus";
import MyProfile from "../DashboardPage/MyProfile";
import MyReviews from "../DashboardPage/MyReviews";
import ProviderBookings from "../DashboardPage/ProviderBookings";
import ProviderStatus from "../DashboardPage/ProviderStatus ";
import ProviderProfile from "../DashboardPage/ProviderProfile";
import ProviderReviews from "../DashboardPage/ProviderReviews";
import ManageUsers from "../DashboardPage/ManageUsers";
import ManageProviders from "../DashboardPage/ManageProviders";
import AdminBookings from "../DashboardPage/AdminBookings ";
import AdminSettings from "../DashboardPage/AdminSettings";
import AdminMessages from "../Dashboard/AdminMessages";


export const router = createBrowserRouter([

  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        path: '/',
        element: <Home />,
      },

      {
        path: '/services',
        element: <Services />,
      },

      {
        path: '/about',
        element: <About />,

      },
      {
         path:'/profile',
         element: <PrivateRoute><Profile/></PrivateRoute> ,
      },

      {
        path: '/contact',
        element: <Contact />,
      },
      {
        path: '/category/:slug',
        element: <CategoryService />,
      },
      {
        path: "/category/:slug/:number",
        element: <CategoryServiceDetails />
      },

      {
        path: "/search/:keyword",
        element: <SearchResults/>
      },


    ]
  },

  {
    path: '/auth',
    element: <AuthLayout/>,
    children: [
      {
        path: '/auth/login',
        element: <Login/>,
      },

      {
        path: '/auth/register',
        element: <Register/>,
      },




    ]

  },


{
  path: '/dashboard',
  element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
  children: [
    {
      index: true,
      element: <Dashboard />   
    },
     // Admin routes
    {
      path:'admin',
      element:<AdminHome/>,
    },
    { path: 'admin/manage-users', element: <ManageUsers /> },
    { path: 'admin/manage-providers', element: <ManageProviders /> },
    { path: 'admin/bookings', element: <AdminBookings /> },
    { path: 'admin/settings', element: <AdminSettings /> },
    { path: 'admin/messages', element: <AdminMessages />},

    // Provider routes
     {
      path:'provider',
      element:<ProviderHome/>,
    },
     { path: 'provider/bookings', element: <ProviderBookings /> },
    { path: 'provider/status', element: <ProviderStatus /> },
    { path: 'provider/profile', element: <ProviderProfile /> },
    { path: 'provider/reviews', element: <ProviderReviews/> },

     //user routes
     {
      path:'user',
      element:<UserHome/>,
    },
    { path: 'user/bookings', element: <UserBookings /> },
    { path: 'user/status', element: <BookingStatus /> },
    { path: 'user/profile', element: <MyProfile /> },
    { path: 'user/reviews', element: <MyReviews /> },
    
  ]
}






]);