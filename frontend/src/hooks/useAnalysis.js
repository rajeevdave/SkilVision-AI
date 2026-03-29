import { useState, useCallback } from 'react'
import { analyzeImage }     from '../services/api'
import { mockAnalyzeImage } from '../services/mockApi'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export function useAnalysis() {
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)
  const [progress, setProgress] = useState(0)   // 0-100 fake progress for UX

  const analyze = useCallback(async (imageBlob, userId = null) => {
    setLoading(true)
    setError(null)
    setProgress(0)

    // Fake progress ticks for better UX feel
    const ticker = setInterval(() => {
      setProgress(p => p < 85 ? p + Math.random() * 12 : p)
    }, 400)

    try {
      const fn  = USE_MOCK ? mockAnalyzeImage : analyzeImage
      const res = await fn(imageBlob, userId)
      setProgress(100)
      return res
    } catch (err) {
      setError(err.message)
      return null
    } finally {
      clearInterval(ticker)
      setLoading(false)
    }
  }, [])

  return { loading, error, progress, analyze }
}
