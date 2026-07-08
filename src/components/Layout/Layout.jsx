import { useLocation, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import { useApp } from '../../context/AppContext'
import { 
  LayoutDashboard, 
  Bell, 
  Bookmark, 
  Filter, 
  GraduationCap, 
  Calendar, 
  ClipboardList, 
  CreditCard, 
  User, 
  LogOut,
  Search,
  Menu,
  X
} from 'lucide-react'

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, stats, logout } = useApp()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const isDashboard = pathname.startsWith('/dashboard')

  // Dashboard Sidebar Links
  const sidebarLinks = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Daily Notifications', path: '/dashboard/notifications', icon: Bell },
    { label: 'Saved Jobs', path: '/dashboard/saved', icon: Bookmark },
    { label: 'Eligibility Filter', path: '/dashboard/eligibility', icon: Filter },
    { label: 'Exam Preparation', path: '/dashboard/preparation', icon: GraduationCap },
    { label: 'Exam Calendar', path: '/dashboard/calendar', icon: Calendar },
    { label: 'Results', path: '/dashboard/results', icon: ClipboardList },
    { label: 'Admit Cards', path: '/dashboard/admit-cards', icon: CreditCard },
    { label: 'Profile', path: '/dashboard/profile', icon: User },
    { label: 'Logout', path: '/dashboard/logout', icon: LogOut },
  ]

  if (!isDashboard) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    )
  }

  // Dashboard Layout
  return (
    <div className="min-h-screen flex bg-slate-100 font-sans">
      {/* Sidebar for Mobile */}
      <div className={`fixed inset-0 z-40 md:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-slate-900/60" onClick={() => setSidebarOpen(false)} />
        <aside className="fixed top-0 bottom-0 left-0 w-64 bg-[#0a1e3b] text-white flex flex-col shadow-xl z-50">
          <div className="h-16 flex items-center justify-between px-4 border-b border-slate-700/50">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/logo.png" alt="Sarkari Nukari Logo" className="w-8 h-8 object-contain" />
              <span className="font-heading font-bold text-lg">Sarkari Nukari</span>
            </Link>
            <button className="text-white hover:text-slate-300" onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
            {sidebarLinks.map((link) => {
              const Icon = link.icon
              const isActive = pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </aside>
      </div>

      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex w-64 bg-[#0c1f3d] text-white flex-col flex-shrink-0 border-r border-slate-800">
        <div className="h-16 flex items-center px-6 border-b border-slate-800/80">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/logo.png" alt="Sarkari Nukari Logo" className="w-8 h-8 object-contain" />
            <span className="font-heading font-bold text-lg tracking-wide text-white">Sarkari Nukari</span>
          </Link>
        </div>
        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.path || (link.path === '/dashboard' && pathname.startsWith('/dashboard/job'))
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/30' 
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                {link.label}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center flex-1 max-w-lg">
            <button 
              className="md:hidden mr-4 text-slate-600 hover:text-slate-800"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative w-full max-w-xs md:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search for jobs, exams..." 
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Notifications Alert Bell */}
            <button className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Profile Avatar and Info */}
            <Link to="/dashboard/profile" className="flex items-center space-x-2 p-1 rounded-lg hover:bg-slate-100 transition-colors">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                {user ? user.name[0] : 'U'}
              </div>
              <span className="hidden sm:inline text-sm font-semibold text-slate-700">
                {user ? user.name.split(' ')[0] : 'User'}
              </span>
            </Link>
          </div>
        </header>

        {/* Dynamic Route Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
