import { useEffect, useState } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

const ManageTemples = () => {
  const [temples, setTemples] = useState([])
  const [form, setForm] = useState({ name: '', description: '', image: '', location: '', timing: '', price: '', slots: '', category: 'Shaivite' })

  useEffect(() => {
    fetchTemples()
  }, [])

  const fetchTemples = async () => {
    const res = await api.get('/temples')
    setTemples(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await api.post('/temples', form)
    toast.success('Temple added')
    setForm({ name: '', description: '', image: '', location: '', timing: '', price: '', slots: '', category: 'Shaivite' })
    fetchTemples()
  }

  const handleDelete = async (id) => {
    await api.delete(`/temples/${id}`)
    toast.success('Temple removed')
    fetchTemples()
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="bg-white rounded-2xl p-6 shadow">
        <h2 className="text-2xl font-semibold mb-4">Add Temple</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
          <textarea className="w-full border rounded-lg px-4 py-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Timing" value={form.timing} onChange={(e) => setForm({ ...form, timing: e.target.value })} required />
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input className="w-full border rounded-lg px-4 py-2" placeholder="Slots" type="number" value={form.slots} onChange={(e) => setForm({ ...form, slots: e.target.value })} required />
          <select className="w-full border rounded-lg px-4 py-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option>Shaivite</option>
            <option>Vaishnavite</option>
            <option>Shakti</option>
          </select>
          <button className="bg-saffron text-white px-4 py-2 rounded-lg">Save Temple</button>
        </form>
      </div>
      <div className="bg-white rounded-2xl p-6 shadow">
        <h2 className="text-2xl font-semibold mb-4">Temple List</h2>
        <div className="space-y-3">
          {temples.map((temple) => (
            <div key={temple._id} className="border rounded-lg p-3 flex justify-between items-center">
              <div>
                <p className="font-semibold">{temple.name}</p>
                <p className="text-sm text-gray-600">{temple.location}</p>
              </div>
              <button onClick={() => handleDelete(temple._id)} className="text-red-500">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ManageTemples
