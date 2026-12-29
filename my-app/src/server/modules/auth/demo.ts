import bcrypt from 'bcrypt'
import prisma from '../../config/db'


export const DEMO_EMAIL = 'demo@example.com'
export const DEMO_PASSWORD = 'demo1234'

export const ensureDemoUser = async () => {
  try {
    const password = await bcrypt.hash(DEMO_PASSWORD, 10)

    await prisma.user.upsert({
      where: { email: DEMO_EMAIL },
      update: {
        password,
        isVerified: true,
        verifyCode: null
      },
      create: {
        email: DEMO_EMAIL,
        password,
        role: 'USER',
        isVerified: true
      }
    })

    console.log('Demo user ready:', DEMO_EMAIL)
  } catch (error) {
    // Демо-аккаунт не должен мешать запуску сервера
    console.error('Demo user error:', error)
  }
}
