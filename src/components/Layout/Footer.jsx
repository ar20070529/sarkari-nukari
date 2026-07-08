import { Link } from 'react-router-dom'
import { Landmark } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#071527] text-white mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo.png" alt="Sarkari Nukari Logo" className="w-8 h-8 object-contain" />
              <span className="font-heading text-lg font-bold">Sarkari Nukari</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Your one-stop destination for all central and state government job notifications, exam preparation materials, syllabi, exam calendars, and quick results.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4 text-slate-200">Information</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="/#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="/#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Portal Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-4 text-slate-200">Helpful Links</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="https://ssc.gov.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">SSC Official</a></li>
              <li><a href="https://www.ibps.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">IBPS Official</a></li>
              <li><a href="https://www.upsc.gov.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">UPSC Official</a></li>
              <li><a href="https://www.rrcb.gov.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Railways Official</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-12 pt-6 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Sarkari Nukari. All rights reserved. Made for aspiring public servants.</p>
        </div>
      </div>
    </footer>
  )
}
