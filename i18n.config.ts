// vue-i18n runtime options (referenced by nuxt.config `i18n.vueI18n`).
// fallbackLocale guarantees that any key missing from a locale renders the
// English copy instead of the raw key path (e.g. "stats.ips"). Without this,
// an incompletely-translated locale would surface literal keys to crawlers.
export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: 'en',
  missingWarn: false,
  fallbackWarn: false,
}))
