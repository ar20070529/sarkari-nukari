import { useState, useEffect } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { 
  Search, 
  Briefcase, 
  Calendar, 
  CreditCard, 
  Award,
  Users,
  BookOpen,
  CheckCircle,
  Landmark,
  Filter,
  GraduationCap,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'

export default function HomePage() {
  const { user } = useApp()
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [searchQuery, setSearchQuery] = useState('')

  // Smooth scroll to element if hash is present
  useEffect(() => {
    if (hash) {
      const id = hash.substring(1)
      const element = document.getElementById(id)
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }, [hash])

  // Redirect to dashboard if logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard')
    }
  }, [user, navigate])

  const handleSearch = (e) => {
    e.preventDefault()
    // Redirect to login/register to access dashboard
    navigate(`/register?search=${encodeURIComponent(searchQuery)}`)
  }

  const categoryCards = [
    { 
      title: 'Latest Jobs', 
      desc: 'Daily Updates', 
      icon: Briefcase, 
      bgColor: 'bg-blue-50', 
      iconColor: 'text-blue-600' 
    },
    { 
      title: 'Upcoming Exams', 
      desc: 'Never miss a date', 
      icon: Calendar, 
      bgColor: 'bg-emerald-50', 
      iconColor: 'text-emerald-600' 
    },
    { 
      title: 'Admit Cards', 
      desc: 'Download Hall Tickets', 
      icon: CreditCard, 
      bgColor: 'bg-rose-50', 
      iconColor: 'text-rose-600' 
    },
    { 
      title: 'Results', 
      desc: 'Check Results', 
      icon: Award, 
      bgColor: 'bg-amber-50', 
      iconColor: 'text-amber-600' 
    },
  ]

  const stats = [
    { value: '15,342+', label: 'Jobs Posted', icon: Briefcase },
    { value: '8,756+', label: 'Active Users', icon: Users },
    { value: '250+', label: 'Exams Covered', icon: BookOpen },
    { value: '100%', label: 'Free for All', icon: CheckCircle },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-10 pb-16 md:pt-16 md:pb-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Copy and Search */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-[#0c1f3d] tracking-tight leading-none">
                Find Your <br />
                <span className="text-blue-600">Dream Government Job</span>
              </h1>
              <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
                Latest Notifications, Job Updates, Admit Cards, Results & Exam Preparation — All in One Place.
              </p>

              {/* Search Box */}
              <form onSubmit={handleSearch} className="max-w-2xl mt-4">
                <div className="flex flex-col sm:flex-row gap-3 p-2 bg-slate-50 border border-slate-200 rounded-2xl shadow-sm">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search for jobs, exams..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none text-base"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl transition-all shadow-md shadow-blue-500/20"
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* 4 Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-4">
                {categoryCards.map((card, idx) => {
                  const Icon = card.icon
                  return (
                    <Link
                      key={idx}
                      to="/register"
                      className="flex flex-col items-center text-center p-4 bg-white border border-slate-100 hover:border-slate-200 hover:shadow-md rounded-2xl transition-all"
                    >
                      <div className={`p-3 rounded-xl ${card.bgColor} ${card.iconColor} mb-3`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-semibold text-slate-800 text-sm">{card.title}</span>
                      <span className="text-slate-400 text-xs mt-1">{card.desc}</span>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Right Column: Illustration (Generated Student Image) */}
            <div className="lg:col-span-5 flex justify-center relative">
              {/* Outer decorative ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-indigo-50 rounded-full blur-3xl opacity-60 -z-10 scale-90" />
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border-4 border-slate-100/50 p-2 overflow-hidden shadow-2xl shadow-blue-900/10">
                <img
                  src="/candidate.png"
                  alt="Aspiring Candidate"
                  className="w-full h-full object-cover rounded-full bg-slate-50 scale-105"
                  onError={(e) => {
                    // Fallback in case image didn't copy
                    e.target.src = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&auto=format&fit=crop'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#0b1f3b] text-white py-8 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="flex flex-col items-center md:flex-row md:justify-center md:space-x-4">
                  <div className="p-3 bg-white/10 rounded-xl mb-2 md:mb-0">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-left">
                    <div className="text-2xl md:text-3xl font-extrabold tracking-tight">{stat.value}</div>
                    <div className="text-xs md:text-sm text-slate-300 font-medium">{stat.label}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#0c1f3d]">
              About Sarkari Nukari
            </h2>
            <p className="text-slate-500 font-medium text-base">
              Simplifying the pathway to public sector careers for millions of candidates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-[#0c1f3d] font-heading">Our Mission</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                Sarkari Nukari is designed to bridge the gap between aspirants and public services vacancies. We aggregate direct recruitment notices across Central, State, Banking, Railways, Defense, and Commission sectors to offer unified tracking and exam prep support.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold text-slate-800">Verified Notification Sources</span>
                    <p className="text-xs text-slate-400 font-semibold">Direct links to official government gazettes and registration boards.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold text-slate-800">Real-time Merit Indexing</span>
                    <p className="text-xs text-slate-400 font-semibold">Check qualifying parameters and download hall tickets instantly.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#0b1f3b] text-white p-8 rounded-3xl space-y-6 shadow-xl shadow-blue-900/10">
              <h3 className="text-lg font-bold font-heading">Aspiring Candidate Support</h3>
              <p className="text-slate-300 text-xs font-semibold leading-relaxed">
                Unlock deep insights on required qualification grades, exact age limits, relaxation rules, and selection phases without jumping across ten chaotic legacy boards.
              </p>
              <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6">
                <div>
                  <span className="text-xl font-extrabold text-blue-400 block">100%</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Free Access</span>
                </div>
                <div>
                  <span className="text-xl font-extrabold text-blue-400 block">24/7</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Alert System</span>
                </div>
                <div>
                  <span className="text-xl font-extrabold text-blue-400 block">10+</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Board Scrapes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#0c1f3d]">
              Key Portal Features
            </h2>
            <p className="text-slate-400 font-medium text-sm">
              All tools required to navigate public exam schedules in a single pane.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 border border-slate-100 hover:border-slate-200 rounded-3xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-800 text-sm font-heading">Daily Notifications</h3>
              <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                Filter fresh vacancies by qualification levels, central vs. state boards, and pay scales updated every hour.
              </p>
            </div>
            
            <div className="bg-white p-6 border border-slate-100 hover:border-slate-200 rounded-3xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                <Filter className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-800 text-sm font-heading">Eligibility Matching</h3>
              <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                Input your state, degree, and age to filter exactly which exams you qualify to register for immediately.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-100 hover:border-slate-200 rounded-3xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-800 text-sm font-heading">Exam Calendar</h3>
              <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                Keep track of closing dates, preliminary/mains schedules, and download dates using our visual monthly planner.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-100 hover:border-slate-200 rounded-3xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-800 text-sm font-heading">Preparation Resources</h3>
              <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                Download complete syllabi, previous papers with answer keys, and run interactive mocks.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-100 hover:border-slate-200 rounded-3xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-800 text-sm font-heading">Admit Cards Tracker</h3>
              <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                Direct access to print hall tickets with exact timing details and candidate instructions.
              </p>
            </div>

            <div className="bg-white p-6 border border-slate-100 hover:border-slate-200 rounded-3xl hover:shadow-md transition-all space-y-4">
              <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-extrabold text-slate-800 text-sm font-heading">Interactive Results</h3>
              <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                Verify qualified rankings by searching roll numbers directly in our selection merit databases.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                <h2 className="font-heading text-3xl font-extrabold text-[#0c1f3d]">
                  Contact Us
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed font-semibold">
                  Have questions about notification indexing or feedback? Drop us a message, and our support desk will respond within 24 hours.
                </p>
              </div>

              <div className="space-y-4 pt-4 text-xs font-bold text-slate-700">
                <div className="flex items-center gap-3.5 p-4 border border-slate-100 rounded-2xl">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Support Email</span>
                    <span>support@govtjobshub.in</span>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 p-4 border border-slate-100 rounded-2xl">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Helpline</span>
                    <span>+91 11-2309-9010</span>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 p-4 border border-slate-100 rounded-2xl">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase">Office Location</span>
                    <span>Block 12, CGO Complex, New Delhi - 110003</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simple Mock Contact Form */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-slate-800 mb-6">Send Message</h3>
              <form onSubmit={(e) => { e.preventDefault(); alert("Feedback submitted! We will get in touch shortly."); e.target.reset(); }} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="ramesh@gmail.com"
                      className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-2">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your issue or feedback in detail..."
                    className="w-full px-4 py-2.5 border border-slate-200 bg-white rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#0c1f3d] hover:bg-[#081527] text-white font-bold text-xs rounded-xl transition-all shadow-md"
                >
                  Submit Form
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
