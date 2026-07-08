import { useState, useEffect } from 'react'
import { Search, Trophy, Download, ClipboardList, CheckCircle2, XCircle, HelpCircle, ArrowRight } from 'lucide-react'

export default function ResultsPage() {
  const [resultsList, setResultsList] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedResult, setSelectedResult] = useState(null)
  
  // Checking states
  const [rollNumber, setRollNumber] = useState('')
  const [checkingStatus, setCheckingStatus] = useState(false)
  const [checkerResponse, setCheckerResponse] = useState(null)

  useEffect(() => {
    fetchResults()
  }, [])

  const fetchResults = async () => {
    try {
      const res = await fetch('/api/results')
      if (res.ok) {
        const data = await res.json()
        setResultsList(data.results)
        if (data.results.length > 0) {
          setSelectedResult(data.results[0])
        }
      }
    } catch (err) {
      console.error('Error fetching results:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCheckStatus = async (e) => {
    e.preventDefault()
    if (!rollNumber.trim()) return

    setCheckingStatus(true)
    setCheckerResponse(null)

    try {
      const res = await fetch('/api/results/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resultId: selectedResult.id,
          rollNumber: rollNumber
        })
      })

      if (res.ok) {
        const data = await res.json()
        // Simulate a slight API delay for smooth UX loaders
        setTimeout(() => {
          setCheckerResponse(data)
          setCheckingStatus(false)
        }, 800)
      } else {
        const errorData = await res.json()
        setCheckerResponse({ status: 'Error', message: errorData.error || 'Server error' })
        setCheckingStatus(false)
      }
    } catch (err) {
      console.error('Error checking selection status:', err)
      setCheckerResponse({ status: 'Error', message: 'Failed to communicate with selection portal.' })
      setCheckingStatus(false)
    }
  }

  const filteredResults = resultsList.filter(res => {
    return res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
           res.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
           res.examName.toLowerCase().includes(searchQuery.toLowerCase())
  })

  // Set the selected result and clear checking status/outputs
  const handleSelectResult = (result) => {
    setSelectedResult(result)
    setRollNumber('')
    setCheckerResponse(null)
  }

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div>
        <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1">
          <span>Home</span> <span className="text-[9px]">&#9656;</span> <span className="text-blue-600">Exam Results</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-800">
          Exam Results
        </h1>
        <p className="text-slate-400 text-sm mt-1 font-semibold">
          Check selection lists, cut-off marks, and verify your qualification status.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Search & Results Listing */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search exams/results..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 font-semibold text-slate-700"
              />
            </div>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[60vh] pr-1">
            {loading ? (
              <div className="py-12 text-center text-slate-400 font-medium bg-white rounded-3xl border border-slate-100 shadow-sm">
                Loading exam results...
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="py-12 text-center text-slate-400 font-medium bg-white rounded-3xl border border-slate-100 shadow-sm">
                No results found matching your query.
              </div>
            ) : (
              filteredResults.map((res) => {
                const isSelected = selectedResult?.id === res.id
                return (
                  <div
                    key={res.id}
                    onClick={() => handleSelectResult(res)}
                    className={`p-4 border rounded-2xl bg-white shadow-sm cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md ${
                      isSelected
                        ? 'border-blue-500 ring-2 ring-blue-500/10'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                          res.status === 'Declared'
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            : 'bg-amber-50 text-amber-600 border border-amber-100'
                        }`}>
                          {res.status}
                        </span>
                        <h3 className="font-bold text-slate-800 text-sm mt-2">{res.title}</h3>
                        <p className="text-slate-400 text-xs mt-1 font-semibold">{res.organization}</p>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex items-center justify-between text-xs border-t border-slate-50 pt-2 text-slate-500">
                      <span className="font-semibold">Declared: {res.declarationDate}</span>
                      {res.status === 'Declared' && (
                        <span className="text-blue-600 font-bold hover:underline">Check Selection &rarr;</span>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Right Side: Selected Result View / Check Qualification Tool */}
        <div className="lg:col-span-7">
          {selectedResult ? (
            <div className="space-y-6">
              
              {/* Detailed View Card */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-800 font-heading">{selectedResult.title}</h2>
                  <p className="text-xs text-slate-400 font-semibold mt-0.5">{selectedResult.organization}</p>
                  <p className="text-xs font-semibold text-slate-500 mt-2 bg-slate-50 border border-slate-100 px-3 py-1 rounded-lg inline-block">
                    Official Exam: {selectedResult.examName}
                  </p>
                </div>

                {selectedResult.status === 'Declared' ? (
                  <>
                    {/* Interactive Selection Checker Widget */}
                    <div className="border border-blue-100 bg-blue-50/20 rounded-2xl p-6 space-y-4">
                      <h3 className="text-xs font-extrabold text-blue-900 uppercase tracking-widest flex items-center gap-1.5">
                        <Trophy className="w-4 h-4 text-amber-500" />
                        Check Selection Status
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                        Enter your roll number or full name below to check if you have qualified in the recruitment list.
                      </p>
                      
                      <form onSubmit={handleCheckStatus} className="flex flex-col sm:flex-row gap-3">
                        <input
                          type="text"
                          required
                          value={rollNumber}
                          onChange={(e) => setRollNumber(e.target.value)}
                          placeholder="e.g. 2201011500 or Ramesh Kumar"
                          className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono font-semibold"
                        />
                        <button
                          type="submit"
                          disabled={checkingStatus}
                          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 disabled:bg-blue-400"
                        >
                          {checkingStatus ? 'Searching Database...' : 'Check Status'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </form>

                      {/* Display search checker feedback */}
                      {checkerResponse && (
                        <div className={`mt-4 p-4 rounded-xl border flex items-start gap-3 transition-all ${
                          checkerResponse.status === 'Qualified'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : checkerResponse.status === 'Not Selected'
                            ? 'bg-slate-50 border-slate-200 text-slate-700'
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                        }`}>
                          {checkerResponse.status === 'Qualified' ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                          ) : checkerResponse.status === 'Not Selected' ? (
                            <XCircle className="w-5 h-5 text-slate-500 mt-0.5 flex-shrink-0" />
                          ) : (
                            <HelpCircle className="w-5 h-5 text-rose-500 mt-0.5 flex-shrink-0" />
                          )}
                          <div>
                            <span className="font-extrabold text-xs block tracking-wider uppercase">
                              {checkerResponse.status === 'Qualified' ? 'Status: QUALIFIED 🎉' : `Status: ${checkerResponse.status}`}
                            </span>
                            <p className="text-xs font-bold mt-1.5">{checkerResponse.message}</p>
                            
                            {checkerResponse.status === 'Qualified' && (
                              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] border-t border-emerald-100 pt-2.5 max-w-sm">
                                <div>
                                  <span className="text-emerald-600 font-bold block">Candidate Name</span>
                                  <span className="font-extrabold">{checkerResponse.candidateName}</span>
                                </div>
                                <div>
                                  <span className="text-emerald-600 font-bold block">Overall Rank</span>
                                  <span className="font-extrabold">AIR #{checkerResponse.rank}</span>
                                </div>
                                <div className="col-span-2 mt-1">
                                  <span className="text-emerald-600 font-bold block">Allocation Post Details</span>
                                  <span className="font-extrabold">{checkerResponse.selectionStatus}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Cut-off breakdown card */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                        <ClipboardList className="w-4 h-4 text-slate-400" />
                        Cut-Off Marks Details
                      </h3>
                      
                      <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                        <table className="w-full text-xs text-left text-slate-700 bg-white">
                          <thead className="text-[10px] uppercase bg-slate-50 text-slate-400 font-bold tracking-wider border-b border-slate-100">
                            <tr>
                              <th className="px-5 py-3">Category</th>
                              <th className="px-5 py-3 text-right">Cut-off Marks / Percentile</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50 font-bold">
                            {Object.entries(selectedResult.cutOff).map(([cat, score]) => (
                              <tr key={cat} className="hover:bg-slate-50/40">
                                <td className="px-5 py-3 text-slate-600">{cat}</td>
                                <td className="px-5 py-3 text-right text-slate-800 font-mono">{score}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Additional meta counts */}
                    <div className="flex justify-between items-center bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs font-semibold text-slate-500">
                      <span>Total Selected Candidates: <span className="text-slate-800 font-extrabold">{selectedResult.totalSelected.toLocaleString()}</span></span>
                      {selectedResult.pdfUrl && (
                        <button className="flex items-center gap-1.5 text-blue-600 font-bold hover:underline">
                          <Download className="w-3.5 h-3.5" />
                          Official Result PDF
                        </button>
                      )}
                    </div>
                  </>
                ) : (
                  /* Awaited Status screen */
                  <div className="border border-amber-250 bg-amber-50/20 rounded-2xl p-8 text-center space-y-4">
                    <div className="mx-auto w-12 h-12 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center">
                      <ClipboardList className="w-6 h-6" />
                    </div>
                    <div className="max-w-sm mx-auto space-y-2">
                      <h3 className="font-bold text-slate-800 text-sm">Result Awaited</h3>
                      <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                        The examination process is ongoing. The Union Board/Commission is currently reviewing final score listings. Results will be uploaded here upon official release.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-400 font-medium shadow-sm">
              Please select a result from the list to check details.
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
