<script setup lang="ts">
/**
 * CampaignCards — surfaces an ACTIVE email-marketing campaign as a dashboard card,
 * so a customer whose email bounces still sees the offer in-app. Driven entirely by
 * the wallet API's `campaigns` array (backend emits a card ONLY when a real campaign
 * is live: a VIP lifetime-lock offer, or an active capped promo). Renders nothing
 * when the array is empty. Live countdown to the offer's expiry.
 */
interface Campaign {
  type: string
  label?: string
  king?: boolean
  rate?: string
  current_rate?: string
  ask_usd?: string | null
  best_deposit_usd?: string
  fixed?: boolean
  gb_remaining?: string | null
  expires_at?: string | null
}

const props = defineProps<{ campaigns?: Campaign[] | null }>()
const { t } = useI18n()
const localePath = useLocalePath()

const money0 = (v?: string | null) => Number(v || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })
const rate2 = (v?: string | null) => Number(v || 0).toFixed(2)
const gb1 = (v?: string | null) => Number(v || 0).toFixed(1)

// Live countdown — ticks on the client only (SSR renders the static first frame).
const nowMs = ref(Date.now())
let timer: ReturnType<typeof setInterval> | null = null
onMounted(() => { timer = setInterval(() => { nowMs.value = Date.now() }, 1000) })
onBeforeUnmount(() => { if (timer) clearInterval(timer) })

function parts(expires?: string | null) {
  if (!expires) return null
  const end = new Date(expires).getTime()
  if (Number.isNaN(end)) return null
  let s = Math.max(0, Math.floor((end - nowMs.value) / 1000))
  const d = Math.floor(s / 86400); s -= d * 86400
  const h = Math.floor(s / 3600); s -= h * 3600
  const m = Math.floor(s / 60); const sec = s - m * 60
  const pad = (n: number) => (n < 10 ? '0' + n : '' + n)
  return { d: pad(d), h: pad(h), m: pad(m), s: pad(sec) }
}

// Each card carries its own live countdown (`cd`); recomputes every second via nowMs.
const view = computed(() =>
  (props.campaigns || []).filter(c => c && c.type).map(c => ({ ...c, cd: parts(c.expires_at) })),
)
</script>

<template>
  <div v-if="view.length" class="mt-6 space-y-4">
    <template v-for="(c, i) in view" :key="i">
      <!-- VIP lifetime lock -->
      <div v-if="c.type === 'vip_lock'" class="cc cc--vip">
        <div class="cc__bar" />
        <div class="cc__body">
          <div class="cc__kick cc__kick--gold">👑 {{ t('campaigns.vipKicker') }}</div>
          <div class="cc__head">
            ${{ rate2(c.rate) }}/GB
            <span class="cc__forever">{{ t('campaigns.forever') }}</span>
          </div>
          <p class="cc__sub">
            <template v-if="c.fixed">{{ t('campaigns.vipSubFixed', { ask: money0(c.ask_usd), rate: rate2(c.rate) }) }}</template>
            <template v-else>{{ t('campaigns.vipSub', { best: money0(c.best_deposit_usd), ask: money0(c.ask_usd), rate: rate2(c.rate) }) }}</template>
          </p>

          <div v-if="c.cd" class="cc__cd">
            <div class="cc__box"><div class="cc__n">{{ c.cd.d }}</div><div class="cc__l">{{ t('campaigns.days') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.h }}</div><div class="cc__l">{{ t('campaigns.hours') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.m }}</div><div class="cc__l">{{ t('campaigns.min') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.s }}</div><div class="cc__l">{{ t('campaigns.sec') }}</div></div>
          </div>

          <NuxtLink :to="localePath('/dashboard/balance')" class="cc__cta cc__cta--gold">
            {{ t('campaigns.vipCta', { ask: money0(c.ask_usd) }) }} →
          </NuxtLink>
          <div class="cc__urg cc__urg--gold">⏳ {{ t('campaigns.vipUrgency') }}</div>
          <div class="cc__note">🔒 {{ t('campaigns.vipFuture', { rate: rate2(c.rate) }) }}</div>
        </div>
      </div>

      <!-- Win-back: capped King (Tier 5, the $2,000 → $0.99 floor) rate for a returning customer -->
      <div v-else-if="c.type === 'winback_offer'" class="cc cc--vip">
        <div class="cc__bar" />
        <div class="cc__body">
          <div class="cc__kick cc__kick--gold">🥺 {{ t('campaigns.wbKicker') }}</div>
          <div class="cc__head">
            ${{ rate2(c.rate) }}/GB
            <span class="cc__forever">👑 {{ t('campaigns.wbTier') }}</span>
          </div>
          <p class="cc__sub">
            {{ t('campaigns.wbSub', { ask: money0(c.ask_usd), rate: rate2(c.rate), current: rate2(c.current_rate) }) }}
          </p>

          <div v-if="c.cd" class="cc__cd">
            <div class="cc__box"><div class="cc__n">{{ c.cd.d }}</div><div class="cc__l">{{ t('campaigns.days') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.h }}</div><div class="cc__l">{{ t('campaigns.hours') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.m }}</div><div class="cc__l">{{ t('campaigns.min') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.s }}</div><div class="cc__l">{{ t('campaigns.sec') }}</div></div>
          </div>

          <NuxtLink :to="localePath('/dashboard/balance')" class="cc__cta cc__cta--gold">
            {{ t('campaigns.wbCta', { ask: money0(c.ask_usd) }) }} →
          </NuxtLink>
          <div class="cc__urg cc__urg--gold">⏳ {{ t('campaigns.wbUrgency') }}</div>
          <div class="cc__note">↩︎ {{ t('campaigns.wbNote') }}</div>
        </div>
      </div>

      <!-- Active capped promo -->
      <div v-else-if="c.type === 'promo'" class="cc cc--promo">
        <div class="cc__bar" />
        <div class="cc__body">
          <div class="cc__kick cc__kick--emerald">🎁 {{ t('campaigns.promoKicker') }}</div>
          <div class="cc__head">{{ t('campaigns.promoHeadline', { gb: gb1(c.gb_remaining), rate: rate2(c.rate) }) }}<span v-if="c.king" class="cc__forever">👑 {{ t('campaigns.wbTier') }}</span></div>
          <p class="cc__sub">{{ t('campaigns.promoSub') }}</p>

          <div v-if="c.cd" class="cc__cd cc__cd--tight">
            <div class="cc__box"><div class="cc__n">{{ c.cd.d }}</div><div class="cc__l">{{ t('campaigns.days') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.h }}</div><div class="cc__l">{{ t('campaigns.hours') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.m }}</div><div class="cc__l">{{ t('campaigns.min') }}</div></div>
            <div class="cc__box"><div class="cc__n">{{ c.cd.s }}</div><div class="cc__l">{{ t('campaigns.sec') }}</div></div>
          </div>

          <NuxtLink :to="localePath('/dashboard/balance')" class="cc__cta cc__cta--emerald">
            {{ t('campaigns.promoCta') }} →
          </NuxtLink>
          <div class="cc__note">↩︎ {{ t('campaigns.promoRevert', { current: rate2(c.current_rate) }) }}</div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.cc { position: relative; overflow: hidden; border: 1px solid rgb(var(--c-line)); border-radius: 18px; background: rgb(255 255 255 / 0.02); }
