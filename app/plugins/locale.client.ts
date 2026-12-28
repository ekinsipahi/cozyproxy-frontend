/**
 * Client-side UI language. The server always renders English (see the i18n
 * block in nuxt.config.ts). Once the whole page is alive (layout and page are loaded in
 * pieces, so 'app:mounted' is too early: the flag of the server's language stayed beside
 * the name of the chosen one) we apply the visitor's saved choice
 * everywhere; without a saved choice we follow the browser language only inside
 * the app (dashboard, reseller panel, auth pages) — marketing bodies are English
 * and have native versions at /<market>/<slug>, so switching only their header
 * and footer would give a half-translated page. LangSwitcher choices persist.
 */
const APP_PATH = /^\/(dashboard|reseller|login|register|forgot-password|reset-password)(\/|$)/

export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.$i18n as unknown as {
    locale: Ref<string>
    locales: Ref<Array<{ code: string }>>
    setLocale: (code: string) => Promise<void>
  }
  const router = useRouter()
  const saved = useCookie<string | null>('cozyproxy_lang', { maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  const codes = () => i18n.locales.value.map(l => l.code)

  function fromBrowser(): string | null {
    for (const raw of navigator.languages ?? [navigator.language]) {
      const tag = raw.toLowerCase()
      if (tag === 'zh-tw' || tag === 'zh-hk' || tag.startsWith('zh-hant')) return 'zh-TW'
      const base = tag.split('-')[0] ?? ''
      if (codes().includes(base)) return base
    }
    return null
  }

  async function apply(path: string) {
    const want = (saved.value && codes().includes(saved.value))
      ? saved.value
      : (APP_PATH.test(path) ? fromBrowser() : null)
    if (want && want !== i18n.locale.value) await i18n.setLocale(want)
  }

  nuxtApp.hooks.hookOnce('app:suspense:resolve', async () => {
    await apply(router.currentRoute.value.path)
    router.afterEach(to => apply(to.path))
    // Remember explicit switches (LangSwitcher) so they follow the visitor everywhere.
    watch(i18n.locale, (code) => { if (code !== 'en' || saved.value) saved.value = code })
  })
})
