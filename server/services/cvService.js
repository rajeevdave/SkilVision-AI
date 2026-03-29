import { spawn }  from 'child_process'
import path       from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PYTHON    = process.env.PYTHON_PATH    || 'python3'
const CV_SCRIPT = process.env.CV_SCRIPT_PATH || path.join(__dirname, '../../scripts/cv_analyze.py')
const TIMEOUT   = 30_000

export async function runCVAnalysis(imageBuffer) {
  return new Promise((resolve) => {
    let python
    try {
      python = spawn(PYTHON, [CV_SCRIPT], { timeout: TIMEOUT })
    } catch (err) {
      console.warn('Failed to spawn Python:', err.message)
      return resolve(getMockSignals())
    }

    let stdout = ''
    let stderr = ''
    let resolved = false

    const done = (result) => {
      if (!resolved) {
        resolved = true
        resolve(result)
      }
    }

    python.stdout.on('data', data => { stdout += data.toString() })
    python.stderr.on('data', data => { stderr += data.toString() })

    python.on('error', err => {
      console.warn('Python process error:', err.message)
      done(getMockSignals())
    })

    python.stdin.on('error', err => {
      console.warn('Python stdin error:', err.message)
      done(getMockSignals())
    })

    python.on('close', code => {
      if (code !== 0) {
        console.warn('CV script exited with code', code, ':', stderr.slice(0, 200))
        return done(getMockSignals())
      }
      try {
        const result = JSON.parse(stdout.trim())
        done(result)
      } catch {
        console.warn('Failed to parse CV output:', stdout.slice(0, 200))
        done(getMockSignals())
      }
    })

    // Write image to stdin with error handling
    try {
      python.stdin.write(imageBuffer.toString('base64'), (err) => {
        if (err) {
          console.warn('stdin write error:', err.message)
          done(getMockSignals())
          return
        }
        try {
          python.stdin.end()
        } catch (e) {
          console.warn('stdin end error:', e.message)
          done(getMockSignals())
        }
      })
    } catch (err) {
      console.warn('stdin error:', err.message)
      done(getMockSignals())
    }

    // Timeout fallback
    setTimeout(() => {
      try { python.kill() } catch {}
      done(getMockSignals())
    }, TIMEOUT)
  })
}

function getMockSignals() {
  return {
    version: '1.0.0-mock',
    signals: {
      texture_uniformity:  0.58,
      wrinkle_score:       0.28,
      redness_score:       0.22,
      acne_density:        0.08,
      pigmentation_score:  0.32,
      hydration_estimate:  0.68,
      dark_circles_score:  0.18,
      brightness_score:    0.62,
      large_pores:         false,
      laplacian_variance:  550.0,
      mean_saturation:     72.0,
      mean_brightness:     152.0,
      mean_luminance:      132.0,
    }
  }
}