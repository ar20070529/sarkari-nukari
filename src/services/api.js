const API_BASE = '/api'

async function request(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export const api = {
  getJobs: (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return request(`/jobs${qs ? '?' + qs : ''}`)
  },
  getFeaturedJobs: () => request('/jobs/featured'),
  getJob: (id) => request(`/jobs/${id}`),
  getResources: (params = {}) => {
    const qs = new URLSearchParams(params).toString()
    return request(`/resources${qs ? '?' + qs : ''}`)
  },
  getResource: (id) => request(`/resources/${id}`),
  subscribe: (data) => request('/notifications/subscribe', { method: 'POST', body: JSON.stringify(data) }),
}
