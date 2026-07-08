import { useState } from 'react'
import { FileText, Download, Search, BookOpen, FileQuestion } from 'lucide-react'
import { useResources } from '../hooks/useResources'
import { formatDate } from '../utils/helpers'

const typeFilters = [
  { key: '', label: 'All', icon: FileText },
  { key: 'syllabus', label: 'Syllabus', icon: BookOpen },
  { key: 'previous-paper', label: 'Previous Papers', icon: FileQuestion },
]

export default function ResourcesPage() {
  const [typeFilter, setTypeFilter] = useState('')
  const [search, setSearch] = useState('')

  const { resources, loading } = useResources({
    ...(typeFilter && { type: typeFilter }),
    ...(search && { search }),
  })

  const filtered = resources.filter(r =>
    !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="font-heading text-2xl md:text-3xl font-bold text-gray-900">Resources</h1>
        <p className="text-gray-500 mt-1">Download official syllabus and previous year question papers</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search resources..."
            className="input-field pl-11"
          />
        </div>
        <div className="flex gap-2">
          {typeFilters.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTypeFilter(key)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                typeFilter === key
                  ? 'bg-primary-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-5 bg-gray-200 rounded w-16 mb-3" />
              <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
              <div className="h-4 bg-gray-100 rounded w-full mb-4" />
              <div className="h-10 bg-gray-100 rounded" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No resources found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(resource => (
            <div key={resource.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5">
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  resource.type === 'syllabus'
                    ? 'bg-primary-50 text-primary-700'
                    : 'bg-green-50 text-govt-green'
                }`}>
                  {resource.type === 'syllabus' ? 'Syllabus' : 'Previous Paper'}
                </span>
                <span className="text-xs text-gray-400">{resource.category}</span>
              </div>

              <h3 className="font-heading font-semibold text-gray-900 mb-1 line-clamp-2">{resource.title}</h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{resource.description}</p>

              <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                <span>{resource.fileSize}</span>
                <span>{resource.downloads?.toLocaleString()} downloads</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">{formatDate(resource.uploadDate)}</span>
                <a
                  href={`/api/resources/download/${resource.id}`}
                  className="flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
