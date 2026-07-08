import { useState, useEffect, useCallback } from 'react'
import { api } from '../services/api'

export function useResources(filters = {}) {
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchResources = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await api.getResources(filters)
      setResources(data.resources)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(filters)])

  useEffect(() => { fetchResources() }, [fetchResources])

  return { resources, loading, error, refetch: fetchResources }
}
