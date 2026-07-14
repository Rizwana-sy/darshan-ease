import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../services/api'
import toast from 'react-hot-toast'

const BookTicket = () => {
  const { templeId } = useParams()
  const navigate = useNavigate()
  const [temple, setTemple] = useState(null)
  const [form, setForm] = useState({ date: '', slot: 'Morning', persons: 1 })

  useEffect(() => {
    api.get(`/temples/${templeId}`).then((res) => setTemple(res.data))
  }, [templeId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post('/bookings', { temple: templeId, ...form })
      toast.success('Your session has been booked successfully!')
      navigate(`/confirmation/${res.data.booking._id}`)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed')
    }
  }

  if (!temple) return <div>Loading...</div>

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white rounded-2xl p-6 shadow">
        <h1 className="text-3xl font-semibold">Book Darshan</h1>
        <p className="text-gray-600 mt-2">{temple.name}</p>
        <img src={temple.image} alt={temple.name} className="h-56 w-full object-cover rounded-xl mt-4" />
        <p className="text-sm mt-4">{temple.description}</p>
        <p className="text-saffron font-semibold mt-3">₹{temple.price} per person</p>
      </div>
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow space-y-4">
        <label className="block">
          <span className="text-sm">Date</span>
          <input type="date" className="w-full border rounded-lg px-4 py-2 mt-1" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
        </label>
        <label className="block">
          <span className="text-sm">Time Slot</span>
          <select className="w-full border rounded-lg px-4 py-2 mt-1" value={form.slot} onChange={(e) => setForm({ ...form, slot: e.target.value })}>
            <option>Morning</option>
            <option>Noon</option>
            <option>Evening</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm">Number of Persons</span>
          <input type="number" min="1" className="w-full border rounded-lg px-4 py-2 mt-1" value={form.persons} onChange={(e) => setForm({ ...form, persons: e.target.value })} required />
        </label>
        <button className="w-full bg-saffron text-white py-2 rounded-lg">Generate Booking</button>
      </form>
    </div>
  )
}

export default BookTicket
