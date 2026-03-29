import 'dotenv/config'
import express    from 'express'
import cors       from 'cors'
import helmet     from 'helmet'
import morgan     from 'morgan'
import path       from 'path'
import { fileURLToPath } from 'url'

import { analyzeRouter }  from './routes/analyze.js'
import { historyRouter }  from './routes/history.js'
import { healthRouter }   from './routes/health.js'
import { errorHandler }   from './middleware/errorHandler.js'
import { db }             from './db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app  = express()
const PORT = process.env.PORT || 3001

app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }))
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? process.env.CORS_ORIGINS?.split(',')
    : true,
  credentials: true,
}))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// ── API routes ────────────────────────────────────────────────────────────────
app.use('/api/health',  healthRouter)
app.use('/api/analyze', analyzeRouter)
app.use('/api/history', historyRouter)

// ── Serve React frontend ──────────────────────────────────────────────────────
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist')
app.use(express.static(frontendDist))
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDist, 'index.html'))
})

app.use(errorHandler)

async function start() {
  try {
    await db.$connect()
    console.log('✓ Database connected')
    app.listen(PORT, () => {
      console.log(`✓ SkinVision AI running on http://localhost:${PORT}`)
      console.log(`  Gemini: ${process.env.GEMINI_API_KEY ? 'enabled' : 'DISABLED'}`)
    })
  } catch (err) {
    console.error('Failed to start:', err)
    process.exit(1)
  }
}

start()
