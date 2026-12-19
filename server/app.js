import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { router } from './releases.js'
import { InputError } from './risk.js'

const app = express()
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())
app.use('/api', router)

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  })
})

app.use((req, res) => res.status(404).json({ error: 'Route not found' }))

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err)
  if (err instanceof InputError) return res.status(400).json({ error: err.message })
  if (err.name === 'ValidationError') return res.status(400).json({ error: 'Invalid release' })
  if (err.name.startsWith('Mongo') || err.name === 'MongooseError') {
    return res.status(503).json({ error: 'Database unavailable' })
  }
  const status = err.status >= 400 && err.status < 600 ? err.status : 500
  const body = { error: status < 500 ? 'Invalid request' : 'Internal server error' }
  res.status(status).json(body)
})

export default app
