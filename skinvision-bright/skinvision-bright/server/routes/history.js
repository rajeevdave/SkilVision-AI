import { Router } from 'express'
import { db }     from '../db.js'

export const historyRouter = Router()

// GET /api/history/:userId — list analyses with thumbnails
historyRouter.get('/:userId', async (req, res, next) => {
  try {
    const { userId } = req.params
    const limit = Math.min(parseInt(req.query.limit) || 20, 50)
    const skip  = parseInt(req.query.skip) || 0

    const [records, total] = await Promise.all([
      db.analysis.findMany({
        where:   { userId },
        orderBy: { createdAt: 'desc' },
        take:    limit,
        skip:    skip,
        select: {
          id:           true,
          skinType:     true,
          skinScore:    true,
          issues:       true,
          imageData:    true,
          createdAt:    true,
        },
      }),
      db.analysis.count({ where: { userId } }),
    ])

    // Parse issues back to array
    const formatted = records.map(r => ({
      ...r,
      issues: r.issues ? r.issues.split(',').filter(Boolean) : [],
    }))

    res.json({ user_id: userId, total, records: formatted })
  } catch (err) {
    next(err)
  }
})

// GET /api/history/:userId/:analysisId — full single analysis
historyRouter.get('/:userId/:analysisId', async (req, res, next) => {
  try {
    const { userId, analysisId } = req.params
    const record = await db.analysis.findFirst({
      where: { id: analysisId, userId },
    })
    if (!record) return res.status(404).json({ error: 'Analysis not found' })
    res.json({
      ...record,
      issues: record.issues ? record.issues.split(',').filter(Boolean) : [],
    })
  } catch (err) {
    next(err)
  }
})

// GET /api/history/compare/:id1/:id2 — side by side comparison
historyRouter.get('/compare/:id1/:id2', async (req, res, next) => {
  try {
    const { id1, id2 } = req.params
    const [first, second] = await Promise.all([
      db.analysis.findUnique({ where: { id: id1 } }),
      db.analysis.findUnique({ where: { id: id2 } }),
    ])
    if (!first || !second) return res.status(404).json({ error: 'Analysis not found' })

    const format = r => ({
      ...r,
      issues: r.issues ? r.issues.split(',').filter(Boolean) : [],
    })

    res.json({
      before: format(first.createdAt < second.createdAt ? first : second),
      after:  format(first.createdAt < second.createdAt ? second : first),
      score_delta: second.skinScore - first.skinScore,
    })
  } catch (err) {
    next(err)
  }
})
