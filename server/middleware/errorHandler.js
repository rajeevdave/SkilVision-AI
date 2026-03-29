export function errorHandler(err, req, res, next) {
  console.error('Error:', err.message)

  // Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'Image too large. Maximum size is 8MB.' })
  }

  // Validation errors
  if (err.message?.includes('Only JPEG')) {
    return res.status(415).json({ error: err.message })
  }

  // Generic error
  const status = err.status || 500
  res.status(status).json({
    error: process.env.NODE_ENV === 'production'
      ? 'An error occurred. Please try again.'
      : err.message,
  })
}
