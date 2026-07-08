import { useState } from 'react'
import { Mail, Check, Loader2 } from 'lucide-react'
import { api } from '../../services/api'

export default function EmailSubscription({ compact = false }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('loading')
    try {
      await api.subscribe({ email: email.trim() })
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:ring-1 focus:ring-saffron outline-none"
          required
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="bg-saffron hover:bg-saffron/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 flex-shrink-0"
        >
          {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
        </button>
      </form>
    )
  }

  return (
    <div className="bg-gradient-to-r from-primary-50 to-primary-100/50 rounded-xl p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
          <Mail className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-heading font-semibold text-gray-900">Get Job Alerts</h3>
          <p className="text-sm text-gray-500">Subscribe for weekly notifications</p>
        </div>
      </div>

      {status === 'success' ? (
        <div className="flex items-center gap-2 text-govt-green font-medium py-2">
          <Check className="w-5 h-5" />
          <span>Successfully subscribed! Check your inbox.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="input-field flex-1"
            required
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary whitespace-nowrap disabled:opacity-50"
          >
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      )}

      {status === 'error' && (
        <p className="text-sm text-red-600 mt-2">Something went wrong. Please try again.</p>
      )}
    </div>
  )
}
