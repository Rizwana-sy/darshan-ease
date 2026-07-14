import { useEffect, useState } from 'react'
import api from '../services/api'

const ManageUsers = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    api.get('/users').then((res) => setUsers(res.data))
  }, [])

  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h1 className="text-3xl font-semibold mb-6">Manage Users</h1>
      <div className="space-y-3">
        {users.map((user) => (
          <div key={user._id} className="border rounded-lg p-4 flex justify-between">
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
            <span className="text-saffron capitalize">{user.role}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ManageUsers
