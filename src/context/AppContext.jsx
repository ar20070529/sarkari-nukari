import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('govtjobs_user')
    return saved ? JSON.parse(saved) : null
  })
  
  const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem('govtjobs_saved_jobs')
    return saved ? JSON.parse(saved) : []
  })

  const [jobs, setJobs] = useState([])
  const [loadingJobs, setLoadingJobs] = useState(true)

  const [syllabusProgress, setSyllabusProgress] = useState(() => {
    const saved = localStorage.getItem('govtjobs_syllabus_progress')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('govtjobs_saved_jobs', JSON.stringify(savedJobs))
  }, [savedJobs])

  useEffect(() => {
    localStorage.setItem('govtjobs_syllabus_progress', JSON.stringify(syllabusProgress))
  }, [syllabusProgress])

  useEffect(() => {
    if (user) {
      localStorage.setItem('govtjobs_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('govtjobs_user')
    }
  }, [user])

  // Fetch jobs from server
  useEffect(() => {
    const fetchAllJobs = async () => {
      try {
        const res = await fetch('/api/jobs?limit=100')
        if (res.ok) {
          const data = await res.json()
          setJobs(data.jobs)
        }
      } catch (err) {
        console.error('Failed to fetch jobs', err)
      } finally {
        setLoadingJobs(false)
      }
    }
    fetchAllJobs()
  }, [])

  const login = (emailOrMobile, password) => {
    // Mock login - always logs in as Ramesh Kumar
    const mockUser = {
      name: 'Ramesh Kumar',
      email: 'ramesh123@gmail.com',
      mobile: '9876543210',
      qualification: 'B.Tech',
      state: 'Andhra Pradesh',
      age: 24,
      memberSince: '18 May 2024'
    }
    setUser(mockUser)
    return true
  }

  const signup = (userData) => {
    const newUser = {
      name: userData.fullName || 'New User',
      email: userData.email || 'user@example.com',
      mobile: userData.mobileNumber || '9999999999',
      qualification: userData.qualification || 'Graduate',
      state: userData.state || 'All States',
      age: userData.age ? Number(userData.age) : 24,
      memberSince: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    }
    setUser(newUser)
    return true
  }

  const logout = () => {
    setUser(null)
  }

  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    )
  }

  const toggleSyllabusTopic = (topicName) => {
    setSyllabusProgress(prev =>
      prev.includes(topicName) ? prev.filter(t => t !== topicName) : [...prev, topicName]
    )
  }

  const updateUserProfile = (updatedData) => {
    setUser(prev => {
      if (!prev) return null
      return { ...prev, ...updatedData }
    })
    return true
  }

  // Dashboard Stats matching Screen 4
  const stats = {
    newJobsToday: 28,
    jobsClosingSoon: 14,
    upcomingExams: 9,
    resultsDeclared: 6
  }

  return (
    <AppContext.Provider value={{
      user,
      savedJobs,
      jobs,
      loadingJobs,
      stats,
      login,
      signup,
      logout,
      toggleSaveJob,
      syllabusProgress,
      toggleSyllabusTopic,
      updateUserProfile
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
