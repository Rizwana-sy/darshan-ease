import { useEffect, useState } from 'react'
import api from '../services/api'

const MyBookings = () => {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    api.get('/bookings').then((res) => setBookings(res.data))
  }, [])

  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h1 className="text-3xl font-semibold mb-6">My Bookings</h1>
      <div className="space-y-4">
        {bookings.map((booking) => (
          <div key={booking._id} className="border rounded-lg p-4">
            <div className="flex justify-between">
              <div>
                <p className="font-semibold">{booking.temple?.name}</p>
                <p className="text-sm text-gray-600">Booking ID: {booking.bookingID}</p>
              </div>
              <span className="text-saffron font-semibold">{booking.status}</span>
            </div>
            <p className="text-sm mt-2">Date: {booking.date} • Slot: {booking.slot} • Persons: {booking.persons}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyBookings
