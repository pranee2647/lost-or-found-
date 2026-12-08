import { env } from '../config/env.js'

/**
 * Handles unmatched API routes with a structured 404 JSON response.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.originalUrl} does not exist.`,
  })
}

/**
 * Centralized Express error-handling middleware.
 */
export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || err.status || 500
  const message =
    statusCode >= 500 && env.nodeEnv === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error'

  if (statusCode >= 500) {
    console.error('[server] Unhandled error:', err.message)
  }

  res.status(statusCode).json({
    error: statusCode >= 500 ? 'Server Error' : 'Request Error',
    message,
  })
}

