// vue-i18n runtime options. Missing keys in any locale fall back to English
// so newly added strings never render as raw keys before translation.
export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: 'en',
}))
