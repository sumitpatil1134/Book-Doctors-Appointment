import { getDatabaseStatus } from '../config/database.js'

export function getHealth(req, res) {
  res.status(200).json({
    success: true,
    message: 'Backend is running',
    database: getDatabaseStatus(),
    timestamp: new Date().toISOString(),
  })
}
