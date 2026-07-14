import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const Profile = () => {
  const { user } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Profile updated successfully')
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded-2xl p-8 shadow">
      <h1 className="text-3xl font-semibold mb-6">Profile</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border rounded-lg px-4 py-2" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full border rounded-lg px-4 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="bg-saffron text-white px-4 py-2 rounded-lg">Save Changes</button>
      </form>
    </div>
  )
}

export default Profile
