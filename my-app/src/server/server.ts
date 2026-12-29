import dotenv from 'dotenv'
import app from './app'
import { connectRedis } from './config/redis'
import { ensureDemoUser } from './modules/auth/demo'

dotenv.config()

const PORT = process.env.PORT || 3000

const start = async () => {
  try {
    await ensureDemoUser()
    await connectRedis()

    app.listen(PORT, () => {
      console.log(
        `Server running on http://localhost:${PORT}`
      )
    })
  } catch (error) {
    console.error('Server startup error:', error)
  }
}

start()