<script setup lang="ts">
/**
 * Day-by-day traffic consumption bars (30-day series from /proxies/summary/).
 *
 * The backend always returns 30 entries, zero-filled — so a customer with no
 * traffic used to get 30 invisible 2%-tall stubs, which just looked broken.
 * Now: a real empty state when nothing was consumed, dated x-axis ticks so it
 * reads as a daily series, and a tooltip per day.
 */
interface Day { date: string; gb: string; cost: string }

const props = defineProps<{ days: Day[] }>()
const { t } = useI18n()

const maxGb = computed(() => Math.max(0, ...props.days.map(d => Number(d.gb) || 0)))
const hasUsage = computed(() => maxGb.value > 0)

function fmtGb(gb: string | number) {
  const n = Number(gb) || 0
  return n >= 1 ? `${n.toFixed(2)} GB` : `${(n * 1000).toFixed(0)} MB`
}

// Bar height relative to the busiest day. A day with traffic never drops below
// 3% (so a tiny day is still visible); a zero day stays a 1% baseline tick.
function barPct(gb: string) {
  const n = Number(gb) || 0
  if (n <= 0) return 1
  return Math.max(3, (n / maxGb.value) * 100)
}

// 30 labels won't fit — tick every 5th day plus the last one.
const isTick = (i: number) => i % 5 === 0 || i === props.days.length - 1
const shortDate = (d: string) => d.slice(5).replace('-', '/')
</script>

<template>
  <div v-if="hasUsage">
    <div class="flex items-center justify-between text-[10px] text-muted">
      <span>{{ fmtGb(maxGb) }}</span>
      <span>0</span>
    </div>
    <div class="mt-1 flex h-44 items-end gap-0.5">
      <div v-for="d in days" :key="d.date" class="group relative flex h-full flex-1 items-end">
        <div
          class="w-full rounded-t transition"
          :class="Number(d.gb) > 0 ? 'bg-brand/60 group-hover:bg-brand' : 'bg-line'"
          :style="{ height: `${barPct(d.gb)}%` }"
        />
        <div class="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-line bg-surface px-2 py-1 text-xs text-fg shadow group-hover:block">
          {{ shortDate(d.date) }} · {{ fmtGb(d.gb) }} · <span class="text-brand">${{ Number(d.cost).toFixed(2) }}</span>
        </div>
      </div>
    </div>
    <div class="mt-1.5 flex gap-0.5 border-t border-line pt-1.5">
      <div v-for="(d, i) in days" :key="d.date" class="flex-1 text-center text-[9px] leading-none text-muted">
        {{ isTick(i) ? shortDate(d.date) : '' }}
      </div>
    </div>
  </div>

  <div v-else class="flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-line text-center">
    <div class="text-3xl opacity-40">📊</div>
    <p class="mt-2 text-sm text-muted">{{ t('builder.noUsage') }}</p>
  </div>
</template>
