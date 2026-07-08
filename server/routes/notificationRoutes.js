import { Router } from 'express'
import { readFile, writeFile } from 'fs/promises'
import { fileURLToPath } from 'url'
import path from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const SUBSCRIBERS_FILE = path.join(__dirname, '../data/subscribers.json')

const router = Router()

async function getSubscribers() {
  try {
    const data = await readFile(SUBSCRIBERS_FILE, 'utf-8')
    return JSON.parse(data).subscribers
  } catch {
    return []
  }
}

async function saveSubscribers(subscribers) {
  await writeFile(SUBSCRIBERS_FILE, JSON.stringify({ subscribers }, null, 2))
}

router.post('/subscribe', async (req, res) => {
  const { email } = req.body
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email required' })
  }

  const subscribers = await getSubscribers()
  if (subscribers.find(s => s.email === email)) {
    return res.json({ message: 'Already subscribed' })
  }

  const newSub = {
    id: `SUB${Date.now()}`,
    email,
    subscribedAt: new Date().toISOString(),
    isActive: true,
  }

  subscribers.push(newSub)
  await saveSubscribers(subscribers)
  res.json({ message: 'Successfully subscribed', subscriber: newSub })
})

export default router
