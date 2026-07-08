import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function DailyNotificationsPage() {
  const [activeTab, setActiveTab] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const tabs = ['All', 'Central Govt', 'State Govt', 'Banking', 'Railway', 'Teaching']

  // Exact jobs from Screen 5 screenshot
  const mockNotifications = [
    {
      id: 'JOB001',
      name: 'SSC CGL 2024',
      org: 'Staff Selection Commission',
      qual: 'Degree',
      lastDate: '24 May 2024',
      status: 'New',
      category: 'Central Govt'
    },
    {
      id: 'JOB003_TECH',
      name: 'RRB Technician 2024',
      org: 'Railway Recruitment Board',
      qual: '10th + ITI',
      lastDate: '30 May 2024',
      status: 'New',
      category: 'Railway'
    },
    {
      id: 'JOB002',
      name: 'IBPS PO/MT 2024',
      org: 'Institute of Banking Personnel Selection',
      qual: 'Degree',
      lastDate: '20 May 2024',
      status: 'New',
      category: 'Banking'
    },
    {
      id: 'JOB004',
      name: 'UPSC CSE 2024',
      org: 'Union Public Service Commission',
      qual: 'Degree',
      lastDate: '21 May 2024',
      status: 'New',
      category: 'Central Govt'
    },
    {
      id: 'JOB_APPSC',
      name: 'APPSC Group 2',
      org: 'Andhra Pradesh PSC',
      qual: 'Degree',
      lastDate: '15 May 2024',
      status: 'New',
      category: 'State Govt'
    },
    {
      id: 'JOB_TSPSC',
      name: 'TSPSC Group 1',
      org: 'Telangana State PSC',
      qual: 'Degree',
      lastDate: '18 May 2024',
      status: 'New',
      category: 'State Govt'
    },
    {
      id: 'JOB005',
      name: 'Indian Army Agniveer',
      org: 'Indian Army',
      qual: '10th/12th',
      lastDate: '15 May 2024',
      status: 'New',
      category: 'Central Govt'
    },
    {
      id: 'JOB_TEACHER',
      name: 'RPSC Teacher Grade I',
      org: 'Rajasthan PSC',
      qual: 'Post Graduate + B.Ed',
      lastDate: '10 June 2024',
      status: 'New',
      category: 'Teaching'
    }
  ]

  // Filter logic
  const filteredJobs = mockNotifications.filter(job => {
    const matchesTab = activeTab === 'All' || job.category === activeTab
    const matchesSearch = 
      job.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.org.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.qual.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Title & Breadcrumbs */}
      <div>
        <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1">
          <span>Home</span> <span className="text-[9px]">&#9656;</span> <span className="text-blue-600">Daily Notifications</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-800">
          Daily Job Notifications
        </h1>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
        {/* Navigation Tabs and Search */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-slate-100 pb-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setCurrentPage(1); }}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="w-full lg:w-72">
            <input
              type="text"
              placeholder="Search jobs..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              className="w-full px-4 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Jobs Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 bg-slate-50/50">
                <th className="py-3 px-4">Job Name</th>
                <th className="py-3 px-4">Organization</th>
                <th className="py-3 px-4">Qualification</th>
                <th className="py-3 px-4">Last Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 text-xs">
              {filteredJobs.map((job, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-4 px-4 font-bold text-slate-800">
                    <Link to={`/dashboard/job/${job.id}`} className="hover:text-blue-600">
                      {job.name}
                    </Link>
                  </td>
                  <td className="py-4 px-4 font-semibold text-slate-500">{job.org}</td>
                  <td className="py-4 px-4 font-semibold text-slate-500">{job.qual}</td>
                  <td className="py-4 px-4 font-bold text-slate-600">{job.lastDate}</td>
                  <td className="py-4 px-4">
                    <span className="bg-rose-50 text-rose-600 border border-rose-100 font-bold px-2 py-0.5 rounded-md text-[10px] uppercase">
                      {job.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <Link 
                      to={`/dashboard/job/${job.id}`} 
                      className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition-all"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredJobs.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-400 font-medium">
                    No active job notifications match your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Strip */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-100">
          <span className="text-xs text-slate-400 font-medium">
            Showing 1 to {filteredJobs.length} of {filteredJobs.length} entries
          </span>
          <div className="flex items-center space-x-1">
            <button className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-400 hover:bg-slate-50" disabled>
              &larr;
            </button>
            <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold shadow-md shadow-blue-500/10">
              1
            </button>
            <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-50">
              2
            </button>
            <button className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-50">
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
