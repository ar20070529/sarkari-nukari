import { useState, useEffect, useCallback } from 'react'
import { api } from '../services/api'

export function useJobs(filters = {}) {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })

  const fetchJobs = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await api.getJobs(filters)
      setJobs(data.jobs)
      setPagination(data.pagination)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(filters)])

  useEffect(() => { fetchJobs() }, [fetchJobs])

  return { jobs, loading, error, pagination, refetch: fetchJobs }
}

export function useFeaturedJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getFeaturedJobs().then(data => setJobs(data.jobs)).finally(() => setLoading(false))
  }, [])

  return { jobs, loading }
}

export function useJob(id) {
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    api.getJob(id)
      .then(setJob)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  return { job, loading, error }
}
