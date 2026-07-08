import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Landmark } from 'lucide-react'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/#about', label: 'About Us' },
    { to: '/#features', label: 'Features' },
    { to: '/#contact', label: 'Contact' },
  ]

  return (
    <header className="bg-[#0b1f3b] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="Sarkari Nukari Logo" className="w-9 h-9 object-contain" />
            <span className="font-heading text-lg font-bold tracking-wide">Sarkari Nukari</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ to, label }) => (
              <a
                key={label}
                href={to}
                className="text-slate-300 hover:text-white text-sm font-medium transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              to="/login" 
              className="text-white hover:text-slate-200 text-sm font-semibold px-4 py-2 border border-white/20 rounded-lg hover:bg-white/10 transition-all"
            >
              Login
            </Link>
            <Link 
              to="/register" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm shadow-emerald-950/20 transition-all"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-slate-800 pt-2">
            {navLinks.map(({ to, label }) => (
              <a
                key={label}
                href={to}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white rounded-lg"
              >
                {label}
              </a>
            ))}
            <div className="flex flex-col space-y-2 px-4 pt-4 border-t border-slate-800">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center text-white text-sm font-semibold py-2.5 border border-white/20 rounded-lg hover:bg-white/10"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2.5 rounded-lg"
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
