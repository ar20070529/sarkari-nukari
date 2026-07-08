import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Landmark } from 'lucide-react'

export default function LoginPage() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('email') // 'email' or 'otp'
  const [emailOrMobile, setEmailOrMobile] = useState('')
  const [password, setPassword] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [otpSent, setOtpSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (activeTab === 'email') {
      if (!emailOrMobile || !password) {
        setError('Please enter both username and password')
        return
      }
      login(emailOrMobile, password)
    } else {
      if (!mobileNumber || !otp) {
        setError('Please enter mobile number and OTP')
        return
      }
      // Mock OTP validation
      login(mobileNumber, '1234')
    }
    
    navigate('/dashboard')
  }

  const handleSendOTP = () => {
    if (!mobileNumber) {
      setError('Please enter mobile number')
      return
    }
    setError('')
    setOtpSent(true)
    setOtp('1234') // Mock populate OTP automatically for convenience
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white border border-slate-200 shadow-xl rounded-3xl p-8 space-y-6">
        
        {/* Branding header inside card */}
        <div className="flex items-center justify-center space-x-2 text-[#0c1f3d]">
          <Link to="/" className="flex items-center space-x-2">
          <img src="/logo.png" alt="Sarkari Nukari Logo" className="w-8 h-8 object-contain" />
          <span className="font-heading text-lg font-bold">Sarkari Nukari</span>
        </Link>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 font-heading">Welcome Back!</h2>
          <p className="text-slate-400 text-sm mt-1">Login to your account</p>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-slate-100">
          <button
            onClick={() => { setActiveTab('email'); setError(''); }}
            className={`flex-1 pb-3 text-sm font-semibold text-center border-b-2 transition-all ${
              activeTab === 'email'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Login with Email/Mobile
          </button>
          <button
            onClick={() => { setActiveTab('otp'); setError(''); }}
            className={`flex-1 pb-3 text-sm font-semibold text-center border-b-2 transition-all ${
              activeTab === 'otp'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            Login with OTP
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-xs py-2 px-3 rounded-lg text-center font-medium border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {activeTab === 'email' ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Email or Mobile Number</label>
                <input
                  type="text"
                  placeholder="Enter email or mobile number"
                  value={emailOrMobile}
                  onChange={(e) => setEmailOrMobile(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-slate-50"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember-me"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-xs text-slate-500 font-semibold select-none">
                    Remember Me
                  </label>
                </div>
                <a href="#forgot" className="text-xs text-blue-600 font-semibold hover:underline">
                  Forgot Password?
                </a>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Mobile Number</label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    placeholder="Enter your mobile number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-slate-50"
                  />
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all border border-slate-200"
                  >
                    Send OTP
                  </button>
                </div>
              </div>

              {otpSent && (
                <div className="text-xs text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg p-2 text-center font-medium">
                  Mock OTP sent! Enter '1234' or just leave the auto-filled input.
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5">Enter OTP</label>
                <input
                  type="text"
                  placeholder="Enter 4-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none bg-slate-50 tracking-widest text-center font-bold"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-md shadow-blue-500/20 font-heading"
          >
            Login
          </button>
        </form>

        <div className="text-center text-xs text-slate-400">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 font-semibold hover:underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}
