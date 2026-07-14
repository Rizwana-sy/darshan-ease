import { Link } from 'react-router-dom'

const AdminDashboard = () => (
  <div>
    <h1 className="text-3xl font-semibold mb-6">Admin Dashboard</h1>
    <div className="grid md:grid-cols-3 gap-6">
      <Link to="/admin/temples" className="bg-white rounded-2xl p-6 shadow">Manage Temples</Link>
      <Link to="/admin/bookings" className="bg-white rounded-2xl p-6 shadow">Manage Bookings</Link>
      <Link to="/admin/users" className="bg-white rounded-2xl p-6 shadow">Manage Users</Link>
    </div>
  </div>
)

export default AdminDashboard
