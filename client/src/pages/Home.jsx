import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import api from '../services/api'

const Home = () => {
  const [temples, setTemples] = useState([])

  useEffect(() => {
    api.get('/temples').then((res) => setTemples(res.data.slice(0, 3)))
  }, [])

  return (
    <div>
      <section className="grid md:grid-cols-2 gap-8 items-center py-10">
        <div>
          <p className="text-saffron font-semibold uppercase tracking-[0.3em]">DarshanEase</p>
          <h1 className="text-4xl md:text-6xl font-bold mt-3">Book divine temple visits with ease.</h1>
          <p className="mt-4 text-lg text-gray-600">Reserve your darshan slots, explore sacred destinations, and enjoy a seamless spiritual journey.</p>
          <div className="mt-6 flex gap-4">
            <Link to="/temples" className="bg-saffron text-white px-5 py-3 rounded-lg shadow">Explore Temples</Link>
            <Link to="/register" className="border border-saffron text-saffron px-5 py-3 rounded-lg">Create Account</Link>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80" alt="Temple" className="w-full h-[420px] object-cover" />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Featured Temples</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {temples.map((temple) => (
            <div key={temple._id} className="bg-white rounded-xl shadow p-4">
              <img src={temple.image} alt={temple.name} className="h-40 w-full object-cover rounded-lg" />
              <h3 className="font-semibold text-lg mt-3">{temple.name}</h3>
              <p className="text-sm text-gray-600 mt-2">{temple.location}</p>
              <p className="text-saffron font-semibold mt-2">₹{temple.price}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
