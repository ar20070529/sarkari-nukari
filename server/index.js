import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import jobRoutes from './routes/jobRoutes.js'
import resourceRoutes from './routes/resourceRoutes.js'
import notificationRoutes from './routes/notificationRoutes.js'
import admitCardRoutes from './routes/admitCardRoutes.js'
import resultRoutes from './routes/resultRoutes.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use('/api/jobs', jobRoutes)
app.use('/api/resources', resourceRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/admit-cards', admitCardRoutes)
app.use('/api/results', resultRoutes)

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')))
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'))
  })
}

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
