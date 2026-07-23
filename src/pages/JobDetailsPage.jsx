import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Download, ExternalLink, Bookmark, BookmarkCheck, Calendar, Users, IndianRupee, GraduationCap, Clock, CheckCircle2, AlertCircle } from 'lucide-react'
import { useJob } from '../hooks/useJobs'
import { useApp } from '../context/AppContext'
import { formatDate, formatCurrency } from '../utils/helpers'

const tabs = ['Overview', 'Important Dates', 'How to Apply', 'Selection Process']

export default function JobDetailsPage() {
  const { id } = useParams()
  const { job, loading, error } = useJob(id)
  const { user, savedJobs, toggleSaveJob } = useApp()
  const [activeTab, setActiveTab] = useState('Overview')
  const isSaved = savedJobs.includes(id)

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse max-w-5xl mx-auto">
        <div className="h-6 bg-slate-100 rounded w-48" />
        <div className="h-32 bg-slate-100 rounded-3xl" />
        <div className="h-64 bg-slate-100 rounded-3xl" />
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold text-slate-800">Job not found</h2>
        <p className="text-slate-400 text-sm mt-2">The job listing doesn't exist or has been removed.</p>
        <Link to="/dashboard/notifications" className="inline-block mt-5 px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl">
          Back to Notifications
        </Link>
      </div>
    )
  }

  const daysLeft = job.importantDates?.applicationEnd
    ? Math.ceil((new Date(job.importantDates.applicationEnd) - new Date()) / (1000 * 60 * 60 * 24))
    : null

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <div className="text-xs text-slate-400 font-semibold flex items-center gap-1">
        <Link to="/dashboard" className="hover:text-blue-600">Home</Link>
        <span className="text-[9px]">&#9656;</span>
        <Link to="/dashboard/notifications" className="hover:text-blue-600">Job Details</Link>
      </div>

      {/* Header Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-full">
                {job.sector}
              </span>
              {daysLeft !== null && daysLeft > 0 && (
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${daysLeft <= 7 ? 'bg-rose-50 text-rose-700 border-rose-100' : 'bg-amber-50 text-amber-700 border-amber-100'}`}>
                  {daysLeft} days left
                </span>
              )}
              {job.featured && (
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 font-bold text-xs px-2.5 py-1 rounded-full">
                  New
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 font-heading">
              {job.title}
            </h1>
            <p className="text-slate-500 text-sm mt-1 font-medium">{job.organization}</p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 flex-shrink-0">
            <a
              href={job.notificationPdf || '#'}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-bold text-xs rounded-xl transition-all"
            >
              <Download className="w-4 h-4" /> Download PDF
            </a>
            <a
              href={job.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-blue-500/20"
            >
              <ExternalLink className="w-4 h-4" /> Apply Now
            </a>
            <button
              onClick={() => toggleSaveJob(id)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 border font-bold text-xs rounded-xl transition-all ${
                isSaved
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              {isSaved ? 'Saved' : 'Save Job'}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-6 border-b border-slate-100 overflow-x-auto pb-1">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-bold whitespace-nowrap rounded-t-lg transition-all border-b-2 ${
                activeTab === tab
                  ? 'text-blue-600 border-blue-600'
                  : 'text-slate-400 border-transparent hover:text-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        {activeTab === 'Overview' && (
          <div className="space-y-6">
            {/* Eligibility Score Card */}
            {(() => {
              if (!user) return (
                <div className="bg-blue-50 border border-blue-150 rounded-2xl p-4 mb-6 flex justify-between items-center text-xs font-semibold text-blue-700">
                  <span>Sign in or create an account to view your Eligibility Match Score for this job.</span>
                  <Link to="/login" className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all text-[11px] font-bold">Login</Link>
                </div>
              )
              const qualifications = ['10th', '12th', 'Graduate', 'B.Tech', 'M.Tech', 'Post Graduate']
              const reasons = []
              let score = 100
              const userIndex = qualifications.indexOf(user.qualification)
              const jobIndex = qualifications.indexOf(job.qualification)
              if (userIndex === -1 || jobIndex === -1 || userIndex < jobIndex) {
                score -= 35
                reasons.push({
                  label: 'Education Qualification',
                  status: 'fail',
                  text: `Requires ${job.qualification} (You have ${user.qualification || 'Not Specified'})`
                })
              } else {
                reasons.push({
                  label: 'Education Qualification',
                  status: 'pass',
                  text: `Matched education requirements (${user.qualification})`
                })
              }
              const age = user.age || 24
              const minAge = job.ageLimit?.min || 18
              const maxAge = job.ageLimit?.max || 30
              if (age < minAge || age > maxAge) {
                score -= 35
                reasons.push({
                  label: 'Age Limit',
                  status: 'fail',
                  text: `Age must be ${minAge}-${maxAge} years (You are ${age} years)`
                })
              } else {
                reasons.push({
                  label: 'Age Limit',
                  status: 'pass',
                  text: `Age is within range ${minAge}-${maxAge} years (${age} years)`
                })
              }
              const jobState = job.state || 'All States'
              const userState = user.state || 'All States'
              if (jobState !== 'All States' && userState !== 'All States' && jobState !== userState) {
                score -= 30
                reasons.push({
                  label: 'State Residency',
                  status: 'fail',
                  text: `Requires residency in ${jobState} (You reside in ${userState})`
                })
              } else {
                reasons.push({
                  label: 'State Residency',
                  status: 'pass',
                  text: `State residency criteria met (${userState})`
                })
              }
              return (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 font-heading">Smart Eligibility Check</h3>
                      <p className="text-[11px] text-slate-400 font-medium">Instantly analyzed from your saved profile</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-base font-extrabold px-3 py-1 rounded-full text-xs ${
                        score >= 80 ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        score >= 50 ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        'bg-rose-50 text-rose-700 border border-rose-100'
                      }`}>
                        {score}% Match
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full mb-4 overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-550 ${
                        score >= 80 ? 'bg-emerald-500' :
                        score >= 50 ? 'bg-amber-500' :
                        'bg-rose-500'
                      }`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                  <div className="space-y-3">
                    {reasons.map((r, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs">
                        {r.status === 'pass' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                        )}
                        <div>
                          <span className="font-bold text-slate-700 block">{r.label}</span>
                          <span className="text-[10px] text-slate-450 font-medium leading-tight">{r.text}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}

            <p className="text-sm text-slate-600 leading-relaxed font-medium">{job.description}</p>

            {/* Key Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl text-center">
                <IndianRupee className="w-5 h-5 mx-auto text-blue-600 mb-2" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Salary</span>
                <span className="text-xs font-extrabold text-slate-800 mt-1 block">
                  {formatCurrency(job.salaryRange?.min)} - {formatCurrency(job.salaryRange?.max)}
                </span>
                <span className="text-[9px] text-slate-400 font-medium">{job.salaryRange?.payLevel}</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl text-center">
                <Users className="w-5 h-5 mx-auto text-blue-600 mb-2" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Vacancies</span>
                <span className="text-xs font-extrabold text-slate-800 mt-1 block">{job.vacancies?.toLocaleString()}</span>
                <span className="text-[9px] text-slate-400 font-medium">Total posts</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl text-center">
                <GraduationCap className="w-5 h-5 mx-auto text-blue-600 mb-2" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Qualification</span>
                <span className="text-xs font-extrabold text-slate-800 mt-1 block">{job.qualification}</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl text-center">
                <Clock className="w-5 h-5 mx-auto text-blue-600 mb-2" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Age Limit</span>
                <span className="text-xs font-extrabold text-slate-800 mt-1 block">
                  {job.ageLimit?.min} - {job.ageLimit?.max} yrs
                </span>
              </div>
            </div>

            {/* Education requirements */}
            {job.education?.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-3 font-heading">Education Requirements</h3>
                <ul className="space-y-2">
                  {job.education.map((edu, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      {edu}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Application Fee */}
            <div>
              <h3 className="text-sm font-bold text-slate-800 mb-3 font-heading">Application Fee</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { label: 'General', value: job.applicationFee?.general },
                  { label: 'SC/ST', value: job.applicationFee?.scSt },
                  { label: 'Women', value: job.applicationFee?.women },
                ].map(f => (
                  <div key={f.label} className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold text-slate-600">
                    {f.label}: <span className="font-extrabold text-slate-800">{f.value === 0 ? 'Free' : formatCurrency(f.value)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Eligibility */}
            {job.eligibility?.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-slate-800 mb-3 font-heading">Eligibility Criteria</h3>
                <ul className="space-y-2">
                  {job.eligibility.map((elig, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      {elig}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'Important Dates' && (
          <div className="space-y-4">
            {/* Visual Roadmap Stepper */}
            {job.importantDates && (() => {
              const now = new Date()
              const notificationDate = new Date(job.importantDates.notificationDate)
              const applicationStart = new Date(job.importantDates.applicationStart)
              const applicationEnd = new Date(job.importantDates.applicationEnd)
              const examDate = new Date(job.importantDates.examDate)

              const steps = [
                { label: 'Notification Released', date: notificationDate, status: 'completed' },
                { label: 'Application Started', date: applicationStart, status: 'upcoming' },
                { label: 'Application Deadline', date: applicationEnd, status: 'upcoming' },
                { label: 'Exam Date', date: examDate, status: 'upcoming' }
              ]

              if (now >= notificationDate) steps[0].status = 'completed'
              if (now >= applicationStart) steps[1].status = 'completed'
              if (now >= applicationEnd) steps[2].status = 'completed'
              if (now >= examDate) steps[3].status = 'completed'

              const activeIdx = steps.findIndex(s => s.status === 'upcoming')
              if (activeIdx !== -1) {
                steps[activeIdx].status = 'active'
              } else {
                steps[steps.length - 1].status = 'completed'
              }

              return (
                <div className="mb-6 bg-slate-50 border border-slate-100 rounded-2xl p-5">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Application Journey Roadmap</h4>
                  <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="absolute top-[14px] left-4 right-4 h-0.5 bg-slate-200 hidden md:block z-0" />
                    {steps.map((step, idx) => {
                      const isComp = step.status === 'completed'
                      const isAct = step.status === 'active'
                      return (
                        <div key={idx} className="flex md:flex-col items-center gap-3 relative z-10 md:text-center md:flex-1">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-extrabold text-xs transition-all ${
                            isComp ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20' :
                            isAct ? 'bg-amber-500 border-amber-500 text-white shadow-md shadow-amber-500/20' :
                            'bg-white border-slate-200 text-slate-400'
                          }`}>
                            {isComp ? '✓' : idx + 1}
                          </div>
                          <div className="flex flex-col md:items-center">
                            <span className={`text-xs font-bold ${
                              isAct ? 'text-amber-600 font-extrabold' : 
                              isComp ? 'text-slate-800' : 'text-slate-400'
                            }`}>
                              {step.label}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium md:mt-0.5">
                              {formatDate(step.date)}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })()}

            <h3 className="text-sm font-bold text-slate-800 font-heading">Important Dates</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {job.importantDates && Object.entries({
                'Notification Date': job.importantDates.notificationDate,
                'Application Start': job.importantDates.applicationStart,
                'Application End': job.importantDates.applicationEnd,
                'Exam Date': job.importantDates.examDate,
              }).map(([label, date]) => date && (
                <div key={label} className="flex items-center justify-between p-4 border border-slate-100 rounded-2xl bg-slate-50/40">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-bold text-slate-600">{label}</span>
                  </div>
                  <span className="text-xs font-extrabold text-slate-800">{formatDate(date)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'How to Apply' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 font-heading">How to Apply</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">{job.howToApply}</p>
            
            <div className="flex flex-col gap-3 pt-2">
              <h3 className="text-xs font-bold text-slate-800">Official Links</h3>
              <a
                href={job.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:underline"
              >
                <ExternalLink className="w-4 h-4" /> Official Website
              </a>
            </div>
          </div>
        )}

        {activeTab === 'Selection Process' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 font-heading">Selection Process</h3>
            <ol className="space-y-3">
              {job.selectionProcess?.map((step, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                  <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-extrabold flex-shrink-0">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  )
}
