import { LAUNCHED_MARKETS } from '~/data/launched-markets'

/**
 * On an English page that has native-language versions: the hreflang links to them, the other
 * half of the links those pages print themselves. Nothing at all while no language is switched
 * on (data/launched-markets.ts). The list needs every language's pages, so it is worked out on
 * the server and travels in the page's state; the browser never downloads the other languages
 * for it. Call it with `await` at the top of the page's script.
 */
export async function useIntlAlternates(group: string) {
  if (!LAUNCHED_MARKETS.length) return
  const { origin } = useSiteURL()
  const alternates = useState<Array<{ hreflang: string; path: string }>>(`intl-alt:en:${group}`, () => [])
  useHead({ link: () => alternates.value.map(a => ({ rel: 'alternate', hreflang: a.hreflang, href: `${origin}${a.path}` })) })
  if (import.meta.server) {
    const { alternatesOf } = await import('~/data/intl')
    alternates.value = alternatesOf({ group })
  }
}
