import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

const Temples = () => {
  const [temples, setTemples] = useState([])
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    fetchTemples()
  }, [])

  const fetchTemples = async () => {
    const res = await api.get('/temples')
    setTemples(res.data)
  }

  const filtered = temples.filter((temple) => {
    return (
      temple.name.toLowerCase().includes(search.toLowerCase()) &&
      (location ? temple.location === location : true) &&
      (category ? temple.category === category : true)
    )
  })

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search temple" className="border rounded-lg px-4 py-2 flex-1" />
        <select value={location} onChange={(e) => setLocation(e.target.value)} className="border rounded-lg px-4 py-2">
          <option value="">All Locations</option>
          <option value="Tirupati">Tirupati</option>
          <option value="Varanasi">Varanasi</option>
          <option value="Rameswaram">Rameswaram</option>
          <option value="Madurai">Madurai</option>
          <option value="Kedarnath">Kedarnath</option>
          <option value="Kanyakumari">Kanyakumari</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded-lg px-4 py-2">
          <option value="">All Categories</option>
          <option value="Shaivite">Shaivite</option>
          <option value="Vaishnavite">Vaishnavite</option>
          <option value="Shakti">Shakti</option>
        </select>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map((temple) => (
          <div key={temple._id} className="bg-white rounded-xl shadow p-4">
            <img src={temple.image} alt={temple.name} className="h-40 w-full object-cover rounded-lg" />
            <h3 className="font-semibold text-lg mt-3">{temple.name}</h3>
            <p className="text-sm text-gray-600 mt-2">{temple.description}</p>
            <p className="text-sm mt-2">Location: {temple.location}</p>
            <p className="text-sm">Timings: {temple.timing}</p>
            <p className="text-saffron font-semibold mt-2">₹{temple.price}</p>
            <Link to={`/book-ticket/${temple._id}`} className="inline-block mt-4 bg-saffron text-white px-4 py-2 rounded-lg">Book Now</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Temples
