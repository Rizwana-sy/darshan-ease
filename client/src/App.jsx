import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Temples from './pages/Temples'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import MyBookings from './pages/MyBookings'
import Profile from './pages/Profile'
import BookTicket from './pages/BookTicket'
import AdminDashboard from './pages/AdminDashboard'
import ManageTemples from './pages/ManageTemples'
import ManageBookings from './pages/ManageBookings'
import ManageUsers from './pages/ManageUsers'
import BookingConfirmation from './pages/BookingConfirmation'
import NotFound from './pages/NotFound'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="temples" element={<Temples />} />
          <Route path="contact" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="book-ticket/:templeId" element={<ProtectedRoute><BookTicket /></ProtectedRoute>} />
          <Route path="confirmation/:bookingId" element={<ProtectedRoute><BookingConfirmation /></ProtectedRoute>} />
          <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
          <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="admin/temples" element={<AdminRoute><ManageTemples /></AdminRoute>} />
          <Route path="admin/bookings" element={<AdminRoute><ManageBookings /></AdminRoute>} />
          <Route path="admin/users" element={<AdminRoute><ManageUsers /></AdminRoute>} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