.cc__bar { height: 4px; width: 100%; }
.cc__body { padding: 20px 20px 22px; }
.cc__kick { font-size: 11px; font-weight: 800; letter-spacing: .13em; text-transform: uppercase; display: flex; align-items: center; gap: 7px; }
.cc__head { font-size: 24px; font-weight: 800; line-height: 1.12; margin-top: 9px; letter-spacing: -.01em; }
.cc__sub { font-size: 13.5px; margin-top: 10px; opacity: .82; }
.cc__note { margin-top: 14px; padding-top: 13px; border-top: 1px solid rgb(255 255 255 / 0.08); font-size: 12px; opacity: .7; }
.cc__cta { display: inline-flex; align-items: center; gap: 8px; margin-top: 18px; font-weight: 800; font-size: 14px; padding: 12px 20px; border-radius: 12px; color: #0D1117; text-decoration: none; }
.cc__urg { margin-top: 12px; font-size: 12px; font-weight: 700; }
.cc__cd { display: flex; gap: 8px; margin-top: 16px; }
.cc__box { flex: 1; text-align: center; background: rgb(0 0 0 / 0.18); border: 1px solid rgb(255 255 255 / 0.08); border-radius: 12px; padding: 9px 4px 7px; }
.cc__n { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 24px; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; }
.cc__l { font-size: 9.5px; font-weight: 700; letter-spacing: .11em; text-transform: uppercase; margin-top: 6px; opacity: .55; }
.cc__cd--tight .cc__n { font-size: 19px; }
.cc__forever { display: inline-block; font-size: 11px; font-weight: 800; letter-spacing: .06em; padding: 3px 9px; border-radius: 999px; margin-left: 4px; vertical-align: middle; }

/* VIP — gold */
.cc--vip { border-color: rgba(232,184,75,.42); background: linear-gradient(165deg, rgba(232,184,75,.13), rgba(232,184,75,.03) 45%, transparent 78%); }
.cc--vip .cc__bar { background: linear-gradient(90deg, #b98b28, #e8b84b, #f5cf6e); }
.cc__kick--gold { color: #f5cf6e; }
.cc__cta--gold { background: linear-gradient(100deg, #e8b84b, #f5cf6e); color: #251803; box-shadow: 0 8px 24px -8px rgba(232,184,75,.5); }
.cc__urg--gold { color: #f5cf6e; }
.cc__forever { background: rgba(232,184,75,.16); color: #f5cf6e; border: 1px solid rgba(232,184,75,.35); }

/* Promo — emerald */
.cc--promo .cc__bar { background: linear-gradient(90deg, #34d399, #6ee7b7); }
.cc__kick--emerald { color: #34d399; }
.cc__cta--emerald { background: #34d399; }

/* Light scheme: the pale gold and green letters above cannot be read on white */
html:not(.dark) .cc__kick--gold, html:not(.dark) .cc__urg--gold, html:not(.dark) .cc__forever { color: #7A5200; }
html:not(.dark) .cc__kick--emerald { color: #047857; }
html:not(.dark) .cc__box { background: rgb(0 0 0 / 0.04); border-color: rgb(var(--c-line)); }
html:not(.dark) .cc__note { border-top-color: rgb(var(--c-line)); }
html:not(.dark) .cc__l { opacity: .75; }
</style>
