import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function EligibilityFilterPage() {
  const [qualification, setQualification] = useState('B.Tech')
  const [age, setAge] = useState('22')
  const [state, setState] = useState('Andhra Pradesh')
  const [searched, setSearched] = useState(true)

  const qualifications = ['10th', '12th', 'Graduate', 'B.Tech', 'M.Tech', 'Post Graduate']
  const states = [
    'All States', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Delhi',
    'Gujarat', 'Karnataka', 'Maharashtra', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana'
  ]

  // Default eligible jobs shown in Screen 7
  const allMockJobs = [
    {
      id: 'JOB001',
      title: 'SSC CGL 2024',
      org: 'Staff Selection Commission',
      lastDate: '24 May 2024',
      reqQual: 'B.Tech',
      reqAgeMin: 18,
      reqAgeMax: 32,
      reqState: 'All States'
    },
    {
      id: 'JOB_RRB_JE',
      title: 'RRB JE 2024',
      org: 'Railway Recruitment Board',
      lastDate: '30 May 2024',
      reqQual: 'B.Tech',
      reqAgeMin: 18,
      reqAgeMax: 33,
      reqState: 'All States'
    },
    {
      id: 'JOB002',
      title: 'IBPS PO 2024',
      org: 'Institute of Banking Personnel Selection',
      lastDate: '20 May 2024',
      reqQual: 'B.Tech',
      reqAgeMin: 20,
      reqAgeMax: 30,
      reqState: 'All States'
    },
    {
      id: 'JOB_NIC_SCI',
      title: 'NIC Scientist B 2024',
      org: 'National Informatics Centre',
      lastDate: '28 May 2024',
      reqQual: 'B.Tech',
      reqAgeMin: 18,
      reqAgeMax: 35,
      reqState: 'All States'
    },
    {
      id: 'JOB_UPSC_ESE',
      title: 'UPSC ESE 2024',
      org: 'Union Public Service Commission',
      lastDate: '21 May 2024',
      reqQual: 'B.Tech',
      reqAgeMin: 21,
      reqAgeMax: 30,
      reqState: 'All States'
    },
    {
      id: 'JOB005',
      title: 'Indian Army Agniveer 2024',
      org: 'Indian Army',
      lastDate: '15 May 2024',
      reqQual: '10th',
      reqAgeMin: 17,
      reqAgeMax: 23,
      reqState: 'All States'
    }
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    setSearched(true)
  }

  // Basic mock filtering logic
  const results = searched ? allMockJobs.filter(job => {
    // If qualification is 10th or 12th, or matches B.Tech, let's filter:
    const qualMatches = qualification === '' || job.reqQual === qualification || job.reqQual === '10th' || job.reqQual === '12th'
    const ageNum = Number(age)
    const ageMatches = !age || (ageNum >= job.reqAgeMin && ageNum <= job.reqAgeMax)
    return qualMatches && ageMatches
  }) : []

  return (
    <div className="space-y-6">
      {/* Breadcrumb & Title */}
      <div>
        <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1">
          <span>Home</span> <span className="text-[9px]">&#9656;</span> <span className="text-blue-600">Eligibility Filter</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-800">
          Eligibility Filter
        </h1>
        <p className="text-slate-400 text-sm mt-1 font-semibold">
          Find jobs you are eligible for
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Filter Form Card */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <form onSubmit={handleSearch} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Qualification</label>
              <select
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 font-semibold text-slate-700"
              >
                <option value="">Select Qualification</option>
                {qualifications.map(q => <option key={q} value={q}>{q}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Age</label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">State</label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 font-semibold text-slate-700"
              >
                <option value="">Select State</option>
                {states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-blue-500/20"
            >
              Search Jobs
            </button>
          </form>
        </div>

        {/* Right Side: Eligible Jobs List */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <h2 className="text-lg font-bold font-heading text-slate-800 border-b border-slate-100 pb-4 mb-4">
            Eligible Jobs for You
          </h2>

          <div className="space-y-4">
            {results.map((job, idx) => (
              <div key={idx} className="flex justify-between items-center p-4 border border-slate-100 rounded-2xl hover:border-slate-200 transition-all">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-slate-800">{idx + 1}. {job.title}</span>
                  </div>
                  <p className="text-xs font-semibold text-slate-400 mt-1">{job.org}</p>
                  <p className="text-[11px] font-bold text-slate-500 mt-1">Last Date: {job.lastDate}</p>
                </div>
                <Link
                  to={`/dashboard/job/${job.id}`}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 rounded-xl transition-all"
                >
                  View
                </Link>
              </div>
            ))}

            {results.length === 0 && (
              <div className="py-12 text-center text-slate-400 font-medium">
                No matching jobs found for selected criteria.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
