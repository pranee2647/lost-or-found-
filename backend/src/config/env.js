import dotenv from 'dotenv'

dotenv.config()

const rawMongoUri = process.env.MONGODB_URI || ''
const rawGeminiKey = process.env.GEMINI_API_KEY || ''

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  mongodbUri: rawMongoUri,
  geminiApiKey: rawGeminiKey,
  geminiModel: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
  jwtSecret:
    process.env.JWT_SECRET ||
    (process.env.NODE_ENV === 'production'
      ? ''
      : 'dev-only-insecure-secret-change-in-env'),
  hasMongoUri:
    Boolean(rawMongoUri) &&
    !rawMongoUri.includes('<username>') &&
    !rawMongoUri.includes('<password>'),
  hasGeminiKey:
    Boolean(rawGeminiKey) && rawGeminiKey !== 'your_gemini_api_key_here',
}
