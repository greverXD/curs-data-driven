import { createClient } from 'redis'

export const redis = createClient({
  url: process.env.REDIS_URL
})

redis.on('error', (err) => {
  console.error('Redis error:', err)
})

export const connectRedis = async () => {
  if (!process.env.REDIS_URL) {
    console.log('Redis disabled')
    return
  }

  await redis.connect()

  console.log('Redis connected')
}