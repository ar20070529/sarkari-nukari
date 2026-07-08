import { Router } from 'express'
import { results } from '../data/results.js'

const router = Router()

router.get('/', (req, res) => {
  let result = [...results]
  const { status, search } = req.query

  if (status) {
    result = result.filter(r => r.status.toLowerCase() === status.toLowerCase())
  }
  if (search) {
    const q = search.toLowerCase()
    result = result.filter(r =>
      r.title.toLowerCase().includes(q) ||
      r.organization.toLowerCase().includes(q) ||
      r.examName.toLowerCase().includes(q)
    )
  }

  res.json({ results: result })
})

router.get('/:id', (req, res) => {
  const result = results.find(r => r.id === req.params.id)
  if (!result) return res.status(404).json({ error: 'Result not found' })
  res.json(result)
})

// Endpoint to check selection status
router.post('/check', (req, res) => {
  const { resultId, rollNumber } = req.body

  if (!resultId || !rollNumber) {
    return res.status(450).json({ error: 'Please provide both Result ID and Roll Number' })
  }

  const resultObj = results.find(r => r.id === resultId)
  if (!resultObj) {
    return res.status(404).json({ error: 'Selected exam/result not found' })
  }

  if (resultObj.status === 'Awaited') {
    return res.json({ status: 'Awaited', message: 'The results for this exam are not declared yet. Please check back later!' })
  }

  // Normalize inputs for searching
  const trimmedRoll = rollNumber.trim()
  const candidate = resultObj.meritList.find(c => c.roll === trimmedRoll || c.name.toLowerCase() === trimmedRoll.toLowerCase())

  if (candidate) {
    res.json({
      status: 'Qualified',
      candidateName: candidate.name,
      rank: candidate.rank,
      category: candidate.category,
      selectionStatus: candidate.status,
      message: `Congratulations! You have qualified. Rank: #${candidate.rank}`
    })
  } else {
    res.json({
      status: 'Not Selected',
      message: 'Roll Number not found in the merit list. Keep trying, success is just around the corner!'
    })
  }
})

export default router
