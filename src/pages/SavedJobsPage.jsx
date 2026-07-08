import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Bookmark, Calendar, Briefcase, Landmark, Trash2 } from 'lucide-react'

export default function SavedJobsPage() {
  const { savedJobs, jobs, toggleSaveJob } = useApp()

  // Filter jobs based on user's saved list
  const userSavedJobs = jobs.filter(job => savedJobs.includes(job.id))

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div>
        <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1">
          <span>Home</span> <span className="text-[9px]">&#9656;</span> <span className="text-blue-600">Saved Jobs</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-800">
          Saved Jobs
        </h1>
        <p className="text-slate-400 text-sm mt-1 font-semibold">
          Your bookmarked government job notifications. Keep track of deadlines and apply in time.
        </p>
      </div>

      {/* Main Body */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <Bookmark className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold font-heading text-slate-800">Bookmarked Vacancies ({userSavedJobs.length})</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {userSavedJobs.map((job) => (
            <div 
              key={job.id} 
              className="border border-slate-100 bg-slate-50/20 hover:bg-slate-50/50 rounded-2xl p-5 hover:border-slate-250 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-lg uppercase tracking-wider">
                    {job.sector}
                  </span>
                  
                  <button 
                    onClick={() => toggleSaveJob(job.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                    title="Remove from bookmarks"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1">
                  <h3 className="font-extrabold text-slate-850 text-base hover:text-blue-600 transition-colors">
                    <Link to={`/dashboard/job/${job.id}`}>{job.title}</Link>
                  </h3>
                  <p className="text-xs font-bold text-slate-400">{job.organization}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-500 pt-1">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                    {job.qualification}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Landmark className="w-3.5 h-3.5 text-slate-400" />
                    {job.location}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100/80 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400 flex items-center gap-1 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Last Date: {job.importantDates?.applicationEnd || 'N/A'}
                </span>
                
                <Link 
                  to={`/dashboard/job/${job.id}`} 
                  className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold rounded-xl transition-all shadow-sm"
                >
                  View Vacancy &rarr;
                </Link>
              </div>
            </div>
          ))}

          {userSavedJobs.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400 font-semibold space-y-3">
              <Bookmark className="w-12 h-12 text-slate-200 mx-auto" />
              <div className="max-w-sm mx-auto space-y-1">
                <p className="text-sm text-slate-500 font-bold">No saved notifications</p>
                <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                  Browse daily notifications and tap the bookmark icon to save important jobs.
                </p>
              </div>
              <div className="pt-2">
                <Link 
                  to="/dashboard/notifications" 
                  className="inline-flex px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl transition-all shadow-md shadow-blue-500/20"
                >
                  Browse Vacancies
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
