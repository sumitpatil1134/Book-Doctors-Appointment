import app from './app.js'
import { connectDatabase, closeDatabase } from './config/database.js'
import { env } from './config/env.js'

async function startServer() {
  await connectDatabase()

  const server = app.listen(env.port, () => {
    console.log(`Backend server running on port ${env.port}`)
  })

  async function shutdown() {
    console.log('Shutting down backend server...')
    server.close(async () => {
      await closeDatabase()
      process.exit(0)
    })
  }

  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

startServer().catch((error) => {
  console.error('Failed to start backend server:', error)
  process.exit(1)
})
