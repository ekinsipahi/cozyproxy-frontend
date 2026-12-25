<script setup lang="ts">
/**
 * Searchable country picker with real SVG flags (flag-icons) and a scrollable,
 * capped list. Replaces the native <select> so users can type to filter and see
 * a proper flag next to each country instead of an emoji.
 */
interface CountryOpt { code: string; name: string }

const props = defineProps<{
  modelValue: string
  countries: CountryOpt[]
  anyLabel?: string
  placeholder?: string
}>()
const emit = defineEmits<{ 'update:modelValue': [string] }>()

const open = ref(false)
const search = ref('')
const root = ref<HTMLElement | null>(null)
const searchInput = ref<HTMLInputElement | null>(null)

const selected = computed(() => props.countries.find(c => c.code === props.modelValue) || null)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  if (!q) return props.countries
  return props.countries.filter(
    c => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q),
  )
})

function toggle() {
  open.value = !open.value
  if (open.value) {
    search.value = ''
    nextTick(() => searchInput.value?.focus())
  }
}
function pick(code: string) {
  emit('update:modelValue', code)
  open.value = false
}
function onClickOutside(e: MouseEvent) {
  if (root.value && !root.value.contains(e.target as Node)) open.value = false
}
// The flags' stylesheet is big and only the panels show flags, so it is loaded here and not in nuxt.config.ts.
onMounted(() => { import('flag-icons/css/flag-icons.min.css') })
onMounted(() => document.addEventListener('click', onClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', onClickOutside))
</script>

<template>
  <div ref="root" class="relative">
    <button
      type="button"
      class="mt-1 flex w-full items-center gap-2 rounded-xl border border-line bg-bg px-3 py-3 text-left text-fg outline-none focus:border-brand"
      @click="toggle"
    >
      <span v-if="selected" :class="`fi fi-${selected.code.toLowerCase()}`" class="shrink-0 rounded-[2px] shadow-sm" />
      <span v-else class="shrink-0">🌐</span>
      <span class="flex-1 truncate">{{ selected ? `${selected.name} (${selected.code})` : (anyLabel || 'Any country') }}</span>
      <span class="shrink-0 text-muted transition" :class="open ? 'rotate-180' : ''">▾</span>
    </button>

    <div
      v-if="open"
      class="absolute left-0 right-0 z-30 mt-1 overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
    >
      <div class="border-b border-line p-2">
        <input
          ref="searchInput"
          v-model="search"
          type="text"
          :placeholder="placeholder || 'Search country…'"
          class="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-fg outline-none focus:border-brand"
        />
      </div>
      <div class="max-h-64 overflow-y-auto py-1">
        <button
          type="button"
          class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-surface-2"
          :class="!modelValue ? 'font-semibold text-brand' : 'text-fg'"
          @click="pick('')"
        >
          <span class="shrink-0">🌐</span>
          <span class="flex-1">{{ anyLabel || 'Any country' }}</span>
        </button>
        <button
          v-for="c in filtered"
          :key="c.code"
          type="button"
          class="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-surface-2"
          :class="c.code === modelValue ? 'font-semibold text-brand' : 'text-fg'"
          @click="pick(c.code)"
        >
          <span :class="`fi fi-${c.code.toLowerCase()}`" class="shrink-0 rounded-[2px] shadow-sm" />
          <span class="flex-1 truncate">{{ c.name }}</span>
          <span class="shrink-0 text-xs text-muted">{{ c.code }}</span>
        </button>
        <div v-if="!filtered.length" class="px-3 py-4 text-center text-sm text-muted">—</div>
      </div>
    </div>
  </div>
</template>
