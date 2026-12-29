import { createI18n } from 'vue-i18n'
import ru from './locales/ru'
import en from './locales/en'
import { getInitialLocale } from './locale'

export const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'ru',
  messages: {
    ru,
    en
  }
})

document.documentElement.lang = i18n.global.locale.value
