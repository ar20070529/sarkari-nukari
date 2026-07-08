import { useState } from 'react'

export default function ExamCalendarPage() {
  const [currentMonth, setCurrentMonth] = useState('May 2024')

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  // Calendar cells for May 2024 (starts on Wednesday)
  // We fill previous month's trailing days (Apr 28-30) and next month's leading days
  const calendarCells = [
    { day: 28, isCurrentMonth: false },
    { day: 29, isCurrentMonth: false },
    { day: 30, isCurrentMonth: false },
    { day: 1, isCurrentMonth: true },
    { day: 2, isCurrentMonth: true },
    { day: 3, isCurrentMonth: true },
    { day: 4, isCurrentMonth: true },
    { day: 5, isCurrentMonth: true },
    { day: 6, isCurrentMonth: true },
    {
      day: 7,
      isCurrentMonth: true,
      events: [{ title: 'RRB Technician Last Date', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' }]
    },
    { day: 8, isCurrentMonth: true },
    { day: 9, isCurrentMonth: true },
    { day: 10, isCurrentMonth: true },
    { day: 11, isCurrentMonth: true },
    { day: 12, isCurrentMonth: true },
    {
      day: 13,
      isCurrentMonth: true,
      events: [{ title: 'IBPS PO Notification', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' }]
    },
    { day: 14, isCurrentMonth: true },
    { day: 15, isCurrentMonth: true },
    { day: 16, isCurrentMonth: true },
    { day: 17, isCurrentMonth: true },
    { day: 18, isCurrentMonth: true },
    {
      day: 19,
      isCurrentMonth: true,
      events: [{ title: 'UPSC CSE Exam', color: 'bg-rose-50 text-rose-700 border-rose-200' }]
    },
    { day: 20, isCurrentMonth: true },
    { day: 21, isCurrentMonth: true },
    { day: 22, isCurrentMonth: true },
    { day: 23, isCurrentMonth: true },
    {
      day: 24,
      isCurrentMonth: true,
      events: [{ title: 'APPSC Group 2 Last Date', color: 'bg-blue-50 text-blue-700 border-blue-200' }]
    },
    { day: 25, isCurrentMonth: true },
    { day: 26, isCurrentMonth: true },
    { day: 27, isCurrentMonth: true },
    { day: 28, isCurrentMonth: true },
    { day: 29, isCurrentMonth: true },
    {
      day: 30,
      isCurrentMonth: true,
      events: [{ title: 'TSPSC Group 1 Exam', color: 'bg-amber-50 text-amber-700 border-amber-200' }]
    },
    { day: 31, isCurrentMonth: true },
    { day: 1, isCurrentMonth: false },
  ]

  return (
    <div className="space-y-6">
      {/* Title & Path */}
      <div>
        <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1">
          <span>Home</span> <span className="text-[9px]">&#9656;</span> <span className="text-blue-600">Exam Calendar</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-800">
          Exam Calendar
        </h1>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        {/* Calendar Header Control */}
        <div className="flex justify-between items-center mb-6">
          <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600">
            &larr;
          </button>
          <h2 className="text-base font-extrabold text-slate-850 font-heading">
            {currentMonth}
          </h2>
          <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600">
            &rarr;
          </button>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-2 border-b border-slate-100 pb-3 mb-2 text-center text-xs font-bold text-slate-400">
          {daysOfWeek.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        {/* Calendar Month Days Grid */}
        <div className="grid grid-cols-7 gap-2 min-h-[400px]">
          {calendarCells.map((cell, idx) => (
            <div
              key={idx}
              className={`border border-slate-100 rounded-2xl p-2 flex flex-col justify-between min-h-[70px] sm:min-h-[85px] transition-all hover:bg-slate-50/50 ${
                cell.isCurrentMonth ? 'bg-white' : 'bg-slate-50/30 opacity-40'
              }`}
            >
              <span className={`text-xs font-bold ${cell.isCurrentMonth ? 'text-slate-800' : 'text-slate-400'}`}>
                {cell.day}
              </span>
              
              {/* Event Tags inside cells */}
              {cell.events && cell.events.map((event, eIdx) => (
                <div
                  key={eIdx}
                  className={`mt-1 p-1 text-[8px] sm:text-[9px] font-extrabold rounded-lg border text-center leading-none ${event.color}`}
                >
                  {event.title}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
