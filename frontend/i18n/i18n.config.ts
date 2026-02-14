import en from '../locales/en.json'
import zh from '../locales/zh.json'
import ar from '../locales/ar.json'

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    zh,
    ar
  }
}))
