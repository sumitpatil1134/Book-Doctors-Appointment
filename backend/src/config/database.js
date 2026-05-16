import { MongoClient } from 'mongodb'
import { env } from './env.js'

let client
let database
let connectionState = env.mongodbUri ? 'not-connected' : 'not-configured'

export async function connectDatabase() {
  if (!env.mongodbUri) {
    console.warn('MONGODB_URI is not set. Running with in-memory demo data only.')
    return null
  }

  if (database) {
    return database
  }

  client = new MongoClient(env.mongodbUri)
  await client.connect()
  database = client.db(env.mongodbDbName)
  connectionState = 'connected'

  console.log(`Connected to MongoDB database: ${env.mongodbDbName}`)
  return database
}

export function getDatabase() {
  return database
}

export function getDatabaseStatus() {
  return connectionState
}

export async function closeDatabase() {
  if (client) {
    await client.close()
  }

  client = undefined
  database = undefined
  connectionState = env.mongodbUri ? 'closed' : 'not-configured'
}
