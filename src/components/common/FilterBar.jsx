import { Filter, X } from 'lucide-react'

const qualifications = ['All', '10th', '12th', 'Graduate', 'Post Graduate']
const sectors = ['All', 'Banking', 'Railway', 'SSC', 'Defense', 'State PSC', 'UPSC']
const states = [
  'All States', 'Andhra Pradesh', 'Bihar', 'Delhi', 'Gujarat', 'Haryana',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha',
  'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh',
  'West Bengal',
]

export default function FilterBar({ filters, onFilterChange, onClear }) {
  const hasActiveFilters = filters.qualification || filters.sector || filters.state

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary-600" />
          <h3 className="font-heading font-semibold text-gray-900">Filter Jobs</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-600 transition-colors"
          >
            <X className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
            Qualification
          </label>
          <div className="flex flex-wrap gap-1.5">
            {qualifications.map(q => (
              <button
                key={q}
                onClick={() => onFilterChange('qualification', q === 'All' ? '' : q)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  (filters.qualification || 'All') === q
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
            Sector
          </label>
          <div className="flex flex-wrap gap-1.5">
            {sectors.map(s => (
              <button
                key={s}
                onClick={() => onFilterChange('sector', s === 'All' ? '' : s)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  (filters.sector || 'All') === s
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5 uppercase tracking-wide">
            State
          </label>
          <select
            value={filters.state || ''}
            onChange={(e) => onFilterChange('state', e.target.value)}
            className="input-field text-sm"
          >
            <option value="">All States</option>
            {states.slice(1).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}
