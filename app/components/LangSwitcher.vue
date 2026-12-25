<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()
const open = ref(false)

// A page (e.g. a blog post, where every language has a different slug) can
// provide a resolver that maps a locale code to the exact path to visit.
// Absent that, we fall back to the default same-route locale switch.
const localeResolver = inject<((code: string) => string | null) | null>('localeResolver', null)

async function choose(code: string) {
  open.value = false
  if (code === locale.value) return
  const to = localeResolver?.(code)
  if (to) {
    await navigateTo(to)
    return
  }
  await setLocale(code as never)
}
const available = computed(() => locales.value as Array<{ code: string; name: string }>)
const current = computed(() => available.value.find(l => l.code === locale.value))

// Locale -> the country whose flag people actually associate with that language.
// (pt is pt-BR, so Brazil; ar is ar-SA; en shows the US.) Anything unmapped
// falls back to the locale code, which matches for tr/es/fr/de/it/ru. '' = no flag:
// the letters of the language stand there instead.
const FLAG: Record<string, string> = {
  en: 'us', tr: 'tr', es: 'es', pt: 'br', fr: 'fr', de: 'de', it: 'it',
  ru: 'ru', zh: 'cn', ja: 'jp', hi: 'in', ar: 'sa', uk: 'ua', fa: '',
  'zh-TW': 'tw', vi: 'vn', ko: 'kr', sv: 'se', el: 'gr', cs: 'cz', he: 'il', ms: 'my',
}
const flagOf = (code: string) => FLAG[code] ?? code
// The flags' stylesheet is big and only the panels show flags, so it is loaded here and not in nuxt.config.ts.
onMounted(() => { import('flag-icons/css/flag-icons.min.css') })
</script>

<template>
  <div class="relative">
    <button type="button" class="btn-ghost flex items-center gap-2 px-3 py-2 text-sm" :aria-expanded="open" @click="open = !open">
      <span v-if="current && flagOf(current.code)" :class="`fi fi-${flagOf(current.code)}`" class="rounded-[2px] shadow-sm" />
      <span v-else-if="current" class="w-[1.33em] text-center text-[10px] font-semibold uppercase" aria-hidden="true">{{ current.code }}</span>
      <!-- on a phone the flag is enough; the name stays for screen readers -->
      <span class="sr-only sm:not-sr-only sm:whitespace-nowrap">{{ current?.name ?? locale }}</span>
      <span class="text-xs opacity-60">▾</span>
    </button>
    <div v-if="open" class="absolute right-0 mt-2 max-h-80 w-44 overflow-y-auto rounded-xl border border-line bg-surface p-1 shadow-xl z-50">
      <button
        v-for="l in available"
        :key="l.code"
        class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-fg hover:bg-surface-2"
        :class="{ 'text-brand': l.code === locale }"
        @click="choose(l.code)"
      >
        <span v-if="flagOf(l.code)" :class="`fi fi-${flagOf(l.code)}`" class="shrink-0 rounded-[2px] shadow-sm" />
        <span v-else class="w-[1.33em] shrink-0 text-center text-[10px] font-semibold uppercase" aria-hidden="true">{{ l.code }}</span>
        {{ l.name }}
      </button>
    </div>
  </div>
</template>
