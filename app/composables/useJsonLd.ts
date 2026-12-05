/**
 * Inject a JSON-LD structured-data block into <head>. SSR-rendered so search
 * engines see it. Pass a plain object or a getter for reactive data.
 */
export function useJsonLd(data: Record<string, any> | (() => Record<string, any>)) {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: () => JSON.stringify(typeof data === 'function' ? data() : data),
      },
    ],
  })
}
