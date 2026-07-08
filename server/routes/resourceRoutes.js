import { Router } from 'express'
import { resources } from '../data/resources.js'

const router = Router()

router.get('/', (req, res) => {
  let result = [...resources]
  const { type, category, search } = req.query

  if (type) result = result.filter(r => r.type === type)
  if (category) result = result.filter(r => r.category === category)
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(r =>
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q)
    )
  }

  res.json({ resources: result })
})

router.get('/download/:id', (req, res) => {
  const resource = resources.find(r => r.id === req.params.id)
  if (!resource) return res.status(404).json({ error: 'Resource not found' })
  res.json({ message: `Download started for: ${resource.fileName}`, url: resource.filePath })
})

router.get('/:id', (req, res) => {
  const resource = resources.find(r => r.id === req.params.id)
  if (!resource) return res.status(404).json({ error: 'Resource not found' })
  res.json(resource)
})

export default router
