import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, TrendingUp, Shield, Clock } from 'lucide-react'

export default function HeroSection() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/?search=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section className="bg-gradient-to-br from-navy via-primary-900 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-heading text-3xl md:text-5xl font-bold leading-tight">
            Find Your Dream
            <span className="text-saffron"> Government Job</span>
          </h1>
          <p className="mt-4 text-lg text-white/70 max-w-xl mx-auto">
            Latest notifications for SSC, Banking, Railway, Defense & State Government jobs. Stay updated with real-time alerts.
          </p>

          <form onSubmit={handleSearch} className="mt-8 max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by job title, organization, or keyword..."
                className="w-full pl-12 pr-32 py-4 rounded-xl text-gray-900 bg-white shadow-lg focus:ring-2 focus:ring-saffron outline-none text-base"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-saffron hover:bg-saffron/90 text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/70">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-saffron" />
              <span>10,000+ Active Vacancies</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-govt-green" />
              <span>Verified Notifications</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary-300" />
              <span>Real-Time Updates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
