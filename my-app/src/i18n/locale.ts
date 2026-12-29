export type Locale = 'ru' | 'en'

export const LOCALES: Locale[] = ['ru', 'en']

const STORAGE_KEY = 'locale'

export const getInitialLocale = (): Locale => {
  const saved = localStorage.getItem(STORAGE_KEY)

  if (saved === 'ru' || saved === 'en') {
    return saved
  }

  const browserLang = navigator.language.toLowerCase()

  return ['ru', 'be', 'uk'].some((lang) => browserLang.startsWith(lang))
    ? 'ru'
    : 'en'
}

export const saveLocale = (locale: Locale) => {
  localStorage.setItem(STORAGE_KEY, locale)
  document.documentElement.lang = locale
}
