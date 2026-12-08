import { getDatabaseStatus } from '../config/db.js'

/**
 * Returns backend service health and sanitized database status.
 */
export function getHealth(_req, res) {
  res.status(200).json({
    status: 'ok',
    service: 'lost-and-found-detective-api',
    timestamp: new Date().toISOString(),
    database: getDatabaseStatus(),
  })
}

