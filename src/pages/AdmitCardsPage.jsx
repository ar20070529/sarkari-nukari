import { useState, useEffect } from 'react'
import { Search, Download, Calendar, MapPin, Clock, FileText, Printer, ShieldAlert } from 'lucide-react'

export default function AdmitCardsPage() {
  const [admitCards, setAdmitCards] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedCard, setSelectedCard] = useState(null)
  const [downloadingId, setDownloadingId] = useState(null)

  useEffect(() => {
    fetchAdmitCards()
  }, [])

  const fetchAdmitCards = async () => {
    try {
      const res = await fetch('/api/admit-cards')
      if (res.ok) {
        const data = await res.json()
        setAdmitCards(data.admitCards)
        // Set first card as selected by default on desktop
        if (data.admitCards.length > 0) {
          const available = data.admitCards.find(ac => ac.status === 'Available')
          setSelectedCard(available || data.admitCards[0])
        }
      }
    } catch (err) {
      console.error('Error fetching admit cards:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = (card) => {
    if (card.status !== 'Available') return
    setDownloadingId(card.id)
    
    // Simulate generation and download
    setTimeout(() => {
      setDownloadingId(null)
      
      // Generate a mock admit card text file download
      const content = `
============================================================
           GOVERNMENT OF INDIA - EXAM ADMIT CARD
============================================================
EXAM: ${card.examName.toUpperCase()}
ORGANIZATION: ${card.organization.toUpperCase()}
------------------------------------------------------------
CANDIDATE DETAILS:
Roll Number: ${card.rollNumber}
Registration Number: ${card.registrationNumber}
------------------------------------------------------------
EXAM DETAILS:
Date: ${card.examDate}
Time: ${card.examTime}
Reporting Time: ${card.reportingTime}
Venue: ${card.examCenter}
------------------------------------------------------------
IMPORTANT INSTRUCTIONS FOR CANDIDATE:
${card.instructions.map((inst, index) => `${index + 1}. ${inst}`).join('\n')}
============================================================
      This is a system-generated document. No signature required.
============================================================
`;
      const blob = new Blob([content], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${card.title.replace(/\s+/g, '_')}_${card.rollNumber}.txt`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }, 1200)
  }

  const handlePrint = () => {
    window.print()
  }

  const filteredCards = admitCards.filter(card => {
    const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         card.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         card.examName.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (activeFilter === 'All') return matchesSearch
    return matchesSearch && card.status === activeFilter
  })

  return (
    <div className="space-y-6 print:p-0 print:bg-white">
      {/* Title & Breadcrumb */}
      <div className="print:hidden">
        <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1">
          <span>Home</span> <span className="text-[9px]">&#9656;</span> <span className="text-blue-600">Admit Cards</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-800">
          Admit Cards
        </h1>
        <p className="text-slate-400 text-sm mt-1 font-semibold">
          Download admit cards, check venue, instructions and timings for upcoming exams.
        </p>
      </div>

      {/* Main Grid split on desktop: list on left, card viewer on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column: Filters & List of Admit Cards */}
        <div className="lg:col-span-5 space-y-4 print:hidden">
          
          {/* Search and Filters */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search admit cards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 font-semibold text-slate-700"
              />
            </div>
            
            <div className="flex gap-2 border-b border-slate-100 pb-2">
              {['All', 'Available', 'Coming Soon'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                    activeFilter === filter
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Cards List */}
          <div className="space-y-3 overflow-y-auto max-h-[60vh] pr-1">
            {loading ? (
              <div className="py-12 text-center text-slate-400 font-medium bg-white rounded-3xl border border-slate-100 shadow-sm">
                Loading admit cards...
              </div>
            ) : filteredCards.length === 0 ? (
              <div className="py-12 text-center text-slate-400 font-medium bg-white rounded-3xl border border-slate-100 shadow-sm">
                No admit cards found.
              </div>
            ) : (
              filteredCards.map((card) => {
                const isSelected = selectedCard?.id === card.id
                return (
                  <div
                    key={card.id}
                    onClick={() => setSelectedCard(card)}
                    className={`p-4 border rounded-2xl bg-white shadow-sm cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md ${
                      isSelected
                        ? 'border-blue-500 ring-2 ring-blue-500/10'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                          card.status === 'Available'
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            : 'bg-amber-50 text-amber-600 border border-amber-100'
                        }`}>
                          {card.status}
                        </span>
                        <h3 className="font-bold text-slate-800 text-sm mt-2">{card.title}</h3>
                        <p className="text-slate-400 text-xs mt-1 font-semibold">{card.organization}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs border-t border-slate-50 pt-2 text-slate-500">
                      <span className="flex items-center gap-1 font-semibold">
                        <Calendar className="w-3.5 h-3.5 text-blue-500" />
                        Exam: {card.examDate}
                      </span>
                      {card.status === 'Available' && (
                        <span className="text-blue-600 font-bold hover:underline">View Card &rarr;</span>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* Right column: Selected Admit Card Detail Viewer */}
        <div className="lg:col-span-7">
          {selectedCard ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 print:border-none print:shadow-none print:p-0">
              
              {/* Card Header Info */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5 print:hidden">
                <div>
                  <h2 className="text-lg font-bold text-slate-800 font-heading">{selectedCard.title}</h2>
                  <p className="text-xs text-slate-400 font-semibold">{selectedCard.organization}</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  {selectedCard.status === 'Available' && (
                    <>
                      <button
                        onClick={() => handleDownload(selectedCard)}
                        disabled={downloadingId !== null}
                        className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-blue-500/25 disabled:bg-blue-400"
                      >
                        <Download className="w-4 h-4" />
                        {downloadingId === selectedCard.id ? 'Downloading...' : 'Download Card'}
                      </button>
                      <button
                        onClick={handlePrint}
                        className="p-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl transition-all"
                        title="Print Admit Card"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Printable Hall Ticket Preview */}
              {selectedCard.status === 'Available' ? (
                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 bg-slate-50/50 space-y-6 relative overflow-hidden print:border-solid print:border-2 print:border-slate-800 print:bg-white print:p-8 print:rounded-none">
                  
                  {/* Watermark Govt Seal Symbol mockup */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none print:opacity-[0.05]">
                    <div className="w-80 h-80 rounded-full border-8 border-blue-900 flex items-center justify-center font-extrabold text-blue-900 text-7xl font-serif">
                      GOVT
                    </div>
                  </div>

                  {/* Top Bar Label */}
                  <div className="text-center space-y-1 border-b-2 border-slate-200 pb-4 print:border-slate-800">
                    <span className="text-[10px] font-extrabold tracking-widest text-blue-600 uppercase print:text-black">Official e-Admit Card</span>
                    <h3 className="text-base font-extrabold text-slate-800 font-heading uppercase print:text-black">{selectedCard.examName}</h3>
                    <p className="text-xs text-slate-500 font-bold print:text-slate-700">{selectedCard.organization}</p>
                  </div>

                  {/* Details Block */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700 print:text-black">
                    <div className="space-y-3.5">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block print:text-slate-600">Candidate Name</span>
                        <span className="text-sm font-extrabold text-slate-800 print:text-black">RAMESH KUMAR</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block print:text-slate-600">Roll Number</span>
                        <span className="text-sm font-mono font-extrabold text-slate-800 print:text-black">{selectedCard.rollNumber}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block print:text-slate-600">Registration Number</span>
                        <span className="text-xs font-mono font-bold text-slate-700 print:text-black">{selectedCard.registrationNumber}</span>
                      </div>
                    </div>

                    <div className="space-y-3.5 border-t border-slate-200 pt-4 md:border-t-0 md:pt-0 md:border-l md:border-slate-200 md:pl-6 print:border-slate-800">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block print:text-slate-600">Exam Date & Time</span>
                        <div className="flex items-start gap-1.5 mt-1">
                          <Calendar className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0 print:text-black" />
                          <div>
                            <span className="font-bold text-slate-800 block print:text-black">{selectedCard.examDate}</span>
                            <span className="font-semibold text-slate-500 print:text-slate-700">{selectedCard.examTime}</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block print:text-slate-600">Reporting & Gate Close Time</span>
                        <div className="flex items-start gap-1.5 mt-1">
                          <Clock className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0 print:text-black" />
                          <div>
                            <span className="font-bold text-slate-800 block print:text-black">Reporting: {selectedCard.reportingTime}</span>
                            <span className="text-[11px] font-bold text-rose-600 print:text-rose-900 block mt-0.5">Gate Closes: 45 Mins before Exam Start</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Venue Block */}
                  <div className="border-t border-slate-200 pt-4 text-xs text-slate-700 print:border-slate-800 print:text-black">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block print:text-slate-600">Examination Center Venue</span>
                    <div className="flex items-start gap-2 mt-1.5">
                      <MapPin className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0 print:text-black" />
                      <span className="font-bold text-slate-800 print:text-black leading-relaxed">{selectedCard.examCenter}</span>
                    </div>
                  </div>

                  {/* Instructions List */}
                  <div className="border-t border-slate-200 pt-4 text-xs space-y-2 print:border-slate-800 print:text-black">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block print:text-slate-600">Candidate Instructions</span>
                    <ol className="space-y-1.5 list-decimal pl-4 font-semibold text-slate-600 leading-normal print:text-slate-800">
                      {selectedCard.instructions.map((inst, index) => (
                        <li key={index}>{inst}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              ) : (
                /* Coming Soon Layout */
                <div className="border border-amber-200 bg-amber-50/30 rounded-2xl p-8 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div className="max-w-sm mx-auto space-y-2">
                    <h3 className="font-bold text-slate-800 text-sm">Admit Card Not Released Yet</h3>
                    <p className="text-slate-400 text-xs font-semibold leading-relaxed">
                      The admit card for {selectedCard.examName} is scheduled to release on <span className="text-slate-700 font-bold">{selectedCard.releaseDate}</span>.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-400 font-medium shadow-sm">
              Please select an admit card from the list to view.
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
