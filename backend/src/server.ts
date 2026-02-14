import 'dotenv/config'
import express from 'express'
import payload from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PAYLOAD_PORT || 3001

// Add middleware for proper cookie handling
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const start = async () => {
  // Initialize Payload
  await payload.init({
    secret: process.env.PAYLOAD_SECRET,
    express: app,
    onInit: () => {
      payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`)
    },
  })

  // Serve static files
  app.use('/media', express.static(path.resolve(__dirname, '../media')))

  // Redirect root to admin
  app.get('/', (_, res) => {
    res.redirect('/admin')
  })

  // Start server
  app.listen(PORT, () => {
    console.log(`✅ Server: http://localhost:${PORT}`)
    console.log(`📝 Admin: http://localhost:${PORT}/admin`)
  })
}

start()
