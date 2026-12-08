import mongoose from 'mongoose'
import { env } from './env.js'

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1
}

export function getDatabaseStatus() {
  return {
    configured: env.hasMongoUri,
    state: READY_STATES[mongoose.connection.readyState] ?? 'unknown',
    geminiConfigured: env.hasGeminiKey,
    geminiModel: env.geminiModel,
  }
}

/**
 * Connects to MongoDB via Mongoose when MONGODB_URI is configured.
 * Leaves the Express server operational in foundation mode when credentials are absent.
 */
export async function connectDB() {
  if (!env.hasMongoUri) {
    console.warn(
      '[db] MONGODB_URI is not configured. Running backend without database connection.',
    )
    return false
  }

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 5000,
    })
    console.log('[db] Connected to MongoDB successfully.')
    return true
  } catch (error) {
    console.error('[db] MongoDB connection failed:', error.message)
    return false
  }
}
