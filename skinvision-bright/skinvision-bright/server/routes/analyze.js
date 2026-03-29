import { Router }      from 'express'
import multer          from 'multer'
import { v4 as uuid }  from 'uuid'
import { runCVAnalysis }            from '../services/cvService.js'
import { getGeminiRecommendations } from '../services/geminiService.js'
import { computeScore }             from '../services/scoreService.js'
import { classifySkin }             from '../services/classifierService.js'
import { db }                       from '../db.js'
import { rateLimit }                from 'express-rate-limit'

export const analyzeRouter = Router()

const analyzeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: 'Too many requests. Please wait a minute.' },
})

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: (parseInt(process.env.MAX_IMAGE_SIZE_MB) || 8) * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Only JPEG, PNG, and WebP images are supported'))
    }
  },
})

analyzeRouter.post('/', analyzeLimiter, upload.single('image'), async (req, res, next) => {
  const startTime = Date.now()
  try {
    if (!req.file) return res.status(400).json({ error: 'No image provided' })

    const userId      = req.body.user_id || null
    const imageBuffer = req.file.buffer
    const mimeType    = req.file.mimetype

    // Convert image to base64 for storage
    const imageBase64 = imageBuffer.toString('base64')
    const imageDataUrl = `data:${mimeType};base64,${imageBase64}`

    // ── CV Analysis ───────────────────────────────────────────────────────
    const cvResult = await runCVAnalysis(imageBuffer)

    // ── Classify + Score ──────────────────────────────────────────────────
    const { skinType, issues } = classifySkin(cvResult.signals)
    const skinScore            = computeScore(cvResult.signals)

    // ── Gemini Recommendations ────────────────────────────────────────────
    const recommendations = await getGeminiRecommendations({
      skinType, issues, signals: cvResult.signals, score: skinScore,
    })

    // ── Save to PostgreSQL (with image) ───────────────────────────────────
    const analysisId = uuid()
    try {
      await db.analysis.create({
        data: {
          id:              analysisId,
          userId:          userId,
          skinType:        skinType,
          skinScore:       skinScore,
          issues:          issues.join(','),
          signals:         cvResult.signals,
          recommendations: recommendations,
          imageData:       imageDataUrl,
          imageMimeType:   mimeType,
          pipelineVersion: cvResult.version || '1.0.0',
        },
      })
      console.log(`Analysis saved | id=${analysisId} score=${skinScore.toFixed(1)}`)
    } catch (dbErr) {
      console.warn('DB save failed (non-fatal):', dbErr.message)
    }

    const ms = Date.now() - startTime
    console.log(`Analysis complete | score=${skinScore.toFixed(1)} type=${skinType} ms=${ms}`)

    res.json({
      analysis_id:      analysisId,
      skin_type:        skinType,
      skin_score:       skinScore,
      issues:           issues,
      signals:          cvResult.signals,
      recommendations:  recommendations,
      image_data_url:   imageDataUrl,
      created_at:       new Date().toISOString(),
      pipeline_version: cvResult.version || '1.0.0',
    })

  } catch (err) {
    next(err)
  }
})
