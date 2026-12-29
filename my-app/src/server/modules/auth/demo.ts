import bcrypt from 'bcrypt'
import prisma from '../../config/db'

export const DEMO_EMAIL = 'demo@example.com'
export const DEMO_ADMIN_EMAIL = 'admin-demo@example.com'
export const DEMO_PASSWORD = 'demo1234'

const DEMO_ACCOUNTS = [
  { email: DEMO_EMAIL, role: 'USER' },
  { email: DEMO_ADMIN_EMAIL, role: 'ADMIN' }
] as const

export const isReadOnlyDemo = (email: string) =>
  email === DEMO_ADMIN_EMAIL

export const ensureDemoUser = async () => {
  try {
    const password = await bcrypt.hash(DEMO_PASSWORD, 10)

    for (const account of DEMO_ACCOUNTS) {
      await prisma.user.upsert({
        where: { email: account.email },
        update: {
          password,
          role: account.role,
          isVerified: true,
          verifyCode: null
        },
        create: {
          email: account.email,
          password,
          role: account.role,
          isVerified: true
        }
      })
    }

    console.log('Demo users ready:', DEMO_EMAIL, DEMO_ADMIN_EMAIL)
  } catch (error) {
    console.error('Demo user error:', error)
  }
}
