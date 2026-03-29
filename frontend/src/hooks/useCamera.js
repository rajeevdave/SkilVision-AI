import { useRef, useState, useCallback } from 'react'

export function useCamera() {
  const videoRef  = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)
  const [active,      setActive]      = useState(false)
  const [error,       setError]       = useState(null)
  const [permission,  setPermission]  = useState('requesting')
  const [facingMode,  setFacingMode]  = useState('user')

  const startCamera = useCallback(async (facing = 'user') => {
  setError(null)
  setPermission('requesting')
  try {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
    }
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: facing,
        width:  { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    })
    streamRef.current = stream
    setFacingMode(facing)
    setPermission('granted')
    setActive(true)

    // Retry attaching stream until video element is ready
    const attach = async (attempts = 10) => {
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        try { await videoRef.current.play() } catch(e) {}
      } else if (attempts > 0) {
        setTimeout(() => attach(attempts - 1), 200)
      }
    }
    attach()

  } catch (err) {
    setActive(false)
    if (err.name === 'NotAllowedError') {
      setPermission('denied')
      setError('Camera permission denied. Please allow camera access in your browser settings.')
    } else if (err.name === 'NotFoundError') {
      setPermission('denied')
      setError('No camera found on this device.')
    } else {
      setPermission('denied')
      setError(err.message || 'Unable to access camera.')
    }
  }
	}, [])

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
    setActive(false)
  }, [])

  const switchCamera = useCallback(() => {
    const next = facingMode === 'user' ? 'environment' : 'user'
    startCamera(next)
  }, [facingMode, startCamera])

  const captureFrame = useCallback(async () => {
    const video  = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas || !active) return null
    canvas.width  = video.videoWidth  || 1280
    canvas.height = video.videoHeight || 720
    const ctx = canvas.getContext('2d')
    ctx.save()
    ctx.scale(-1, 1)
    ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height)
    ctx.restore()
    return new Promise(resolve => {
      canvas.toBlob(blob => {
        if (!blob) { resolve(null); return }
        const dataUrl = URL.createObjectURL(blob)
        resolve({ blob, dataUrl })
      }, 'image/jpeg', 0.92)
    })
  }, [active])

  return {
    videoRef, canvasRef,
    active, error, permission, facingMode,
    startCamera, stopCamera, switchCamera, captureFrame,
  }
}