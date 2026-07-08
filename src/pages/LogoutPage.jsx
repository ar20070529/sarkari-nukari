import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { LogOut } from 'lucide-react'

export default function LogoutPage() {
  const { logout } = useApp()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleCancel = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="max-w-md w-full bg-white border border-slate-200 shadow-xl rounded-3xl p-8 space-y-6 text-center">
        
        {/* Large circular exit icon */}
        <div className="mx-auto w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
          <LogOut className="w-8 h-8 rotate-180" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-slate-800 font-heading">
            Are you sure you want to logout?
          </h2>
          <p className="text-slate-400 text-xs font-semibold">
            You will be logged out of your account.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 pt-2">
          <button
            onClick={handleLogout}
            className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl transition-all shadow-md shadow-red-500/10"
          >
            Yes, Logout
          </button>
          
          <button
            onClick={handleCancel}
            className="flex-1 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold rounded-xl transition-all"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  )
}
