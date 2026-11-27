import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'

const app = express()

app.use(helmet())
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5180',
    credentials: true,
  }),
)
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'zenora-api',
    phase: 1,
    message: 'ZENORA API skeleton is running. Data endpoints arrive in Phase 4.',
  })
})

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' })
})

const port = Number(process.env.PORT) || 4180
app.listen(port, () => {
  console.log(`ZENORA API skeleton listening on http://localhost:${port}`)
})
