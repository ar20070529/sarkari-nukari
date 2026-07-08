import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { Landmark, ArrowRight, CheckCircle2, AlertCircle, Calendar, FileText } from 'lucide-react'

export default function DashboardPage() {
  const { user, stats, jobs, savedJobs } = useApp()
  const navigate = useNavigate()

  // Redirect to landing page if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/')
    }
  }, [user, navigate])

  if (!user) return null

  // Filter jobs to display the specific ones shown in the screenshot
  const featuredJobs = jobs.filter(job => 
    ['JOB001', 'JOB002', 'JOB003', 'JOB004'].includes(job.id)
  )

  const cardStyle = "bg-white border rounded-2xl p-5 shadow-sm flex flex-col justify-between"

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center shadow-sm">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-heading text-slate-800 flex items-center gap-2">
            Welcome, {user.name.split(' ')[0]} 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1.5 font-medium">
            Stay updated with the latest government job notifications.
          </p>
        </div>
        <Link 
          to="/dashboard/notifications" 
          className="mt-4 md:mt-0 flex items-center text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-all"
        >
          Explore All Jobs <ArrowRight className="w-4 h-4 ml-1.5" />
        </Link>
      </div>

      {/* Grid of 4 Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`${cardStyle} border-l-4 border-l-blue-500`}>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">New Jobs Today</span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-800">{stats.newJobsToday}</span>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">Active</span>
          </div>
        </div>

        <div className={`${cardStyle} border-l-4 border-l-rose-500`}>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Jobs Closing Soon</span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-800">{stats.jobsClosingSoon}</span>
            <span className="text-xs font-medium text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">Critical</span>
          </div>
        </div>

        <div className={`${cardStyle} border-l-4 border-l-indigo-500`}>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Upcoming Exams</span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-800">{stats.upcomingExams}</span>
            <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">Soon</span>
          </div>
        </div>

        <div className={`${cardStyle} border-l-4 border-l-emerald-500`}>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Results Declared</span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-extrabold text-slate-800">{stats.resultsDeclared}</span>
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Out</span>
          </div>
        </div>
      </div>

      {/* Two Column Grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Notifications & Active Timelines */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Latest Notifications Section */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold font-heading text-slate-800">Latest Job Notifications</h2>
              <Link to="/dashboard/notifications" className="text-sm font-bold text-blue-600 hover:underline">
                View All
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {featuredJobs.map((job) => (
                <div key={job.id} className="py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 first:pt-0 last:pb-0">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {job.shortName || 'Govt'}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 hover:text-blue-600 transition-colors text-base">
                        <Link to={`/dashboard/job/${job.id}`}>{job.title}</Link>
                      </h3>
                      <p className="text-xs font-semibold text-slate-400 mt-1">{job.organization}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 w-full sm:w-auto justify-between sm:justify-start">
                    <div className="text-right">
                      <span className="text-xs font-semibold text-slate-400">Last Date:</span>
                      <p className="text-xs font-bold text-slate-700 mt-0.5">24 May 2024</p>
                    </div>
                    <span className="bg-rose-50 text-rose-600 border border-rose-100 font-bold px-2 py-0.5 rounded-md text-[10px] uppercase">
                      New
                    </span>
                    <Link 
                      to={`/dashboard/job/${job.id}`} 
                      className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 rounded-xl transition-all"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}

              {featuredJobs.length === 0 && (
                <div className="py-12 text-center text-slate-400 font-medium">
                  No recent notifications found.
                </div>
              )}
            </div>
          </div>

          {/* Active Application Journey timelines */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold font-heading text-slate-800 mb-6">My Application Timelines</h2>
            {(() => {
              const userSavedJobs = jobs.filter(job => savedJobs.includes(job.id))
              if (userSavedJobs.length === 0) return (
                <div className="py-10 text-center text-slate-400 font-semibold text-xs border border-dashed border-slate-200 rounded-2xl">
                  No saved job timelines. Save jobs from the details pages to track your application roadmaps here.
                </div>
              )
              return (
                <div className="space-y-4">
                  {userSavedJobs.map((j) => {
                    const now = new Date()
                    const nD = j.importantDates?.notificationDate ? new Date(j.importantDates.notificationDate) : null
                    const sD = j.importantDates?.applicationStart ? new Date(j.importantDates.applicationStart) : null
                    const eD = j.importantDates?.applicationEnd ? new Date(j.importantDates.applicationEnd) : null
                    const exD = j.importantDates?.examDate ? new Date(j.importantDates.examDate) : null

                    const milestones = [
                      { label: 'Notified', active: nD && now >= nD },
                      { label: 'Apply', active: sD && now >= sD },
                      { label: 'Deadline', active: eD && now >= eD },
                      { label: 'Exam', active: exD && now >= exD }
                    ]
                    const daysLeft = exD ? Math.ceil((exD - now) / (1000 * 60 * 60 * 24)) : null

                    return (
                      <div key={j.id} className="p-4 border border-slate-150 rounded-2xl bg-slate-50/50">
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                          <div>
                            <h3 className="text-sm font-bold text-slate-800 hover:text-blue-600 transition-colors">
                              <Link to={`/dashboard/job/${j.id}`}>{j.title}</Link>
                            </h3>
                            <span className="text-[10px] text-slate-400 font-semibold">{j.organization}</span>
                          </div>
                          {daysLeft !== null && daysLeft > 0 && (
                            <span className="inline-block bg-amber-50 text-amber-700 border border-amber-100 font-extrabold px-2 py-0.5 rounded-md text-[9px] w-fit">
                              Exam in {daysLeft} days
                            </span>
                          )}
                        </div>

                        {/* Milestone Timeline */}
                        <div className="relative flex items-center justify-between mt-5 pb-1">
                          <div className="absolute left-4 right-4 top-1.5 h-0.5 bg-slate-200 z-0" />
                          {milestones.map((m, idx) => (
                            <div key={idx} className="flex flex-col items-center relative z-10 flex-1 text-center">
                              <div className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                                m.active ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'
                              }`} />
                              <span className={`text-[9px] font-bold mt-1 block leading-tight ${
                                m.active ? 'text-slate-700' : 'text-slate-400'
                              }`}>{m.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            })()}
          </div>
        </div>

        {/* Right Column: Syllabus Study Progress Widget */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm sticky top-6">
            <h2 className="text-xl font-bold font-heading text-slate-800 mb-4">Study Progress</h2>
            
            {(() => {
              const { syllabusProgress = [] } = useApp()
              const syllabusItems = [
                'General Intelligence & Reasoning',
                'General Awareness',
                'Quantitative Aptitude',
                'English Comprehension'
              ]
              const completedCount = syllabusItems.filter(t => syllabusProgress.includes(t)).length
              const pct = Math.round((completedCount / syllabusItems.length) * 100)

              return (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl text-center">
                    <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block mb-1">Syllabus Covered</span>
                    <span className="text-3xl font-extrabold text-blue-800 block">{pct}%</span>
                    <span className="text-[10px] text-slate-400 font-semibold block mt-1">{completedCount} of {syllabusItems.length} topics mastered</span>
                    
                    <div className="w-full bg-slate-250 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${pct}%` }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {syllabusItems.map((item, idx) => {
                      const done = syllabusProgress.includes(item)
                      return (
                        <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-slate-50/20 text-xs">
                          <span className={`font-semibold ${done ? 'text-slate-400 line-through font-medium' : 'text-slate-650'}`}>{item}</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold ${done ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-slate-55/50 text-slate-400 border border-slate-200'}`}>
                            {done ? 'Mastered' : 'Pending'}
                          </span>
                        </div>
                      )
                    })}
                  </div>

                  <Link 
                    to="/dashboard/preparation" 
                    className="w-full block text-center py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-blue-500/10 mt-2"
                  >
                    Resume Prep
                  </Link>
                </div>
              )
            })()}
          </div>
        </div>

      </div>
    </div>
  )
}
