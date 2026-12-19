import app from './app.js'
import { connectDB } from './config/db.js'

const port = Number(process.env.PORT || 5000)
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer from 1 to 65535')
}

try {
  await connectDB(process.env.MONGODB_URI)
  app.listen(port, '127.0.0.1', () => console.log(`ReleaseGuard listening on port ${port}`))
} catch {
  console.error('Could not start ReleaseGuard. Check MongoDB and MONGODB_URI.')
  process.exitCode = 1
}
