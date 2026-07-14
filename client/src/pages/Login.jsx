import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(form.email, form.password)
    navigate('/dashboard')
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow">
      <h1 className="text-3xl font-semibold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border rounded-lg px-4 py-2" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="w-full border rounded-lg px-4 py-2" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button className="w-full bg-saffron text-white py-2 rounded-lg">Login</button>
      </form>
      <p className="mt-4 text-sm">New user? <Link to="/register" className="text-saffron">Register here</Link></p>
    </div>
  )
}

export default Login
