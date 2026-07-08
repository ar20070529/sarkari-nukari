import { Router } from 'express'
import { admitCards } from '../data/admitCards.js'

const router = Router()

router.get('/', (req, res) => {
  let result = [...admitCards]
  const { status, search } = req.query

  if (status) {
    result = result.filter(ac => ac.status.toLowerCase() === status.toLowerCase())
  }
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(ac =>
      ac.title.toLowerCase().includes(q) ||
      ac.organization.toLowerCase().includes(q) ||
      ac.examName.toLowerCase().includes(q)
    )
  }

  res.json({ admitCards: result })
})

router.get('/:id', (req, res) => {
  const card = admitCards.find(ac => ac.id === req.params.id)
  if (!card) return res.status(404).json({ error: 'Admit card not found' })
  res.json(card)
})

export default router
