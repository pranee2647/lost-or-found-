import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'
import healthRoutes from './routes/healthRoutes.js'

const app = express()

app.use(
  cors({
    origin: env.clientOrigin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  }),
)
app.use(express.json({ limit: '1mb' }))

app.get('/', (_req, res) => {
  res.status(200).json({
    name: 'The Lost & Found Detective API',
    tagline: 'Lost something? Let AI help bring it back.',
    healthEndpoint: '/api/health',
  })
})

app.use('/api', healthRoutes)

app.use(notFoundHandler)
app.use(errorHandler)

export default app

