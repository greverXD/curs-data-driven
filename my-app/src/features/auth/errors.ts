const SERVER_ERRORS: Record<string, string> = {
  'User not found': 'auth.errors.userNotFound',
  'Пользователь не найден': 'auth.errors.userNotFound',
  'Invalid password': 'auth.errors.invalidPassword',
  'Use Google login': 'auth.errors.useGoogle',
  'Подтвердите почту': 'auth.errors.verifyEmail',
  'Некорректный email': 'auth.errors.invalidEmail',
  'Пользователь уже существует': 'auth.errors.userExists',
  'Неверный код': 'auth.errors.invalidCode'
}

export const translateServerError = (
  message: string | undefined,
  t: (key: string) => string,
  fallbackKey: string
) => {
  if (!message) return t(fallbackKey)

  const key = SERVER_ERRORS[message]

  return key ? t(key) : message
}
