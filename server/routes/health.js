import { Router } from 'express'
import { db }     from '../db.js'

export const healthRouter = Router()

healthRouter.get('/', async (req, res) => {
  let dbStatus = 'ok'
  try {
    await db.$queryRaw`SELECT 1`
  } catch {
    dbStatus = 'error'
  }

  res.json({
    status:   'ok',
    version:  '1.0.0',
    database: dbStatus,
    gemini:   process.env.GEMINI_API_KEY ? 'enabled' : 'disabled',
    uptime:   Math.round(process.uptime()),
  })
})
