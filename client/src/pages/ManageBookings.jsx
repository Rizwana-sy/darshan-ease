import { useEffect, useState } from 'react'
import api from '../services/api'

const ManageBookings = () => {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    api.get('/bookings/all').then((res) => setBookings(res.data))
  }, [])

  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h1 className="text-3xl font-semibold mb-6">Manage Bookings</h1>
      <div className="space-y-3">
        {bookings.map((booking) => (
          <div key={booking._id} className="border rounded-lg p-4">
            <p className="font-semibold">{booking.temple?.name}</p>
            <p className="text-sm text-gray-600">{booking.user?.name} • {booking.date} • {booking.slot}</p>
            <p className="text-sm text-saffron">{booking.status}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManageBookings
