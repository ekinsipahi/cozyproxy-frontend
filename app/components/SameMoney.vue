<script setup lang="ts">
/**
 * How many gigabytes the smallest first top-up is with each of the three kinds of address, for
 * /datacenter-proxy. Worked out from the prices (usePricing), never typed in.
 */
import { FACTS, type PoolSlug } from '~/data/site'

const { firstGb } = usePricing()
const KINDS: Array<[PoolSlug, string]> = [['mobile', 'Phone address'], ['residential', 'Home address'], ['datacenter', 'Server address']]
const rows = computed(() => {
  const most = firstGb('datacenter', FACTS.minCrypto)
  return KINDS.map(([slug, name]) => {
    const gb = firstGb(slug, FACTS.minCrypto)
    return { slug, name, gb, wide: Math.max(8, 100 * gb / most) }
  })
})
</script>

<template>
  <div class="same">
    <LetterArt name="rack" class="hall" label="Rows of servers in a data center, one of them in our color" />
    <div class="body">
      <h2 class="pp-h3">What your first ${{ FACTS.minCrypto }} buys</h2>
      <dl>
        <div v-for="r in rows" :key="r.slug" :class="{ ours: r.slug === 'datacenter' }">
          <dt>{{ r.name }}</dt>
          <dd><i aria-hidden="true" :style="{ width: `${r.wide}%` }" /><b>{{ r.gb }} GB</b></dd>
        </div>
      </dl>
      <p class="pp-tiny">Paid with crypto, and with the {{ FACTS.firstTopUpBonusPct }}% we add the first time. One gigabyte (GB) is about 350 web pages.</p>
    </div>
  </div>
</template>

<style scoped>
.same { overflow: hidden; border: 2px solid var(--line); border-radius: 22px; background: var(--panel); }
.hall { display: block; width: 100%; height: auto; }
.body { display: grid; gap: 16px; padding: 24px 26px 26px; }
dl { display: grid; gap: 14px; }
dt { font-size: 16px; line-height: 1.4; color: var(--soft); }
dd { display: grid; grid-template-columns: minmax(0, 1fr) 74px; gap: 14px; align-items: center; max-width: none; }
i { height: 20px; border-radius: 6px; background: #4A5563; }
b { font-size: 20px; font-weight: 700; line-height: 1.3; text-align: end; color: var(--fg); }
.ours i { background: var(--coral); }
.ours dt { font-weight: 600; color: var(--fg); }
</style>
