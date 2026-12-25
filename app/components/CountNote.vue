<script setup lang="ts">
/**
 * The note at the foot of the window: may Google Analytics count this visit?
 * A slip of paper with an airmail edge, the same in both themes. No answer is a
 * no, and the page can be used in the meantime.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { counted, reopened, answer } = useVisitCount()

const panel = computed(() => /^\/(dashboard|reseller)(\/|$)/.test(route.path))
/** Brought back from the footer: mark the answer that applies now and move the focus here. */
const back = reopened.value > 0
const note = useTemplateRef<HTMLElement>('note')
let from: Element | null = null
function focusHere() {
  from = document.activeElement
  note.value?.focus()
}
onMounted(() => { if (back) focusHere() })
watch(reopened, focusHere)
function reply(yes: boolean) {
  answer(yes)
  if (from instanceof HTMLElement) from.focus()
}
</script>

<template>
  <aside ref="note" class="cn" :class="{ 'cn-panel': panel }" tabindex="-1" aria-labelledby="cn-title">
    <p id="cn-title" class="cn-title">{{ t('count.title') }}</p>
    <p class="cn-text">{{ t('count.text') }} <NuxtLink :to="localePath('/legal/privacy')">{{ t('count.more') }}</NuxtLink></p>
    <div class="cn-row">
      <button type="button" :aria-pressed="back ? counted : undefined" @click="reply(true)">{{ t('count.yes') }}</button>
      <button type="button" :aria-pressed="back ? !counted : undefined" @click="reply(false)">{{ t('count.no') }}</button>
    </div>
  </aside>
</template>

<style scoped>
.cn {
  position: fixed; z-index: 25; right: 16px; left: 16px; bottom: max(16px, env(safe-area-inset-bottom, 0px));
  max-width: 420px; max-height: 70vh; margin-inline-start: auto; overflow-y: auto; padding: 18px 20px 20px;
  border: 8px solid transparent; border-radius: 12px; outline: none; color: #1F2328;
  background: linear-gradient(#F3F6F9, #F3F6F9) padding-box, repeating-linear-gradient(-45deg, #D57455 0 12px, #F3F6F9 12px 24px, #2F6FB3 24px 36px, #F3F6F9 36px 48px) border-box;
  box-shadow: 0 18px 50px rgb(0 0 0 / 0.45);
}
.cn-title { font-size: 18px; font-weight: 700; line-height: 1.3; letter-spacing: -0.015em; }
.cn-text { margin-top: 6px; font-size: 15px; line-height: 1.5; color: #3D4650; }
.cn-text a { color: #A8482A; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.cn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
.cn-row button {
  min-height: 44px; padding: 8px 12px; border: 2px solid #1F2328; border-radius: 12px; background: #fff;
  font-size: 15px; font-weight: 600; line-height: 1.25;
}
.cn-row button:hover { background: #E3E9EF; }
.cn-row button[aria-pressed='true']::before { content: '✓\00a0'; }
.cn a:focus-visible, .cn button:focus-visible { outline: 3px solid #1F4E80; outline-offset: 2px; }
/* In the panels the chat button sits in the same corner: go above it on phones, left of it on wide windows. */
.cn-panel { bottom: 92px; }
@media (min-width: 1024px) { .cn-panel { right: 100px; bottom: 20px; } }
@media print { .cn { display: none; } }
</style>
