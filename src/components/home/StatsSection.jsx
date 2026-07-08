import { Briefcase, Building2, Users, TrendingUp } from 'lucide-react'

const stats = [
  { icon: Briefcase, label: 'Active Jobs', value: '2,500+', color: 'text-primary-600' },
  { icon: Building2, label: 'Organizations', value: '150+', color: 'text-saffron' },
  { icon: Users, label: 'Total Vacancies', value: '1,25,000+', color: 'text-govt-green' },
  { icon: TrendingUp, label: 'Monthly Updates', value: '500+', color: 'text-gold' },
]

export default function StatsSection() {
  return (
    <section className="py-12 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="text-center">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gray-50 ${color} mb-3`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-sm text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
