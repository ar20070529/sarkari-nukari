import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function ExamPreparationPage() {
  const [activeTab, setActiveTab] = useState('Syllabus')
  const { syllabusProgress = [], toggleSyllabusTopic } = useApp()

  const tabs = [
    { name: 'Syllabus', label: 'Syllabus' },
    { name: 'Books', label: 'Books' },
    { name: 'Previous Papers', label: 'Previous Papers' },
    { name: 'Mock Tests', label: 'Mock Tests' },
    { name: 'Current Affairs', label: 'Current Affairs' }
  ]

  const syllabusItems = [
    'General Intelligence & Reasoning',
    'General Awareness',
    'Quantitative Aptitude',
    'English Comprehension'
  ]

  const booksItems = [
    { title: 'R.S. Aggarwal (Reasoning)', desc: 'Modern Approach to Verbal & Non-Verbal Reasoning' },
    { title: 'Lucent GK', desc: 'General Knowledge for competitive exams' },
    { title: 'R.S. Aggarwal (Quantitative Aptitude)', desc: 'Quantitative Aptitude for Competitive Examinations' },
    { title: 'SP Bakshi (English)', desc: 'Objective General English for competitive preparation' }
  ]

  const previousPapersItems = [
    { year: '2023', exam: 'SSC CGL Tier-I Question Paper with Solutions' },
    { year: '2022', exam: 'SSC CGL Tier-I & II Solved Question Papers' },
    { year: '2021', exam: 'SSC CGL Shift-wise Previous Year Papers' }
  ]

  const mockTestsItems = [
    { test: 'SSC CGL Full-Length Mock Test 1', duration: '60 mins', questions: '100 Qs' },
    { test: 'Quantitative Aptitude Sectional Mock', duration: '20 mins', questions: '25 Qs' },
    { test: 'English Comprehension Practice Set', duration: '15 mins', questions: '25 Qs' }
  ]

  const currentAffairsItems = [
    { month: 'May 2024', highlight: 'National and International Summits & Awards' },
    { month: 'April 2024', highlight: 'Union Budget Key Takeaways & Economic Surveys' },
    { month: 'March 2024', highlight: 'Recent Science & Tech Innovations and Space Missions' }
  ]

  return (
    <div className="space-y-6">
      {/* Title & Path */}
      <div>
        <div className="text-xs text-slate-400 font-semibold mb-1 flex items-center gap-1">
          <span>Home</span> <span className="text-[9px]">&#9656;</span> <span className="text-blue-600">Exam Preparation</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold font-heading text-slate-800">
          SSC CGL Preparation
        </h1>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Navigation Menu Tabs - Vertical */}
          <div className="md:col-span-4 space-y-2 border-r border-slate-100 pr-0 md:pr-6">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`w-full text-left px-5 py-3.5 text-xs font-bold rounded-2xl transition-all border ${
                  activeTab === tab.name
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                    : 'bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Right Content Area based on Selected Tab */}
          <div className="md:col-span-8 flex flex-col justify-between min-h-[300px]">
            
            {/* Dynamic Content */}
            <div className="space-y-6">
              {activeTab === 'Syllabus' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Syllabus Columns */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 uppercase tracking-wider">
                      Syllabus & Progress
                    </h3>

                    <div className="mb-4 p-3 bg-blue-50/50 border border-blue-100 rounded-2xl">
                      <div className="flex justify-between items-center text-[10px] font-bold text-blue-800 mb-1.5">
                        <span>Syllabus Covered</span>
                        <span>{Math.round((syllabusItems.filter(t => syllabusProgress.includes(t)).length / syllabusItems.length) * 100)}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 transition-all duration-350"
                          style={{ width: `${(syllabusItems.filter(t => syllabusProgress.includes(t)).length / syllabusItems.length) * 100}%` }}
                        />
                      </div>
                    </div>

                    <ol className="space-y-2">
                      {syllabusItems.map((item, idx) => {
                        const isCompleted = syllabusProgress.includes(item)
                        return (
                          <li 
                            key={idx} 
                            onClick={() => toggleSyllabusTopic(item)}
                            className="flex items-center space-x-3 text-xs font-semibold cursor-pointer p-2.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-105 rounded-xl transition-all"
                          >
                            <input
                              type="checkbox"
                              checked={isCompleted}
                              onChange={() => {}} // handled by click
                              className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                            />
                            <span className={isCompleted ? 'line-through text-slate-400 font-medium' : 'text-slate-700 font-bold'}>
                              {item}
                            </span>
                          </li>
                        )
                      })}
                    </ol>
                  </div>

                  {/* Recommended Books */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 uppercase tracking-wider">
                      Recommended Books
                    </h3>
                    <ul className="space-y-3">
                      {booksItems.map((book, idx) => (
                        <li key={idx} className="text-xs text-slate-600 flex items-start space-x-2">
                          <span className="text-blue-500 mt-0.5">&bull;</span>
                          <div>
                            <span className="font-bold text-slate-700 block">{book.title}</span>
                            <span className="text-[10px] text-slate-400 font-medium">{book.desc}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'Books' && (
                <div>
                  <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 uppercase tracking-wider">
                    Recommended Study Resources
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {booksItems.map((book, idx) => (
                      <div key={idx} className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-all">
                        <span className="font-bold text-slate-800 text-xs">{book.title}</span>
                        <p className="text-[11px] text-slate-400 mt-1 font-medium">{book.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Previous Papers' && (
                <div>
                  <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 uppercase tracking-wider">
                    Past Question Papers
                  </h3>
                  <div className="space-y-3">
                    {previousPapersItems.map((paper, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3.5 border border-slate-100 rounded-xl bg-slate-50/30">
                        <div>
                          <span className="bg-blue-100 text-blue-800 font-extrabold text-[10px] px-2 py-0.5 rounded mr-2">
                            {paper.year}
                          </span>
                          <span className="text-xs font-bold text-slate-700">{paper.exam}</span>
                        </div>
                        <button className="text-xs font-extrabold text-blue-600 hover:underline">
                          Download PDF
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Mock Tests' && (
                <div>
                  <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 uppercase tracking-wider">
                    Online Mock Exam Sessions
                  </h3>
                  <div className="space-y-3">
                    {mockTestsItems.map((mock, idx) => (
                      <div key={idx} className="flex justify-between items-center p-4 border border-slate-100 rounded-2xl hover:border-slate-200 transition-all">
                        <div>
                          <span className="text-xs font-bold text-slate-800 block">{mock.test}</span>
                          <span className="text-[10px] text-slate-400 font-semibold mt-1 inline-block">
                            {mock.duration} &bull; {mock.questions}
                          </span>
                        </div>
                        <button className="px-4 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-xl hover:bg-blue-100 transition-all">
                          Start Test
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Current Affairs' && (
                <div>
                  <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3 mb-4 uppercase tracking-wider">
                    Current Affairs Bulletins
                  </h3>
                  <div className="space-y-3">
                    {currentAffairsItems.map((item, idx) => (
                      <div key={idx} className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50">
                        <span className="font-extrabold text-xs text-blue-600 block">{item.month}</span>
                        <p className="text-xs font-semibold text-slate-600 mt-1">{item.highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Button Action Panel */}
            <div className="flex justify-end pt-6 border-t border-slate-100 mt-6">
              <button className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-emerald-500/10">
                View Previous Papers
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
