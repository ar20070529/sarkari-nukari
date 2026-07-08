import { Router } from 'express'
import { jobs } from '../data/jobs.js'

const router = Router()

router.get('/featured', (req, res) => {
  const featured = jobs.filter(j => j.featured && j.status === 'active').slice(0, 6)
  res.json({ jobs: featured })
})

router.get('/', (req, res) => {
  let result = [...jobs]
  const { qualification, sector, state, search, page = 1, limit = 12 } = req.query

  if (qualification) result = result.filter(j => j.qualification === qualification)
  if (sector) result = result.filter(j => j.sector === sector)
  if (state && state !== 'All States') result = result.filter(j => j.state === state)
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(j =>
      j.title.toLowerCase().includes(q) ||
      j.organization.toLowerCase().includes(q) ||
      j.description.toLowerCase().includes(q)
    )
  }

  const total = result.length
  const start = (Number(page) - 1) * Number(limit)
  const paged = result.slice(start, start + Number(limit))

  res.json({
    jobs: paged,
    pagination: {
      page: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      total,
    },
  })
})

router.get('/:id', (req, res) => {
  const job = jobs.find(j => j.id === req.params.id)
  if (!job) return res.status(404).json({ error: 'Job not found' })
  res.json(job)
})

export default router
