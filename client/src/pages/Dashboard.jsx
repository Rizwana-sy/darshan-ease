import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    api.get('/bookings').then((res) => setBookings(res.data)).catch(() => {})
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6">Welcome, {user?.name}</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow"><h3 className="text-gray-500">Upcoming Bookings</h3><p className="text-3xl font-semibold mt-2">{bookings.length}</p></div>
        <div className="bg-white rounded-2xl p-6 shadow"><h3 className="text-gray-500">Account Type</h3><p className="text-3xl font-semibold mt-2 capitalize">{user?.role}</p></div>
        <div className="bg-white rounded-2xl p-6 shadow"><h3 className="text-gray-500">Temple Access</h3><p className="text-3xl font-semibold mt-2">Live</p></div>
      </div>
      <div className="mt-8 bg-white rounded-2xl p-6 shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Bookings</h2>
          <Link to="/my-bookings" className="text-saffron">View All</Link>
        </div>
        <div className="space-y-3">
          {bookings.slice(0, 3).map((booking) => (
            <div key={booking._id} className="border rounded-lg p-3 flex justify-between">
              <div>
                <p className="font-semibold">{booking.temple?.name}</p>
                <p className="text-sm text-gray-600">{booking.date} • {booking.slot}</p>
              </div>
              <span className="text-sm text-saffron">{booking.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
