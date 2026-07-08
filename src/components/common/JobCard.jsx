import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, IndianRupee, GraduationCap } from 'lucide-react'
import { formatDate, formatCurrency } from '../../utils/helpers'

export default function JobCard({ job }) {
  const daysLeft = job.importantDates?.applicationEnd
    ? Math.ceil((new Date(job.importantDates.applicationEnd) - new Date()) / (1000 * 60 * 60 * 24))
    : null

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 overflow-hidden group">
      <div className="border-l-4 border-primary-600 h-full p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-50 text-primary-700">
            {job.sector}
          </span>
          {job.featured && (
            <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-saffron/10 text-saffron">
              Featured
            </span>
          )}
        </div>

        <h3 className="text-base font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
          {job.title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">{job.organization}</p>

        <div className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
          <div className="flex items-center text-gray-600">
            <GraduationCap className="w-4 h-4 mr-1.5 text-primary-500 flex-shrink-0" />
            <span className="truncate">{job.qualification}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <IndianRupee className="w-4 h-4 mr-1.5 text-primary-500 flex-shrink-0" />
            <span className="truncate">{formatCurrency(job.salaryRange?.min)} - {formatCurrency(job.salaryRange?.max)}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Users className="w-4 h-4 mr-1.5 text-primary-500 flex-shrink-0" />
            <span>{job.vacancies?.toLocaleString()} posts</span>
          </div>
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-1.5 text-primary-500 flex-shrink-0" />
            <span className="truncate">{job.state || job.location}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center text-sm">
            <Calendar className="w-4 h-4 mr-1.5 text-gray-400" />
            {daysLeft !== null && daysLeft > 0 ? (
              <span className={`font-medium ${daysLeft <= 7 ? 'text-red-600' : 'text-gray-600'}`}>
                {daysLeft} days left
              </span>
            ) : (
              <span className="text-gray-400">Deadline: {formatDate(job.importantDates?.applicationEnd)}</span>
            )}
          </div>
          <Link
            to={`/job/${job.id}`}
            className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  )
}
