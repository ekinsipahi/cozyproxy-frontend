<script setup lang="ts">
// Site-wide head. i18n provides <html lang/dir> (the dashboard runs in 27
// languages, three of them right-to-left) and the canonical link.
import { SITE } from '~/data/site'

const requestURL = useSiteURL()
const localeHead = useLocaleHead()
const { open: asksAboutCounting } = useVisitCount()

// Dismiss the global "signing you in" overlay as soon as ANY post-auth
// navigation lands — dashboard, reseller panel, or a ?next= target on the
// default layout. Auth pages themselves are excluded so the overlay still
// covers the click→arrival gap.
const router = useRouter()
const authLoading = useAuthLoading()
router.afterEach((to) => {
  if (!/^\/(?:[a-z]{2}\/)?(?:login|register)(?:\/|$)/.test(to.path)) authLoading.stop()
})

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs ?? {},
  link: localeHead.value.link ?? [],
  // og:locale:alternate would advertise language versions these URLs do not
  // have: the interface language is restored in the browser only.
  meta: (localeHead.value.meta ?? []).filter(m => m.property !== 'og:locale:alternate'),
}))

useSeoMeta({
  ogSiteName: SITE.name,
  ogImage: () => `${requestURL.origin}/og.png`,
  ogImageAlt: 'An airmail envelope with a sender in another country: see your IP address, then change it',
  twitterCard: 'summary_large_image',
  twitterImage: () => `${requestURL.origin}/og.png`,
})

// Site-wide structured data: who publishes the site, and the site itself.
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${requestURL.origin}/#organization`,
      name: SITE.name,
      url: requestURL.origin,
      logo: { '@type': 'ImageObject', url: `${requestURL.origin}/favicon-512.png`, width: 512, height: 512 },
      description: 'Proxies for people who have never used one: home addresses in 180+ countries, phone and server addresses too, paid by the gigabyte.',
    },
    {
      '@type': 'WebSite',
      '@id': `${requestURL.origin}/#website`,
      name: SITE.name,
      url: requestURL.origin,
      publisher: { '@id': `${requestURL.origin}/#organization` },
    },
  ],
}))
</script>

<template>
  <NuxtLoadingIndicator color="#D57455" error-color="#D57455" />
  <AuthOverlay />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ClientOnly><LazyCountNote v-if="asksAboutCounting" /></ClientOnly>
</template>
