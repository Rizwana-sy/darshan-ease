import { Outlet, Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const MainLayout = () => {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="bg-white shadow-sm border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-saffron">DarshanEase</Link>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <NavLink to="/" className={({isActive}) => isActive ? 'text-saffron' : 'hover:text-saffron'}>Home</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? 'text-saffron' : 'hover:text-saffron'}>About</NavLink>
            <NavLink to="/temples" className={({isActive}) => isActive ? 'text-saffron' : 'hover:text-saffron'}>Temples</NavLink>
            <NavLink to="/contact" className={({isActive}) => isActive ? 'text-saffron' : 'hover:text-saffron'}>Contact</NavLink>
            {user ? (
              <>
                <NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-saffron' : 'hover:text-saffron'}>Dashboard</NavLink>
                {user.role === 'admin' && <NavLink to="/admin" className={({isActive}) => isActive ? 'text-saffron' : 'hover:text-saffron'}>Admin</NavLink>}
                <button onClick={logout} className="text-left hover:text-saffron">Logout</button>
              </>
            ) : (
              <NavLink to="/login" className={({isActive}) => isActive ? 'text-saffron' : 'hover:text-saffron'}>Login</NavLink>
            )}
          </nav>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="bg-ink text-white py-8 mt-10">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          <p>© 2026 DarshanEase. Sacred bookings made simple.</p>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
