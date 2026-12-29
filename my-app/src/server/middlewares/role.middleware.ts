import { Request, Response, NextFunction } from 'express'

export const roleMiddleware = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    if (!roles.includes(user.role)) {
      return res.status(403).json({ message: 'Forbidden' })
    }

    if (user.readOnly && req.method !== 'GET') {
      return res.status(403).json({
        code: 'DEMO_READ_ONLY',
        message: 'Demo mode: changes are disabled'
      })
    }

    next()
  }
}