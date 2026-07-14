import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'

const BookingConfirmation = () => {
  const { bookingId } = useParams()
  const [booking, setBooking] = useState(null)

  useEffect(() => {
    api.get(`/bookings/${bookingId}`).then((res) => setBooking(res.data.booking))
  }, [bookingId])

  if (!booking) return <div>Loading...</div>

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow">
      <h1 className="text-3xl font-semibold mb-4">Booking Confirmed</h1>
      <p className="text-gray-700">Your darshan ticket is ready. The booking has been saved successfully.</p>
      <div className="mt-6 border rounded-xl p-4">
        <p><strong>Booking ID:</strong> {booking.bookingID}</p>
        <p><strong>Temple:</strong> {booking.temple?.name}</p>
        <p><strong>Date:</strong> {booking.date}</p>
        <p><strong>Time:</strong> {booking.slot}</p>
        <p><strong>Persons:</strong> {booking.persons}</p>
      </div>
      <div className="mt-6 flex gap-4">
        <button className="bg-saffron text-white px-4 py-2 rounded-lg">Download Ticket</button>
        <div className="border-4 border-saffron p-4 rounded-xl text-center text-sm">QR Code Placeholder</div>
      </div>
    </div>
  )
}

export default BookingConfirmation
